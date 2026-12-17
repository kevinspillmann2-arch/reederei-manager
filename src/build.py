g=open('geo.json').read();css=open('style.css').read();js=''.join(open(f).read() for f in ['data.js','design.js','d3.js','core.js','svc.js','real.js','sound.js','ui1.js','ui2.js','ui3.js','ui4.js','ui6.js','ui5.js'])
h='''<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Reederei Manager</title>
<meta name="claude:search" content="Wirtschaftssimulation für Kreuzfahrt-Reedereien, ein Tycoon-Spiel im Browser. Spieler entwerfen Schiffe in 3D Deck für Deck mit festen Kabinengrössen, kaufen Gebrauchtschiffe, planen Routen zwischen europäischen Häfen und steuern Preise, Treibstoff, Vorräte, Menüs, Shows, Terminals, Crew, Landausflüge und Kredite. Stürme, Konkurrenz und Umweltregeln fordern die Reederei heraus. Mit Seekarte, Schiffs-Designer, Logo-Studio und Bank. Petrolfarbenes Meer, sandfarbenes Land, orange Akzente. Auch bekannt als Cruise Line Manager oder Kreuzfahrt-Simulator.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700&family=Barlow:wght@400;500;600;700&family=Cinzel:wght@700&family=Lobster&family=Montserrat:wght@700&family=Pacifico&family=Playfair+Display:wght@700&display=swap">
<style>'''+css+'''</style>
<script>new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})</script></head><body>
<div id="start"><div class="hero"><h1>Reederei Manager</h1><p>Das Spiel wird geladen.</p></div></div>
<div id="app"><header id="top"><span id="topc"></span><claude-share></claude-share></header><nav id="nav" aria-label="Bereiche"></nav><main id="view"></main></div><div id="modal"></div><div id="toast" aria-live="polite"></div>
<script src="three.min.js"></script>
<script>{const GEO='''+g+';\n'+js+'''}</script></body></html>'''
print(len(h))

import re
w=re.sub(r'<link rel="stylesheet" href="https://fonts.googleapis[^>]*>','<link rel="stylesheet" href="fonts/fonts.css"><link rel="icon" href="icon.png">',h)
open('../index.html','w').write(w)
