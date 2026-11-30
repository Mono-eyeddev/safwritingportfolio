# Optional: python build.py  -> dist/index.html (one file, images stay relative)
import re,pathlib
r=pathlib.Path(__file__).parent;h=(r/'index.html').read_text()
h=re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">',lambda m:'<style>'+(r/m[1]).read_text()+'</style>',h)
h=re.sub(r'<script src="(js/[^"]+)"></script>',lambda m:'<script>'+(r/m[1]).read_text()+'</script>',h)
(r/'dist').mkdir(exist_ok=True);(r/'dist/index.html').write_text(h);print('dist/index.html')
