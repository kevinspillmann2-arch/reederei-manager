// ===== Stammdaten =====
// id|Name|Land|lat|lon|max. Länge m|max. Tiefgang m|Kreuzfahrt-Liegeplätze|Einschiff-Stärke 0-10|Attraktivität 0-10|Passagiertaxe €|Flags|Saison|Region|Regeln|Hinweis
// Flags: t=Tendern möglich, T=nur Tender, S=Landstrom, L=LNG-Bunker, M=Methanol-Bunker
const PORTS_RAW=`
bcn|Barcelona|ES|41.36|2.18|362|12|5|10|9.4|8|SLM|1-12|W|{"dayPax":31000}|Terminals werden von 7 auf 5 reduziert, Tageslimit rund 31 000 Gäste.
pmi|Palma de Mallorca|ES|39.55|2.63|362|11|4|8|8.8|6|SL|1-12|W|{"day":3,"big":[5000,1]}|Höchstens 3 Schiffe pro Tag, davon nur eines über 5000 Gäste.
vlc|Valencia|ES|39.44|-0.31|340|12|3|5|7.6|5|SL|1-12|W||Stadt will sehr grosse Schiffe künftig begrenzen.
alc|Alicante|ES|38.33|-0.49|330|11|2|3|6.6|4||1-12|W||Terminal direkt am Zentrum.
cta|Cartagena|ES|37.59|-0.98|340|11|2|1|6.9|4||1-12|W||Kurzer Fussweg ins Zentrum.
agp|Málaga|ES|36.71|-4.41|345|12|4|5|7.8|4|SL|1-12|W||Ausflüge nach Granada und Ronda.
tar|Tarragona|ES|41.09|1.23|340|12|3|3|6.6|4|S|1-12|W||Ausweichhafen für Barcelona.
ibz|Ibiza|ES|38.91|1.45|320|9|2|1|8.0|5|t|4-11|W|{"day":2}|Höchstens 2 Kreuzfahrtschiffe gleichzeitig.
mah|Mahón|ES|39.89|4.29|255|8.5|1|1|7.6|5|t|4-10|W|{"loa":255}|Schmaler Naturhafen, nur mittlere Schiffe.
cad|Cádiz|ES|36.54|-6.28|345|12|4|2|8.2|4|S|1-12|W||Tor nach Sevilla.
svq|Sevilla|ES|37.37|-6.0|180|6.8|1|1|8.6|4||1-12|W|{"loa":180,"gt":25000}|Flussfahrt auf dem Guadalquivir mit Schleuse, nur kleine Schiffe.
gib|Gibraltar|GI|36.14|-5.36|340|9.5|2|1|7.1|4||1-12|W||Günstiger Treibstoff.
mrs|Marseille|FR|43.34|5.33|362|12|5|8|7.6|5|SL|1-12|W|{"scrub":1}|Scrubber-Waschwasser verboten, Umweltcharta im Sommer.
tln|Toulon|FR|43.12|5.93|345|10|2|2|7.0|4|S|1-12|W|{"scrub":1}|Liegeplätze in La Seyne und im Zentrum.
set|Sète|FR|43.4|3.7|300|9.5|2|1|6.6|4||3-11|W|{"scrub":1}|Ausflüge nach Carcassonne.
ceq|Cannes|FR|43.54|7.01|362|30|0|1|8.8|7|T|3-11|W|{"pax":1000,"dayPax":6000,"scrub":1}|Seit 2026: nur Schiffe bis 1000 Gäste, höchstens 6000 Ausschiffungen pro Tag, nur Tender.
vfs|Villefranche / Nizza|FR|43.69|7.32|300|30|0|1|9.0|7|T|3-11|W|{"pax":2500,"day":1,"scrub":1}|Höchstens 2500 Gäste und ein Schiff pro Tag, nur Tender.
mcm|Monaco|MC|43.73|7.43|300|10|1|2|9.0|9|t|3-11|W|{"gt":100000}|Ein Kai, exklusives Publikum.
aja|Ajaccio|FR|41.92|8.74|330|10|2|1|8.2|5|S|3-11|W|{"pax":4000,"scrub":1}|Korsika begrenzt grosse Schiffe.
bif|Bonifacio|FR|41.39|9.16|140|5|1|0|8.8|6|T|4-10|W|{"gt":15000,"scrub":1}|Nur Expeditions- und Boutiqueschiffe.
goa|Genua|IT|44.41|8.91|345|11.5|5|8|7.6|4|SL|1-12|W||Grosser Wechselhafen.
svn|Savona|IT|44.31|8.48|345|11|3|6|6.8|4|SL|1-12|W||Beliebter Heimathafen.
spe|La Spezia|IT|44.1|9.83|345|11|3|1|8.8|5|S|1-12|W||Cinque Terre, Pisa, Florenz.
pfn|Portofino|IT|44.3|9.21|200|30|0|0|9.2|9|T|4-10|W|{"gt":45000,"pax":900}|Nur Ankerplatz für kleine Schiffe.
liv|Livorno|IT|43.55|10.3|345|9.8|4|2|8.8|5||1-12|W||Florenz und Pisa, enger Frachthafen.
civ|Civitavecchia (Rom)|IT|42.1|11.78|365|14|7|10|9.6|5|SL|1-12|W||Grösster Kreuzfahrthafen Italiens.
nap|Neapel|IT|40.84|14.26|345|11|4|5|9.2|4|S|1-12|W||Pompeji, Capri, Amalfiküste.
sor|Sorrent|IT|40.63|14.37|300|30|0|0|9.0|6|T|4-10|W||Nur Tender, bei Schwell unsicher.
slr|Salerno|IT|40.67|14.75|330|10|1|1|8.0|4||3-11|W||Amalfiküste und Paestum.
pmo|Palermo|IT|38.13|13.37|345|10.5|3|4|8.2|4|S|1-12|W||Fährhafen mitten in der Stadt.
msn|Messina|IT|38.19|15.56|340|10|3|2|7.8|4||1-12|W||Taormina und Ätna.
cta2|Catania|IT|37.5|15.1|300|9|2|2|7.8|4||3-11|W||Ätna-Ausflüge.
cag|Cagliari|IT|39.21|9.11|340|10.5|2|2|7.6|4||1-12|W||Sardiniens Hauptstadt.
olb|Olbia|IT|40.92|9.52|330|9|2|2|8.0|4||4-10|W||Costa Smeralda.
mla|Valletta|MT|35.9|14.51|345|11|4|5|9.3|5|S|1-12|W||Einfahrt in den Grand Harbour, starker Gregale-Wind im Winter.
tun|La Goulette (Tunis)|TN|36.81|10.31|340|9|2|2|7.0|3||1-12|W||Karthago, Sidi Bou Said.
tng|Tanger|MA|35.79|-5.8|340|9|2|1|7.4|3||1-12|W||Altstadt direkt am Hafen.
brr|Bari|IT|41.14|16.86|340|11|3|5|7.4|4|S|1-12|A||Trulli von Alberobello.
bds|Brindisi|IT|40.65|17.97|330|10|2|2|7.0|4||1-12|A||Lecce und Salento.
aoi|Ancona|IT|43.62|13.5|320|9.5|2|3|6.8|4||3-11|A||Ausweichhafen für Venedig.
rav|Ravenna|IT|44.49|12.28|340|9.5|2|5|7.6|4|S|3-11|A||Neues Terminal Porto Corsini.
vce|Venedig Zentrum|IT|45.44|12.31|180|8|2|2|9.9|10|S|3-11|A|{"gt":25000,"loa":180,"air":35}|Seit 2021 nur noch Schiffe unter 25 000 GT, 180 m Länge und 35 m Höhe.
vmr|Venedig Marghera|IT|45.45|12.25|305|8.6|2|7|8.8|9|S|3-11|A|{"gt":100000}|Industriehafen als Ersatz für grössere Schiffe.
trs|Triest|IT|45.65|13.76|340|11|2|6|7.6|5|S|1-12|A||Ersatz-Einschiffhafen für Venedig, Bora-Wind im Winter.
kop|Koper|SI|45.55|13.73|330|11|1|2|7.2|4||3-11|A||Ljubljana und Höhlen von Postojna.
puy|Pula|HR|44.88|13.83|260|8|1|1|7.4|4|t|4-10|A||Amphitheater.
rjk|Rijeka|HR|45.33|14.43|330|10|1|2|6.6|4||4-10|A||Tor nach Istrien.
zad|Zadar|HR|44.14|15.21|340|11|3|2|7.9|4||4-10|A||Moderner Terminal Gaženica.
sbk|Šibenik|HR|43.73|15.89|260|8.5|1|1|8.0|4|t|4-10|A|{"loa":260}|Enge Einfahrt durch den Kanal St. Anton.
spu|Split|HR|43.5|16.44|330|9.5|2|3|8.9|5|t|3-11|A||Diokletianpalast direkt am Hafen.
hva|Hvar|HR|43.17|16.44|240|30|0|0|8.7|5|T|4-10|A|{"pax":1500}|Nur Ankerplatz.
kor|Korčula|HR|42.96|17.14|230|8|1|0|8.5|5|t|4-10|A|{"pax":1500}|Kleine Altstadt.
dbv|Dubrovnik|HR|42.66|18.08|340|10.5|2|4|9.6|7|t|3-11|A|{"day":2,"dayPax":8000,"minStay":8}|Höchstens 2 Schiffe pro Tag, mindestens 8 Stunden Aufenthalt.
kot|Kotor|ME|42.43|18.77|300|9|1|1|9.5|5|t|3-11|A|{"day":3}|Enge Bucht, grosse Schiffe ankern.
drz|Durrës|AL|41.31|19.45|280|8.5|1|1|6.6|3||3-11|A||Tirana.
sar|Saranda|AL|39.87|20.0|260|8|1|0|7.7|3|t|4-10|A||Butrint.
cfu|Korfu|GR|39.63|19.9|340|11|3|4|8.7|5||3-11|E|{"levy":1}|Griechische Kreuzfahrtabgabe in der Hochsaison.
kat|Katakolo (Olympia)|GR|37.64|21.32|345|11|3|1|7.9|4|S|3-11|E|{"levy":1}|Antikes Olympia.
gpa|Patras|GR|38.25|21.73|320|10|2|1|6.8|4||1-12|E|{"levy":1}|
zth|Zakynthos|GR|37.78|20.9|250|8|1|0|8.2|5|t|4-10|E|{"levy":1}|
efl|Argostoli|GR|38.18|20.49|300|9|1|0|7.9|4|t|4-10|E|{"levy":1}|
gyt|Gythion|GR|36.76|22.57|260|8|1|0|7.4|4|t|4-10|E|{"levy":1}|Mystras und Sparta.
naf|Nafplio|GR|37.57|22.79|260|30|0|0|8.4|4|T|4-10|E|{"levy":1}|Mykene und Epidauros, nur Tender.
pir|Piräus (Athen)|GR|37.94|23.62|365|12|8|10|9.4|5|SL|1-12|E|{"levy":1}|Grösster Einschiffhafen im östlichen Mittelmeer.
lav|Lavrion|GR|37.71|24.06|200|8|2|3|6.8|4||3-11|E|{"loa":200,"levy":1}|Alternative für kleine Schiffe.
jmk|Mykonos|GR|37.46|25.32|345|10|2|1|9.2|12|t|4-10|E|{"levy":2,"dayPax":9000}|Hohe Abgabe in der Saison, Meltemi-Wind im Juli und August.
jtr|Santorini|GR|36.39|25.43|362|60|0|1|9.8|12|T|4-10|E|{"dayPax":8000,"levy":2}|Höchstens 8000 Gäste pro Tag und Landungsabgabe, nur Tender und Seilbahn.
jsy|Syros|GR|37.44|24.94|250|8|1|0|7.5|4|t|4-10|E|{"levy":1}|
mlo|Milos|GR|36.72|24.45|220|7.5|1|0|8.5|4|t|4-10|E|{"levy":1}|
pas|Patmos|GR|37.33|26.55|230|8|1|0|8.3|4|t|4-10|E|{"levy":1}|Johannes-Kloster.
kgs|Kos|GR|36.9|27.29|300|9|1|1|7.8|4|t|4-10|E|{"levy":1}|
rho|Rhodos|GR|36.45|28.23|345|11|4|3|9.0|5||3-11|E|{"levy":1}|Altstadt der Johanniter direkt am Kai.
her|Heraklion|GR|35.35|25.15|345|11|4|5|8.2|5|S|1-12|E|{"levy":1}|Knossos.
chq|Chania / Souda|GR|35.49|24.07|345|11|2|1|8.3|5|t|3-11|E|{"levy":1}|
agn|Agios Nikolaos|GR|35.19|25.72|300|9|1|0|7.8|4|t|4-10|E|{"levy":1}|
vol|Volos|GR|39.36|22.95|330|10|2|1|7.6|4||3-11|E|{"levy":1}|Meteora-Klöster.
skg|Thessaloniki|GR|40.63|22.93|330|11|2|5|7.6|4||1-12|E|{"levy":1}|Wachsender Einschiffhafen.
kav|Kavala|GR|40.93|24.41|280|9|1|0|7.0|4||4-10|E|{"levy":1}|
ist|Istanbul Galataport|TR|41.03|28.99|345|12|3|8|9.6|5|S|1-12|E||Unterirdisches Terminal mitten in der Stadt.
ckl|Çanakkale|TR|40.15|26.4|300|9|1|0|7.2|4|t|3-11|E||Troja und Gallipoli.
izm|Izmir|TR|38.44|27.15|330|10|2|2|7.3|4||1-12|E||
kus|Kuşadası (Ephesos)|TR|37.86|27.25|345|11|4|5|8.9|4||1-12|E||Ephesos.
bod|Bodrum|TR|37.03|27.44|330|10|2|2|8.1|4|t|3-11|E||
mrm|Marmaris|TR|36.85|28.28|320|10|2|1|7.9|4||3-11|E||
ayt|Antalya|TR|36.84|30.61|320|10|2|4|8.0|4||1-12|E||
lim|Limassol|CY|34.65|33.02|345|12|3|5|7.4|4||1-12|E||
paf|Paphos|CY|34.75|32.4|260|30|0|0|7.5|4|T|4-10|E||
alx|Alexandria|EG|31.19|29.87|320|10|2|1|8.3|4||1-12|E||Lange Ausflüge nach Kairo und zu den Pyramiden.
psd|Port Said|EG|31.26|32.31|345|12|2|0|7.9|4||1-12|E||Kairo in rund 3 Stunden.
vrn|Varna|BG|43.19|27.92|300|10|2|1|6.6|3||4-10|E||
cnd|Constanța|RO|44.16|28.67|320|12|2|1|6.4|3||4-10|E||
lis|Lissabon|PT|38.71|-9.12|345|12|3|7|9.1|4|S|1-12|K|{"scrub":1}|
leix|Leixões (Porto)|PT|41.18|-8.7|320|10|2|2|8.6|4|S|1-12|K|{"scrub":1}|
prm|Portimão|PT|37.13|-8.53|215|7.5|1|0|7.6|3|t|1-12|K|{"loa":215}|Nur kleine Schiffe am Kai, sonst Tender.
fnc|Funchal (Madeira)|PT|32.64|-16.91|345|11|3|4|9.0|4||1-12|K||Winterziel, starke Fallwinde möglich.
pdl|Ponta Delgada|PT|37.74|-25.0|345|11|2|1|8.3|4||1-12|K||Azoren, bei Sturm oft Ausfall.
lpa|Las Palmas|ES|28.14|-15.41|362|14|5|8|7.8|4|SL|1-12|K||Winter-Heimathafen.
tfe|Santa Cruz de Tenerife|ES|28.47|-16.24|362|14|4|7|8.5|4|S|1-12|K||Teide.
ace|Arrecife (Lanzarote)|ES|28.97|-13.53|345|11|3|2|8.4|4|S|1-12|K||Timanfaya.
fue|Puerto del Rosario|ES|28.49|-13.86|345|10|2|1|7.7|4|S|1-12|K||Fuerteventura.
spc|Santa Cruz de La Palma|ES|28.68|-17.76|330|10|2|1|8.3|4||1-12|K||
sseb|San Sebastián (Gomera)|ES|28.09|-17.11|220|8|1|0|8.2|4|t|1-12|K||
aga|Agadir|MA|30.42|-9.63|300|9.5|2|1|7.2|3||1-12|K||
cas|Casablanca|MA|33.61|-7.6|340|11|2|1|7.7|3||1-12|K||Marrakesch.
vgo|Vigo|ES|42.24|-8.73|345|12|2|1|7.6|4|S|1-12|K||Santiago de Compostela.
lcg|A Coruña|ES|43.37|-8.39|345|12|2|1|7.9|4||1-12|K||Biskaya-Wetter.
bio|Bilbao|ES|43.34|-3.04|345|12|3|2|8.4|4|S|1-12|K||Guggenheim-Museum.
bod2|Bordeaux|FR|44.85|-0.56|255|8|1|1|8.6|5|S|3-11|K|{"loa":255,"scrub":1,"air":51}|Gironde-Passage nach Tide, Schiff muss unter der Aquitaine-Brücke durch.
leh|Le Havre (Paris)|FR|49.48|0.11|365|13|4|4|8.5|5|SL|1-12|S|{"scrub":1}|Paris, Honfleur.
chb|Cherbourg|FR|49.65|-1.61|365|13|2|1|7.6|4||3-11|S|{"scrub":1}|
hon|Honfleur|FR|49.42|0.24|200|7|1|0|8.5|5||3-11|S|{"loa":200,"scrub":1}|
zee|Zeebrügge|BE|51.34|3.2|345|12|2|3|8.2|5|L|1-12|S|{"day":2,"scrub":1}|Höchstens 2 Schiffe pro Tag, Brügge.
rtm|Rotterdam|NL|51.91|4.48|365|12|3|5|7.8|8|SLM|1-12|S||
ams|Amsterdam|NL|52.38|4.91|330|10|1|6|9.2|14|S|3-12|S|{"day":1}|Höchstens 100 Anläufe pro Jahr, hohe Tagestouristenabgabe, Anfahrt durch Schleuse.
ham|Hamburg|DE|53.54|9.97|365|12|3|8|8.4|5|SLM|1-12|S|{"scrub":1}|110 km Elbfahrt, abhängig von der Tide.
brv|Bremerhaven|DE|53.57|8.55|365|12|2|6|6.2|4|S|1-12|S|{"scrub":1}|
kel|Kiel|DE|54.33|10.15|345|9.5|3|8|7.0|4|SL|4-12|B|{"scrub":1}|Wichtigster deutscher Ostsee-Heimathafen.
wmd|Warnemünde|DE|54.18|12.09|345|10|3|7|7.9|4|S|4-11|B|{"scrub":1}|Berlin-Ausflüge.
cph|Kopenhagen|DK|55.7|12.6|362|10|4|7|8.9|5|S|1-12|B|{"scrub":1}|
aar|Aarhus|DK|56.15|10.22|350|11|2|1|7.4|4|S|4-11|S|{"scrub":1}|
skw|Skagen|DK|57.72|10.59|340|9.5|2|0|7.5|4||4-10|S|{"scrub":1}|
rnn|Rønne (Bornholm)|DK|55.1|14.69|330|10|2|0|7.6|4||4-10|B|{"scrub":1,"belt":1}|
got|Göteborg|SE|57.69|11.9|345|11|3|3|7.6|4|SM|4-12|S|{"scrub":1}|
sth|Stockholm|SE|59.32|18.08|300|9|4|5|9.3|5|SL|4-12|B|{"scrub":1,"belt":1}|Enge Schärenfahrt.
nyn|Nynäshamn|SE|58.9|17.95|345|10|1|1|7.6|4|t|4-11|B|{"scrub":1,"belt":1}|Ausweichhafen für grosse Schiffe.
vby|Visby|SE|57.64|18.28|340|9.5|2|0|8.6|4|S|4-10|B|{"scrub":1,"belt":1}|
hel|Helsinki|FI|60.15|24.92|360|11|4|3|8.3|4|S|4-12|B|{"scrub":1,"belt":1}|
tll|Tallinn|EE|59.45|24.77|345|10.5|4|2|8.9|4|SL|4-12|B|{"belt":1}|
rix|Riga|LV|56.96|24.09|330|10|2|1|8.0|4||4-11|B|{"belt":1}|
klj|Klaipėda|LT|55.7|21.13|315|9.5|1|0|7.2|4|L|4-11|B|{"belt":1}|
gdy|Gdynia (Danzig)|PL|54.53|18.55|345|11|2|2|8.4|4||4-11|B|{"belt":1}|
osl|Oslo|NO|59.9|10.73|340|10|3|3|8.5|6|S|1-12|N|{"scrub":1}|
krs|Kristiansand|NO|58.14|8.0|345|11|2|1|7.4|5|S|4-10|N|{"scrub":1}|
svg|Stavanger|NO|58.97|5.73|345|10|3|1|8.6|5|S|3-11|N|{"scrub":1}|Preikestolen.
hau|Haugesund|NO|59.41|5.26|345|11|2|0|7.2|5||3-11|N|{"scrub":1}|
eid|Eidfjord|NO|60.47|7.07|345|10|1|0|8.8|6|t|4-10|N|{"day":2,"scrub":1}|Ende des Hardangerfjords.
bgo|Bergen|NO|60.4|5.3|345|11|4|5|9.1|6|S|1-12|N|{"day":4,"dayPax":8000,"scrub":1}|Höchstens 4 Schiffe und 8000 Gäste pro Tag.
fla|Flåm|NO|60.86|7.12|345|10|1|0|9.5|7|tS|4-10|N|{"zero":1,"day":2,"scrub":1}|Welterbefjord: unter 10 000 GT nur noch emissionsfrei, ab 2032 alle.
olden|Olden|NO|61.84|6.81|345|10|1|0|9.0|6|tS|4-10|N|{"day":2,"scrub":1}|Briksdal-Gletscher.
gei|Geiranger|NO|62.1|7.2|345|30|0|0|9.8|7|T|4-10|N|{"zero":1,"dayPax":6000,"scrub":1}|Welterbefjord: unter 10 000 GT nur noch emissionsfrei, ab 2032 alle. Seewalk oder Tender.
aes|Ålesund|NO|62.47|6.15|345|10|2|1|8.9|5|S|1-12|N|{"scrub":1}|Jugendstilstadt.
and|Åndalsnes|NO|62.56|7.68|345|10|1|0|8.8|5||4-10|N|{"scrub":1}|Trollstigen.
trd|Trondheim|NO|63.44|10.4|330|10|3|2|8.3|5|S|1-12|N|{"scrub":1}|
boo|Bodø|NO|67.28|14.4|320|10|1|0|7.8|5||1-12|N|{"scrub":1}|
lkn|Leknes (Lofoten)|NO|68.15|13.61|290|9|1|0|9.4|5|t|1-12|N|{"scrub":1}|
tos|Tromsø|NO|69.65|18.96|345|10|3|2|9.1|5|S|1-12|N|{"scrub":1}|Nordlicht im Winter, Mitternachtssonne im Sommer.
alf|Alta|NO|69.97|23.27|320|10|1|0|8.3|5||1-12|N|{"scrub":1}|Nordlicht.
hvg|Honningsvåg (Nordkap)|NO|70.98|25.97|340|10|3|0|9.3|6||1-12|N|{"scrub":1}|
rek|Reykjavik|IS|64.15|-21.86|345|11|2|5|9.6|9|S|4-10|I||Teure Hafentaxen, kurze Saison.
aku|Akureyri|IS|65.69|-18.08|330|9.5|2|0|9.1|9|t|5-9|I||
isa|Ísafjörður|IS|66.07|-23.12|330|9.5|1|0|8.7|9|t|5-9|I|{"dayPax":5000}|Höchstens 5000 Gäste pro Tag.
sey|Seyðisfjörður|IS|65.26|-14.0|300|9.5|1|0|8.4|9|t|5-9|I|{"dayPax":2500}|
tsh|Tórshavn (Färöer)|FO|62.01|-6.76|330|9.5|2|0|8.7|6||4-10|I||
sou|Southampton|GB|50.9|-1.42|365|11.5|5|10|7.8|5|S|1-12|S||Grösster Einschiffhafen Nordeuropas.
dov|Dover (London)|GB|51.12|1.32|345|10|2|5|7.6|5||1-12|S||
til|London Tilbury|GB|51.45|0.36|300|9.5|1|4|8.4|5||1-12|S||
prt|Portland|GB|50.57|-2.43|345|11|2|0|7.7|4|S|3-11|S||
liv2|Liverpool|GB|53.41|-3.0|345|9.5|1|4|8.2|4|t|3-11|S||
dub|Dublin|IE|53.35|-6.2|340|9.5|3|3|8.7|5||1-12|S||Frachthafen mit knappen Plätzen.
cob|Cobh (Cork)|IE|51.85|-8.29|345|10|1|1|8.3|4||3-11|S||
bfs|Belfast|GB|54.62|-5.9|345|10|2|1|8.3|4||1-12|S||Giant's Causeway.
grk|Greenock (Glasgow)|GB|55.95|-4.77|345|11|2|2|7.9|4||3-11|S||
leit|Edinburgh (Newhaven)|GB|55.99|-3.18|345|30|0|1|9.2|5|T|4-10|S||Nur Tender.
inv|Invergordon|GB|57.69|-4.17|345|12|3|0|8.6|4||3-11|S||Loch Ness.
koi|Kirkwall (Orkney)|GB|58.98|-2.96|340|10|2|0|8.6|4|t|4-10|S||
lwk|Lerwick (Shetland)|GB|60.16|-1.14|330|9.5|2|0|8.2|4|t|4-10|S||
gci|Saint Peter Port|GG|49.45|-2.53|345|30|0|0|8.1|4|T|4-10|S||Nur Tender.
new|Newcastle|GB|55.0|-1.45|320|9|2|3|7.4|4||3-11|S||
`;
const LAND={ES:'Spanien',GI:'Gibraltar',FR:'Frankreich',MC:'Monaco',IT:'Italien',MT:'Malta',TN:'Tunesien',MA:'Marokko',SI:'Slowenien',HR:'Kroatien',ME:'Montenegro',AL:'Albanien',GR:'Griechenland',TR:'Türkei',CY:'Zypern',EG:'Ägypten',BG:'Bulgarien',RO:'Rumänien',PT:'Portugal',BE:'Belgien',NL:'Niederlande',DE:'Deutschland',DK:'Dänemark',SE:'Schweden',FI:'Finnland',EE:'Estland',LV:'Lettland',LT:'Litauen',PL:'Polen',NO:'Norwegen',IS:'Island',FO:'Färöer',GB:'Grossbritannien',IE:'Irland',GG:'Guernsey'};
const REGIONS={W:'Westliches Mittelmeer',A:'Adria',E:'Östliches Mittelmeer',K:'Atlantik & Kanaren',S:'Nordsee & Britische Inseln',B:'Ostsee',N:'Norwegen',I:'Island & Färöer'};
// Nachfrage nach Monat (Jan..Dez)
const SEASON={W:[.42,.45,.62,.85,1,1.12,1.3,1.35,1.12,.95,.6,.55],A:[.2,.22,.4,.8,1.05,1.2,1.3,1.32,1.2,.85,.35,.25],E:[.3,.3,.45,.85,1.08,1.2,1.25,1.28,1.18,1,.5,.35],K:[1.12,1.15,1.1,.85,.6,.55,.6,.65,.75,.95,1.08,1.2],S:[.25,.25,.4,.65,.95,1.15,1.25,1.25,.95,.6,.4,.6],B:[.12,.12,.2,.5,1,1.3,1.4,1.35,.9,.4,.3,.5],N:[.4,.45,.5,.6,1.05,1.4,1.45,1.3,.85,.5,.35,.35],I:[.08,.08,.1,.2,.8,1.3,1.4,1.25,.7,.2,.08,.08]};
const PORTS={},PLIST=[];
PORTS_RAW.trim().split('\n').forEach(l=>{const a=l.split('|');const [m0,m1]=a[12].split('-').map(Number);const p={id:a[0],n:a[1],c:a[2],lat:+a[3],lon:+a[4],loa:+a[5],dr:+a[6],berths:+a[7],hub:+a[8],attr:+a[9],fee:+a[10],tender:/t/i.test(a[11]),only:/T/.test(a[11]),shore:/S/.test(a[11]),lng:/L/.test(a[11]),meoh:/M/.test(a[11]),m0,m1,r:a[13],rule:a[14]?JSON.parse(a[14]):{},note:a[15]||''};PORTS[p.id]=p;PLIST.push(p)});

