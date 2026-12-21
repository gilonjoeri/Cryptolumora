/* CryptoLumora — résumés hebdomadaires (français). Semaine la plus récente en premier. Mis à jour chaque semaine.
   Chaque article : notre propre résumé en français + sources. Aucun conseil d'achat ou de vente.
   Le champ "cat" garde la clé néerlandaise (Markt, Macro, Regelgeving, Veiligheid, Technologie, Bedrijven) ; le site la traduit.
   Le champ "land" (BE, NL, FR, ES) limite un article aux lecteurs de ce pays. */
window.CB_NIEUWS = [
  {
    week: 51, jaar: 2026, periode: "14–20 décembre 2026", gepubliceerd: "21 décembre 2026",
    titel: "Le bitcoin chahuté, l'UE écarte KuCoin et l'hameçonnage progresse",
    kort: "Le bitcoin a oscillé cette semaine entre environ 43 800 $ et un peu plus de 47 000 $, pour finir à peu près où il avait commencé. L'ether s'est mieux repris. La BCE a relevé ses taux pour la troisième fois de l'année, l'UE a interdit les transactions avec KuCoin Global et une série de fuites de données alimente un hameçonnage ciblé.",
    cijfers: [
      { label: "Bitcoin", waarde: "≈ 47 000 $", sub: "19 déc. · environ 60 % sous le sommet d'oct. 2025" },
      { label: "Ether", waarde: "≈ 1 574 $", sub: "19 déc. · bond d'environ 10 %" },
      { label: "Taux de dépôt BCE", waarde: "2,75 %", sub: "à partir du 23 décembre" },
      { label: "Sentiment", waarde: "Peur extrême", sub: "indice Fear & Greed en décembre" }
    ],
    items: [
      {
        cat: "Markt",
        titel: "Le bitcoin glisse à 43 800 $ puis repasse au-dessus de 47 000 $",
        tekst: "Le bitcoin a commencé la semaine lundi autour de 47 200 $, puis a reculé mardi et mercredi jusqu'à environ 43 800 $, sur fond de craintes liées aux taux et de sorties d'argent des ETF bitcoin. Samedi, le cours est repassé au-dessus de 47 000 $ quand ces sorties se sont arrêtées et que les investisseurs qui pariaient sur une baisse ont dû fermer leurs positions (un « short squeeze »). Selon les données on-chain, la part des bitcoins détenus à perte atteint son plus haut niveau depuis onze ans, et JPMorgan décrit un positionnement nettement pessimiste des investisseurs.",
        waarom: "Des variations de 5 % ou plus en une journée restent normales. Qui a acheté près du sommet de 2025 est aujourd'hui en forte perte. D'où notre règle : n'investissez que l'argent que vous pouvez vraiment perdre.",
        bronnen: [
          { naam: "CryptoTicker – aperçu de décembre 2026", url: "https://cryptoticker.io/en/crypto-news/archiv/2026/12/" },
          { naam: "The Block – archives de décembre 2026", url: "https://www.theblock.co/directory/archive/2026/12" }
        ]
      },
      {
        cat: "Markt",
        titel: "L'ether passe sous 1 400 $, puis reprend 10 %",
        tekst: "Ethereum est passé sous 1 400 $ en début de semaine, avant de bondir d'environ 10 % samedi, vers 1 574 $, son plus haut niveau depuis début décembre. Dans le même temps, davantage de validateurs quittent le staking qu'il n'en arrive. L'application de portefeuille MetaMask a annoncé l'arrêt de son service de staking le 31 janvier.",
        waarom: "Le staking n'est pas sans risque : un service peut s'arrêter et en sortir peut demander un délai. Lisez toujours les conditions avant de bloquer vos cryptos.",
        bronnen: [
          { naam: "CryptoTicker – aperçu de décembre 2026", url: "https://cryptoticker.io/en/crypto-news/archiv/2026/12/" },
          { naam: "The Block – archives de décembre 2026", url: "https://www.theblock.co/directory/archive/2026/12" }
        ]
      },
      {
        cat: "Macro",
        titel: "La BCE relève ses taux pour la troisième fois cette année",
        tekst: "Le 17 décembre, la Banque centrale européenne a porté son taux de dépôt de 2,50 % à 2,75 %, avec effet au 23 décembre. Elle invoque le choc énergétique qui maintient l'inflation à un niveau élevé ; l'inflation de la zone euro atteignait 3,7 % en novembre. La Fed américaine (début décembre) et la Banque du Japon (cette semaine) ont aussi relevé leurs taux.",
        waarom: "Des taux plus élevés rendent l'épargne et les obligations plus attractives et éloignent souvent l'argent des placements risqués comme la crypto. Les crédits dans la zone euro deviennent aussi plus chers.",
        bronnen: [
          { naam: "Euronews – la BCE relève ses taux pour la troisième fois en 2026", url: "https://euronews.com/2026/12/17/ecb-raises-interest-rates-for-third-time-in-2026-as-energy-shock-keeps-inflation-high" },
          { naam: "Business Today – chiffres d'inflation de la zone euro", url: "https://www.businesstoday.com.my/2026/12/18/ecb-raises-interest-rates-by-25-basis-points-citing-inflation-pressure/" }
        ]
      },
      {
        cat: "Regelgeving",
        titel: "L'UE interdit les transactions avec KuCoin Global : retirez vos fonds avant le 7 janvier",
        tekst: "Dans son 22e paquet de sanctions contre la Russie, l'UE a imposé une interdiction de transactions à la plateforme KuCoin Global. Les clients européens concernés ont jusqu'au 7 janvier 2027 pour mettre fin à leur relation avec la plateforme et retirer leurs fonds. KuCoin conteste la décision et compte saisir la justice. Selon la plateforme, l'entité autrichienne KuCoin EU n'est pas visée.",
        waarom: "Vous avez encore des cryptos sur KuCoin Global ? N'attendez pas le dernier jour. Cela montre aussi pourquoi il est important de choisir une plateforme disposant d'un agrément européen MiCA.",
        bronnen: [
          { naam: "The Block – KuCoin Global conteste l'interdiction de l'UE", url: "https://theblock.co/news/regulation/2026-12-17-kucoin-global-challenge-eu-transaction-ban-russia-sanctions-urges-users-withdraw-funds-455938" },
          { naam: "crypto.news – interdiction de KuCoin dans l'UE, date limite du 7 janvier", url: "https://crypto.news/kucoin-eu-ban-january-7-withdrawal-deadline/" }
        ]
      },
      {
        cat: "Regelgeving", land: "NL",
        titel: "Pays-Bas : le Sénat adopte le nouveau box 3, la crypto taxée chaque année sur sa hausse de valeur à partir de 2029",
        tekst: "Le 15 décembre, le Sénat néerlandais a adopté la loi sur le rendement réel en box 3 et une loi modificative. À partir du 1er janvier 2029, le box 3 taxera le rendement réel. Les cryptos détenues dans votre propre portefeuille seront alors imposées chaque année sur leur variation de valeur, même sans vente ; les actions et la plupart des autres placements ne le seront qu'à la vente. Le gouvernement évoque un taux de 35,5 % (38,5 % au-delà de 60 000 € de rendement) et un rendement exonéré de 1 800 €. Il veut aussi taxer la crypto seulement à la vente à partir de 2030, mais il faudra une loi distincte. En 2027 et 2028, le système forfaitaire actuel reste en place.",
        waarom: "Rien ne change pour vous en 2027 et 2028. À partir de 2029, une hausse du cours peut coûter de l'impôt même sans vente. Les détails peuvent encore évoluer.",
        bronnen: [
          { naam: "Taxence – le Sénat approuve le nouveau box 3 (en néerlandais)", url: "https://www.taxence.nl/nieuws/eerste-kamer-stemt-in-met-nieuw-box-3-stelsel/" },
          { naam: "PwC – Senate passes WWR: new box 3 system from 2029 (en anglais)", url: "https://www.pwc.nl/en/insights-and-publications/tax-news/income/senate-passes-wwr--new-box-3-system-from-2029.html" }
        ]
      },
      {"cat": "Regelgeving", "titel": "ESMA : vérifiez que votre prestataire crypto est agréé", "tekst": "Le 15 décembre, l'autorité européenne ESMA a publié une nouvelle mise en garde aux consommateurs, relayée par des autorités nationales comme la CONSOB. Depuis le 1er juillet 2026, seuls les prestataires agréés peuvent offrir des services crypto aux clients de l'UE, et eux seuls offrent la protection de MiCA. Un nom connu ne suffit pas.", "waarom": "Avant d'ouvrir un compte ou de déplacer des cryptos, cherchez le nom exact de la plateforme dans le registre de l'ESMA. Cela prend deux minutes et peut vous éviter de grosses pertes.", "bronnen": [{"naam": "Teleborsa – L'ESMA met en garde les épargnants (en italien)", "url": "https://www.borsaitaliana.it/borsa/notizie/teleborsa/finanza/cripto-l-esma-avverte-i-risparmiatori-verificate-che-il-vostro-operatore-sia-autorizzato-189_2026-12-15_TLB.html?lang=it"}, {"naam": "Soldionline – Pourquoi un nom connu ne suffit pas (en italien)", "url": "https://www.soldionline.it/notizie/economia-politica/cripto-lallarme-esma-perche-non-basta-che-loperatore-sia-famoso"}]},
      {"cat": "Regelgeving", "land": "DE", "titel": "Allemagne : la réforme fiscale crypto n'est pas adoptée", "tekst": "Le projet du ministère allemand des Finances visant à imposer les cryptos achetées à partir de 2027 comme revenus de capitaux, à un taux forfaitaire de 25 % et sans la durée de détention d'un an, n'a pas été adopté lors du conseil des ministres du 16 décembre. On ne sait pas si et comment le projet reviendra en 2027. D'ici là, les règles actuelles s'appliquent : les gains sur des cryptos détenues plus d'un an restent exonérés.", "waarom": "Rien ne change pour l'instant. Conservez vos dates d'achat et vos relevés de transactions : ils prouvent depuis combien de temps vous détenez vos cryptos, quoi qu'il advienne de la réforme.", "bronnen": [{"naam": "Stuttgarter Zeitung – Comment le bitcoin sera imposé dès 2027 (en allemand)", "url": "https://www.stuttgarter-zeitung.de/wirtschaft/steuern-auf-kryptowaehrungen-wie-werden-bitcoin-und-co-ab-2027-versteuert-79872024.html"}, {"naam": "CMS – La durée de détention des cryptos bientôt supprimée ? (en allemand)", "url": "https://cms.law/de/deu/publication/2027-themen-die-sie-bewegen-werden/haltefrist-fuer-kryptowerte-vor-dem-aus"}]},
      {
        cat: "Regelgeving",
        titel: "Bybit EU abandonne progressivement le stablecoin USDT",
        tekst: "Comme Tether (USDT) n'est pas agréé selon les règles européennes MiCA, Bybit EU réduit pas à pas ses services en USDT depuis le 14 décembre. Sept paires de trading en USDT disparaîtront le 8 janvier 2027. Jusqu'au 28 février 2027, les clients peuvent convertir gratuitement leurs USDT en USDC à un pour un. Les retraits restent possibles.",
        waarom: "Avec MiCA, les stablecoins non agréés disparaissent peu à peu des plateformes européennes. Vérifiez quels stablecoins votre plateforme accepte encore.",
        bronnen: [
          { naam: "DailyCoin – Bybit EU réduit ses services en USDT", url: "https://dailycoin.com/bybit-eu-restrict-usdt-ahead-of-delisting/" }
        ]
      },
      {
        cat: "Veiligheid",
        titel: "Fuite de données chez le transporteur de Trezor : 114 133 clients touchés",
        tekst: "Chez Skladon, un partenaire logistique du fabricant de portefeuilles matériels Trezor, les noms, adresses, numéros de téléphone et adresses e-mail de 114 133 clients ont fuité. Certains ont déjà reçu des SMS d'hameçonnage mentionnant leur nom et l'appareil acheté. Selon Trezor, les portefeuilles eux-mêmes, les codes PIN et les phrases de récupération ne sont pas concernés. Des fuites ont aussi été signalées cette semaine chez Etherscan et chez des partenaires de Coinbase et de Bybit.",
        waarom: "Un message qui connaît votre nom et votre appareil n'est pas authentique pour autant. Ne saisissez jamais votre phrase de récupération : aucune entreprise ne vous la demandera.",
        bronnen: [
          { naam: "Cointelegraph – Trezor : davantage de données ont fuité chez Skladon", url: "https://cointelegraph.com/news/trezor-says-more-data-leaked-from-skladon-affecting-114k-customers" },
          { naam: "Bitbo – la fuite chez Skladon touche 114 133 clients", url: "https://bitbo.io/news/trezor-skladon-leak-widens/" }
        ]
      },
      {
        cat: "Veiligheid",
        titel: "Nouveaux piratages de bridges et de projets DeFi",
        tekst: "Via le bridge de Gala Games, un attaquant a pu créer des milliards de jetons GALA ; The Block évalue le préjudice à environ 4,5 millions de dollars. Le réseau Initia (environ 3,5 millions de dollars) et, plus tôt dans le mois, Hylo (environ 5,2 millions de dollars) ont aussi été vidés.",
        waarom: "Les bridges et les jeunes projets DeFi restent des cibles privilégiées. N'y mettez jamais plus que ce que vous pouvez perdre sans problème.",
        bronnen: [
          { naam: "The Block – archives de décembre 2026", url: "https://www.theblock.co/directory/archive/2026/12" }
        ]
      },
      {
        cat: "Technologie",
        titel: "Le secteur crypto accélère sa protection contre les ordinateurs quantiques",
        tekst: "Les développeurs de Bitcoin ont remanié leur proposition « Waystone » de signatures résistantes au quantique et abandonné le volet contesté « Tripwire ». Coinbase, Binance, Canton et Bittensor ont aussi annoncé des mesures, et Circle vise un USDC protégé contre le quantique d'ici mars 2027.",
        waarom: "Des ordinateurs quantiques puissants pourraient un jour menacer la cryptographie actuelle. Pas de panique, mais ce sera l'un des grands chantiers des prochaines années.",
        bronnen: [
          { naam: "The Block – archives de décembre 2026", url: "https://www.theblock.co/directory/archive/2026/12" },
          { naam: "CryptoTicker – aperçu de décembre 2026", url: "https://cryptoticker.io/en/crypto-news/archiv/2026/12/" }
        ]
      },
      {
        cat: "Bedrijven",
        titel: "Block (Cash App) paie près d'un milliard de dollars dans une affaire de blanchiment",
        tekst: "Block, l'entreprise derrière l'application de paiement Cash App, conclut un accord avec le ministère américain de la Justice faute d'un programme anti-blanchiment suffisant. The Block évoque 964 millions de dollars, CoinDesk environ 1 milliard.",
        waarom: "Les autorités sanctionnent les contrôles insuffisants. En tant qu'utilisateur, attendez-vous à des vérifications d'identité (KYC) plus strictes sur les plateformes.",
        bronnen: [
          { naam: "The Block – archives de décembre 2026", url: "https://www.theblock.co/directory/archive/2026/12" },
          { naam: "CoinDesk – dernières actualités", url: "https://www.coindesk.com/nl/webinars" }
        ]
      }
    ],
    agenda: [
      { datum: "23 déc. 2026", tekst: "Entrée en vigueur des nouveaux taux de la BCE (taux de dépôt 2,75 %)." },
      { datum: "25 déc. 2026", tekst: "Grosse échéance d'options bitcoin sur Deribit (environ 9,5 à 10 milliards de dollars). Elle peut ajouter de la volatilité." },
      { datum: "7 janv. 2027", tekst: "Dernier jour pour les clients européens pour retirer leurs fonds de KuCoin Global." },
      { datum: "8 janv. 2027", tekst: "Bybit EU supprime sept paires de trading en USDT." },
      { datum: "31 janv. 2027", tekst: "MetaMask arrête son service de staking." },
      { datum: "Printemps 2027", land: "BE", tekst: "Première déclaration fiscale belge avec la nouvelle taxe de 10 % sur les plus-values crypto (revenus 2026)." },
      { datum: "31 juil. 2027", land: "DE", tekst: "L'office fédéral allemand des impôts reçoit les premières déclarations crypto DAC8, portant sur 2026." }
    ]
  }
];
