/* CryptoLumora — daily update (English). One day object, replaced every day.
   Our own summary plus sources. No buy or sell advice.
   The field "cat" keeps the Dutch category key; "land" limits a story to one country. */
window.CB_DAG = {
  datum: "Saturday 2 January 2027",
  iso: "2027-01-02",
  titel: "Bitcoin below $47,000 after strikes on Iran, Relay exploit, EU stablecoin deadline near",
  kort: "Bitcoin fell to about $46,933 on Saturday morning, down 4.9% in 24 hours, after the United States and Israel struck Iran on Friday evening, with Ether at about $1,531 and sentiment down to 12, extreme fear. Cross-chain service Relay halted on 1 January after a suspected exploit of about $12 million, and EU platforms face an 8 January deadline to wind down stablecoins that do not meet MiCA. Crypto stays risky: prices can fall sharply and you can lose your money. This is information, not investment advice.",
  cijfers: [
   {
    label: "Bitcoin",
    waarde: "≈ $46,933",
    sub: "2 Jan 08:06 CET · −4.9% in 24h"
   },
   {
    label: "Ether",
    waarde: "≈ $1,531",
    sub: "2 Jan morning · −3.7% in 24h"
   },
   {
    label: "Total crypto market",
    waarde: "≈ $1.76 trillion",
    sub: "2 Jan early · −5.6% in 24h"
   },
   {
    label: "Sentiment",
    waarde: "12 · extreme fear",
    sub: "Fear & Greed index, 2 Jan"
   }
  ],
  items: [
   {
    cat: "Markt",
    titel: "Bitcoin below $47,000 after US and Israeli strikes on Iran",
    tekst: "Bitcoin traded at about $46,933 on Saturday 2 January at 08:06 CET, down 4.9% in 24 hours, after the United States and Israel launched new strikes on Iran on Friday evening 1 January. Ether fell about 3.7% to roughly $1,531, the total crypto market dropped about 5.6% to roughly $1.76 trillion, and forced closures of leveraged bets reached about $516 million in 24 hours, mostly bets on a rise. The Fear & Greed index fell to 12, deep in extreme fear, from 19 on Friday.",
    waarom: "US stock markets and spot bitcoin funds were closed on Friday and reopen on Monday 4 January, so crypto reacted first in thin holiday trading. Check the time of any price before you act, and do not let a weekend headline push you into a hurried decision.",
    bronnen: [
     {
      naam: "EnterTheCrypto – daily brief, 2 January 2027",
      url: "https://www.enterthecrypto.com/articles/daily-brief-2027-01-02"
     },
     {
      naam: "CoinDoo – strikes on Iran hit crypto, 2 January 2027",
      url: "https://coindoo.com/us-israel-strikes-on-iran-hit-crypto-with-wall-street-closed/"
     }
    ]
   },
   {
    cat: "Veiligheid",
    titel: "Relay halts after suspected exploit, loss estimated at about $12 million",
    tekst: "Cross-chain service Relay, which many wallets use to swap between blockchains, suspended services on all supported chains on Friday 1 January 2027 after a suspected exploit. Investigator ZachXBT first estimated about $10.9 million lost; Relay later put the total at around $12 million, mostly solver capital used to fill swaps, and said no user funds were at risk and users did not need to revoke approvals. Most chains were being restored by Saturday, with a full post-mortem still promised and the cause not yet confirmed.",
    waarom: "If a swap in your wallet fails or a route disappears, wait for the official status update instead of following bridge links sent by strangers. Never reuse an old deposit address if the service asks for a fresh one, and treat refund offers asking for your keys as scams.",
    bronnen: [
     {
      naam: "Cointelegraph – Relay halts amid suspected exploit, 1 January 2027",
      url: "https://cointelegraph.com/news/relay-protocol-halts-services-zachxbt-11m-exploit?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound"
     },
     {
      naam: "The Onchain Diary – Relay loss estimate, 2 January 2027",
      url: "https://theonchaindiary.com/articles/relay-protocol-hack/"
     }
    ]
   },
   {
    cat: "Bedrijven",
    titel: "US bitcoin funds saw first year of net outflows in 2026: $7.29 billion",
    tekst: "US spot bitcoin exchange-traded funds recorded $7.29 billion in net outflows in 2026, their first calendar year of net withdrawals since launching in January 2024, Cointelegraph calculated from Farside data on 1 January 2027. The turn came late: after $453.9 million of net inflows through October, investors pulled a record $6.2 billion in November and $1.54 billion in December. Bitcoin closed 2026 at $49,320, down more than 43% over the year.",
    waarom: "These are US funds, not products you can simply buy in Belgium or elsewhere in the EU, but their flows show large investors reducing exposure. Use them as background on mood, not as a signal to copy, and keep your own risk limits in view.",
    bronnen: [
     {
      naam: "Cointelegraph – bitcoin ETFs end 2026 with net outflows, 1 January 2027",
      url: "https://cointelegraph.com/news/bitcoin-etfs-2026-first-year-net-sales?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound"
     },
     {
      naam: "The Bull Signal – US spot bitcoin ETFs in 2026, 1 January 2027",
      url: "https://thebullsignal.com/news/us-spot-bitcoin-etfs-end-2026-with-7-29-billion-in-net-outflows/"
     }
    ]
   },
   {
    cat: "Regelgeving",
    titel: "8 January deadline: EU platforms must wind down non-MiCA stablecoins",
    tekst: "EU-authorised crypto platforms have until Friday 8 January 2027 to clear remaining services in stablecoins that do not meet MiCA, three months after ESMA's opinion of 8 October 2026. ESMA expects firms to stop services such as trading, custody and transfers for those tokens for EU clients, with only a limited wind-down left: selling, converting, withdrawing or safeguarding existing holdings. The opinion names no token, but Tether's USDT has no MiCA authorisation, while Circle's USDC and EURC are issued under a French e-money licence.",
    waarom: "If you still hold USDT or a similar stablecoin on an EU platform, read its official message before 8 January and decide in the official app whether to convert or withdraw. Owning the coin itself is not the target of this deadline; the services around it are.",
    bronnen: [
     {
      naam: "BSCN – EU exchanges and non-MiCA stablecoins, 2 January 2027",
      url: "https://bsc.news/news/eu-crypto-exchanges-non-mica-stablecoins"
     },
     {
      naam: "Rumos – EU stablecoin deadline explained, 31 December 2026",
      url: "https://rumos.eu/news/eu-stablecoin-deadline-8-january-2027-explained"
     }
    ]
   }
  ]
 };