const MARKETS=[{id:'DE',n:'Deutschland, Österreich, Schweiz',s:2.9},{id:'UK',n:'Grossbritannien & Irland',s:2.5},{id:'IT',n:'Italien',s:1.3},{id:'ES',n:'Spanien & Portugal',s:1.0},{id:'FR',n:'Frankreich & Benelux',s:1.1},{id:'NO',n:'Skandinavien & Baltikum',s:.7},{id:'OE',n:'Griechenland, Türkei, Balkan',s:.5},{id:'US',n:'USA & Übersee (Fly & Cruise)',s:3.2}];
const C2M={DE:'DE',GB:'UK',IE:'UK',GG:'UK',GI:'UK',IT:'IT',MT:'IT',ES:'ES',PT:'ES',MA:'ES',FR:'FR',MC:'FR',BE:'FR',NL:'FR',TN:'FR',DK:'NO',SE:'NO',NO:'NO',FI:'NO',EE:'NO',LV:'NO',LT:'NO',PL:'DE',IS:'US',FO:'NO'};
const mkOf=c=>C2M[c]||'OE';

// Treibstoffe: € pro Tonne, Heizwertfaktor (Verbrauch rel. zu MGO), t CO2 pro t
const FUELS={mgo:{n:'Marinediesel (MGO)',p:690,e:1,co2:3.2},hfo:{n:'Schweröl (mit Scrubber)',p:435,e:1.06,co2:3.11},lng:{n:'Flüssigerdgas (LNG)',p:860,e:.87,co2:2.95},blng:{n:'Bio-LNG',p:1850,e:.87,co2:.25},meoh:{n:'Methanol (fossil)',p:440,e:2.12,co2:1.38},gmeoh:{n:'Grünes Methanol',p:1080,e:2.12,co2:.12}};
const ENGINES={mgo:{n:'Dieselelektrisch (MGO)',fuels:['mgo'],cost:0,tech:1,d:'Bewährt und günstig in der Anschaffung, aber teurer Treibstoff.'},hfo:{n:'Schweröl mit Scrubber',fuels:['hfo','mgo'],cost:14,tech:1.05,d:'Billigster Treibstoff. In vielen Häfen ist Scrubber-Waschwasser verboten, dort läuft das Schiff auf MGO. Schlecht fürs Image.'},lng:{n:'LNG Dual-Fuel',fuels:['lng','blng','mgo'],cost:62,tech:1.18,d:'Weniger Schadstoffe. Braucht alle 14 Tage einen Hafen mit LNG-Bunker. Mit Bio-LNG fast klimaneutral.'},meoh:{n:'Methanol Dual-Fuel',fuels:['meoh','gmeoh','mgo'],cost:48,tech:1.25,d:'Zukunftstauglich mit grünem Methanol. Nur wenige Bunkerhäfen, grosser Tankbedarf.'}};

