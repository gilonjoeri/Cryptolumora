/* CryptoLumora — weekly round-ups (English). Newest week first. Updated every week.
   Each story: our own summary in English plus sources. No buy or sell advice.
   The field "cat" keeps the Dutch category key (Markt, Macro, Regelgeving, Veiligheid, Technologie, Bedrijven); the site translates it. */
window.CB_NIEUWS = [
  {
    week: 51, jaar: 2026, periode: "14–20 December 2026", gepubliceerd: "21 December 2026",
    titel: "Bitcoin swings hard, the EU sidelines KuCoin and phishing is on the rise",
    kort: "Bitcoin swung between roughly $43,800 and just over $47,000 this week and ended about where it started. Ether recovered more strongly. The ECB raised rates for the third time this year, the EU imposed a transaction ban on KuCoin Global, and a string of data leaks is fuelling targeted phishing.",
    cijfers: [
      { label: "Bitcoin", waarde: "≈ $47,000", sub: "19 Dec · about 60% below the Oct 2025 peak" },
      { label: "Ether", waarde: "≈ $1,574", sub: "19 Dec · a jump of about 10%" },
      { label: "ECB deposit rate", waarde: "2.75%", sub: "from 23 December" },
      { label: "Sentiment", waarde: "Extreme fear", sub: "Fear & Greed index in December" }
    ],
    items: [
      {
        cat: "Markt",
        titel: "Bitcoin slides to $43,800 and bounces back above $47,000",
        tekst: "Bitcoin started the week on Monday around $47,200, but slipped to about $43,800 on Tuesday and Wednesday as rate fears grew and money flowed out of bitcoin ETFs. On Saturday the price climbed back above $47,000, when those outflows stopped and traders who had bet on a fall were forced to close their positions (a so-called short squeeze). On-chain data show the share of bitcoin held at a loss at its highest level in eleven years, and JPMorgan described investor positioning as distinctly bearish.",
        waarom: "Daily moves of 5% or more remain normal. Anyone who bought near the 2025 peak is now sitting on heavy losses. That is why we say: only invest money you can truly afford to lose.",
        bronnen: [
          { naam: "CryptoTicker – December 2026 overview", url: "https://cryptoticker.io/en/crypto-news/archiv/2026/12/" },
          { naam: "The Block – December 2026 archive", url: "https://www.theblock.co/directory/archive/2026/12" }
        ]
      },
      {
        cat: "Markt",
        titel: "Ether dips below $1,400, then recovers 10%",
        tekst: "Ethereum fell below $1,400 early in the week, then jumped about 10% on Saturday to around $1,574, its highest level since early December. At the same time, more validators are leaving staking than joining. Wallet app MetaMask announced that its staking service will end on 31 January.",
        waarom: "Staking is not risk-free: a service can stop and leaving can involve a waiting period. Always read the terms before you lock up coins.",
        bronnen: [
          { naam: "CryptoTicker – December 2026 overview", url: "https://cryptoticker.io/en/crypto-news/archiv/2026/12/" },
          { naam: "The Block – December 2026 archive", url: "https://www.theblock.co/directory/archive/2026/12" }
        ]
      },
      {
        cat: "Macro",
        titel: "The ECB raises rates for the third time this year",
        tekst: "On 17 December the European Central Bank lifted its deposit rate from 2.50% to 2.75%, effective 23 December. It points to the energy shock that keeps inflation high; euro area inflation was 3.7% in November. The US Fed (in early December) and the Bank of Japan (this week) also raised their rates.",
        waarom: "Higher rates make savings and bonds more attractive and often pull money out of risky assets such as crypto. Loans in the euro area become more expensive too.",
        bronnen: [
          { naam: "Euronews – ECB raises interest rates for third time in 2026", url: "https://euronews.com/2026/12/17/ecb-raises-interest-rates-for-third-time-in-2026-as-energy-shock-keeps-inflation-high" },
          { naam: "Business Today – euro area inflation figures", url: "https://www.businesstoday.com.my/2026/12/18/ecb-raises-interest-rates-by-25-basis-points-citing-inflation-pressure/" }
        ]
      },
      {
        cat: "Regelgeving",
        titel: "EU bans transactions with KuCoin Global: withdraw before 7 January",
        tekst: "In its 22nd sanctions package against Russia, the EU imposed a transaction ban on the exchange KuCoin Global. European customers covered by the ban have until 7 January 2027 to wind down their relationship with the exchange and withdraw their funds. KuCoin disputes the decision and plans to go to court. According to the exchange, the Austrian entity KuCoin EU is not covered.",
        waarom: "Still holding crypto on KuCoin Global? Don't wait until the last day. It also shows why choosing a platform with a European MiCA licence matters.",
        bronnen: [
          { naam: "The Block – KuCoin Global to challenge EU transaction ban", url: "https://theblock.co/news/regulation/2026-12-17-kucoin-global-challenge-eu-transaction-ban-russia-sanctions-urges-users-withdraw-funds-455938" },
          { naam: "crypto.news – KuCoin EU ban, January 7 deadline", url: "https://crypto.news/kucoin-eu-ban-january-7-withdrawal-deadline/" }
        ]
      },
      {
        cat: "Regelgeving", land: "NL",
        titel: "Dutch Senate approves new box 3: crypto taxed on yearly value gains from 2029",
        tekst: "On 15 December the Dutch Senate passed the Actual Return in Box 3 Act and an amending bill. From 1 January 2029 box 3 taxes your actual return. Crypto in your own wallet will then be taxed each year on its change in value, even if you sell nothing; shares and most other investments are only taxed when you sell. The government cites a rate of 35.5% (38.5% on returns above €60,000) and a tax-free return of €1,800. It wants to tax crypto only on sale from 2030 as well, but that needs a separate law. In 2027 and 2028 the current deemed-return system stays in place.",
        waarom: "Nothing changes for you in 2027 and 2028. From 2029 a rising price can cost you tax even if you don't sell. Details may still change.",
        bronnen: [
          { naam: "Taxence – Senate approves new box 3 system (in Dutch)", url: "https://www.taxence.nl/nieuws/eerste-kamer-stemt-in-met-nieuw-box-3-stelsel/" },
          { naam: "PwC – Senate passes WWR: new box 3 system from 2029", url: "https://www.pwc.nl/en/insights-and-publications/tax-news/income/senate-passes-wwr--new-box-3-system-from-2029.html" }
        ]
      },
      {"cat": "Regelgeving", "titel": "ESMA: check that your crypto provider is authorised", "tekst": "On 15 December the European supervisor ESMA issued a new warning to consumers, which national supervisors such as CONSOB passed on. Since 1 July 2026 only authorised providers may offer crypto services to EU customers, and only they come with MiCA's protection. A well-known name is not enough.", "waarom": "Before you open an account or move coins, look up the exact name of the platform in the ESMA register. It takes two minutes and can save you a lot of money.", "bronnen": [{"naam": "Teleborsa – ESMA warns savers to check their provider (in Italian)", "url": "https://www.borsaitaliana.it/borsa/notizie/teleborsa/finanza/cripto-l-esma-avverte-i-risparmiatori-verificate-che-il-vostro-operatore-sia-autorizzato-189_2026-12-15_TLB.html?lang=it"}, {"naam": "Soldionline – Why a famous name is not enough (in Italian)", "url": "https://www.soldionline.it/notizie/economia-politica/cripto-lallarme-esma-perche-non-basta-che-loperatore-sia-famoso"}]},
      {"cat": "Regelgeving", "land": "DE", "titel": "Germany: crypto tax reform misses the cabinet", "tekst": "The Finance Ministry's draft to tax crypto bought from 2027 as capital income, at a flat 25% and without the one-year holding period, did not reach a cabinet decision by the meeting of 16 December. It is open whether and how the plan will return in 2027. Until then the current rules apply: gains on coins held for more than a year stay tax-free.", "waarom": "Nothing changes for now. Keep your purchase dates and transaction reports: they prove how long you have held your coins, whatever happens with the reform.", "bronnen": [{"naam": "Stuttgarter Zeitung – How bitcoin will be taxed from 2027 (in German)", "url": "https://www.stuttgarter-zeitung.de/wirtschaft/steuern-auf-kryptowaehrungen-wie-werden-bitcoin-und-co-ab-2027-versteuert-79872024.html"}, {"naam": "CMS – Holding period for crypto on the way out? (in German)", "url": "https://cms.law/de/deu/publication/2027-themen-die-sie-bewegen-werden/haltefrist-fuer-kryptowerte-vor-dem-aus"}]},
      {
        cat: "Regelgeving",
        titel: "Bybit EU phases out the USDT stablecoin",
        tekst: "Because Tether (USDT) has no approval under the EU's MiCA rules, Bybit EU has been winding down its USDT services step by step since 14 December. Seven USDT trading pairs disappear on 8 January 2027. Until 28 February 2027 customers can convert USDT one-to-one into USDC free of charge. Withdrawals remain possible.",
        waarom: "Under MiCA, stablecoins without a licence are gradually disappearing from European platforms. Check which stablecoins your platform still supports.",
        bronnen: [
          { naam: "DailyCoin – Bybit EU cuts USDT services", url: "https://dailycoin.com/bybit-eu-restrict-usdt-ahead-of-delisting/" }
        ]
      },
      {
        cat: "Veiligheid",
        titel: "Data leak at Trezor's shipping partner hits 114,133 customers",
        tekst: "At Skladon, a shipping partner of hardware wallet maker Trezor, names, addresses, phone numbers and email addresses of 114,133 customers leaked. Some have already received phishing texts mentioning their name and the device they bought. According to Trezor, the wallets themselves, PINs and recovery phrases are not affected. Breaches were also reported this week at Etherscan and at partners of Coinbase and Bybit.",
        waarom: "A message that knows your name and your device is not genuine for that reason. Never enter your recovery phrase (seed phrase): no company will ever ask for it.",
        bronnen: [
          { naam: "Cointelegraph – Trezor says more data leaked from Skladon", url: "https://cointelegraph.com/news/trezor-says-more-data-leaked-from-skladon-affecting-114k-customers" },
          { naam: "Bitbo – Skladon leak now hits 114,133 customers", url: "https://bitbo.io/news/trezor-skladon-leak-widens/" }
        ]
      },
      {
        cat: "Veiligheid",
        titel: "New hacks at bridges and DeFi projects",
        tekst: "Through the Gala Games bridge an attacker was able to mint billions of GALA tokens; The Block puts the damage at about $4.5 million. The Initia network (about $3.5 million) and, earlier this month, Hylo (about $5.2 million) were drained too.",
        waarom: "Bridges and young DeFi projects remain favourite targets. Never put in more than you can comfortably lose.",
        bronnen: [
          { naam: "The Block – December 2026 archive", url: "https://www.theblock.co/directory/archive/2026/12" }
        ]
      },
      {
        cat: "Technologie",
        titel: "The crypto sector speeds up protection against quantum computers",
        tekst: "Bitcoin developers reworked their 'Waystone' proposal for quantum-resistant signatures and dropped the contested 'Tripwire' part. Coinbase, Binance, Canton and Bittensor also announced steps, and Circle is aiming for a quantum-safe USDC by March 2027.",
        waarom: "Powerful quantum computers could eventually threaten today's cryptography. There is no reason to panic, but this will be one of the big projects of the coming years.",
        bronnen: [
          { naam: "The Block – December 2026 archive", url: "https://www.theblock.co/directory/archive/2026/12" },
          { naam: "CryptoTicker – December 2026 overview", url: "https://cryptoticker.io/en/crypto-news/archiv/2026/12/" }
        ]
      },
      {
        cat: "Bedrijven",
        titel: "Block (Cash App) pays almost $1 billion in money-laundering case",
        tekst: "Block, the company behind the Cash App payment app, is settling with the US Department of Justice because it lacked an adequate anti-money-laundering programme. The Block reports $964 million, CoinDesk about $1 billion.",
        waarom: "Regulators are cracking down on weak controls. As a user, expect stricter identity checks (KYC) on platforms.",
        bronnen: [
          { naam: "The Block – December 2026 archive", url: "https://www.theblock.co/directory/archive/2026/12" },
          { naam: "CoinDesk – latest news", url: "https://www.coindesk.com/nl/webinars" }
        ]
      }
    ],
    agenda: [
      { datum: "23 Dec 2026", tekst: "New ECB interest rates take effect (deposit rate 2.75%)." },
      { datum: "25 Dec 2026", tekst: "Large bitcoin options expiry on Deribit (about $9.5 to 10 billion). It can add extra volatility." },
      { datum: "7 Jan 2027", tekst: "Last day for EU customers to withdraw funds from KuCoin Global." },
      { datum: "8 Jan 2027", tekst: "Bybit EU removes seven USDT trading pairs." },
      { datum: "31 Jan 2027", tekst: "MetaMask ends its staking service." },
      { datum: "Spring 2027", land: "BE", tekst: "First Belgian tax return with the new capital gains tax on crypto (2026 income)." },
      { datum: "31 Jul 2027", land: "DE", tekst: "Germany's Federal Central Tax Office receives the first DAC8 crypto reports, covering 2026." }
    ]
  }
];
