/* CryptoLumora — daily update (English). One day object, replaced every day.
   Our own summary plus sources. No buy or sell advice.
   The field "cat" keeps the Dutch category key; "land" limits a story to one country. */
window.CB_DAG = {
  datum: "Friday 25 December 2026",
  iso: "2026-12-25",
  titel: "Bitcoin rises near $49,300 but stays in extreme fear, US–China truce extended and Butter exploit drains about $3.2 million",
  kort: "Bitcoin rose about 4.8% early on Friday to roughly $49,300, while sentiment stayed in extreme fear at 15. The United States and China extended their trade truce to 10 July 2027, but an exploit of old Butter Network approvals drained about $3.2 million from wallets. Crypto stays risky: prices can fall sharply and you can lose your money. This is information, not investment advice.",
  cijfers: [
    {
      label: "Bitcoin",
      waarde: "≈ $49,300",
      sub: "25 Dec 05:01 CET · +4.8% in 24h"
    },
    {
      label: "Ether",
      waarde: "≈ $1,564",
      sub: "25 Dec 05:01 CET · +2.4% in 24h"
    },
    {
      label: "Total crypto market",
      waarde: "≈ $1.82 trillion",
      sub: "+3.4% in 24h"
    },
    {
      label: "Sentiment",
      waarde: "15 · extreme fear",
      sub: "Fear & Greed index, 25 Dec"
    }
  ],
  items: [
    {
      cat: "Markt",
      titel: "Bitcoin climbs near $49,300, sentiment still in extreme fear",
      tekst: "Bitcoin traded at about $49,300 early on Friday, up 4.8% in 24 hours and close to, but below, $50,000. Ether rose 2.4% to about $1,564 and the total crypto market gained 3.4% to roughly $1.82 trillion. The Fear & Greed index stood at 15, still in extreme fear.",
      waarom: "A rising day does not remove the risk. Sharp falls remain normal in crypto, so only use money you can truly afford to lose.",
      bronnen: [
        {
          naam: "Blockdeck – daily brief, 25 December 2026",
          url: "https://blockdeck.app/daily-brief/2026-12-25"
        }
      ]
    },
    {
      cat: "Macro",
      titel: "US–China trade truce extended as large options expiry arrives",
      tekst: "The United States and China have extended their trade truce by six months, to 10 July 2027, easing fears of new tariff increases. At the same time, about $9.5 billion in Bitcoin options were due to expire on Deribit on Christmas Day. Trading is thinner over the holidays, which can make price swings larger.",
      waarom: "Calmer trade news can support riskier assets, but thin holiday trading can also amplify moves in either direction. This is context, not a price forecast.",
      bronnen: [
        {
          naam: "Cointelegraph – Bitcoin nears $50,000, 24 December 2026",
          url: "https://cointelegraph.com/markets/bitcoin-nears-50k-as-global-tensions-ease-but-christmas-rally-faces-risks"
        }
      ]
    },
    {
      cat: "Veiligheid",
      titel: "Butter exploit drains about $3.2 million through old approvals",
      tekst: "On Thursday an attacker used token approvals that users had previously granted to Butter Network's old Router V3 contract to empty wallets, without needing their keys. Security firm Blockaid estimated losses at about $3.2 million across several networks, including Tron. Butter asked users to revoke the old approvals, OKX Wallet removed the Butter routes, and no refund had been announced.",
      waarom: "Old approvals can stay active long after you stop using a service, so review and revoke permissions you no longer need. Also beware unsolicited 'recovery' offers after a theft: never share your recovery phrase or pay upfront to get coins back.",
      bronnen: [
        {
          naam: "Bilan Crypto – Butter Network approvals, 25 December 2026",
          url: "https://bilancrypto.fr/actualites/butter-network-okx-autorisations-2026-12-25?lang=en"
        },
        {
          naam: "crypto.news – warning on fake recovery offers, 25 December 2026",
          url: "https://crypto.news/binance-warns-crypto-theft-victims-recovery-scams/"
        }
      ]
    },
    {
      cat: "Bedrijven",
      titel: "Binance flags eight tokens; Coinbase sets January suspensions",
      tekst: "Binance placed eight tokens under its Monitoring Tag on Thursday, a warning that they are considered more volatile and riskier and could be delisted later, though they remain tradable for now. Coinbase moved five other tokens to limit-only trading ahead of a suspension on 22 January 2027. Coinbase said withdrawals would remain available for the affected users.",
      waarom: "A token can lose its place on a large platform even while it still exists elsewhere. If you hold smaller coins, check messages from your platform so a deadline does not catch you by surprise.",
      bronnen: [
        {
          naam: "The Cryptonomist – Binance and Coinbase token reviews, 24 December 2026",
          url: "https://en.cryptonomist.ch/2026/12/24/cryptocurrency-exchange-delisting/"
        }
      ]
    },
    {
      cat: "Regelgeving",
      titel: "Deadline approaches for non-MiCA stablecoins on EU platforms",
      tekst: "ESMA, the European markets supervisor, expects authorised crypto platforms to have wound down services for stablecoins that do not comply with MiCA, including custody, by 8 January 2027. The expectation was set out in an opinion on 8 October 2026 and is addressed to national supervisors rather than being a new law itself. Some platforms may set an earlier deadline for holders of coins such as USDT.",
      waarom: "If you hold a stablecoin on a European platform, check that platform's own deadline in good time. Rules and dates can differ per platform, and waiting until the last day can leave few options.",
      bronnen: [
        {
          naam: "CryptoCodes – ESMA stablecoin deadline, updated 24 December 2026",
          url: "https://www.cryptocodes.eu/news/usdt-exchange-8-january-2027-esma-stablecoins-25-november-2026"
        }
      ]
    }
  ]
};