const CATS={i:{n:'Innenkabine',ppd:82},o:{n:'Aussenkabine',ppd:100},b:{n:'Balkonkabine',ppd:131},f:{n:'Familienkabine',ppd:112},j:{n:'Junior-Suite',ppd:200},s:{n:'Suite',ppd:325},p:{n:'Owner-Suite',ppd:640}};
// Kabinentypen mit fester Grösse. w = Breite, d = Tiefe in Feldern zu 3 m, b = Betten, m2 = Wohnfläche, bal = Balkon m², pf = Preisfaktor in der Klasse, win = braucht Fenster
const CABT={
i0:{c:'i',n:'Einzel-Innenkabine',w:1,d:1,b:1,m2:8,pf:1.35,x:'Für Alleinreisende, 1 Bett'},
i1:{c:'i',n:'Innenkabine Classic',w:1,d:2,b:2,m2:15,pf:1,x:'Doppelbett, Dusche, Schreibtisch'},
i2:{c:'i',n:'Innenkabine Gross',w:2,d:2,b:4,m2:30,pf:.86,x:'Doppelbett und zwei Oberbetten'},
i3:{c:'i',n:'Innenkabine barrierefrei',w:2,d:2,b:2,m2:30,pf:1.08,x:'Breite Türen, stufenlose Dusche'},
o1:{c:'o',n:'Aussenkabine Classic',w:1,d:2,b:2,m2:16,pf:1,win:1,x:'Doppelbett, Fenster'},
o2:{c:'o',n:'Aussenkabine Panorama',w:2,d:2,b:2,m2:31,pf:1.35,win:1,x:'Sofaecke, raumhohes Fenster'},
b1:{c:'b',n:'Balkonkabine Kompakt',w:1,d:2,b:2,m2:13,bal:4,pf:.92,win:1,x:'Doppelbett, kleiner Balkon'},
b2:{c:'b',n:'Balkonkabine Komfort',w:1,d:3,b:2,m2:20,bal:5,pf:1.04,win:1,x:'Doppelbett, Sofa, Balkon'},
b3:{c:'b',n:'Balkonkabine Panorama',w:2,d:3,b:3,m2:41,bal:10,pf:1.28,win:1,x:'Doppelt breiter Balkon'},
b4:{c:'b',n:'Balkonkabine barrierefrei',w:2,d:2,b:2,m2:27,bal:9,pf:1.12,win:1,x:'Viel Platz, schwellenloser Balkon'},
f1:{c:'f',n:'Familienkabine innen',w:2,d:2,b:4,m2:31,pf:.85,x:'Elternbett und Stockbett'},
f2:{c:'f',n:'Familienkabine mit Balkon',w:2,d:3,b:5,m2:43,bal:9,pf:1.12,win:1,x:'Getrenntes Kinderzimmer, zwei Bäder'},
j1:{c:'j',n:'Junior-Suite',w:2,d:3,b:2,m2:42,bal:10,pf:1,win:1,x:'Wohnbereich, Badewanne'},
j2:{c:'j',n:'Junior-Suite Deluxe',w:3,d:3,b:3,m2:64,bal:15,pf:1.3,win:1,x:'Getrennter Wohnbereich, Ankleide'},
s1:{c:'s',n:'Suite',w:3,d:3,b:2,m2:64,bal:15,pf:1,win:1,x:'Schlafzimmer, Salon, Butler'},
s2:{c:'s',n:'Grand Suite',w:4,d:3,b:4,m2:88,bal:20,pf:1.35,win:1,x:'Zwei Schlafzimmer, Esstisch'},
p1:{c:'p',n:'Owner-Suite',w:5,d:3,b:4,m2:118,bal:26,pf:1,win:1,x:'Flügel, Whirlpool auf dem Balkon'}};
const CATK=['i','o','b','f','j','s','p'];
const CONCEPTS={budget:{n:'Budget',price:.8,food:11,crew:.35,pool:1.2,exp:42,onb:1.02,d:'Günstige Tickets, grosse Nachfrage, viele Extras kosten.'},classic:{n:'Klassisch',price:1,food:16,crew:.41,pool:1,exp:54,onb:1,d:'Das Standardprodukt der grossen Reedereien.'},premium:{n:'Premium',price:1.48,food:27,crew:.53,pool:.5,exp:66,onb:1.05,d:'Mehr Platz, besseres Essen, zahlungskräftige Gäste.'},luxus:{n:'Luxus',price:3.2,food:62,crew:.8,pool:.14,exp:80,onb:.5,d:'Alles inklusive, kleine Schiffe, sehr anspruchsvolle Gäste.'}};

