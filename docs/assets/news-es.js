/* CryptoLumora — resúmenes semanales (español). La semana más reciente primero. Se actualiza cada semana.
   Cada noticia: nuestro propio resumen en español + fuentes. Sin consejos de compra o venta.
   El campo "cat" conserva la clave neerlandesa (Markt, Macro, Regelgeving, Veiligheid, Technologie, Bedrijven); la web la traduce.
   El campo "land" (BE, NL, FR, ES) limita una noticia a los lectores de ese país. */
window.CB_NIEUWS = [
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
