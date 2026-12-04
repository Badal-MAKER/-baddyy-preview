from pathlib import Path
import json,gzip,base64,re,hashlib
p=Path(__file__).resolve().parent
catalogue_bytes=(p/'catalogue.json').read_bytes()
bundle=json.loads(catalogue_bytes)
revision=hashlib.sha256(catalogue_bytes).hexdigest()
blocks={}
def share(match):
 value=match.group()
 if value not in blocks:blocks[value]=len(blocks)
 return '<!--baddyy-block-'+str(blocks[value])+'-->'
thumbnails=p.parent/'assets/catalogue-2026/thumbnails'
for item in bundle['entries']:
 thumb=thumbnails/(item['id']+'.webp')
 if thumb.is_file(): item['thumbnail']='data:image/webp;base64,'+base64.b64encode(thumb.read_bytes()).decode()
 docs=json.loads(gzip.decompress(base64.b64decode(item['packed'])))
 for doc in docs:
  doc['html']=re.sub(r'navigator\.clipboard\?\.writeText\((base|url)\.href\)\.catch\(\(\)=>\{\}\);',r'try { navigator.clipboard?.writeText(\1.href).catch(()=>{}); } catch {}',doc['html'])
  doc['html']=re.sub(r'<(?:style|script)\b[^>]*>.*?</(?:style|script)>',share,doc['html'],flags=re.S|re.I)
 item['packed']=base64.b64encode(gzip.compress(json.dumps(docs,ensure_ascii=False,separators=(',',':')).encode(),mtime=0)).decode()
bundle['blocks']=list(blocks)
shell=(p/'shell.html').read_text()
runtime=(p/'runtime.js').read_text().replace('</script','<\\/script')
runtime=(p.parent/'assets/catalogue-2026/export-html.js').read_text().replace('export ', '')+'\n'+runtime
def script(id, data):
 value=json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
 return f'<script type="application/json" id="{id}">{value}</script>'

catalogue=[]
parts=[]
for index, entry in enumerate(bundle['entries']):
 catalogue.append({key:value for key,value in entry.items() if key not in ('packed','thumbnail')})
 payload={'packed':entry['packed']}
 if 'thumbnail' in entry: payload['thumbnail']=entry['thumbnail']
 parts.append(script(f'catalogue-entry-{index}',payload))
for key in ('assets','blocks'):
 for index, value in enumerate(bundle[key]):
  parts.append(script(f'catalogue-{key}-{index}',value))
data=script('catalogue-data',catalogue)+'\n'+'\n'.join(parts)
transfer=(p.parent/'assets/catalogue-2026/project-transfer.js').read_text().replace('</script','<\\/script')
logo=base64.b64encode((p.parent/'baddyy-brand.jpg').read_bytes()).decode()
brand_css=(p.parent/'assets/catalogue-2026/brand.css').read_text()
(p/'Baddyy-Constructor.html').write_text(shell.replace('@@BRAND_CSS@@',brand_css).replace('@@LOGO@@','data:image/jpeg;base64,'+logo).replace('@@RUNTIME@@',runtime).replace('@@TRANSFER@@',transfer).replace('@@CATALOGUE@@',script('catalogue-revision',revision)+'\n'+data))