// Raumtypen: Zeichen -> {Name, Gruppe, Farbe, €/m², t/m², Tiefe}
const ROOMS={
c:{n:'Gang',g:'Wege',col:'#d9d4c7',cost:700,w:.02,pass:1,tip:'Verbindet alle Räume. Jeder Raum muss an einen Gang oder offenen Bereich grenzen.'},
t:{n:'Treppenhaus & Lifte',g:'Wege',col:'#6b7a80',cost:5200,w:.18,pass:1,tip:'Muss auf allen Decks übereinander liegen. Pflicht für Fluchtwege.'},
a:{n:'Atrium / Lobby',g:'Wege',col:'#f2c879',cost:6200,w:.1,pass:1,tip:'Rezeption und Herz des Schiffs. Steigert den ersten Eindruck.'},
i:{n:'Innenkabine',g:'Kabinen',col:'#b9b4d6',cost:2600,w:.1,tip:'Keine Fenster, günstig. Überall möglich.'},
o:{n:'Aussenkabine',g:'Kabinen',col:'#8fa6dc',cost:4500,w:.1,tip:'Mit Fenster. Muss an der Aussenwand liegen.'},
b:{n:'Balkonkabine',g:'Kabinen',col:'#5f86d3',cost:5900,w:.11,tip:'Beliebteste Kategorie. Aussenwand und oberhalb des Rumpfs.'},
f:{n:'Familienkabine',g:'Kabinen',col:'#7dbbe0',cost:4600,w:.11,tip:'4 Betten.'},
j:{n:'Junior-Suite',g:'Suiten',col:'#c792c9',cost:6600,w:.12,tip:'Grössere Kabine mit Balkon, Aussenwand nötig.'},
s:{n:'Suite',g:'Suiten',col:'#ab62b0',cost:8600,w:.13,tip:'Aussenwand nötig. Profitiert vom Suitenbereich.'},
p:{n:'Owner-Suite',g:'Suiten',col:'#7c3685',cost:12500,w:.14,tip:'Teuerste Suite des Schiffs. Aussenwand nötig.'},
L:{n:'Suiten-Lounge',g:'Suiten',col:'#e0b1dc',cost:6800,w:.1,pass:1,tip:'Exklusiver Bereich nur für Suitengäste.'},
R:{n:'Suiten-Restaurant',g:'Suiten',col:'#d488bd',cost:7200,w:.13,tip:'Eigenes Restaurant für Suitengäste.'},
D:{n:'Privates Suiten-Sonnendeck',g:'Suiten',col:'#f0cfe6',cost:3900,w:.25,open:1,pass:1,tip:'Unter freiem Himmel, mit eigenem Pool.'},
m:{n:'Hauptrestaurant',g:'Essen',col:'#e58a62',cost:4300,w:.12,tip:'Zwei Sitzungen pro Abend.'},
u:{n:'Buffetrestaurant',g:'Essen',col:'#eea884',cost:4100,w:.13,tip:'Laut, aber unverzichtbar für Frühstück und Mittag.'},
r:{n:'Spezialitätenrestaurant',g:'Essen',col:'#cc5a3d',cost:6200,w:.13,tip:'Gegen Aufpreis. Bringt Bordumsatz.'},
y:{n:'Café',g:'Essen',col:'#f3c6a8',cost:4600,w:.1,pass:1,tip:'Kleiner Umsatzbringer.'},
k:{n:'Küche',g:'Essen',col:'#b8735a',cost:6400,w:.35,tip:'Mindestens ein Drittel der Restaurantfläche, möglichst direkt daneben.'},
q:{n:'Bar / Lounge',g:'Unterhaltung',col:'#7fc2a5',cost:4700,w:.1,pass:1,tip:'Guter Bordumsatz.'},
n:{n:'Nachtclub',g:'Unterhaltung',col:'#3e8f70',cost:5200,w:.12,tip:'Sehr laut. Nicht neben Kabinen legen.'},
h:{n:'Theater',g:'Unterhaltung',col:'#2f7a7a',cost:6900,w:.14,tip:'Am besten vorne, über zwei Decks. Laut am Abend.'},
z:{n:'Casino',g:'Unterhaltung',col:'#57a88a',cost:5600,w:.11,pass:1,tip:'Viel Umsatz, vor allem auf hoher See.'},
x:{n:'Shops',g:'Unterhaltung',col:'#a5d6bf',cost:4300,w:.09,pass:1,tip:'Öffnen nur auf See.'},
K:{n:'Kinderclub',g:'Unterhaltung',col:'#ffd35c',cost:3900,w:.09,tip:'Wichtig für Familien.'},
w:{n:'Spa',g:'Wellness',col:'#8ed1cf',cost:6900,w:.18,tip:'Hohe Margen.'},
e:{n:'Fitness',g:'Wellness',col:'#b5e0df',cost:3300,w:.12,tip:'Gehört heute auf jedes Schiff.'},
H:{n:'Hallenbad',g:'Wellness',col:'#59b7d6',cost:7600,w:1.0,tip:'Für nordische Routen und den Winter.'},
P:{n:'Pool',g:'Deck',col:'#35b4e0',cost:5600,w:1.25,open:1,tip:'Unter freiem Himmel. Wasser ist schwer, weit oben leidet die Stabilität.'},
S:{n:'Sonnendeck',g:'Deck',col:'#f7e3a8',cost:900,w:.04,open:1,pass:1,tip:'Liegestühle unter freiem Himmel.'},
W:{n:'Wasserpark',g:'Deck',col:'#12a0c9',cost:9500,w:.75,open:1,tip:'Familienmagnet, laut und schwer.'},
V:{n:'Sportdeck',g:'Deck',col:'#f08c4a',cost:2700,w:.12,open:1,pass:1,tip:'Basketball, Klettern, Minigolf.'},
G:{n:'Park / Garten',g:'Deck',col:'#79b451',cost:4200,w:.7,open:1,pass:1,tip:'Grünfläche mit echten Pflanzen, auch als offener Innenhof.'},
O:{n:'Aussenpromenade',g:'Deck',col:'#e9cf9b',cost:1100,w:.05,pass:1,tip:'Rundgang an der frischen Luft, am Rand des Schiffs.'},
N:{n:'Rettungsboot',g:'Technik & Crew',col:'#ff5a1f',cost:4800,w:.35,tip:'Vier Felder nebeneinander ergeben ein Boot mit 150 Plätzen. Muss an der Aussenwand liegen.'},
C:{n:'Crewkabinen',g:'Technik & Crew',col:'#c9c1a9',cost:2100,w:.1,tip:'Unterkünfte für die Besatzung.'},
T:{n:'Maschine & Technik',g:'Technik & Crew',col:'#8a8f91',cost:2600,w:1.0,tip:'Maschinenraum, gehört ganz nach unten. Laut.'},
F:{n:'Lager & Kühlräume',g:'Technik & Crew',col:'#aeb0a3',cost:1300,w:.4,tip:'Proviant für die Reise.'},
B:{n:'Kommandobrücke',g:'Technik & Crew',col:'#2b3f46',cost:15000,w:.15,tip:'Vorne und weit oben, über die ganze Breite.'},
M:{n:'Bordspital',g:'Technik & Crew',col:'#f27d7d',cost:6200,w:.12,tip:'Pflicht: rund 20 m² pro 1000 Gäste.'},
I:{n:'IT- & Satellitenzentrale',g:'Service',col:'#7f8fd0',cost:9500,w:.15,tip:'Nötig für Internet an Bord. Je mehr Fläche, desto mehr Gäste können gleichzeitig online sein.'},
E:{n:'Gästeservice & Ausflugsschalter',g:'Service',col:'#e6b7a0',cost:5200,w:.1,pass:1,tip:'Verkauft Landausflüge und Pakete. Ohne Schalter buchen deutlich weniger Gäste dazu.'},
Q:{n:'Fotostudio & Galerie',g:'Service',col:'#c9a7c7',cost:4600,w:.1,pass:1,tip:'Nötig für das Fotopaket.'},
A:{n:'Spielhalle',g:'Unterhaltung',col:'#f0a53a',cost:5200,w:.1,tip:'Automaten und Simulatoren, beliebt bei Familien.'},
U:{n:'Freiluftkino',g:'Deck',col:'#8c7bb8',cost:5200,w:.12,open:1,pass:1,tip:'Grosse Leinwand am Pool, Programm am Abend.'},
Z:{n:'Treibstofftank',g:'Technik & Crew',col:'#6f5a48',cost:900,w:.75,tip:'Ein Feld fasst rund 24 m³. Bestimmt die Reichweite. Gehört nach unten.'},
J:{n:'Wassertank & Entsalzung',g:'Technik & Crew',col:'#6fa9c4',cost:1900,w:1.0,tip:'Ein Feld speichert 20 m³ Trinkwasser und erzeugt auf See bis zu 14 m³ pro Tag.'},
Y:{n:'Wäscherei & Service',g:'Technik & Crew',col:'#bdb9b0',cost:2600,w:.2,tip:'Ohne Wäscherei leidet der Service.'}};
const NOISY={A:1.5,U:1.5,n:3,h:2,T:2.5,W:2.5,u:1,K:1.2,V:1.5,z:.6,k:.8};

