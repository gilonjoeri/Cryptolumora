/* CryptoLumora — résumés hebdomadaires (français). Semaine la plus récente en premier. Mis à jour chaque semaine.
   Chaque article : notre propre résumé en français + sources. Aucun conseil d'achat ou de vente.
   Le champ "cat" garde la clé néerlandaise (Markt, Macro, Regelgeving, Veiligheid, Technologie, Bedrijven) ; le site la traduit.
   Le champ "land" (BE, NL, FR, ES) limite un article aux lecteurs de ce pays. */
window.CB_NIEUWS = [
  {
    week: 52, jaar: 2026, periode: "21–27 décembre 2026", gepubliceerd: "28 décembre 2026",
    titel: "Le bitcoin remonte vers 50 000 $, les comptes Binance ferment et Coinbase perd de l'argent d'entreprise",
    kort: "Le bitcoin a progressé d'environ 6 % cette semaine et s'est échangé au-dessus de 50 000 $ pendant trois jours, tandis que l'ether gagnait environ 2,4 %. Le sentiment est resté en peur extrême. Les comptes Binance en France, en Espagne, en Italie et en Pologne ferment le 31 décembre, et un bug chez Coinbase a permis à un attaquant de prendre de l'argent de l'entreprise, sans toucher aux fonds des clients selon la plateforme.",
    cijfers: [
      { label: "Bitcoin", waarde: "≈ 49 300 $", sub: "27 déc. · +6,1 % cette semaine" },
      { label: "Ether", waarde: "≈ 1 579 $", sub: "27 déc. · +2,4 % cette semaine" },
      { label: "Taux de dépôt BCE", waarde: "2,75 %", sub: "depuis le 23 décembre" },
      { label: "Sentiment", waarde: "16 · peur extrême", sub: "indice Fear & Greed, 27 déc." }
    ],
    items: [
      {
        cat: "Markt",
        titel: "Le bitcoin gagne 6 % et touche 50 000 $ trois jours de suite",
        tekst: "Le bitcoin est tombé à environ 44 468 $ lundi, puis a bondi mardi et progressé encore jeudi, lorsque les ETF bitcoin au comptant américains ont attiré 281,7 millions de dollars lors d'une séance raccourcie, leur plus forte entrée depuis le 8 décembre. Vendredi, le cours a atteint environ 50 705 $, au-dessus de 50 000 $ pour la première fois depuis le 10 décembre, et il s'est aussi échangé au-dessus de ce niveau samedi et dimanche, pour clôturer la semaine vers 49 282 $, en hausse de 6,1 %. L'ether a progressé d'environ 2,4 % à près de 1 579 $, et les ETF ether ont attiré 36,4 millions de dollars jeudi. Sur les quatre jours de bourse, les ETF bitcoin n'ont pourtant gagné que 7,6 millions de dollars nets, et décembre reste à environ 1,7 milliard de dollars de sorties.",
        waarom: "Une hausse de 6 % alors que le sentiment est en peur extrême (16 sur l'indice Fear & Greed) montre à quelle vitesse les cours et l'humeur peuvent basculer. Quiconque a acheté près du sommet de 2025 reste en lourde perte : n'investissez que de l'argent que vous pouvez vraiment vous permettre de perdre.",
        bronnen: [
          { naam: "ByStock – Crypto weekly report, week 52", url: "https://bystock.fun/report/2026-w52" },
          { naam: "CryptoWatchDesk – Bitcoin ETFs draw $281.7M on Christmas Eve", url: "https://cryptowatchdesk.com/news/etf-desk-dec-24-bitcoin-etfs-281-7-million-christmas-eve-inflow-erases-weekly-outflows-ether-36-4-million" }
        ]
      },
      {
        cat: "Macro",
        titel: "Les taux plus élevés de la BCE entrent en vigueur, la Fed reste encore plus haut",
        tekst: "La troisième hausse de taux de la Banque centrale européenne en 2026 est entrée en vigueur le 23 décembre : le taux de dépôt est passé de 2,50 % à 2,75 %. La BCE pointe le choc énergétique qui maintient l'inflation élevée ; en novembre, l'inflation de la zone euro était de 3,7 %. Aux États-Unis, la fourchette cible de la Réserve fédérale est de 4,00 % à 4,25 % depuis le 10 décembre. La Fed décide à nouveau les 26–27 janvier et la BCE le 4 février.",
        waarom: "Des taux plus élevés rendent l'épargne et les obligations plus attractives et les emprunts plus chers, ce qui retire souvent de l'argent des actifs risqués comme les cryptos. C'est une des raisons pour lesquelles la reprise reste fragile.",
        bronnen: [
          { naam: "InfoDaily – ECB and Fed raise rates in December", url: "https://www.infodaily.net/business/ecb-fed-bank-of-england-rates-december-2026" },
          { naam: "The Bleecker Journal – Interest rates are rising again", url: "https://thebleeckerjournal.com/story/fed-ecb-interest-rates-2026" }
        ]
      },
      {
        cat: "Regelgeving",
        titel: "Le registre MiCA atteint environ 437 entreprises ; Bitget EU obtient une licence autrichienne",
        tekst: "Le fichier du registre de l'ESMA du 22 décembre compte 437 entreprises crypto autorisées. Le nouveau grand nom est Bitget EU, autorisée par la FMA autrichienne le 18 décembre et annoncée le 21 décembre pour cinq services, avec un passeport pour 29 pays, bien que son site européen ne soit pas encore opérationnel et qu'aucune date de lancement n'ait été donnée. KuCoin EU figure toujours comme autorisée, alors que la FMA lui a interdit d'exercer le 7 décembre en raison de ses contrôles de sanctions. Binance ne figure toujours pas du tout dans le registre.",
        waarom: "Une licence n'est pas une garantie de sécurité, et le registre peut avoir du retard sur l'action d'un superviseur. Avant de déposer, cherchez le nom juridique exact de votre plateforme dans le registre de l'ESMA.",
        bronnen: [
          { naam: "Kivorent News – ESMA MiCA register: 437 crypto firms", url: "https://kivorent.news/stories/esma-mica-register-kucoin-bitget-banks" },
          { naam: "CryptoCodes – Bitget MiCA licence in Austria (in German)", url: "https://www.cryptocodes.eu/de/nachrichten/bitget-mica-lizenz-oesterreich-21-dezember-2026" }
        ]
      },
      {
        cat: "Regelgeving",
        titel: "Les comptes Binance en France, en Espagne, en Italie et en Pologne ferment le 31 décembre",
        tekst: "Binance n'a toujours pas de licence MiCA, et les comptes en France, en Espagne, en Italie et en Pologne, limités aux retraits depuis le 1er juillet, ferment à compter du 31 décembre. Les soldes restants paient depuis le 29 novembre des frais mensuels de 0,025 % ou 10 USDC, le montant le plus élevé des deux, avec un nouveau prélèvement après le 24 décembre. Les cryptos encore présentes après le 31 décembre sont traitées comme inactives et peuvent être converties ou transférées selon les conditions de Binance.",
        waarom: "Vous détenez encore des cryptos sur Binance dans un de ces pays ? Retirez-les avant le 31 décembre, vers une plateforme autorisée ou votre propre portefeuille. Vérifiez quelle société Binance vos conditions nomment, car c'est elle qui décide si votre compte ferme.",
        bronnen: [
          { naam: "BeInCrypto – Binance users in 4 EU countries", url: "https://beincrypto.com/binance-eu-accounts-close-december-31/" },
          { naam: "VarsCoin – Binance EU account closures on 31 December", url: "https://varscoin.com/en/news/binance-mica-eu-account-closure-december-2026" }
        ]
      },
      {
        cat: "Regelgeving",
        titel: "Les États-Unis finalisent les règles sur les stablecoins avant l'entrée en vigueur de la loi le 18 janvier",
        tekst: "Le 22 décembre, le superviseur bancaire américain OCC a dit qu'il pourrait assouplir, au cas par cas, la règle imposant aux émetteurs de stablecoins de paiement un coussin de douze mois de dépenses. Le lendemain, le Trésor américain a publié sa règle définitive : les émetteurs jusqu'à 10 milliards de dollars de stablecoins peuvent rester sous supervision de leur État si les règles de celui-ci sont substantiellement similaires aux règles fédérales, et les émetteurs déjà autorisés par un État bénéficient d'une période de transition jusqu'à douze mois. La loi fédérale sur les stablecoins, le GENIUS Act, entre en vigueur le 18 janvier 2027.",
        waarom: "Les stablecoins en dollars reçoivent des règles plus strictes aux États-Unis. En Europe, MiCA décide déjà quels stablecoins les plateformes peuvent vous proposer, ce qui explique pourquoi certaines pièces en dollars disparaissent sans cesse des plateformes européennes.",
        bronnen: [
          { naam: "PlainBTC – Treasury and OCC adjust US stablecoin rules", url: "https://plainbtc.com/articles/treasury-occ-genius-act-stablecoin-rules-safe-harbor-dec-2026" },
          { naam: "CoinAlertNews – OCC rethinks stablecoin buffer", url: "https://coinalertnews.com/news/2026/12/23/occ-stablecoin-buffer-treasury-rules" }
        ]
      },
      {
        cat: "Veiligheid",
        titel: "Bug chez Coinbase : de l'argent d'entreprise pris, les fonds des clients intacts",
        tekst: "Le jour de Noël, Coinbase a confirmé que quelqu'un avait exploité un bug de son traitement des dépôts pour prendre une partie de l'argent de l'entreprise. Le bug a été corrigé et, selon Coinbase, il n'y a eu aucun accès à ses systèmes ou à ses comptes et aucun impact sur les fonds des clients. Coinbase n'a donné aucun montant ; les analystes qui suivent la blockchain estiment 80 à 86 millions de dollars, surtout en USDC avec un peu de bitcoin enveloppé. Le 26 décembre, une société de sécurité a dit qu'environ 604 000 USDC liés à l'attaquant avaient été gelés chez la plateforme Bybit.",
        waarom: "Même une grande plateforme cotée peut être touchée par un bug logiciel. Attendez-vous à des messages d'hameçonnage utilisant cette nouvelle, ne partagez jamais votre phrase de récupération et envisagez de ne pas tout laisser sur une seule plateforme.",
        bronnen: [
          { naam: "CoinDesk – Coinbase exploited for $80 million", url: "https://www.coindesk.com/business/2026/12/25/coinbase-exploited-for-usd80-million" },
          { naam: "DexSheet – Coinbase says bug was used to take corporate cash", url: "https://dexsheet.com/changes/2026-12-25-coinbase-deposit-bug-exploited-corporate-cash-taken/" }
        ]
      },
      {
        cat: "Veiligheid",
        titel: "La plateforme turque Paribu perd 13,6 millions de dollars ; d'anciennes autorisations vidées ailleurs",
        tekst: "Dans la soirée du 22 décembre, 39 transactions ont déplacé environ 13,6 millions de dollars des portefeuilles chauds de la plateforme turque Paribu en une douzaine de minutes, avant que son moteur de règles refuse d'autres demandes. Les retraits ont rouvert le 23 décembre, et Paribu dit couvrir la perte sur ses propres fonds, avec plus de la moitié déjà remplacée au 26 décembre. Le 24 décembre, le Butter Network a été exploité via d'anciennes autorisations de jetons dans les portefeuilles des utilisateurs, avec des estimations entre 2,8 et plus de 4 millions de dollars.",
        waarom: "Les portefeuilles chauds et les autorisations oubliées restent des cibles favorites. Révoquez les autorisations que vous n'utilisez plus et ne laissez que de petits montants sur les plateformes.",
        bronnen: [
          { naam: "The Onchain Diary – Paribu hack: $13.6M from hot wallets", url: "https://theonchaindiary.com/articles/paribu-hot-wallet-hack/" },
          { naam: "CryptoNews – Crypto hacks tracker 2026", url: "https://cryptonews.mobile/crypto-hacks" }
        ]
      },
      {
        cat: "Regelgeving", land: "ES",
        titel: "Espagne : la CNMV met en garde contre cinq sites non autorisés",
        tekst: "Le 21 décembre, le superviseur espagnol CNMV a publié cinq nouvelles mises en garde contre des entreprises non enregistrées ni autorisées en Espagne. Trois d'entre elles vendent des cryptos ou de l'intelligence artificielle : une prétendue plateforme avec son propre portefeuille, des formules de minage promettant jusqu'à 2,5 % de profit par jour et un robot de trading IA. Aucune ne peut proposer de services d'investissement ou crypto en Espagne.",
        waarom: "Des profits quotidiens promis sont un signe classique de fraude. Vérifiez tout prestataire dans le registre de la CNMV ou de l'ESMA avant de déposer de l'argent.",
        bronnen: [
          { naam: "ComprarBitcoinsLocal – CNMV puts five crypto websites on its blacklist (in Spanish)", url: "https://www.comprarbitcoinslocal.com/2026/12/22/cnmv-cinco-webs-lista-negra-cripto-diciembre/" }
        ]
      },
      {
        cat: "Regelgeving", land: "DE",
        titel: "Allemagne : la BaFin met en garde contre 177 sites de trading IA",
        tekst: "Depuis le 22 décembre, le superviseur allemand BaFin met en garde contre 177 sites quasi identiques qui promettent jusqu'à 950 € par jour grâce au trading crypto assisté par IA. Selon la BaFin, les exploitants proposent des services bancaires et crypto sans autorisation et usurpent l'identité d'autres entreprises. C'est déjà la troisième série de mises en garde autour du même montant de 950 €.",
        waarom: "Une étiquette IA ne change rien à l'obligation d'autorisation. Cherchez l'entreprise dans la base de données de la BaFin et ne payez jamais d'argent supplémentaire pour soi-disant débloquer vos profits.",
        bronnen: [
          { naam: "anwalt.de – BaFin warns about 177 crypto websites (in German)", url: "https://www.anwalt.de/rechtstipps/ki-trading-erfahrungen-bafin-warnt-vor-177-krypto-seiten-295286.html" }
        ]
      },
      {
        cat: "Regelgeving", land: "IT",
        titel: "Italie : la CONSOB bloque huit sites de plus, 400 cette année",
        tekst: "Le 23 décembre, le superviseur italien CONSOB a ordonné le blocage de huit sites supplémentaires, dont trois offraient des services crypto sans autorisation. Cela porte le total de 2026 à 400 sites bloqués, 24 % de plus que les 322 de 2025 ; 151 des blocages de cette année concernaient les cryptos. Depuis juillet 2019, la CONSOB a fait bloquer 1 922 sites, dont 275 pour des activités crypto.",
        waarom: "Un site bloqué peut rester accessible depuis l'étranger, donc un site qui fonctionne ne prouve rien. Vérifiez que l'exploitant est autorisé avant d'investir.",
        bronnen: [
          { naam: "CONSOB – Press release of 23 December 2026 (in Italian)", url: "https://www.consob.it/web/area-pubblica/w/comunicato-stampa-del-23-dicembre-2026" }
        ]
      },
      {
        cat: "Regelgeving", land: "BE",
        titel: "Belgique : échanger des cryptos avant la fin de l'année peut compter comme un gain imposable",
        tekst: "Depuis le 1er janvier 2026, la Belgique taxe les gains crypto réalisés à 10 % au-delà d'une exonération annuelle de 10 000 € par personne, en gestion normale du patrimoine privé ; les gains spéculatifs peuvent être taxés à 33 %. Chaque échange compte comme une vente, y compris l'échange d'une pièce contre une autre ou contre un stablecoin. Rien n'est retenu sur les cryptos : vous devez donc déclarer vous-même les gains de 2026 dans la déclaration que vous déposez en 2027.",
        waarom: "Échanger contre un stablecoin n'évite donc pas l'impôt en Belgique. Gardez un relevé de chaque transaction et de la valeur de vos pièces au 31 décembre 2025, qui sert de point de départ pour les avoirs plus anciens.",
        bronnen: [
          { naam: "CryptoTax.be – Crypto tax in Belgium: 2026 in review", url: "https://cryptotax.be/en/blog/crypto-belasting-2027-wat-verandert" },
          { naam: "Hemelaer Invest – Crypto tax in Belgium 2026", url: "https://www.hemelaer-invest.com/en/blog/crypto-tax-belgium/" }
        ]
      }
    ],
    agenda: [
      { datum: "31 déc. 2026", tekst: "Les comptes Binance en France, en Espagne, en Italie et en Pologne ferment. Retirez avant." },
      { datum: "7 janv. 2027", tekst: "Dernier jour pour les clients européens pour retirer leurs fonds de KuCoin Global." },
      { datum: "8 janv. 2027", tekst: "Bybit EU supprime sept paires de trading en USDT." },
      { datum: "18 janv. 2027", tekst: "La loi américaine sur les stablecoins (GENIUS Act) entre en vigueur." },
      { datum: "26–27 janv. 2027", tekst: "Décision de taux de la Réserve fédérale américaine." },
      { datum: "31 janv. 2027", tekst: "MetaMask arrête son service de staking." },
      { datum: "4 févr. 2027", tekst: "Décision de taux de la BCE." },
      { datum: "Printemps 2027", land: "BE", tekst: "Première déclaration fiscale belge avec la nouvelle taxe de 10 % sur les plus-values crypto (revenus 2026)." },
      { datum: "31 juil. 2027", land: "DE", tekst: "L'office fédéral allemand des impôts reçoit les premières déclarations crypto DAC8, portant sur 2026." }
    ]
  },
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
