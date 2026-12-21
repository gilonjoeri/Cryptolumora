/* CryptoLumora — actualización diaria (español). Un solo objeto por día, se sustituye a diario.
   Resumen con nuestras palabras + fuentes. Sin consejos de compra o venta.
   El campo "cat" conserva la clave neerlandesa; "land" limita una noticia a un país. */
window.CB_DAG = {
  datum: "lunes 21 de diciembre de 2026",
  titel: "El bitcoin sigue bajando, Bitget obtiene licencia europea y la FSMA alerta de estafas por WhatsApp",
  kort: "El bitcoin y el ether cayeron el lunes cerca de un 4 % cada uno y el sentimiento está en miedo extremo. En Europa, Bitget recibió una licencia MiCA, mientras que las cuentas de Binance en varios países cerrarán el 31 de diciembre. Las criptomonedas siguen siendo arriesgadas: los precios pueden caer mucho y puedes perder tu dinero. Esto es información, no asesoramiento de inversión.",
  cijfers: [
    { label: "Bitcoin", waarde: "≈ 44.784 $", sub: "21 dic. por la noche · -4,1 % hoy" },
    { label: "Ether", waarde: "≈ 1.479 $", sub: "21 dic. por la noche · -4,1 % hoy" },
    { label: "Mercado cripto total", waarde: "≈ 1,70 billones $", sub: "-3,3 % hoy" },
    { label: "Sentimiento", waarde: "14 · miedo extremo", sub: "Índice Fear & Greed, 21 dic." }
  ],
  items: [
    {
      cat: "Markt",
      titel: "El bitcoin y el ether caen cerca de un 4 % cada uno",
      tekst: "El bitcoin cotizaba el lunes por la noche en torno a 44.784 $, un 4,1 % menos en el día. El ether bajó lo mismo, hasta unos 1.479 $. El valor total del mercado cripto se redujo un 3,3 %, hasta unos 1,70 billones de dólares, y el índice Fear & Greed marcó 14, en pleno miedo extremo.",
      waarom: "Las caídas diarias del 4 % o más siguen siendo normales en cripto y pueden continuar. Invierte solo dinero que de verdad puedas permitirte perder.",
      bronnen: [
        { naam: "The Mempool Times – resumen del 21 de diciembre de 2026", url: "https://themempooltimes.com/brief/2026-12-21/" }
      ]
    },
    {
      cat: "Regelgeving",
      titel: "Bitget obtiene licencia MiCA; las cuentas de Binance en varios países de la UE cierran el 31 de diciembre",
      tekst: "El 21 de diciembre Bitget recibió una licencia MiCA de la autoridad austriaca FMA. Siete de las diez mayores plataformas ya tienen licencia europea. Binance sigue sin tenerla: sus clientes en Francia, España e Italia, entre otros países, solo pueden retirar fondos y sus cuentas cerrarán el 31 de diciembre.",
      waarom: "Comprueba si tu plataforma tiene licencia MiCA. Sin ella no tienes la protección de las normas europeas y el acceso puede terminar de repente.",
      bronnen: [
        { naam: "Finobird – licencia MiCA de Bitget, cierres de Binance", url: "https://finobird.com/news/article/19108489-8037-4643-8126-90bb16f0bb06/" }
      ]
    },
    {
      cat: "Veiligheid",
      titel: "Un hackeo a un puente se lleva unos 4,97 millones de dólares",
      tekst: "El puente TAC Bridge fue vaciado por unos 4,97 millones de dólares después de que una sola aprobación bastara para dejar pasar transacciones falsas, según empresas de seguridad. El proyecto aún no había confirmado el incidente cuando se publicaron los informes.",
      waarom: "Los puentes entre cadenas de bloques siguen siendo un punto débil. No dejes grandes cantidades en servicios que no necesitas y desconfía de webs de puentes desconocidas.",
      bronnen: [
        { naam: "Crypto Watch Desk – noticias de hackeos", url: "https://cryptowatchdesk.com/tag/crypto-hack" }
      ]
    },
    {
      cat: "Veiligheid", land: "BE",
      titel: "La FSMA alerta de grupos de WhatsApp con aplicaciones de trading falsas",
      tekst: "El 17 de diciembre la FSMA belga alertó de grupos de WhatsApp con supuestos consejos de inversión exclusivos que promueven aplicaciones cripto falsas como DPRM y HFI PRO. Los estafadores suplantan la identidad de instituciones financieras conocidas; las aplicaciones y las inversiones que muestran son falsas y las descargas pueden instalar malware.",
      waarom: "Si te invitan a un grupo así, sal de él y no descargues nada. Quien te promete ganancias rápidas por WhatsApp es casi seguro un estafador.",
      bronnen: [
        { naam: "Aviso de la FSMA, resumido por Scammers.com", url: "https://scammers.com/scams/belgian-fsma-warns-of-fake-trading-apps-dprm-and-hfi-pro-pus-712575" }
      ]
    }
  ]
};