const YARDS=[{id:'pap',n:'Werft Papenburg (Ems)',loa:348,beam:48,q:1.06,price:1.07,wait:20,speed:1,d:'Schiffe müssen durch die Ems: höchstens 348 m Länge und 48 m Breite.'},{id:'tku',n:'Werft Turku (Finnland)',loa:370,beam:56,q:1.05,price:1.04,wait:26,speed:1.02,d:'Spezialist für die grössten Schiffe der Welt.'},{id:'mon',n:'Werft Monfalcone (Italien)',loa:345,beam:50,q:1.02,price:.99,wait:22,speed:1,d:'Grosser Werftverbund mit viel Erfahrung.'},{id:'naz',n:'Werft Saint-Nazaire (Frankreich)',loa:370,beam:56,q:1.04,price:1.02,wait:24,speed:.98,d:'Baut auch Schiffe der Megaklasse.'},{id:'rau',n:'Werft Rauma (Finnland)',loa:260,beam:34,q:1,price:.96,wait:10,speed:1.05,d:'Kleinere Werft mit kurzer Wartezeit.'},{id:'sha',n:'Werft Schanghai (China)',loa:340,beam:42,q:.94,price:.84,wait:14,speed:1.12,d:'Günstig, aber etwas geringere Bauqualität.'}];

