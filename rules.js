const RULES = [

{
title: "⚖️・Sanctions & Punitions",
category: "general",
description: `
🚫 **Freekill** : Ban 24h à 72h

⚠️ **Insulte grave** : Avertissement

🛑 **Racisme / discrimination** : Ban permanent

🔁 **Revenge Kill** : Ban 24h à 48h

📦 **Free-Loot** : Ban 24h

🎭 **Incohérence RP** : Ban 24h à 72h

🪦 **Trash cadavre** : Ban 24h à 48h

😡 **Humiliation otage** : Ban 24h à 72h

🩸 **Torture abusive** : Ban 1 semaine

🚨 **LE RESTE N'EST PAS FINI !** 🚨 

`
},

{
title: "📜・Règlement Général Entreprises",
category: "legal",
description: `
> 🤝 Toute interaction doit être effectuée dans le cadre du respect et de la bienveillance.

> 🎭 Nous sommes dans un jeu RP, ce qui signifie que la majorité des problèmes doivent être traités en jeu. Vous êtes responsables de vos scènes et de ce qu'elles impliquent.

> 🏢 La prise de service est interdite hors du lieu de travail, sauf en cas de livraison.

> 💰 Toute vente doit obligatoirement être notifiée sur la comptabilité de l'Entreprise.

> 🧾 L'argent de l'entreprise doit exclusivement servir à payer les frais de l'entreprise et les salaires, tout autre paiement ne relevant pas de ces deux catégories sera lourdement sanctionné.

> 📊 Favoriser les échanges commerciaux développés (ex : conseils, visites, diagnostic).

> 🎁 Les dons de biens d'entreprise (items, propriétés, services) sont interdits.

> 🚗 Les véhicules d'entreprises sont réservés à une activité professionnelle.

> 📦 Toute livraison doit être effectuée par un véhicule d'entreprise.

> 🚔 Une entreprise ne doit en aucun cas être confrontée à une activité illégale.

> 🏛️ Toute modification, réparation ou ajout d'éléments au sein d'une comptabilité doivent être effectuées par le pôle légal.

> 📄 Chaque entreprise est dans l'obligation de faire un contrat de travail à l'ensemble de ses employés.

> 🧍‍♂️ Les groupes de type Gang et MC peuvent posséder au maximum une seule entreprise, tandis que les organisations de type Famille, Mafia ou Cartel peuvent en posséder jusqu’à deux.
`
},

{
title: "🔧・Règlement Garages",
category: "legal",
description: `
> 🛞 La vente de pneus offroad est interdite pour les véhicules qui ne font pas partie de la catégorie offroad.

> 🔫 Les ajouts d'armes sur les voitures avec possibilités d'ajout d'armes sont strictement interdites.

> 🎵 Les musiques d'ambiance utilisées doivent être en cohérence avec le style et le lore de l'entreprise.

`
},

{
title: "🚘・Règlement Concessionnaire",
category: "legal",
description: `
> ⛔ La vente de véhicules blacklist est totalement interdite. Tout manquement a cette règle menera a un BlackList Légal.

📛 **Véhicules BlackList :**

- Rat Demon
- Deluxo
- Boor Widebody
- Buffalo STX Hellfire
- Buffalo Hellhound
- Gauntlet Hellfire
- Gauntlet CTX
- Taipan
- BF900
- Vagrant
- Patriot Mil-Spec
- Z-Type
- Speedster
- Emerus
- Hurricane
- Patriot Sport
- Toros
- Stafford
- Rampant Rocket

`
},

{
title: "📰・Règlement Weazel News",
category: "legal",
description: `
> ✔️ Tout contenu doit être vérifié par le pôle légal avant d'être publié.

> 🧠 Tout contenu doit être produit de manière professionnelle et sérieuse, sans fautes d'orthographes ou erreur de syntaxe.

> 🚧 Tout accès à des zones restreintes nécessite l'accord du personnel compétent concerné (Ex : Forces de l'ordre sur des scènes de crime, propriétaire sur une propriété privée).

`
},

{
title: "🏠・Règlement Dynasty",
category: "legal",
description: `
> 🏛️ La suppression de propriétés doit obligatoirement se faire sous autorisation du Pôle Légal.

> 📍 Toute propriété doit être placée de manière cohérente (ex : un appartement à l'entrée d'un immeuble, un stockage à l'entrée d'une grange).

`
},

{
title: "🛒・Règlement LTD (Automatique)",
category: "legal",
description: `
> 🎟️ La vente de tickets à gratter est limitée à 10 unités par personne. Le recensement des acheteurs est donc obligatoire.

> 📦 Les livraisons sont limitées à 100 items par livraison.

> 🎶 Les musiques d'ambiance utilisées doivent être en cohérence avec le style et le lore de l'entreprise.

`
},

{
title: "💿・Règlement Rockford Record",
category: "legal",
description: `
> ✔️ Tout contenu doit être vérifié par le pôle légal avant d'être publié.

> ✍️ Tout contenu doit être produit de manière professionnelle et sérieuse, sans fautes d'orthographes ou erreur de syntaxe.

`
},

{
title: "🍔・Règlement Restaurants",
category: "legal",
description: `
> 🎵 Les musiques d'ambiance utilisées doivent être en cohérence avec le style et le lore de l'entreprise.

`
},

{
title: "🎧・Règlement Boîtes de nuit",
category: "legal",
description: `
> 🎶 Les musiques utilisées doivent être en cohérence avec le style et le lore de l'entreprise.

> 🛡️ Toute boîte de nuit est dans le droit de former une équipe de sécurité. Dans ce cadre, ils ont l'autorisation de posséder matraque, tazer & peperspray, du moment qu'ils possèdent la formation appropriée.

`
},

{
title: "🚨・Règlement Global 911",
category: "911",
description: `
> 💬 **COMPORTEMENT HRP :**

- 🤝 LE RESPECT ET LE PLAISIR DE JOUER SONT IMPORTANTS POUR NOUS.

- 🧨 TOUT COMPORTEMENT TOXIQUE, HAINEUX OU NE RESPECTANT PAS LES REGLES DU SERVEUR SE VERRA SANCTIONNE.

- 🌐 VOTRE COMPORTEMENT DOIT ETRE EXEMPLAIRE SUR LES DIFFERENTS DISCORD, MESSAGES PRIVES ET INGAME.

- 🧠 VOUS DEVEZ MODERER VOS PROPOS ET VOTRE HUMOUR DANS LE BUT DE NE BLESSER PERSONNE.

- 🎙️ LE DOUBLE VOCAL EST INTERDIT.

- 📡 LE STREAMHACK EST PASSIBLE DE BAN.

- 📩 ENVIE DE VOUS PLAINDRE ? FAITES NOUS DES COMMENTAIRES ET REPORTS CONSTRUCTIFS PLUTOT QUE DES PHRASES HAINEUSES DANS LES DISCORD.

- 🎭 EN CAS DE MAUVAISE SCENE, JOUEZ LA JUSQU'AU BOUT ET PRIORISEZ LE RP AVANT TOUT REPORT.


> 🧍‍♂️ **REGLEMENT P1 & P2 :**

- ❌ Interdiction d'avoir un personnage illégal tout en ayant en même temps un P2 dans une faction 911.

- 🔄 Toute personne souhaitant quitter une faction 911 pour partir dans l'illégal et vice versa avec le même personnage se verra wipe.


> 📻 **RADIO :**

- 🌊 Interdiction d'utiliser sa radio dans l'eau

- 🔫 Interdiction d'utiliser sa radio quand vous êtes braqué et sous la menace

- 🕳️ Interdiction d'utiliser sa radio lorsque profond sous la terre (ex. sous-terrain)


> 📸 **PHOTOS / PREUVES :**


> Les photos autorisées en RP sont les suivantes :

- 📱 Caméra du Téléphone, Caméras d'entreprises privées (doivent être visibles), Caméra des hélicoptères qui en sont équipés

- 🚫 Il est interdit de prendre de photos en vue 3eme personne

- 🧾 Toute photo RP doit ne pas avoir l'ATH visible pour être considérée comme valide

- 🔭 Il est interdit de prendre des photos avec les jumelles

- 🎥 Les REC de Bodycam sont interdits et non utilisables en RP


> 🕵️ **CORRUPTION :**

- ⛔ La corruption dans les services publics est STRICTEMENT interdite

- 🚫 Il est interdit de commercer ou donner tout équipement FDO

- 🔐 Il est interdit de leak toutes informations privée 911 à autruit

- ❌ Toute action illégale est INTERDITE. Cela signifie qu'il vous est interdit d'effectuer des braquages, vendre de la drogue ou être dans un crew avec de l'XP.


> 📴 **HORS SERVICE :**

- 🚫 Tout équipement, interactions ou menus propres à un job sont interdits d'utilisation hors service (Médecins et pompiers Inclus)

- 📻 Il est interdit d'aller sur une fréquence de Job hors service.


> 🎭 **COHERENCE :**

- 👮 En tant qu'Agent des Forces de l'Ordre, vous vous devez de jouer votre RP en conséquence.

- ⚖️ Tout action que vous commettez peut avoir de gros impacts sur vous, votre faction ou les joueurs en face. Jouez donc en fonction de cela.

- 📜 Vous vous devez de respecter au maximum les lois et ne pas verser dans le ripoux

- 🤲 Vous pouvez laisser partir des individus avec des objets illégaux en fonction des situations en RP. Toutes vos actions doivent être proportionnelles et faites dans un certain sens du Fairplay.

- 🧠 Vous faites partie de la faction qui a le moins à perdre. Agissez donc selon cette donnée. 

> 🎮 **FAIRPLAY :**

- 🫶 Le Fairplay est de mise pour toute situation mineure comme majeure

- 😄 Restez toujours de bonne humeur. Nous sommes sur un jeu, profitez !

- 🪶 Soyez légers sur les procédures si l'individu est coopératif et joue le jeu.

- 🚫 Les raccourcis RP ne sont pas tolérés.

- ❗ Les insinuations HRP en RP ne sont pas acceptées.

`
},

{
title: "👮‍♂️・Règlement Forces de l'ordre",
category: "911",
description: `
> 🛡️ **PREROGATIVES DES FORCES DE L'ORDRE :**

- Les forces de l'Ordre sont composées principalement des services suivants : SASP SUD et SASP NORD.

- Ces factions sont le rempart face à la criminalité et mettent tout en œuvre pour l'enrayer tout en gardant une certaine cohérence dans leurs agissements en évitant le plus possible de dévier de leur ligne directrice : protéger et servir.


> 📋 **LES FORCES DE L'ORDRE DISPOSENT DES PREROGATIVES SUIVANTES :**


> Leurs missions se concentrent, sans s'y réserver :

- 🚓 Patrouilles de proximité

- 👤 Arrestations

- 🏚️ Perquisitions et Descentes

- 📞 Interventions sur appels 911

- 🎪 Protections d'évènements

- 🧠 D'autres divisions au sein de ses unités leurs permettent de se spécialiser et d'étendre leur panel de compétences ainsi que leurs missions.

`
},

{
title: "⚔️・Règlement Utilisation de la force",
category: "911",
description: `
> ⚖️ VOUS DEVEZ RÉPONDRE AVEC LE MÊME DEGRÉ DE L’ATTAQUE POUR CHAQUE ACTION ! 


> Si une personne utilise une ARME NON LETALE (ARME CONTONDANTE)

- Vous devez répondre avec : Tazer / Matraque / Beanbag / Corps à Corps / K9

- Si une personne utilise une ARME LETALE (ARME TRANCHANTE / ARME A FEU / MOLOTOV)


> Vous devez répondre avec : 

- 🔫 Arme de poing pour : Tranchante et Arme de poing en face

- 🪖 Arme Lourde pour : Arme Lourde en face


> 📢 Règles concernant les sommations :


> Celles-ci sont à faire en tous temps et être compréhensibles et audibles sauf si :

- L'opposant vous tire dessus ou dans votre direction ou sur un collègue.

- 🚫 Les sommations en l'air sont par ailleurs interdites.

`
},

{
title: "🧰・Règlement Munitions et GPB",
category: "911",
description: `
> Pour la cohérence, il sera possible d’avoir sur soi-même :


> 🔫 1 Arme de Poing (selon votre division) :


> Glock 17 / Glock 19 : 

- Code 🟢&🟠→ 2 chargeurs (9mm) + celui déjà dans l’arme.

- Code 🔴&⚫→ 4 chargeurs (9mm) + celui déjà dans l’arme.


> 🪖 1 Arme Lourde (si votre grade vous le permet) :

- M4A1 → 2 chargeurs (5.56mm) + celui déjà dans l’arme.  (Sauf unités d'interventions : 5 chargeurs en tout)

- Remington → 2 chargeurs (Calibre 12) + celui déjà dans l’arme.

- HKMP5 → 2 chargeurs (9mm) + celui déjà dans l’arme. (Sauf unités d'interventions : 5 chargeurs en tout)

- 💣 Pour les grenades, cela dépend de votre place inventaire et vos divisions.

- 🦺 Vous n'avez qu'un seul GPB dans votre inventaire + 1 dans le  véhicule (Si vous êtes deux dans le véhicules vous en mettrez 2).

- ⏳ En pleine action, vous ne pouvez pas changer de GPB et si vous en avez plus, vous terminez l'action avant d'aller en rechercher un à l'armurerie. 

`
},

{
title: "🏛️・Règlement Peines de Cellule",
category: "911",
description: `
> 🎯 Soyez toujours dans l’optique que si la personne est dans la cellule, elle a déjà perdu, le but n’est pas de garder quelqu’un pendant 3 jours dans les cellules.


> MINIMALE 1 : Vice de procédure / Bug / Abus de la police.

- Vous avez mal fait votre job ? Cela arrive ! Vous constatez vous même que vous avez fait du WIN RP ou que vous avez arrêté une personne a cause d’une désync, utilisez la Minimale 1


> MINIMALE 2 : Ultra Coopératif qui donne des infos utiles ou casier vierge.


> MINIMALE 3 : L’individu reconnaît ses torts, personne coopérative.


> NOMINALE : L’individu possède un casier judiciaire, personne non coopérative.


> MAXIMALE 1 OU 2 : L’individu est exécrable avec vous, n’est pas du tout coopératif, insulte, bagarre, uniquement avec la validation d’un Procureur ou Command Staff ou Exécutive Staff.

`
},

{
title: "🛑・Règlement Utilisation des herses",
category: "911",
description: `
> Les Herses sont à utiliser avec parcimonie. Les règles les concernant sont les suivantes :

- 📍 Doivent être placées à intersections du lieu de l'intervention

- 🛣️ Doivent être placées à 1 KM en course poursuite

- 👮 Une unité doit être présente et visible à côté

- 🧾 Doivent être validées par un Membre de l'ES / CS (ou Watch Commanding)

- 🧑‍🔧 Doivent être placées par des Membres de la TD/TEB

- 🚧 Une seule présente par véhicule TD/TEB

- 🤝 Doivent être retirées si négociées

`
},

{
title: "🚓・Règlement Poursuites",
category: "911",
description: `
> 🚗 **POURSUITES EN VOITURE :**

- ❌ Il est interdit de PIT un véhicule.


> 👥 Nombre de véhicules par poursuite :

- Si 1 individu dans un véhicule : 1 Adam.

- Si 2 individus dans un véhicule : 1 Adam.

- Si 3 individus dans véhicule : 2 Adam.

- Si 4 individus dans un véhicule : 2 Adam.

- Si Vitres Teintées au max : 2 Adam.


> 🔺 Le nombre de véhicules sur poursuite peut être doublé à partir du moment où :

- 🔫 Une arme lourde est avérée sur un des occupants du véhicule 

- 🧍‍♂️ Le véhicule est signalé comme responsable d'une prise d'otage d'agent des forces de l'ordre ou toute autorité.

- 🏦 Un véhicule est signalé sur un gros braquage (Labos Humane, Pacific, Union Depository...)

- 💥 Un plan pneu ou des tirs directs ont eu lieu sur des forces de l'ordre ou leurs véhicules.

- Si pas d'Adam : 2 Lincoln = 1 ADAM.

- Si pas d'Adam à adapter selon les règles.


> 🏃‍♂️ **POURSUITES A PIEDS :**

- Toujours laisser un temps pour la poursuite. 

- ⚡ Ne pas faire usage du tazer instantanément sauf en cas de plan récup.

- 🔫 Si plan récup utilisation de l'arme létale (Pneus).

- 📢 N'oubliez pas vos trois sommations avant de faire usage de votre tazer.

- 🚫 Il est interdit de tazer une personne qui est armée d’une arme à feu. Privilégiez le beanbag par souci de fairplay.

- 🪜 Il est formellement interdit de tazer ou d'utiliser un beanbag sur un individu qui est sur une échelle.
    - Sauf si l'individu est en bas de celle-ci et/ou commence à la monter.


> 🚁 **HELICOPTERES :**

- ⏱️ Le temps de vol de l'hélicoptère est de 20 minutes

- ⛽ Le temps de refuel de l'hélicoptère est de 8 minutes quoi qu'il arrive

- 📍 Le refuel se fait sur un hélipad approprié pour


> Lieux de refuel :

- Poste de police, Poste de sheriff, Marina, Aéroports et Aérodromes.

- 🚫 Vous ne pouvez pas vous poser sur les toits (Sauf pour un déploiement d'unités ou toits prévus à cet effet.)

- 🔫 Il est interdit de tirer depuis le cockpit de l'hélicoptère sauf unités d'interventions => sur les côtés et sur réplique si l'aéronef est visé uniquement.

`
},

{
title: "🕵️・Règlement Unités d'enquêtes",
category: "911",
description: `
> 🚗 Les Nora : (Véhicules Banalisés avec gyros et sirènes cachées)

- Tenue Civile

- Accréditations Armes Lourdes autorisées (sous demande au CS)

- Plaque FDO apparente lorsque nécessaire


> 🚙 Les Sierra : (Véhicules Full Civils)
Réservés à : Planques, Surveillances, Filatures

- Aucune intervention sauf menace imminente (code 99 ou menace directe sur la Sierra)

- Véhicules undercover/civils (pas de gyros et sirènes sur le véhicule)

- Plaque et Glock dans la boîte à gants

- Porte plaques moyens autorisés à ne sortir qu'en cas d'attaque sur les membres de la Sierra concernée

- Pas d'Armes Lourdes

- Utiliser une Sierra ne vous permet pas de vous comporter comme un gangster, il vous faut garder une certaine cohérence.

- Par conséquent aucun masque ne sera toléré à bord d'une Nora ou Sierra.

- Les divisions d'enquêtes CIO/DB/CIS n'ont en aucun cas le droit de se faire passer pour des groupes illégaux pour obtenir des informations sur des business, noms de groupes etc... mais ne sont pas obligés de crier sur tous les toits qu'ils sont enquêteurs ou des forces de l'ordre.


> 🎯 Guet-Apens :


> Concernant les plans Guet-Apens (rendez-vous afin de piéger un groupe), voici les possibilités :

- Rendez-vous pour commande illégale (Armes)

- Interpellation d'une personne recherchée

- Prises d'informations 

- ⚰️ En faisant des guet-apens à des groupes, vous vous exposez à une Mort-RP (en fonction de la situation).

- 🎭 N'oubliez pas que l'objectif est de créer des trames sur le long terme et de privilégier les scènes à l'interpellation directe et le fairplay.

`
},

{
title: "📂・Règlement Dossiers de Perquisition",
category: "911",
description: `
> Au minimum une de ces conditions doit être respectée pour effectuer une demande de perquisition :

- Propriétaire avec un casier judiciaire

- Preuves du transport d’un objet illégal en grosse quantité à une adresse précise

- Filatures

- Informateurs

- Interrogatoires

- Témoignages

- Preuve du déchargement des objets dans le local en question ou même zone.

- Récidive du déchargement de l’objet illégal dans le même local ou même zone.

- Perquisition pour les projets Wipe afin d’avoir une scène de fin d’enquête.


> 🚨 Concernant le Flagrant Délit :

- 🎥 Clip à donner aux staffs pour preuve et validation (sauf si un est présent sur zone et constate de lui-même.)

- ⚖️ Le DOJ se réserve le droit d'accorder le mandat de perquisition en cas de flagrant délit pour une arme constatée sur zone et si l'individu rentre dans une habitation quelconque avec celle-ci.
`
},

{
title: "🏚️・Règlement Fear Quartiers",
category: "911",
description: `
> Vous devez respecter le Fear Quartier / Zone Sensible.

- Vous pouvez patrouiller dans Grove Street en respectant le Mass RP mais sans oublier que vous êtes dans un quartier chaud.
- Exemple : Vous ne vous baladez pas dans un quartier chaud comme si vous faisiez une visite d'appartement.

( Vous devez respecter ce Fear Quartier pour tous les quartiers et zones sensibles.


> 📌 Disclamer :

- En cas de flagrant délit, de poursuite ou autre situation (en cours et non 15 minutes plus tard), vous pouvez y entrer.
`
},

{
title: "🏥・Règlement Prérogatives des unités de soins",
category: "911",
description: `
> 🏨 Le pôle des soins de San Andreas se concentrent sur deux factions : Le SAMS ainsi que le LSFD avec chacun des missions complémentaires l'un à l'autre.

- 🚒 Le LSFD se concentre principalement sur les soins primaires ainsi que la gestion des accidents routiers avec blessés et la gestion des feux

- 🩺 De son côté le SAMS est le pôle médical par excellence s'occupant des soins importants nécessitant souvent des opérations médicales, les tests psychologiques et autres spécialisations propres aux médecins.


> 📋 LES UNITES DE SOINS DISPOSENT DES PREROGATIVES SUIVANTES :


> 🚒 LSFD :

- Secours en lieux périlleux et gros accidents

- Interventions sur feux divers

- Enquêtes liées aux feux criminels

- Primo Intervenants sur les secours

- Soins légers


> 🩺 SAMS :

- Tests Psychologiques

- Prises de sang

- Coroner et Déclarations de décès diverses

- Soins légers et graves

- Soins demandant des Opérations Complémentaires

`
},

{
title: "📒・Règlement Registre des clients",
category: "911",
description: `
- 💵 Le LSFD devra facturer les transports de blessés effectués, et devra tenir un registre des personnes transportées sur le MDT.

- 🤝 Le SAMS et le LSFD se partageront de manières égales les interventions terrain. 

- 🚨 Si vous observez une scène de NoPain, vous pouvez nous envoyer un report IG ou un ticket avec un rec. Des sanctions pouvant aller jusqu'au ban tomberont, s'il est avéré qu'il s'agit bien d'un NoPain.

`
},

{
title: "🩹・Règlement Blessures et Facturations",
category: "911",
description: `
> 🧬 Les patients qui viennent se faire opérer pour une blessure par balles trois fois dans la même semaine, sont assujeti au Death Note, le chirurgien possède alors la totale liberté de demander une Mort-RP à l’encontre du patient, ou non avec autorisation des Supports / Staff.


> 🔪 Interventions lourdes : Type chirurgies 


> Pour un patient :

- Prix de base : 150$

- Appliquer x2, x3 etc... si plusieurs fois dans la même semaine.

- ⚰️ Mort RP possible si 4 fois dans la même semaine.


> 🩹 Bobologie : Légères blessures sans coma


> Pour un patient :

- Prix de base : 50$

- Appliquer x2, x3, etc... si plusieurs fois dans la même soirée.

- Le patient paiera de plus en plus cher ses soins. Vous n'êtes pas des distributeurs à heal.


> 🧠 Traumas : Blessures moyennes et légères (Comas) ne nécessitant pas de chirurgie.


> Pour un patient :

- Prix de base : 100$

- Appliquer x2, x3, etc... si plusieurs fois dans la même journée.

- ⚰️ Mort RP possible si 8 fois dans la même semaine.


> 😡 Incivilités : Personnes Non réactives, Insultantes et/ou agressives.


> Facture finale : Ajout de + 300$ au montant total.


> 📖 CF : règlement SASP/SAMS/LSFD (merci de l'appliquer)

- Si vous êtes blessé par balles merci de jouer correctement votre Pain RP et pas juste “non la balle est dans le gilet” “la balle m'a éraflée”. Soyez logique en fonction de la scène que vous venez de faire!

- Si le GPB est encore visible, la balle est dans le gilet = la cohérence voudrait que vous soyez en léger état de choc.

- S'il n'y a plus de GPB visible et que vous avez perdu de la santé, la balle vous a touché au corps = Plus de Service pour la soirée. Vous allez donc être en ATA, respectez le !

- Si vous êtes coma, vous vous êtes fait touché = Vous n'aurez donc plus accès à votre Service pour la soirée, potentiellement plus selon l'avis médical.

- Après une fusillade, si vous êtes blessé, vous devez OBLIGATOIREMENT passer à l'hôpital ! Si vous devez déco, allez à l'hôpital et prévenez le médecin.

`
},

{
title: "🕒・Règlement ATA & Mort RP",
category: "911",
description: `
> ⏳ Les ATA (Arrêts de Travail) peuvent aller de 20Min à 4h selon ce barème :


> 15min : Blessures courantes (chute d'une hauteur moyenne...), Blessures Faibles (Balle à la jambe...)


> 30min : Blessures atypiques (chute en montagne...), Blessures Moyennes (Balle au ventre...)


> 2H : Blessures rares (explosion de station essence...), Blessures Lourdes (Balle au niveau de la tête et coeur...) 

- Vous pouvez mettre des ATA qui vont jusqu’à 4h, si les ATA n’ont pas été respectées par un joueur. 

- Vous pouvez demander la Mort RP si cela n’est pas respecté encore.


> 👮 Concernant les Forces de l'Ordre et leurs ATA :

- Mort RP possible de l'Agent si celui-ci tombe par balles 10 fois dans la même semaine.

- Vous devez notifier le staff et faire la demande sur le salon SAMS-Staff à chaque Mort RP pour les raisons citées plus haut (avec preuves), sinon celle-ci ne sera pas appliquée.

`
},

{
title: "🕶️・Règlement Général Illégal",
category: "illegal",
description: `
> 🚫 Le PPA est interdit pour les membres de l’illégal, y compris via un tiers.


> 🪦 Il est interdit de porter un corps.


> 🕺 Les roulades, déplacements abusifs (straff) et tirs sans discussion préalable sont interdits.


> 🚓 Le vol de véhicules appartenant aux services publics (banalisés ou non) est strictement interdit.

`
},

{
title: "👥・Règlement Factions et Slots",
category: "illegal",
description: `
> 📊 Nombre de slots maximum:

PF : Illimité
 (minimum 4 / maximum 6 membres)

GANG : 6 gangs maximum
 (minimum 5 / maximum 15 membres)

MC : 2 MC maximum
 (minimum 5 / maximum 13 membres)

FAMILLE : 4 familles maximum
 (minimum 5 / maximum 10 membres)

MAFIA : 2 mafias maximum
 (minimum 5 / maximum 10 membres)

CARTEL : 1 cartel  maximum
 (minimum 5 / maximum 10 membres)

`
},

{
title: "🎖️・Règlement Leader de Factions",
category: "illegal",
description: `
> 👑 Les leads ont des responsabilités importantes, aussi bien en IC (in-character) qu’en OOC (out-of-character).

> ⚖️ Il est essentiel de gérer correctement votre groupe et d’éviter tout problème inutile.

> 📌 Ce que l’on attend de vous :

- Responsabilité totale : vous êtes responsable de votre groupe et devez veiller à ne pas propager de haine HRP envers les joueurs, le staff ou d’autres groupes.

- Donner l’exemple : restez cohérent, irréprochable et fair-play en toutes circonstances.

`
},

{
title: "💥・Règlement Fusillade",
category: "illegal",
description: `
> 🔫 Les armes lourdes sont autorisées sans limitation, mais chaque utilisation entraîne des conséquences.

> 🎭 Une fusillade doit toujours être le dernier recours. ( On veut prioriser le RP )


Forces de l’ordre:

> ⚰️ Toute fusillade contre la police expose à une Mort RP en cas de coma.


> 🚓 Le SASP intervient à la première balle tirer : privilégiez la fuite plutôt que le super-héroïsme.


Règles de positionnement:

> ⛔ Il est strictement interdit de prendre de la hauteur lors d’un échange de tirs.


Tirs depuis un véhicule:

> 🚗 Les drive-by sont autorisés uniquement pour les passagers, à condition :

- de ne pas tuer le groupe adverse,

- d’effectuer une revendication obligatoire.

- Le groupe ciblé ne peut pas riposter.

- Toute fusillade hors véhicule nécessite une revendication préalable.

- Un tir non revendiqué peut entraîner une Mort RP.

> 🚨 Tout déclenchement abusif d’une fusillade sera sévèrement sanctionné.

`
},

{
title: "🪢・Règlement Prise d'otage",
category: "illegal",
description: `
> 🚫 Les faux otages sont strictement interdits.

> 👥 Le nombre maximum d’otages par scène est de 5, hors braquages et scènes spéciales.

> 🗣️ Il est interdit d’empêcher un otage de parler ou d’agir avec ses ravisseurs:

- Un otage doit pouvoir parler et interagir. L'empêcher de RP est interdit.

> 🩺 Il est strictement interdit de braquer un SAMS en service.

`
},

{
title: "☠️・Règlement Mort RP & Conséquences",
category: "illegal",
description: `
> 🩸 Les blessures ont de réelles conséquences pour votre personnage.

> 🔪 Chaque balle reçue, chaque coup de couteau, chaque accident représente un danger réel.

> ⚰️ Une accumulation de PK (Player Kill) peut entraîner un CK (Character Kill).

> 🩺 Les SAMS sont libres de décider si votre personnage survit ou non, dans le respect de la cohérence RP.

`
},

{
title: "💊・Règlement Drogues & Trafic",
category: "illegal",
description: `
> 🚫 Interdictions générales:

- Il est interdit de longer les murs afin de repérer des laboratoires.

- 🚗 La vente de drogue depuis un véhicule (moto, quad, voiture, vélo) est interdite.

- 🏍️ Il est interdit d’utiliser une moto pour fuir ou être récupéré après une vente.


> ⏱️ Temps obligatoire après vente:

- Après avoir vendu votre dernier pochon, vous devez rester sur la zone de vente pendant au minimum 2 minutes, même sans marchandise.


> 🎭 Cette règle vise à :

- Garantir un RP cohérent.

- Éviter les ventes de type hit and run.

- Favoriser les interactions (SASP, groupes, civils),

- Donner un rythme plus réaliste aux scènes.


> 🤖 Vente aux PNJ:

- La vente aux PNJ est interdite pour les Familles les Mafias et le Cartel.

- Privilégiez la vente aux joueurs ou civils.


> 🚓 Intervention de la DOA ou du SASP:

- Les agents peuvent intervenir uniquement en flagrant délit.

> 🏃 Les poursuites se font à pied et en véhicules :

- Si un agent utilise une voiture pour une poursuite, la poursuite peut se faire en voiture.

- En revanche, si l’agent est à pied, vous devez également rester à pied.

- Cela vise à garantir le fair-play.

`
},

{
title: "🚔・Règlement Courses Poursuites",
category: "illegal",
description: `
> 📜 Principes généraux des poursuites:

- Les courses-poursuites doivent rester réalistes, cohérentes et équilibrées des deux côtés.

- Respectez les règles du Powergaming, PainRP etc...

- Acceptez le Loose RP : perdre fait partie du jeu.

- Toute poursuite doit s’inscrire dans une logique RP crédible.


> ⛔ Il est strictement interdit:

- de faire un PIT volontaire (percuter un véhicule pour le faire tourner),

- 🌊 de fuir à la nage pour mettre fin à une poursuite.


> 🔄 Plan Récupération / Changement de véhicule:

> Il est interdit de :

- monter dans un autre véhicule sans justification RP.


> Changement de véhicule autorisé uniquement si :

- la poursuite dure depuis au moins 15 minutes,


> ⚠️ Risque important:

- Si la police parvient à vous braquer lors d’un changement de véhicule et que vous ne vous conformez pas aux ordres, ils sont autorisés à ouvrir le feu.

- Abuser des changements de véhicules sans raisons valable entraînera des sanctions sévères.


> 🚚 Plan Mule:

- Le plan mule est autorisé, à condition d’être utilisé sans abus et avec une scène RP cohérente.

> Conditions:

- Peut être déclenché après 10 minutes de poursuite effective.

- Limité à 1 utilisation toutes les 10 minutes.

- Doit être réalisé avec un véhicule approprié:

- Mule, Speedo, Bus, etc...


> En cas d’échec:

- Un nouveau plan mule ne pourra être tenté qu’après 10 minutes supplémentaires.


> ❗ Attention:

- Des abus répétés pourront entraîner la suppression totale de cette règle.


> 🛞 Plan Pneu:

- Le plan pneu est une action risquée et strictement encadrée.


> Conditions:

- Autorisé uniquement après 20 minutes de poursuite.

- Limité à 1 utilisation toutes les 20 minutes.

- Minimum 2 véhicules poursuivants engagés.

- Ne peut viser qu’un seul véhicule de la poursuite.

- Tout usage abusif, non justifié ou irréaliste pourra entraîner des sanctions.

`
},

{
title: "🚗・Règlement Liste des véhicules",
category: "illegal",
description: `
> 📌 Important: 

- Il n’existe pas de liste générale des véhicules. La seule liste valable sera celle que vous établirez en fonction du lore de votre groupe.

- Dans votre dossier, vous devrez inclure une liste de 12 à 15 véhicules (véhicules de transport inclus), que vous serez obligés d’utiliser en jeu. Aucun autre véhicule en dehors de cette liste ne sera autorisé.

> 🏍️ Pour les MC (Moto Clubs):

- 10 à 12 motos.

- véhicules supplémentaires (véhicules de transport inclus).


> ❓ Pourquoi ce système ?

- Nous avons mis en place cette règle car, bien que nous recevons d’excellents dossiers avec des véhicules cohérents avec le lore des groupes, nous constatons trop souvent que ces listes ne sont pas respectées en jeu, au profit de véhicules "meta".

- En respectant cette règle, vous garantissez une meilleure immersion et cohérence pour tout le serveur.

`
},

{
title: "🤝・Règlement Alliances",
category: "illegal",
description: `
> Les alliances entre groupes, organisations ou factions sont autorisées, mais doivent impérativement respecter le cadre RP et le règlement du serveur.

> 📜 Règles générales:

- Une alliance doit être justifiée RP (histoire commune, intérêts partagés, conflit externe, etc.).

- Toute alliance doit être déclarée au staff via les moyens prévus (ticket / dossier / canal dédié).

- Une alliance n’est pas permanente : elle peut évoluer, se rompre ou être remise en question RP.


> ⛔ Interdictions:

- Les alliances purement HRP sont strictement interdites.

- Le chain-alliance (plusieurs groupes alliés pour dominer une zone ou un conflit) est interdit sans validation du staff.

- Une alliance ne doit en aucun cas servir à contourner les limites de membres ou les règles de guerre.


> ⚔️ Conflits & guerres:

- Une alliance ne permet pas d’intervenir librement dans tous les conflits d’un groupe allié.

- Toute intervention doit être cohérente RP et justifiée par l’histoire de l’alliance.

- En cas de guerre majeure, le staff se réserve le droit de limiter ou refuser certaines alliances pour préserver l’équilibre du serveur.


> 🚨 Sanctions:

> Tout non-respect de ces règles pourra entraîner:

- Avertissement

- Sanctions allant jusqu’au ban

- Suppression immédiate de l’alliance

`
},

{
title: "💰・Règlement Racket",
category: "illegal",
description: `
> Le racket est autorisé en jeu uniquement s’il est réalisé dans un cadre RP cohérent et dans le respect des règles du serveur.


> 📌 Conditions obligatoires:

- Le racket doit être justifié RP (pression, dette, protection, conflit, etc.).

- La victime doit être consciente et en capacité de jouer le RP.

- Le racket doit être effectué avec une menace crédible et cohérente.

- Un délai raisonnable doit être laissé à la victime pour réagir ou coopérer.


> ⛔ Interdictions:

- Racket sans interaction RP (menace inexistante ou irréaliste).

- Racket en chaîne (racket répété d’un même joueur/groupe sur une courte durée).

- Racket visant uniquement à appauvrir ou nuire HRP.

- Racket sur un joueur AFK, en scène RP majeure ou en ticket staff.


> 📏 Limites & règles spécifiques:

- Le montant ou les biens demandés doivent rester raisonnables et proportionnés à la scène.

- Le vol de véhicule lors d’un racket, seul le véhicule peut être volé exceptionnellement, pas les clés ni la propriété et doit rester cohérent RP.

- Le nombre de racketteurs doit être équilibré par rapport à la victime.


> 🚨 Sanctions:


> Tout non-respect de ces règles pourra entraîner :

- Avertissement

- Ban temporaire

- Interdiction de pratiquer le racket en cas d’abus répétés

`
},

{
title: "🏪・Règlement Récupération de business",
category: "illegal",
description: `
> La récupération d’un business est autorisée en jeu uniquement dans un cadre RP structuré et cohérent.


> 📌 Conditions obligatoires :

- La récupération doit être justifiée RP (dettes, pression, conflit, abandon, trahison…).

- Le propriétaire doit être présent et en capacité de jouer le RP.

- La récupération doit se dérouler sur plusieurs scènes RP si nécessaire.


> ⛔ Interdictions :

- Récupération instantanée ou forcée sans RP préalable.

- Récupération visant uniquement un avantage économique ou HRP.

- Pressions irréalistes ou scènes abusives.


> 📏 Règles spécifiques :

- Le business doit rester cohérent avec le lore du groupe récupérateur.

- Le staff peut refuser ou annuler la récupération pour préserver l’équilibre RP.


> 🚨 Sanctions :

- Avertissement

- Ban temporaire

- Annulation de la récupération

- Sanctions aggravées en cas d’abus répétés
`
},

{
title: "💵・Règlement Rançons",
category: "illegal",
description: `
> La demande de rançon est autorisée uniquement dans un cadre RP crédible et cohérent.


> 📌 Conditions obligatoires :

- Justification RP (enlèvement, dette, représailles…).

- L’otage doit être conscient et capable de jouer la scène.

- La menace doit être crédible.

- Un délai raisonnable doit être laissé pour la négociation.


> ⛔ Interdictions :

- Rançon sans otage ou sans scène RP.

- Rançon irréaliste ou excessive.

- Rançon répétée sur un même joueur/groupe.

- Exécution sans négociation possible.


> 📏 Règles spécifiques :

- Montant cohérent avec la scène.

- Communication RP uniquement.

- Le staff peut interrompre la scène.


> 🚨 Sanctions :

- Avertissement

- Ban temporaire

- Annulation de la rançon

- Sanctions lourdes en cas de récidive
`
},

{
title:"🏦・Règlement braquages",
category:"illegal",
type:"table",
headers:["Type","Personnes","Véhicules","Otages","Attente SASP","Limite"],
rows:[
["Supérette",4,1,0,"5 minutes","Illimités"],
["ATM",4,1,1,"5 minutes","Illimités"],
["Fleeca",8,3,2,"10 minutes","1 / jour / groupe"],
["Bijouterie",8,3,2,"10 minutes","1 / jour / groupe"],
["Armurerie",12,4,4,"15 minutes","1 / semaine / groupe"]
]
},

{
title:"🔫・Règlement Armes autorisées par groupe",
category:"illegal",
type:"weapons",
groups:[
{
name:"👤 Indépendant",
list:"pistolxm3 ×2 · snspistol ×2 · flare ∞ · parachute ∞"
},
{
name:"👥 PF",
list:"(Base Indépendant) + ceramicpistol ×2 · molotov ×10"
},
{
name:"🟥 Gang",
list:"pistolxm3 ×6 · snspistol ×6 · ceramicpistol ×4 · molotov ×20 · pistol ×10 · pistol_mk2 ×5 · combatpistol ×3 · pistol50 ×1 · vintagepistol ×5 · microsmg ×3 · minismg ×3 · machinepistol ×2 · dbshotgun ×1 · flare ∞ · parachute ∞"
},
{
name:"🏍️ MC",
list:"(Base Gang) + smg_mk2 ×3 · sawnoffshotgun ×2 · compactrifle ×1"
},
{
name:"👪 Famille",
list:"pistolxm3 ×9 · snspistol ×9 · ceramicpistol ×6 · molotov ×25 · pistol ×10 · pistol_mk2 ×5 · combatpistol ×6 · pistol50 ×2 · vintagepistol ×7 · microsmg ×5 · minismg ×5 · machinepistol ×3 · dbshotgun ×2 · smg_mk2 ×4 · sawnoffshotgun ×2 · compactrifle ×2 · smg ×2 · assaultrifle ×2 · stickybomb ×1 · flare ∞ · parachute ∞"
},
{
name:"👪 Mafia",
list:"pistolxm3 ×9 · snspistol ×9 · ceramicpistol ×10 · molotov ×25 · pistol ×10 · pistol_mk2 ×6 · combatpistol ×10 · pistol50 ×4 · vintagepistol ×10 · microsmg ×7 · minismg ×7 · machinepistol ×5 · dbshotgun ×3 · smg_mk2 ×6 · sawnoffshotgun ×3 · compactrifle ×3 · smg ×3 · assaultrifle ×3 · pumpshotgun ×1 · assaultrifle_mk2 ×1 · stickybomb ×1 · flare ∞ · parachute ∞"
},
{
name:"👪 Cartel",
list:"pistolxm3 ×9 · snspistol ×9 · ceramicpistol ×10 · molotov ×25 · pistol ×10 · pistol_mk2 ×6 · combatpistol ×10 · pistol50 ×4 · vintagepistol ×10 · microsmg ×7 · minismg ×7 · machinepistol ×5 · dbshotgun ×3 · smg_mk2 ×6 · sawnoffshotgun ×3 · compactrifle ×3 · smg ×3 · assaultrifle ×3 · pumpshotgun ×1 · assaultrifle_mk2 ×1 · stickybomb ×1 · flare ∞ · parachute ∞"
}
]
},

];