"""Coleta somente páginas públicas já identificadas no perfil oficial pela UI.
Não acessa cookies, mensagens privadas ou endpoints autenticados.
"""
import concurrent.futures
import datetime
import html
import json
import pathlib
import re
import urllib.request

POSTS = '''DSg1CvQjoYt DSgyL86jhEx DSSyFVgkdeP DSRZ078jhLh DSRTfWKEcE7 DSOwhQojPQh DRDFLztEhRF DQSTZ4dkq7T DQNAxj1kh5F DQR03B5DoZe DP_9nQCDiD_ DP_8ZYAjm43 DPzg3KHEcUh DPmejkCEpmE DPSENiIEdmb DOy3_m5kUR8 DOlyO1EDhj8 DOjx5ncEr6L DM-xvZ7uy5d DL5M8rOMbDE DL5MzeMMCO- DL5Mo0csIzv C53b1J2MqnJ C5lT-aIORWs C5eHvqIpDPd CyTbyZjuPrg CwbTJ4cpPXT CvawPLiJOkv CvavaGNpI82 CvathwdJHUL CtCPcECuh-Q Cs_wMtyuruu Crqcq25ODf8 Crgdpq0OwSq'''.split()
POSTS = '''Dc7RAZqsI90 Dc7Q67WMvjE Dc7Q4x0MM_z DdK9UYxsbQQ DdK9K16HO3K Dc7QbbYs0aY Dc7QlCaM5GG Dc7QXm3sx6c Dc7Qo4ls-5_ DfLfmufMzJ_ DfLYntDs-pY DdUWe6isDvy DdK9O-kMlXA DdKpADXMmny DdITbgpMv8L DdFEocdMunl DdFEchVsKt_ DdFDvaisif6 DShOroCDie0 CtAj509p9nm CtAiW-kJEly'''.split() + POSTS
ROOT = pathlib.Path(__file__).resolve().parent.parent

def collect(code):
    url = f'https://www.instagram.com/p/{code}/'
    consulted = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-3))).date().isoformat()
    record = {'id': code, 'url': url, 'consulted': consulted}
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=30) as response:
            source = response.read().decode('utf-8')
        meta = {}
        for tag in re.findall(r'<meta[^>]+>', source):
            key = re.search(r'(?:property|name)="([^"]+)"', tag)
            value = re.search(r'content="([^"]*)"', tag)
            if key and value:
                meta[key[1]] = html.unescape(value[1])
        description = meta.get('description', '')
        caption = re.search(r' on (.*?): "(.*)"\.?\s*$', description, re.S)
        plain_date = re.search(r' on (.+)$', description)
        record.update({'metadata': description, 'caption': caption[2] if caption else '', 'dateLabel': caption[1] if caption else plain_date[1] if plain_date else '', 'image': ''})
        image_url = meta.get('og:image', '')
        if image_url and 'scontent' in image_url:
            target = ROOT / 'public/media/instagram' / f'{code}.jpg'
            target.parent.mkdir(parents=True, exist_ok=True)
            urllib.request.urlretrieve(image_url, target)
            record['image'] = f'/media/instagram/{code}.jpg'
        if not record['caption']:
            record['limitation'] = 'Legenda não disponível nos metadados públicos.'
    except Exception as error:
        record['limitation'] = str(error)
    return record

if __name__ == '__main__':
    destination = ROOT / 'content/instagram-raw.json'
    previous = {item['id']:item for item in json.loads(destination.read_text(encoding='utf-8'))} if destination.exists() else {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        records = list(pool.map(collect, POSTS))
    for record in records:
        old = previous.get(record['id'], {})
        for key in ['caption', 'metadata', 'dateLabel', 'image']:
            if not record.get(key) and old.get(key): record[key] = old[key]
        if (ROOT / 'public/media/instagram' / (record['id']+'.jpg')).exists(): record['image'] = '/media/instagram/'+record['id']+'.jpg'
    destination.write_text(json.dumps(records, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps({'identified': len(records), 'captions': sum(bool(p.get('caption')) for p in records), 'images': sum(bool(p.get('image')) for p in records), 'limitations': [p['id'] for p in records if p.get('limitation')]}, ensure_ascii=True))
