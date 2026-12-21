/* CryptoLumora — daily update (English). One day object, replaced every day.
   Our own summary plus sources. No buy or sell advice.
   The field "cat" keeps the Dutch category key; "land" limits a story to one country. */
window.CB_DAG = {
  datum: "Monday 21 December 2026",
  titel: "Bitcoin slips further, Bitget wins an EU licence and the FSMA warns over WhatsApp scams",
  kort: "Bitcoin and ether each fell about 4% on Monday and sentiment sits in extreme fear. In Europe, Bitget received a MiCA licence while Binance customers in several countries face account closures on 31 December. Crypto stays risky: prices can fall sharply and you can lose your money. This is information, not investment advice.",
  cijfers: [
    { label: "Bitcoin", waarde: "≈ $44,784", sub: "21 Dec evening · -4.1% today" },
    { label: "Ether", waarde: "≈ $1,479", sub: "21 Dec evening · -4.1% today" },
    { label: "Total crypto market", waarde: "≈ $1.70 trillion", sub: "-3.3% today" },
    { label: "Sentiment", waarde: "14 · extreme fear", sub: "Fear & Greed index, 21 Dec" }
  ],
  items: [
    {
      cat: "Markt",
      titel: "Bitcoin and ether each drop about 4%",
      tekst: "Bitcoin traded around $44,784 on Monday evening, down 4.1% on the day. Ether fell by the same percentage, to about $1,479. The total value of the crypto market shrank 3.3% to roughly $1.70 trillion, and the Fear & Greed index stood at 14, deep in extreme fear.",
      waarom: "Daily falls of 4% or more remain normal in crypto, and they can continue. Only invest money you can truly afford to lose.",
      bronnen: [
        { naam: "The Mempool Times – 21 December 2026 brief", url: "https://themempooltimes.com/brief/2026-12-21/" }
      ]
    },
    {
      cat: "Regelgeving",
      titel: "Bitget gets a MiCA licence; Binance accounts in several EU countries close on 31 December",
      tekst: "On 21 December Bitget received a MiCA licence from Austria's Financial Market Authority (FMA). Seven of the ten largest exchanges now hold a European licence. Binance still has none: customers in countries including France, Spain and Italy can only withdraw there, and their accounts are scheduled to close on 31 December.",
      waarom: "Check whether your platform holds a MiCA licence. Without one, you do not have the protection of the European rules, and access can end at short notice.",
      bronnen: [
        { naam: "Finobird – Bitget MiCA licence, Binance closures", url: "https://finobird.com/news/article/19108489-8037-4643-8126-90bb16f0bb06/" }
      ]
    },
    {
      cat: "Veiligheid",
      titel: "Bridge hack drains an estimated $4.97 million",
      tekst: "The TAC Bridge was drained for an estimated $4.97 million after a single-voter consensus approved malicious messages, according to security firms cited in reports. The project had not yet publicly confirmed the incident when the reports appeared.",
      waarom: "Bridges between blockchains remain a weak spot. Do not leave large amounts on services you do not need, and be extra careful with unfamiliar bridge sites.",
      bronnen: [
        { naam: "Crypto Watch Desk – hack news", url: "https://cryptowatchdesk.com/tag/crypto-hack" }
      ]
    },
    {
      cat: "Veiligheid", land: "BE",
      titel: "FSMA warns over WhatsApp groups with fake trading apps",
      tekst: "On 17 December Belgium's FSMA warned about WhatsApp groups sharing so-called exclusive investment tips and promoting fake crypto trading apps such as DPRM and HFI PRO. The operators misuse the identity of well-known financial institutions; the apps and the investments shown in them are fake, and downloads can install malware.",
      waarom: "If you are invited to such a group, leave it and download nothing. Anyone promising quick profits via WhatsApp is almost certainly a scammer.",
      bronnen: [
        { naam: "FSMA warning, summarised by Scammers.com", url: "https://scammers.com/scams/belgian-fsma-warns-of-fake-trading-apps-dprm-and-hfi-pro-pus-712575" }
      ]
    }
  ]
};