const CHANNELS={tv:{n:'TV-Spots',cost:210000,pow:1.0,d:'Breite Wirkung, teuer. Stark im Januar bis März.'},online:{n:'Suchmaschinen & Social Media',cost:60000,pow:.42,d:'Günstig und schnell wirksam.'},agent:{n:'Reisebüro-Partnerschaften',cost:85000,pow:.36,conv:.07,d:'Reisebüros empfehlen dich aktiv. Erhöht auch die Abschlussquote.'},print:{n:'Plakate & Magazine',cost:70000,pow:.34,d:'Stark bei Klassik- und Premiumgästen.'},influ:{n:'Reise-Influencer',cost:45000,pow:.3,d:'Wirkt gut, wenn deine Schiffe beeindrucken. Mit schwachen Schiffen fast nutzlos.'},messe:{n:'Reisemessen & Vorträge',cost:30000,pow:.2,conv:.03,d:'Wenig Reichweite, gute Abschlüsse.'}};
const PROMOS={none:{n:'Keine Aktion'},early:{n:'Frühbucher-Rabatt (−10 % über 180 Tage)',d:'Füllt Schiffe früh und bringt Anzahlungen.'},drinks:{n:'Getränkepaket inklusive',d:'+14 % Nachfrage, weniger Bordumsatz.'},kids:{n:'Kinder reisen gratis',d:'+20 % Nachfrage im Juli, August und Dezember, kleinerer Durchschnittspreis.'},last:{n:'Last-Minute-Angebote (−25 % unter 45 Tagen)',d:'Füllt leere Kabinen, drückt langfristig das Preisimage.'}};
const RIVALS=[['Aurelia Crociere',9,31000,62],['Nordstern Linie',7,16500,68],['Blue Meridian',14,52000,64],['Regatta Royale',5,4200,82],['Sol y Mar Cruceros',4,9800,55],['Albion & Orient',6,17800,66],['Hellas Island Lines',3,3600,52]];
const SHIPNAMES=['Aurora Borealis','Stella Marina','Adriatica','Ocean Serenade','Belvedere','Magnolia','Sea Majesty','Corallo','Nordlicht','Lady Beatrice','Bella Vista','Astoria Star','Perla del Sur','Queen Ingrid','Meridiana','Silver Tern','Costa Brava Star','Odyssee','Tramontana','Albatros II','Kristina','Golden Compass','Azzurra','Saga Mermaid','Vega','Calypso Dream','Thalassa','Monarch of Kiel'];

