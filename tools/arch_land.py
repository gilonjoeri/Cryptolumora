import os
os.chdir('/home/claude/cryptobaken/docs/assets')
def edit(p, pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:80]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
def add_after_month(s, mid, item):
    i=s.index(f'id: "{mid}"'); j=s.index("\n      ] }", i)
    return s[:j]+",\n"+item+s[j:]
TA='{ naam: "Test-Aankoop – Crypto-fiscaliteit 2026", url: "https://www.test-aankoop.be/invest/beleggen/crypto/artikels/2025/12/crypto-fiscaliteit-meerwaardebelasting-gegevensuitwisseling-2026-belgie" }'
CTJ_NL='{ naam: "CryptoTicker – archief januari 2026", url: "https://cryptoticker.io/en/crypto-news/archiv/2026/01/" }'
MT='{ naam: "Meilleurtaux – Flat tax à 31,4 %", url: "https://placement.meilleurtaux.com/placement-financier/actualites/2026-avril/flat-tax-a-31-4-ce-qui-change-depuis-janvier-2026.html" }'
EY='{ naam: "EY – Box 3-wetsvoorstel aangenomen door Tweede Kamer", url: "https://www.ey.com/nl_nl/technical/tax/tax-updates/box-3-wetsvoorstel-aangenomen-door-tweede-kamer" }'
EK='{ naam: "Eerste Kamer – Wet werkelijk rendement box 3 (36.748)", url: "https://www.eerstekamer.nl/wetsvoorstel/36748_wet_werkelijk_rendement_box" }'
CMS='{ naam: "CMS – Loi fraudes et crypto-actifs", url: "https://cms.law/fr/fra/legal-updates/loi-fraudes-plusieurs-mesures-concernent-les-crypto-actifs" }'
JDC='{ naam: "Journal du Coin – Saisie de cryptos sur les plateformes", url: "https://journalducoin.com/actualites/fisc-saisie-cryptos-plateforme-satd-loi-fraudes/" }'
BDE='{ naam: "Banco de España – Nota sobre el cierre del registro", url: "https://www.bde.es/f/webbde/SGE/regis/ficheros/Nota_sobre_el_cierre_de_este_registro.pdf" }'
OC='{ naam: "Osborne Clarke – Finaliza el periodo transitorio MiCAR", url: "https://www.osborneclarke.com/es/insights/finaliza-el-periodo-transitorio-micar-para-los-proveedores-de-servicios-de-criptoactivos" }'
TX='{ naam: "Taxence – Eerste Kamer stemt in met nieuw box 3-stelsel", url: "https://www.taxence.nl/nieuws/eerste-kamer-stemt-in-met-nieuw-box-3-stelsel/" }'
PWC='{ naam: "PwC – Senate passes WWR: new box 3 system from 2029", url: "https://www.pwc.nl/en/insights-and-publications/tax-news/income/senate-passes-wwr--new-box-3-system-from-2029.html" }'

