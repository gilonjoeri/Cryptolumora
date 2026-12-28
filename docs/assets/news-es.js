/* CryptoLumora — resúmenes semanales (español). La semana más reciente primero. Se actualiza cada semana.
   Cada noticia: nuestro propio resumen en español + fuentes. Sin consejos de compra o venta.
   El campo "cat" conserva la clave neerlandesa (Markt, Macro, Regelgeving, Veiligheid, Technologie, Bedrijven); la web la traduce.
   El campo "land" (BE, NL, FR, ES) limita una noticia a los lectores de ese país. */
window.CB_NIEUWS = [
  {
    week: 52, jaar: 2026, periode: "21–27 de diciembre de 2026", gepubliceerd: "28 de diciembre de 2026",
    titel: "El bitcoin vuelve hacia los 50.000 $, las cuentas de Binance cierran y Coinbase pierde dinero de la empresa",
    kort: "El bitcoin subió cerca de un 6 % esta semana y cotizó por encima de 50.000 $ durante tres días, mientras que el ether ganó alrededor de un 2,4 %. El sentimiento se mantuvo en miedo extremo. Las cuentas de Binance en Francia, España, Italia y Polonia cierran el 31 de diciembre, y un fallo en Coinbase permitió a un atacante llevarse dinero de la empresa, aunque los fondos de los clientes no se vieron afectados según la plataforma.",
    cijfers: [
      { label: "Bitcoin", waarde: "≈ 49.300 $", sub: "27 dic. · +6,1 % esta semana" },
      { label: "Ether", waarde: "≈ 1.579 $", sub: "27 dic. · +2,4 % esta semana" },
      { label: "Tipo de depósito del BCE", waarde: "2,75 %", sub: "desde el 23 de diciembre" },
      { label: "Sentimiento", waarde: "16 · miedo extremo", sub: "índice Fear & Greed, 27 dic." }
    ],
    items: [
      {
        cat: "Markt",
        titel: "El bitcoin gana un 6 % y toca los 50.000 $ tres días seguidos",
        tekst: "El bitcoin cayó a unos 44.468 $ el lunes, saltó el martes y subió más el jueves, cuando los ETF estadounidenses de bitcoin al contado captaron 281,7 millones de dólares en una sesión reducida, su mayor entrada desde el 8 de diciembre. El viernes el precio llegó a unos 50.705 $, por encima de 50.000 $ por primera vez desde el 10 de diciembre, y también cotizó por encima de ese nivel el sábado y el domingo, para cerrar la semana en unos 49.282 $, un 6,1 % más. El ether subió cerca de un 2,4 % hasta unos 1.579 $, y los ETF de ether añadieron 36,4 millones de dólares el jueves. En las cuatro sesiones, los ETF de bitcoin solo ganaron 7,6 millones de dólares netos, y diciembre sigue con unos 1.700 millones de dólares de salidas.",
        waarom: "Una subida del 6 % con el sentimiento en miedo extremo (16 en el índice Fear & Greed) muestra lo rápido que pueden girar los precios y el ánimo. Quien compró cerca del máximo de 2025 sigue con pérdidas fuertes: invierte solo dinero que de verdad puedas permitirte perder.",
        bronnen: [
          { naam: "ByStock – Crypto weekly report, week 52", url: "https://bystock.fun/report/2026-w52" },
          { naam: "CryptoWatchDesk – Bitcoin ETFs draw $281.7M on Christmas Eve", url: "https://cryptowatchdesk.com/news/etf-desk-dec-24-bitcoin-etfs-281-7-million-christmas-eve-inflow-erases-weekly-outflows-ether-36-4-million" }
        ]
      },
      {
        cat: "Macro",
        titel: "Los tipos más altos del BCE entran en vigor y la Fed sigue aún más alta",
        tekst: "La tercera subida de tipos del Banco Central Europeo en 2026 entró en vigor el 23 de diciembre: el tipo de depósito pasó del 2,50 % al 2,75 %. El BCE señala el choque energético que mantiene alta la inflación; en noviembre la inflación de la zona euro fue del 3,7 %. En Estados Unidos, la horquilla objetivo de la Reserva Federal es del 4,00 % al 4,25 % desde el 10 de diciembre. La Fed decide de nuevo el 26–27 de enero y el BCE el 4 de febrero.",
        waarom: "Los tipos más altos hacen más atractivas las cuentas de ahorro y los bonos y encarecen los préstamos, lo que a menudo retira dinero de activos de riesgo como las cripto. Es una de las razones por las que la recuperación sigue siendo frágil.",
        bronnen: [
          { naam: "InfoDaily – ECB and Fed raise rates in December", url: "https://www.infodaily.net/business/ecb-fed-bank-of-england-rates-december-2026" },
          { naam: "The Bleecker Journal – Interest rates are rising again", url: "https://thebleeckerjournal.com/story/fed-ecb-interest-rates-2026" }
        ]
      },
      {
        cat: "Regelgeving",
        titel: "El registro MiCA llega a unas 437 empresas; Bitget EU obtiene licencia en Austria",
        tekst: "El fichero del registro de la ESMA del 22 de diciembre cuenta 437 empresas cripto autorizadas. El nuevo nombre grande es Bitget EU, autorizada por la FMA de Austria el 18 de diciembre y anunciada el 21 de diciembre para cinco servicios, con pasaporte para 29 países, aunque su web europea aún no está operativa y no se ha dado fecha de lanzamiento. KuCoin EU sigue figurando como autorizada, pese a que la FMA le prohibió operar el 7 de diciembre por sus controles de sanciones. Binance sigue sin figurar en el registro.",
        waarom: "Una licencia no es una garantía de seguridad, y el registro puede ir por detrás de la actuación de un supervisor. Antes de depositar, busca el nombre jurídico exacto de tu plataforma en el registro de la ESMA.",
        bronnen: [
          { naam: "Kivorent News – ESMA MiCA register: 437 crypto firms", url: "https://kivorent.news/stories/esma-mica-register-kucoin-bitget-banks" },
          { naam: "CryptoCodes – Bitget MiCA licence in Austria (in German)", url: "https://www.cryptocodes.eu/de/nachrichten/bitget-mica-lizenz-oesterreich-21-dezember-2026" }
        ]
      },
      {
        cat: "Regelgeving",
        titel: "Las cuentas de Binance en Francia, España, Italia y Polonia cierran el 31 de diciembre",
        tekst: "Binance sigue sin licencia MiCA, y las cuentas en Francia, España, Italia y Polonia, limitadas a retiradas desde el 1 de julio, cierran con efecto desde el 31 de diciembre. Los saldos restantes pagan desde el 29 de noviembre una comisión mensual del 0,025 % o 10 USDC, lo que sea mayor, con otro cargo después del 24 de diciembre. Las cripto que sigan ahí después del 31 de diciembre se tratan como inactivas y pueden convertirse o transferirse según las condiciones de Binance.",
        waarom: "¿Aún tienes cripto en Binance en uno de estos países? Retíralas antes del 31 de diciembre, a una plataforma autorizada o a tu propia cartera. Comprueba qué sociedad de Binance nombran tus condiciones, porque eso decide si tu cuenta cierra.",
        bronnen: [
          { naam: "BeInCrypto – Binance users in 4 EU countries", url: "https://beincrypto.com/binance-eu-accounts-close-december-31/" },
          { naam: "VarsCoin – Binance EU account closures on 31 December", url: "https://varscoin.com/en/news/binance-mica-eu-account-closure-december-2026" }
        ]
      },
      {
        cat: "Regelgeving",
        titel: "Estados Unidos cierra las reglas de las stablecoins antes de que la nueva ley entre en vigor el 18 de enero",
        tekst: "El 22 de diciembre el supervisor bancario estadounidense OCC dijo que puede suavizar, caso por caso, la regla que obliga a los emisores de stablecoins de pago a mantener un colchón de doce meses de gastos. Al día siguiente el Tesoro estadounidense publicó su regla final: los emisores de hasta 10.000 millones de dólares en stablecoins pueden seguir bajo supervisión de su estado si las normas de este son sustancialmente similares a las federales, y los emisores ya autorizados por un estado reciben un periodo de transición de hasta doce meses. La ley federal de stablecoins, la GENIUS Act, entra en vigor el 18 de enero de 2027.",
        waarom: "Las stablecoins en dólares reciben reglas más estrictas en Estados Unidos. En Europa, MiCA ya decide qué stablecoins pueden ofrecerte las plataformas, y por eso algunas monedas en dólares siguen desapareciendo de las plataformas europeas.",
        bronnen: [
          { naam: "PlainBTC – Treasury and OCC adjust US stablecoin rules", url: "https://plainbtc.com/articles/treasury-occ-genius-act-stablecoin-rules-safe-harbor-dec-2026" },
          { naam: "CoinAlertNews – OCC rethinks stablecoin buffer", url: "https://coinalertnews.com/news/2026/12/23/occ-stablecoin-buffer-treasury-rules" }
        ]
      },
      {
        cat: "Veiligheid",
        titel: "Fallo en Coinbase: se llevaron dinero de la empresa, fondos de clientes intactos",
        tekst: "El día de Navidad Coinbase confirmó que alguien explotó un fallo en su procesamiento de depósitos para llevarse parte del dinero de la propia empresa. El fallo está corregido y, según Coinbase, no hubo acceso a sus sistemas ni a sus cuentas ni impacto en los fondos de los clientes. Coinbase no dio una cifra; los analistas que siguen la cadena de bloques estiman entre 80 y 86 millones de dólares, sobre todo en USDC con algo de bitcoin envuelto. El 26 de diciembre una empresa de seguridad dijo que unos 604.000 USDC vinculados al atacante habían sido congelados en la plataforma Bybit.",
        waarom: "Incluso una plataforma grande y cotizada puede caer por un fallo de software. Espera mensajes de phishing que usen esta noticia, no compartas nunca tu frase de recuperación y valora no dejarlo todo en una sola plataforma.",
        bronnen: [
          { naam: "CoinDesk – Coinbase exploited for $80 million", url: "https://www.coindesk.com/business/2026/12/25/coinbase-exploited-for-usd80-million" },
          { naam: "DexSheet – Coinbase says bug was used to take corporate cash", url: "https://dexsheet.com/changes/2026-12-25-coinbase-deposit-bug-exploited-corporate-cash-taken/" }
        ]
      },
      {
        cat: "Veiligheid",
        titel: "La plataforma turca Paribu pierde 13,6 millones de dólares; permisos antiguos vaciados en otro sitio",
        tekst: "En la tarde del 22 de diciembre, 39 transacciones movieron unos 13,6 millones de dólares de las carteras calientes de la plataforma turca Paribu en unos doce minutos, antes de que su motor de reglas rechazara más solicitudes. Las retiradas reabrieron el 23 de diciembre, y Paribu dice que cubre la pérdida con fondos propios, con más de la mitad ya repuesta el 26 de diciembre. El 24 de diciembre la red Butter fue explotada mediante permisos antiguos de tokens en las carteras de los usuarios, con estimaciones de entre 2,8 y más de 4 millones de dólares.",
        waarom: "Las carteras calientes y los permisos olvidados siguen siendo objetivos favoritos. Revoca los permisos que ya no uses y deja solo cantidades pequeñas en las plataformas.",
        bronnen: [
          { naam: "The Onchain Diary – Paribu hack: $13.6M from hot wallets", url: "https://theonchaindiary.com/articles/paribu-hot-wallet-hack/" },
          { naam: "CryptoNews – Crypto hacks tracker 2026", url: "https://cryptonews.mobile/crypto-hacks" }
        ]
      },
      {
        cat: "Regelgeving", land: "ES",
        titel: "España: la CNMV advierte de cinco webs no autorizadas",
        tekst: "El 21 de diciembre el supervisor español CNMV publicó cinco nuevas advertencias sobre empresas no registradas ni autorizadas en España. Tres de ellas venden cripto o inteligencia artificial: una supuesta plataforma con cartera propia, paquetes de minería que prometen hasta un 2,5 % de beneficio diario y un robot de trading con IA. Ninguna puede ofrecer servicios de inversión o cripto en España.",
        waarom: "Los beneficios diarios prometidos son una señal clásica de fraude. Comprueba cualquier proveedor en el registro de la CNMV o de la ESMA antes de depositar dinero.",
        bronnen: [
          { naam: "ComprarBitcoinsLocal – CNMV puts five crypto websites on its blacklist (in Spanish)", url: "https://www.comprarbitcoinslocal.com/2026/12/22/cnmv-cinco-webs-lista-negra-cripto-diciembre/" }
        ]
      },
      {
        cat: "Regelgeving", land: "DE",
        titel: "Alemania: la BaFin advierte de 177 webs de trading con IA",
        tekst: "Desde el 22 de diciembre el supervisor alemán BaFin advierte de 177 webs casi idénticas que prometen hasta 950 € al día con trading cripto asistido por IA. Según la BaFin, los operadores ofrecen servicios bancarios y cripto sin permiso y suplantan la identidad de otras empresas. Es ya la tercera serie de advertencias en torno a la misma cifra de 950 €.",
        waarom: "Una etiqueta de IA no cambia nada sobre la necesidad de licencia. Busca la empresa en la base de datos de la BaFin y no pagues nunca dinero extra para supuestamente liberar tus beneficios.",
        bronnen: [
          { naam: "anwalt.de – BaFin warns about 177 crypto websites (in German)", url: "https://www.anwalt.de/rechtstipps/ki-trading-erfahrungen-bafin-warnt-vor-177-krypto-seiten-295286.html" }
        ]
      },
      {
        cat: "Regelgeving", land: "IT",
        titel: "Italia: la CONSOB bloquea ocho webs más, 400 este año",
        tekst: "El 23 de diciembre el supervisor italiano CONSOB ordenó bloquear ocho webs más, tres de las cuales ofrecían servicios cripto sin autorización. Eso eleva el total de 2026 a 400 webs bloqueadas, un 24 % más que las 322 de 2025; 151 de los bloqueos de este año fueron por cripto. Desde julio de 2019 la CONSOB ha hecho bloquear 1.922 webs, 275 de ellas por actividades cripto.",
        waarom: "Una web bloqueada puede seguir siendo accesible desde el extranjero, así que una web que funciona no prueba nada. Comprueba que el operador está autorizado antes de invertir.",
        bronnen: [
          { naam: "CONSOB – Press release of 23 December 2026 (in Italian)", url: "https://www.consob.it/web/area-pubblica/w/comunicato-stampa-del-23-dicembre-2026" }
        ]
      },
      {
        cat: "Regelgeving", land: "BE",
        titel: "Bélgica: cambiar cripto antes de fin de año puede contar como ganancia imponible",
        tekst: "Desde el 1 de enero de 2026 Bélgica grava las ganancias cripto realizadas al 10 % por encima de una exención anual de 10.000 € por persona, en gestión normal del patrimonio privado; las ganancias especulativas pueden tributar al 33 %. Cada cambio cuenta como venta, incluido cambiar una moneda por otra o por una stablecoin. En las cripto no se retiene nada, así que debes declarar tú mismo las ganancias de 2026 en la declaración que presentas en 2027.",
        waarom: "Cambiar a una stablecoin no evita el impuesto en Bélgica. Guarda un registro de cada operación y del valor de tus monedas el 31 de diciembre de 2025, que sirve de punto de partida para las tenencias más antiguas.",
        bronnen: [
          { naam: "CryptoTax.be – Crypto tax in Belgium: 2026 in review", url: "https://cryptotax.be/en/blog/crypto-belasting-2027-wat-verandert" },
          { naam: "Hemelaer Invest – Crypto tax in Belgium 2026", url: "https://www.hemelaer-invest.com/en/blog/crypto-tax-belgium/" }
        ]
      }
    ],
    agenda: [
      { datum: "31 dic. 2026", tekst: "Las cuentas de Binance en Francia, España, Italia y Polonia cierran. Retira antes." },
      { datum: "7 ene. 2027", tekst: "Último día para que los clientes de la UE retiren sus fondos de KuCoin Global." },
      { datum: "8 ene. 2027", tekst: "Bybit EU elimina siete pares de negociación con USDT." },
      { datum: "18 ene. 2027", tekst: "La ley estadounidense de stablecoins (GENIUS Act) entra en vigor." },
      { datum: "26–27 ene. 2027", tekst: "Decisión de tipos de la Reserva Federal estadounidense." },
      { datum: "31 ene. 2027", tekst: "MetaMask cierra su servicio de staking." },
      { datum: "4 feb. 2027", tekst: "Decisión de tipos del BCE." },
      { datum: "Primavera de 2027", land: "BE", tekst: "Primera declaración de la renta belga con el nuevo impuesto del 10 % sobre las plusvalías cripto (rentas de 2026)." },
      { datum: "31 jul 2027", land: "DE", tekst: "La oficina federal tributaria alemana recibe los primeros informes cripto DAC8, sobre 2026." }
    ]
  },
  {
    week: 51, jaar: 2026, periode: "14–20 de diciembre de 2026", gepubliceerd: "21 de diciembre de 2026",
    titel: "El bitcoin da bandazos, la UE aparta a KuCoin y el phishing va a más",
    kort: "El bitcoin osciló esta semana entre unos 43.800 $ y algo más de 47.000 $, y terminó más o menos donde empezó. El ether se recuperó con más fuerza. El BCE subió los tipos por tercera vez este año, la UE prohibió las transacciones con KuCoin Global y una serie de filtraciones de datos alimenta un phishing dirigido.",
    cijfers: [
      { label: "Bitcoin", waarde: "≈ 47.000 $", sub: "19 dic. · cerca de un 60 % por debajo del máximo de oct. 2025" },
      { label: "Ether", waarde: "≈ 1.574 $", sub: "19 dic. · salto de alrededor del 10 %" },
      { label: "Tipo de depósito del BCE", waarde: "2,75 %", sub: "desde el 23 de diciembre" },
      { label: "Sentimiento", waarde: "Miedo extremo", sub: "índice Fear & Greed en diciembre" }
    ],
    items: [
      {
        cat: "Markt",
        titel: "El bitcoin cae a 43.800 $ y vuelve a superar los 47.000 $",
        tekst: "El bitcoin empezó la semana el lunes en torno a 47.200 $, pero el martes y el miércoles bajó hasta unos 43.800 $ por el miedo a los tipos y la salida de dinero de los ETF de bitcoin. El sábado volvió a superar los 47.000 $, cuando esas salidas se detuvieron y quienes habían apostado a la baja tuvieron que cerrar sus posiciones (un «short squeeze»). Según los datos on-chain, la proporción de bitcoins en pérdidas está en su nivel más alto en once años, y JPMorgan describe el posicionamiento de los inversores como claramente bajista.",
        waarom: "Los movimientos diarios del 5 % o más siguen siendo normales. Quien compró cerca del máximo de 2025 acumula ahora fuertes pérdidas. Por eso insistimos: invierte solo dinero que de verdad puedas perder.",
        bronnen: [
          { naam: "CryptoTicker – resumen de diciembre de 2026", url: "https://cryptoticker.io/en/crypto-news/archiv/2026/12/" },
          { naam: "The Block – archivo de diciembre de 2026", url: "https://www.theblock.co/directory/archive/2026/12" }
        ]
      },
      {
        cat: "Markt",
        titel: "El ether baja de 1.400 $ y luego recupera un 10 %",
        tekst: "Ethereum cayó por debajo de 1.400 $ a principios de semana, pero el sábado saltó cerca de un 10 % hasta unos 1.574 $, su nivel más alto desde principios de diciembre. Al mismo tiempo, salen del staking más validadores de los que entran. La app de monedero MetaMask anunció que su servicio de staking termina el 31 de enero.",
        waarom: "El staking no está libre de riesgo: un servicio puede cerrar y salir puede requerir un tiempo de espera. Lee siempre las condiciones antes de bloquear tus monedas.",
        bronnen: [
          { naam: "CryptoTicker – resumen de diciembre de 2026", url: "https://cryptoticker.io/en/crypto-news/archiv/2026/12/" },
          { naam: "The Block – archivo de diciembre de 2026", url: "https://www.theblock.co/directory/archive/2026/12" }
        ]
      },
      {
        cat: "Macro",
        titel: "El BCE sube los tipos por tercera vez este año",
        tekst: "El 17 de diciembre, el Banco Central Europeo elevó su tipo de depósito del 2,50 % al 2,75 %, con efecto desde el 23 de diciembre. Señala el choque energético que mantiene alta la inflación; la inflación de la zona del euro fue del 3,7 % en noviembre. La Reserva Federal (a principios de diciembre) y el Banco de Japón (esta semana) también subieron sus tipos.",
        waarom: "Unos tipos más altos hacen más atractivos el ahorro y los bonos y suelen sacar dinero de inversiones de riesgo como la cripto. Los préstamos en la zona del euro también se encarecen.",
        bronnen: [
          { naam: "Euronews – el BCE sube los tipos por tercera vez en 2026", url: "https://euronews.com/2026/12/17/ecb-raises-interest-rates-for-third-time-in-2026-as-energy-shock-keeps-inflation-high" },
          { naam: "Business Today – datos de inflación de la zona del euro", url: "https://www.businesstoday.com.my/2026/12/18/ecb-raises-interest-rates-by-25-basis-points-citing-inflation-pressure/" }
        ]
      },
      {
        cat: "Regelgeving",
        titel: "La UE prohíbe operar con KuCoin Global: retira tus fondos antes del 7 de enero",
        tekst: "En su 22.º paquete de sanciones contra Rusia, la UE impuso una prohibición de transacciones a la plataforma KuCoin Global. Los clientes europeos afectados tienen hasta el 7 de enero de 2027 para terminar su relación con la plataforma y retirar sus fondos. KuCoin rechaza la decisión y piensa recurrir a los tribunales. Según la plataforma, la entidad austriaca KuCoin EU no está afectada.",
        waarom: "¿Todavía tienes criptomonedas en KuCoin Global? No esperes al último día. También demuestra por qué conviene elegir una plataforma con licencia europea MiCA.",
        bronnen: [
          { naam: "The Block – KuCoin Global recurrirá la prohibición de la UE", url: "https://theblock.co/news/regulation/2026-12-17-kucoin-global-challenge-eu-transaction-ban-russia-sanctions-urges-users-withdraw-funds-455938" },
          { naam: "crypto.news – prohibición de KuCoin en la UE, plazo del 7 de enero", url: "https://crypto.news/kucoin-eu-ban-january-7-withdrawal-deadline/" }
        ]
      },
      {
        cat: "Regelgeving", land: "NL",
        titel: "Países Bajos: el Senado aprueba el nuevo box 3 y gravará cada año la revalorización de las criptomonedas desde 2029",
        tekst: "El 15 de diciembre, el Senado neerlandés aprobó la ley de rendimiento real en el box 3 y una ley que la modifica. Desde el 1 de enero de 2029, el box 3 gravará el rendimiento real. Las criptomonedas en tu propio monedero tributarán entonces cada año por su cambio de valor, aunque no vendas; las acciones y la mayoría de inversiones solo tributarán al venderlas. El Gobierno habla de un tipo del 35,5 % (38,5 % sobre el rendimiento que supere 60.000 €) y de un rendimiento exento de 1.800 €. Quiere gravar también la cripto solo al venderla a partir de 2030, pero para ello hará falta otra ley. En 2027 y 2028 sigue el sistema actual de rendimiento ficticio.",
        waarom: "En 2027 y 2028 no cambia nada para ti. Desde 2029, una subida del precio puede costarte impuestos aunque no vendas. Los detalles aún pueden cambiar.",
        bronnen: [
          { naam: "Taxence – el Senado aprueba el nuevo box 3 (en neerlandés)", url: "https://www.taxence.nl/nieuws/eerste-kamer-stemt-in-met-nieuw-box-3-stelsel/" },
          { naam: "PwC – Senate passes WWR: new box 3 system from 2029 (en inglés)", url: "https://www.pwc.nl/en/insights-and-publications/tax-news/income/senate-passes-wwr--new-box-3-system-from-2029.html" }
        ]
      },
      {"cat": "Regelgeving", "titel": "ESMA: comprueba que tu proveedor cripto está autorizado", "tekst": "El 15 de diciembre el supervisor europeo ESMA publicó un nuevo aviso a los consumidores, que supervisores nacionales como la CONSOB difundieron. Desde el 1 de julio de 2026 solo los proveedores autorizados pueden ofrecer servicios cripto a clientes de la UE, y solo con ellos tienes la protección de MiCA. Un nombre conocido no basta.", "waarom": "Antes de abrir una cuenta o mover monedas, busca el nombre exacto de la plataforma en el registro de ESMA. Son dos minutos y pueden ahorrarte mucho dinero.", "bronnen": [{"naam": "Teleborsa – ESMA avisa a los ahorradores (en italiano)", "url": "https://www.borsaitaliana.it/borsa/notizie/teleborsa/finanza/cripto-l-esma-avverte-i-risparmiatori-verificate-che-il-vostro-operatore-sia-autorizzato-189_2026-12-15_TLB.html?lang=it"}, {"naam": "Soldionline – Por qué no basta un nombre conocido (en italiano)", "url": "https://www.soldionline.it/notizie/economia-politica/cripto-lallarme-esma-perche-non-basta-che-loperatore-sia-famoso"}]},
      {"cat": "Regelgeving", "land": "DE", "titel": "Alemania: la reforma fiscal de las cripto no pasa por el Gobierno", "tekst": "El borrador del Ministerio de Finanzas alemán para gravar las cripto compradas desde 2027 como rendimientos del capital, a un tipo fijo del 25 % y sin el periodo de tenencia de un año, no fue aprobado en el Consejo de Ministros del 16 de diciembre. No está claro si el plan volverá en 2027 ni cómo. Hasta entonces siguen las normas actuales: las ganancias con monedas mantenidas más de un año siguen exentas.", "waarom": "De momento no cambia nada. Guarda tus fechas de compra y tus informes de operaciones: demuestran cuánto tiempo has tenido tus monedas, pase lo que pase con la reforma.", "bronnen": [{"naam": "Stuttgarter Zeitung – Cómo tributará bitcoin desde 2027 (en alemán)", "url": "https://www.stuttgarter-zeitung.de/wirtschaft/steuern-auf-kryptowaehrungen-wie-werden-bitcoin-und-co-ab-2027-versteuert-79872024.html"}, {"naam": "CMS – ¿Adiós al periodo de tenencia de las cripto? (en alemán)", "url": "https://cms.law/de/deu/publication/2027-themen-die-sie-bewegen-werden/haltefrist-fuer-kryptowerte-vor-dem-aus"}]},
      {
        cat: "Regelgeving",
        titel: "Bybit EU retira poco a poco la stablecoin USDT",
        tekst: "Como Tether (USDT) no tiene autorización según las normas europeas MiCA, Bybit EU recorta paso a paso sus servicios con USDT desde el 14 de diciembre. Siete pares de negociación con USDT desaparecen el 8 de enero de 2027. Hasta el 28 de febrero de 2027 los clientes pueden convertir gratis sus USDT en USDC uno a uno. Las retiradas siguen siendo posibles.",
        waarom: "Con MiCA, las stablecoins sin licencia van desapareciendo de las plataformas europeas. Comprueba qué stablecoins admite todavía tu plataforma.",
        bronnen: [
          { naam: "DailyCoin – Bybit EU recorta los servicios con USDT", url: "https://dailycoin.com/bybit-eu-restrict-usdt-ahead-of-delisting/" }
        ]
      },
      {
        cat: "Veiligheid",
        titel: "Filtración de datos en la empresa de envíos de Trezor: 114.133 clientes afectados",
        tekst: "En Skladon, socio logístico del fabricante de monederos físicos Trezor, se filtraron los nombres, direcciones, teléfonos y correos electrónicos de 114.133 clientes. Algunos ya han recibido SMS de phishing que mencionan su nombre y el dispositivo que compraron. Según Trezor, los monederos, los PIN y las frases de recuperación no se ven afectados. Esta semana también se informó de filtraciones en Etherscan y en socios de Coinbase y Bybit.",
        waarom: "Que un mensaje sepa tu nombre y tu dispositivo no lo hace auténtico. Nunca escribas tu frase de recuperación: ninguna empresa te la va a pedir.",
        bronnen: [
          { naam: "Cointelegraph – Trezor: se filtraron más datos de Skladon", url: "https://cointelegraph.com/news/trezor-says-more-data-leaked-from-skladon-affecting-114k-customers" },
          { naam: "Bitbo – la filtración de Skladon afecta a 114.133 clientes", url: "https://bitbo.io/news/trezor-skladon-leak-widens/" }
        ]
      },
      {
        cat: "Veiligheid",
        titel: "Nuevos hackeos en puentes y proyectos DeFi",
        tekst: "A través del puente de Gala Games, un atacante pudo crear miles de millones de tokens GALA; The Block cifra los daños en unos 4,5 millones de dólares. La red Initia (unos 3,5 millones) y, a principios de mes, Hylo (unos 5,2 millones) también fueron vaciados.",
        waarom: "Los puentes y los proyectos DeFi jóvenes siguen siendo objetivos favoritos. Nunca pongas más de lo que puedas perder sin problemas.",
        bronnen: [
          { naam: "The Block – archivo de diciembre de 2026", url: "https://www.theblock.co/directory/archive/2026/12" }
        ]
      },
      {
        cat: "Technologie",
        titel: "El sector cripto acelera la protección frente a los ordenadores cuánticos",
        tekst: "Los desarrolladores de Bitcoin rehicieron su propuesta «Waystone» de firmas resistentes a la computación cuántica y eliminaron la polémica parte «Tripwire». Coinbase, Binance, Canton y Bittensor también anunciaron medidas, y Circle aspira a tener un USDC a prueba de cuántica en marzo de 2027.",
        waarom: "Unos ordenadores cuánticos potentes podrían amenazar algún día la criptografía actual. No hay motivo de pánico, pero será uno de los grandes proyectos de los próximos años.",
        bronnen: [
          { naam: "The Block – archivo de diciembre de 2026", url: "https://www.theblock.co/directory/archive/2026/12" },
          { naam: "CryptoTicker – resumen de diciembre de 2026", url: "https://cryptoticker.io/en/crypto-news/archiv/2026/12/" }
        ]
      },
      {
        cat: "Bedrijven",
        titel: "Block (Cash App) paga casi 1.000 millones de dólares en un caso de blanqueo",
        tekst: "Block, la empresa detrás de la app de pagos Cash App, llega a un acuerdo con el Departamento de Justicia de EE. UU. por no tener un programa adecuado contra el blanqueo de capitales. The Block habla de 964 millones de dólares y CoinDesk de unos 1.000 millones.",
        waarom: "Los reguladores castigan los controles débiles. Como usuario, cuenta con comprobaciones de identidad (KYC) más estrictas en las plataformas.",
        bronnen: [
          { naam: "The Block – archivo de diciembre de 2026", url: "https://www.theblock.co/directory/archive/2026/12" },
          { naam: "CoinDesk – últimas noticias", url: "https://www.coindesk.com/nl/webinars" }
        ]
      }
    ],
    agenda: [
      { datum: "23 dic. 2026", tekst: "Entran en vigor los nuevos tipos del BCE (tipo de depósito del 2,75 %)." },
      { datum: "25 dic. 2026", tekst: "Gran vencimiento de opciones de bitcoin en Deribit (unos 9.500 a 10.000 millones de dólares). Puede añadir volatilidad." },
      { datum: "7 ene. 2027", tekst: "Último día para que los clientes de la UE retiren sus fondos de KuCoin Global." },
      { datum: "8 ene. 2027", tekst: "Bybit EU elimina siete pares de negociación con USDT." },
      { datum: "31 ene. 2027", tekst: "MetaMask cierra su servicio de staking." },
      { datum: "Primavera de 2027", land: "BE", tekst: "Primera declaración de la renta belga con el nuevo impuesto del 10 % sobre las plusvalías cripto (rentas de 2026)." },
      { datum: "31 jul 2027", land: "DE", tekst: "La oficina federal tributaria alemana recibe los primeros informes cripto DAC8, sobre 2026." }
    ]
  }
];