// ===== Verpflegung, Shows, Extras, Terminals =====
const COUNTRY_P={ES:.92,PT:.9,IT:.97,GR:.9,TR:.78,HR:.92,ME:.82,AL:.75,SI:.95,FR:1.08,MC:1.4,MT:1,CY:.97,EG:.72,TN:.7,MA:.72,BG:.75,RO:.78,GI:1.02,BE:1.06,NL:1.04,DE:1.02,DK:1.24,SE:1.16,FI:1.14,EE:.96,LV:.92,LT:.9,PL:.84,NO:1.38,IS:1.55,FO:1.45,GB:1.1,IE:1.14,GG:1.25};
const STO={frisch:{n:'Obst, Gemüse & Milch',sh:.24,sp:.06},fleisch:{n:'Fleisch & Fisch',sh:.38,sp:.012},trocken:{n:'Trockenwaren & Backen',sh:.14,sp:.001},getr:{n:'Getränke',sh:.24,sp:0}};
// Gang, Name, Kosten pro Gast, Güte 1-10, Art
const DISH=[['v','Tomatensuppe mit Basilikum',.5,4,'veg'],['v','Caesar Salad',.7,5,'veg'],['v','Bruschetta',.6,5,'veg'],['v','Vitello tonnato',1.5,7,'fleisch'],['v','Krabbencocktail',1.8,7,'fisch'],['v','Rindercarpaccio',1.9,8,'fleisch'],['v','Gebeizter Lachs mit Dill',1.7,8,'fisch'],['v','Jakobsmuscheln auf Erbsenpüree',3.4,9,'fisch'],['v','Hummerbisque',3.6,10,'fisch'],
['h','Spaghetti Bolognese',1.3,4,'fleisch'],['h','Gemüselasagne',1.4,5,'veg'],['h','Hähnchenbrust mit Reis',1.8,5,'fleisch'],['h','Wiener Schnitzel',2.4,6,'fleisch'],['h','Pilzrisotto',1.9,7,'veg'],['h','Wolfsbarsch vom Grill',3.6,8,'fisch'],['h','Lammkarree mit Rosmarin',4.4,8,'fleisch'],['h','Auberginen-Moussaka',1.9,7,'veg'],['h','Rinderfilet mit Pfeffersauce',5.6,9,'fleisch'],['h','Steinbutt mit Beurre blanc',6.2,10,'fisch'],['h','Halber Hummer Thermidor',8.8,10,'fisch'],['h','Trüffel-Tagliolini',5.2,10,'veg'],
['d','Fruchtsalat',.5,4,'veg'],['d','Glace mit heissen Beeren',.7,6,'veg'],['d','Tiramisu',.8,7,'veg'],['d','Schokoladenkuchen mit flüssigem Kern',1.1,8,'veg'],['d','Crème brûlée',1.1,8,'veg'],['d','Käseauswahl',2.1,8,'veg'],['d','Dessertvariation des Pâtissiers',2.6,10,'veg']];
const BUFF={einfach:{n:'Einfaches Buffet',c:6.2,q:36,d:'Frühstück, Salate, zwei warme Gerichte.'},inter:{n:'Internationales Buffet',c:9.4,q:56,d:'Täglich wechselnde Länderküchen, Pizza und Grill.'},live:{n:'Buffet mit Live-Stationen',c:14.8,q:74,d:'Pasta, Wok und Grill werden vor den Gästen zubereitet.'},gourmet:{n:'Gourmet-Markthalle',c:27,q:92,d:'Meeresfrüchte, Sushi, Patisserie, beste Zutaten.'}};
const MENU0=()=>[{id:1,n:'Spar-Menü',b:'einfach',d:[0,1,9,10,11,21,22]},{id:2,n:'Klassisches Menü',b:'inter',d:[1,2,3,11,12,13,14,22,23]},{id:3,n:'Premium-Menü',b:'live',d:[3,5,6,13,14,15,17,23,24,25]},{id:4,n:'Luxus-Menü',b:'gourmet',d:[6,7,8,17,18,19,20,25,26,27]}];
const MEXP={budget:38,classic:56,premium:74,luxus:92},SEXP={budget:34,classic:48,premium:58,luxus:60},NEXP={budget:20,classic:35,premium:55,luxus:75};
// Künstler: Ort th = Theater, lo = Bar/Lounge/Club
const ACTS={pianist:{n:'Barpianist',o:'lo',q:48,c:2600,d:'Ruhige Musik für die Lounge.'},dj:{n:'DJ',o:'lo',q:52,c:3200,d:'Tanzen bis spät, am besten im Nachtclub.'},band:{n:'Live-Band (5 Personen)',o:'lo',q:68,c:9800,d:'Rock, Pop und Schlager.'},quiz:{n:'Quiz- und Spielabend',o:'lo',q:42,c:1400,d:'Moderiert vom Entertainment-Team.'},jazz:{n:'Jazz-Trio',o:'lo',q:64,c:7200,d:'Passt zu Premium- und Luxusgästen.'},film:{n:'Filmabend',o:'th',q:34,c:1200,d:'Günstige Füllung für ruhige Abende.'},comedy:{n:'Stand-up-Comedian',o:'th',q:60,c:8400,d:'Je nach Sprache der Gäste.'},magier:{n:'Zauberkünstler',o:'th',q:66,c:11500,d:'Beliebt bei Familien.'},akro:{n:'Akrobatik-Ensemble (12)',o:'th',q:80,c:29000,d:'Braucht ein grosses Theater ab 400 m².',m:400},musical:{n:'Musical-Ensemble (24)',o:'th',q:90,c:54000,d:'Das Aushängeschild. Theater ab 600 m².',m:600},klassik:{n:'Klassik-Quartett',o:'th',q:70,c:12500,d:'Für anspruchsvolles Publikum.'},star:{n:'Bekannter Gaststar',o:'th',q:97,c:92000,d:'Macht auch Werbung für die Reederei.'}};
const SHOWPK={aus:{n:'Selber planen',a:[]},klein:{n:'Kleines Programm',a:['film','quiz','dj','pianist']},gut:{n:'Gutes Programm',a:['comedy','magier','band','dj','film']},top:{n:'Grosses Programm',a:['musical','akro','magier','band','jazz','dj']}};
const NETS=[{n:'Kein Internet',q:0,i:0,m:0,d:'Gäste und Crew sind offline.'},{n:'Satellit Basis',q:26,i:180000,m:14000,d:'Reicht für Nachrichten, langsam.'},{n:'Satellit Plus',q:46,i:420000,m:34000,d:'Surfen und soziale Medien.'},{n:'Satellitennetz in tiefer Umlaufbahn',q:78,i:900000,m:62000,d:'Schnell genug für Videoanrufe.'},{n:'Tiefe Umlaufbahn doppelt, WLAN 7',q:96,i:1900000,m:118000,d:'Streaming für alle, auch auf See.'}];
const PK=[['net1','Internet: Nachrichten',9,.34,1,'I','net'],['net2','Internet: Streaming-Paket',26,.2,3,'I','net3'],['drink','Getränkepaket Softdrinks',14,.22,4,'q',''],['drink2','Getränkepaket Premium',48,.17,19,'q',''],['spez','Spezialitäten-Pass (3 Abende)',12,.16,6,'r',''],['spa','Spa-Pass',18,.1,4,'w',''],['foto','Fotopaket',7,.14,1.5,'Q',''],['ausfl','Ausflugspaket',24,.2,13,'E',''],['kids','Kinderbetreuung am Abend',8,.07,3,'K',''],['prio','Priority: früher an Bord, reservierte Liege',9,.1,1,'E',''],['room','Zimmerservice rund um die Uhr',5,.13,2.5,'k',''],['game','Spielhallen-Karte',6,.08,.6,'A','']].map(a=>({id:a[0],n:a[1],p:a[2],t:a[3],c:a[4],r:a[5],x:a[6]}));
const PK0=()=>Object.fromEntries(PK.map(p=>[p.id,{on:!['net2','prio','game'].includes(p.id),p:p.p}]));
const TERMS={S:{n:'Kleines Terminal',cap:1500,cost:32e6,mon:165000,staff:45,sea:420000,t:240},M:{n:'Mittleres Terminal',cap:3500,cost:78e6,mon:370000,staff:110,sea:880000,t:330},L:{n:'Grosses Terminal',cap:6800,cost:165e6,mon:690000,staff:220,sea:1560000,t:450}};