edit('archive-nl.js',[
('''        { cat: "Veiligheid", titel: "Datalek bij verzendpartner van Trezor groeit"''', f'''        {{ cat: "Regelgeving", land: "NL", titel: "Eerste Kamer keurt nieuwe box 3 goed", tekst: "Op 15 december keurde de Eerste Kamer het nieuwe box 3-stelsel goed. Vanaf 2029 wordt crypto in je eigen wallet elk jaar belast op de waardeverandering, ook als je niets verkoopt.", bronnen: [{TX}, {PWC}] }},
        {{ cat: "Veiligheid", titel: "Datalek bij verzendpartner van Trezor groeit"'''),
('''      titel: "België keurt de meerwaardebelasting goed, bitcoin herstelt",
      kort: "In België keurde de Kamer op 2 april de meerwaardebelasting goed, met terugwerkende kracht tot 1 januari. Bitcoin beleefde met zo'n 13% winst zijn beste maand in een jaar.",''',
 '''      titel: "Bitcoin beleeft zijn beste maand in een jaar",
      kort: "Bitcoin won zo'n 13% en beleefde zijn beste maand in een jaar, gesteund door nieuwe ETF-instroom en grote aankopen door Strategy.",'''),
('''        { cat: "Regelgeving", titel: "10% belasting op cryptowinst", tekst: "De wet belast''','''        { cat: "Regelgeving", land: "BE", titel: "België keurt 10% belasting op cryptowinst goed", tekst: "Op 2 april keurde de Kamer de meerwaardebelasting goed, met terugwerkende kracht tot 1 januari. De wet belast'''),
("In België startte de meerwaardebelasting.","In de EU gingen de DAC8-regels van start."),
(f'''        {{ cat: "Regelgeving", titel: "Meerwaardebelasting en DAC8 gaan van start", tekst: "Sinds 1 januari geldt in België de meerwaardebelasting van 10%, ook voor crypto. Tegelijk startte de Europese DAC8-regeling, waardoor platformen klantgegevens doorgeven aan de fiscus.", bronnen: [{TA}, {CTJ_NL}] }},''',
 f'''        {{ cat: "Regelgeving", titel: "Europese DAC8-regels gaan van start", tekst: "Sinds 1 januari geven cryptoplatformen in de EU gegevens over hun klanten en transacties door aan de belastingdienst. Anoniem handelen bij een Europees platform is daarmee voorbij.", bronnen: [{CTJ_NL}] }},
        {{ cat: "Regelgeving", land: "BE", titel: "België: meerwaardebelasting van 10% van kracht", tekst: "Sinds 1 januari geldt in België een belasting van 10% op gerealiseerde meerwaarden op financiële activa, ook op crypto, boven een jaarlijkse vrijstelling.", bronnen: [{TA}] }},
        {{ cat: "Regelgeving", land: "FR", titel: "Frankrijk: flat tax stijgt naar 31,4%", tekst: "Door een hogere sociale bijdrage (CSG) stijgt de Franse flat tax op meerwaarden, ook op crypto, sinds 1 januari van 30% naar 31,4%.", bronnen: [{MT}] }},'''),
])
s=open('archive-nl.js',encoding='utf-8').read()
s=add_after_month(s,"2026-02",f'        {{ cat: "Regelgeving", land: "NL", titel: "Tweede Kamer stemt voor nieuw box 3-stelsel", tekst: "Op 12 februari nam de Tweede Kamer de Wet werkelijk rendement box 3 aan. Het nieuwe stelsel belast het werkelijke rendement, ook ongerealiseerde winst op crypto. De Eerste Kamer moest nog stemmen.", bronnen: [{EY}, {EK}] }}')
s=add_after_month(s,"2026-06",f'        {{ cat: "Regelgeving", land: "FR", titel: "Frankrijk: fiscus mag crypto bij platformen in beslag nemen", tekst: "De Franse wet tegen sociale en fiscale fraude van 25 juni laat de belastingdienst crypto bij een platform in beslag nemen en laten verkopen om een belastingschuld te innen. De wet regelt ook de belasting op NFT\'s.", bronnen: [{CMS}, {JDC}] }}')
s=add_after_month(s,"2026-07",f'        {{ cat: "Regelgeving", land: "ES", titel: "Spanje: alleen nog platformen met MiCA-vergunning", tekst: "Spanje paste de volle overgangsperiode van 18 maanden toe. Sinds 1 juli mogen alleen aanbieders met een vergunning van de CNMV of een andere Europese toezichthouder nog cryptodiensten aanbieden, en de Banco de España sloot zijn oude register.", bronnen: [{BDE}, {OC}] }}')
open('archive-nl.js','w',encoding='utf-8').write(s)

