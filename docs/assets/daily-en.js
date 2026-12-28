/* CryptoLumora — daily update (English). One day object, replaced every day.
   Our own summary plus sources. No buy or sell advice.
   The field "cat" keeps the Dutch category key; "land" limits a story to one country. */
window.CB_DAG = {
  datum: "Monday 28 December 2026",
  iso: "2026-12-28",
  titel: "Bitcoin slips to about $48,600, EU crypto register shows faulty links, Cashtab wallet site offline after attack",
  kort: "Bitcoin fell 1.4% early on Monday to about $48,600 and Ether lost 0.9% to about $1,560, while sentiment dropped to 13, in extreme fear. A review found faulty links in nearly one in ten white-paper entries in the EU crypto register, and the Cashtab web wallet was taken offline after attackers replaced it with a malicious version. Crypto stays risky: prices can fall sharply and you can lose your money. This is information, not investment advice.",
  cijfers: [
    {
      label: "Bitcoin",
      waarde: "≈ $48,600",
      sub: "28 Dec 05:01 CET · −1.4% in 24h"
    },
    {
      label: "Ether",
      waarde: "≈ $1,560",
      sub: "28 Dec 05:01 CET · −0.9% in 24h"
    },
    {
      label: "Total crypto market",
      waarde: "≈ $1.77 trillion",
      sub: "−1.1% in 24h"
    },
    {
      label: "Sentiment",
      waarde: "13 · extreme fear",
      sub: "Fear & Greed index, 28 Dec"
    }
  ],
  items: [
    {
      cat: "Markt",
      titel: "Bitcoin slips to about $48,600, fear deepens to 13",
      tekst: "Bitcoin traded at about $48,600 early on Monday, down 1.4% in 24 hours, although it is still up 6.5% over seven days. Ether fell 0.9% to about $1,560 and the total crypto market stood at about $1.77 trillion, down 1.1%. The Fear & Greed index slipped from 16 to 13, deeper into extreme fear.",
      waarom: "Trading is thin around the holidays, so prices can move quickly on little volume. Only use money you can truly afford to lose.",
      bronnen: [
        {
          naam: "Blockdeck – daily brief, 28 December 2026",
          url: "https://blockdeck.app/daily-brief/2026-12-28"
        }
      ]
    },
    {
      cat: "Regelgeving",
      titel: "EU crypto register: nearly one in ten white-paper links faulty",
      tekst: "An independent review found problems with 100 of 1,051 white-paper entries in ESMA's interim MiCA register in mid-November: 85 links were broken or did not lead to a white paper, and 15 pointed to other documents. The register has also carried duplicate provider listings and temporarily left out an authorised Danish provider in October. ESMA, which on 15 December again told investors to check the register, says a dedicated system with better data checks is expected around mid-2027.",
      waarom: "A listing is not an approval: ESMA itself says listed white papers have not been reviewed or approved. Check a provider's exact legal name in the register and with its national regulator before you trust it with money.",
      bronnen: [
        {
          naam: "TradingView / Cointelegraph – EU MiCA register, 26 December 2026",
          url: "https://www.tradingview.com/news/cointelegraph:916be6530094b:0-eu-s-mica-crypto-register-shows-cracks-2-years-after-rollout/"
        }
      ]
    },
    {
      cat: "Veiligheid",
      titel: "Cashtab web wallet replaced by malicious version, site taken offline",
      tekst: "On Sunday between 15:35 and 20:15 UTC, attackers broke into the system that publishes the Cashtab web wallet and put a malicious version online, eCash said. The site has been taken offline for investigation; the mobile app and browser extension were not affected, based on checks so far. Some users' recovery phrases may have been exposed, so anyone who opened the site in that window should move remaining funds to a new wallet and send nothing more to the old one.",
      waarom: "Even an official address can briefly serve bad code. Never type your recovery phrase into a website that asks for it unexpectedly, and close any Cashtab tab that is still open.",
      bronnen: [
        {
          naam: "TradingView / Binance News – Cashtab attack, 28 December 2026",
          url: "https://www.tradingview.com/news/binance_news:10e75bd9c094b:0-ecash-says-cashtab-deployment-infrastructure-was-attacked-some-users-seed-phrases-may-be-exposed/"
        }
      ]
    },
    {
      cat: "Regelgeving",
      land: "BE",
      titel: "Belgium: gains and losses for 2026 close on 31 December",
      tekst: "In Belgium, a sale, swap or payment with crypto up to and including 31 December counts for income year 2026, the first year of the 10% capital-gains tax under normal management of private assets. Losses can only be set against gains in the same year; a net loss does not carry over to 2027. The first €10,000 of net gains per person is exempt, across crypto, shares, ETFs and funds together.",
      waarom: "Put your realised gains and losses for 2026 side by side now and keep your records and year-end balances, so you do not have to rebuild them later. This is general information, not personal tax advice.",
      bronnen: [
        {
          naam: "Cryptotax.be – checklist before 31 December 2026, status 23 December 2026",
          url: "https://cryptotax.be/en/blog/crypto-eindejaar-checklist-2026"
        }
      ]
    },
    {
      cat: "Regelgeving",
      land: "AT",
      titel: "Austria: KuCoin EU still listed without note of FMA business ban",
      tekst: "ESMA's register update of 22 December still shows KuCoin EU as authorised in Austria with no note of the FMA emergency order from early December that barred it from doing business, a review of the file found. The same file lists 441 provider entries for 437 firms, including Bitget EU, authorised in Austria on 18 December, whose European website is marked as not yet operational.",
      waarom: "If you are in Austria, check a provider with the FMA itself as well as ESMA: a clean-looking register entry does not prove a firm may currently serve you, and a licence is not a safety guarantee.",
      bronnen: [
        {
          naam: "Kivorent News – ESMA MiCA register, 26 December 2026",
          url: "https://kivorent.news/stories/esma-mica-register-kucoin-bitget-banks"
        }
      ]
    }
  ]
};
