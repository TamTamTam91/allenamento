"""Ghisa: dall'app installabile alla versione dentro Claude (artifact): stessa pagina senza accesso Google, manifest e service worker.
Uso: python3 build_artifact.py <index app> <index artifact>"""
import re, sys
s = open(sys.argv[1], encoding='utf-8').read()
head = re.search(r'<title>Ghisa</title>\n(?:<meta[^\n]*\n|<link rel="(?:manifest|icon|apple-touch-icon)"[^\n]*\n)+', s)
assert head, 'testa'
s = s[:head.start()] + '<title>Ghisa</title>\n<meta name="theme-color" content="#F4F1EA">\n' + s[head.end():]
g = re.search(r'<script>\n/\* Ghisa, app staccata da Claude.*?\n</script>\n', s, re.S)
assert g, 'livello Google'
s = s[:g.start()] + s[g.end():]
sw = "<script>if ('serviceWorker' in navigator) { window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); }); }</script>\n"
assert s.count(sw) == 1, 'service worker'
s = s.replace(sw, '')
open(sys.argv[2], 'w', encoding='utf-8').write(s)
print('ok', len(s))