TA_EN='{ naam: "Test-Aankoop – Crypto taxes 2026 (in Dutch)", url: "https://www.test-aankoop.be/invest/beleggen/crypto/artikels/2025/12/crypto-fiscaliteit-meerwaardebelasting-gegevensuitwisseling-2026-belgie" }'
CTJ_EN='{ naam: "CryptoTicker – January 2026 archive", url: "https://cryptoticker.io/en/crypto-news/archiv/2026/01/" }'
s=open('archive-en.js',encoding='utf-8').read().replace("/* Lowlands Crypto —","/* CryptoLumora —")
open('archive-en.js','w',encoding='utf-8').write(s)
edit('archive-en.js',[
('''        { cat: "Veiligheid", titel: "Data leak at Trezor's shipping partner grows"''', f'''        {{ cat: "Regelgeving", land: "NL", titel: "Dutch Senate approves new box 3", tekst: "On 15 December the Dutch Senate approved the new box 3 system. From 2029 crypto in your own wallet will be taxed every year on its change in value, even if you sell nothing.", bronnen: [{TX.replace("Eerste Kamer stemt in met nieuw box 3-stelsel","Senate approves new box 3 system (in Dutch)")}, {PWC}] }},
        {{ cat: "Veiligheid", titel: "Data leak at Trezor's shipping partner grows"'''),
('''      titel: "Belgium passes its capital gains tax, bitcoin recovers",
      kort: "On 2 April the Belgian parliament passed the capital gains tax, backdated to 1 January. Bitcoin had its best month in a year, gaining about 13%.",''',
 '''      titel: "Bitcoin's best month in a year",
      kort: "Bitcoin gained about 13%, its best month in a year, supported by new ETF inflows and large purchases by Strategy.",'''),
('''        { cat: "Regelgeving", titel: "10% tax on crypto profits", tekst: "The law taxes''','''        { cat: "Regelgeving", land: "BE", titel: "Belgium passes a 10% tax on crypto profits", tekst: "On 2 April the Belgian parliament passed the capital gains tax, backdated to 1 January. The law taxes'''),
("In Belgium the capital gains tax took effect.","In the EU the DAC8 rules took effect."),
(f'''        {{ cat: "Regelgeving", titel: "Capital gains tax and DAC8 begin", tekst: "Since 1 January Belgium has applied a 10% capital gains tax, crypto included. At the same time the EU's DAC8 rules started, under which platforms share customer data with tax authorities.", bronnen: [{TA_EN}, {CTJ_EN}] }},''',
 f'''        {{ cat: "Regelgeving", titel: "EU DAC8 rules begin", tekst: "Since 1 January crypto platforms in the EU pass data about their customers and transactions to tax authorities. Anonymous trading on a European platform is over.", bronnen: [{CTJ_EN}] }},
        {{ cat: "Regelgeving", land: "BE", titel: "Belgium: 10% capital gains tax takes effect", tekst: "Since 1 January Belgium has taxed realised capital gains on financial assets at 10%, crypto included, above a yearly exemption.", bronnen: [{TA_EN}] }},
        {{ cat: "Regelgeving", land: "FR", titel: "France: flat tax rises to 31.4%", tekst: "Because of a higher social contribution (CSG), the French flat tax on capital gains, crypto included, rose from 30% to 31.4% on 1 January.", bronnen: [{MT.replace("Flat tax à 31,4 %","Flat tax at 31.4% (in French)")}] }},'''),
])
s=open('archive-en.js',encoding='utf-8').read()
s=add_after_month(s,"2026-02",f'        {{ cat: "Regelgeving", land: "NL", titel: "Dutch lower house votes for new box 3 system", tekst: "On 12 February the Dutch House of Representatives passed the Actual Return in Box 3 Act. The new system taxes actual returns, including unrealised gains on crypto. The Senate still had to vote.", bronnen: [{EY.replace("Box 3-wetsvoorstel aangenomen door Tweede Kamer","Box 3 bill passed by the lower house (in Dutch)")}, {EK.replace("Eerste Kamer – Wet werkelijk rendement box 3 (36.748)","Dutch Senate – box 3 bill 36.748 (in Dutch)")}] }}')
s=add_after_month(s,"2026-06",f'        {{ cat: "Regelgeving", land: "FR", titel: "France: tax office may seize crypto held on platforms", tekst: "France\'s law against social and tax fraud of 25 June lets the tax office seize crypto held by a platform and have it sold to collect a tax debt. The law also sets out how NFTs are taxed.", bronnen: [{CMS}, {JDC}] }}')
s=add_after_month(s,"2026-07",f'        {{ cat: "Regelgeving", land: "ES", titel: "Spain: only platforms with a MiCA licence", tekst: "Spain used the full 18-month transition period. Since 1 July only providers authorised by the CNMV or another EU supervisor may offer crypto services, and the Bank of Spain closed its old register.", bronnen: [{BDE}, {OC}] }}')
open('archive-en.js','w',encoding='utf-8').write(s)
