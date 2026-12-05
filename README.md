# 🧩 CAMPUS VOICE — Bug dans la Matrice

> **« Faire apparaître l'inattendu au milieu du normal. »**

## 📌 Présentation du défi

Dans le cadre du défi **« Bug dans la Matrice »**, le projet **CAMPUS VOICE** intègre volontairement des anomalies dans son interface et ses fonctionnalités.

Ces anomalies sont dissimulées au sein d'éléments familiers du site : propositions, votes, formulaires, listes d'utilisateurs et quiz. Elles semblent parfois anodines, mais deviennent progressivement étranges, incohérentes ou impossibles.

L'objectif est de surprendre les utilisateurs, de stimuler leur curiosité et de les encourager à remettre en question ce qu'ils voient à l'écran.

## 📊 Bilan des anomalies

Au total, **29 incohérences** ont été intégrées dans trois dimensions temporelles : le passé, le présent et le futur.

| Dimension | Éléments concernés | Nombre d'anomalies |
|:---|:---|:---:|
| ⏳ Passé | REISAR, Worldwide Weather Watcher et cartes d'événements | 6 |
| 🕒 Présent | Anomalies dans l'interface CAMPUS VOICE | 4 |
| 🔮 Futur | ORION Quiz | 19 |
| | **TOTAL** | **29** |

---

# ⏳ 1. PASSÉ — Les traces d'une autre réalité

Cette première dimension introduit des incohérences dans les contenus et les informations présentés sur le site.

### 1.1 Projet REISAR

**Anomalie : ordre inversé des dialogues**

Les lignes de dialogue sont volontairement affichées dans l'ordre inverse.

L'utilisateur doit lire le contenu de bas en haut pour retrouver le sens normal de la conversation.

### 1.2 Worldwide Weather Watcher

Deux anomalies ont été intégrées :

**A. Un bouton qui semble avoir une volonté propre**

Le bouton « Je veux voir » change de texte à chaque clic :

1. « Ne me découvre pas »
2. « Non ! »
3. « Mais tu ne comprends pas ? »
4. « Arrête de me harceler ! »
5. « Succès ! »

Après le quatrième clic, le bouton « Retour » affiche également un message inattendu :

**« Bon, tu as gagné ! »**

**B. Des descriptions inversées**

Comme dans REISAR, les lignes de description sont affichées dans l'ordre inverse, obligeant l'utilisateur à les lire de bas en haut.

### 1.3 Cartes d'événements

**Anomalie : les titres ne correspondent pas aux contenus**

Trois cartes présentent des incohérences entre leurs titres et les informations affichées :

| Titre affiché | Contenu réellement présenté |
|:---|:---|
| La Nuit de l'Info 2025 | Journée Portes Ouvertes 2026 |
| Journée Portes Ouvertes 2026 | Nuit de l'Info 2026 à l'ESSTHS |
| FAST – L'innovation par le collage | Innovation provenant d'une autre faculté que l'École d'ingénieurs de Saint-Nazaire |

Ces incohérences donnent l'impression que les informations du passé ont été mélangées.

---

# 🕒 2. PRÉSENT — La réalité commence à se dérégler

Cette dimension introduit quatre anomalies directement dans les fonctionnalités habituelles de CAMPUS VOICE.

### 2.1 Une heure impossible

**Emplacement :** Propositions & Votes  
**Élément concerné :** Aménagement d'un espace de détente

Le dernier accès de l'auteur affiche une heure impossible :

`02:99`

Au survol de cette information, le nom de l'auteur change temporairement et devient :

`Étudiant #04`

Après le survol, l'information initiale réapparaît.

### 2.2 Un pourcentage supérieur à 100 %

**Emplacement :** Propositions & Votes  
**Élément concerné :** Système de vote

Après le vote sur la proposition d'aménagement de l'espace de détente, les résultats affichent :

- Votes positifs : 26
- Pourcentage : 104 %

La barre de progression corail dépasse volontairement sa limite habituelle.

Un message supplémentaire apparaît :

`LIMITE DÉPASSÉE – 104 %`

L'interface conserve l'apparence d'un système de vote classique, mais ses résultats sont mathématiquement incohérents.

### 2.3 Des choix impossibles dans les formulaires

**Emplacement :** Réclamations  
**Élément concerné :** Listes déroulantes

Deux options inhabituelles sont ajoutées aux formulaires :

| Champ | Option anormale |
|:---|:---|
| Catégorie | Espace-temps / Bâtiment B-0 |
| Priorité | Déjà résolue hier |

Ces choix semblent provenir d'une réalité différente de celle du campus.

### 2.4 L'utilisateur invisible

**Emplacement :** Liste des utilisateurs en ligne

Le site affiche une liste d'utilisateurs connectés :

- Étudiant 102 : En ligne
- Étudiant 204 : En ligne
- Administrateur : En ligne
- Vous : En ligne

Cependant, un cinquième utilisateur mystérieux apparaît de manière intermittente :

**INCONNU**

Cet utilisateur apparaît et disparaît sans explication, comme si quelqu'un observait les activités du site en arrière-plan.

**Principe technique envisagé : WebSockets et présence simulée**

Le fonctionnement repose sur un système de présence en temps réel :

1. Chaque client se connecte au serveur via WebSockets.
2. Le serveur diffuse régulièrement la liste des utilisateurs connectés.
3. Un mécanisme côté serveur simule aléatoirement la connexion et la déconnexion de l'utilisateur `INCONNU`.
4. L'interface actualise automatiquement la liste à chaque événement de présence.

Ainsi, `INCONNU` apparaît dans la liste sans qu'un véritable utilisateur soit connecté derrière ce nom.

---

# 🔮 3. FUTUR — ORION QUIZ

**19 incohérences intégrées dans une expérience interactive.**

ORION Quiz représente la dimension futuriste du défi. Il s'agit d'un quiz dans lequel les anomalies ne concernent pas uniquement les réponses, mais également la structure, l'accessibilité, le comportement et l'apparence de l'interface.

### 3.1 Le bouton qui fuit la souris (6 anomalies)

Le bouton de validation adopte un comportement inattendu :

1. Il échappe au curseur à chaque clic.
2. Il saute instantanément au lieu de glisser.
3. Il perturbe la navigation des utilisateurs au clavier.
4. Il continue de bouger même après le dernier clic.
5. Sa boîte de sélection rétrécit progressivement.
6. Le défi devient pratiquement impossible sur téléphone ou pour les personnes ayant des difficultés motrices.

### 3.2 Structure de la page (3 anomalies)

1. Présence de code dupliqué dont une copie n'est jamais utilisée.
2. Nombres écrits directement dans le code (`7`, `14`), qui deviennent incorrects lorsque le quiz évolue.
3. Hiérarchie des titres incohérente, avec des niveaux sautant une étape.

### 3.3 Comportement de l'application (3 anomalies)

1. Le passage à la question suivante provoque une nouvelle lecture complète de la page par les lecteurs d'écran et renvoie le clavier en haut de page.
2. Le calcul du résultat ne prend en compte que la question en cours.
3. Certains clics sont traités deux fois.

### 3.4 Score et contenu (4 anomalies)

1. Des réponses négligentes rapportent un point.
2. La bonne réponse est systématiquement la réponse la plus longue.
3. Le texte mélange le vouvoiement et le tutoiement.
4. Les plages de scores associées aux différents résultats sont inégales : 6, 5 et 4.

### 3.5 Apparence et accessibilité (3 anomalies)

1. Une boîte de résultat possède la même couleur que l'arrière-plan et devient difficile à distinguer.
2. La hauteur de la page change brusquement sur téléphone.
3. L'écran de défi n'est pas annoncé comme bloquant aux technologies d'assistance.

---

# 📋 4. Récapitulatif des anomalies du présent

| Anomalie | Emplacement | Manifestation |
|:---|:---|:---|
| Heure impossible | Proposition de détente | Heure `02:99` |
| Pourcentage anormal | Système de vote | `104 %` et 26 votes positifs |
| Choix impossibles | Formulaire de réclamation | Bâtiment B-0 et « Déjà résolue hier » |
| Utilisateur invisible | Liste des utilisateurs en ligne | `INCONNU` apparaît et disparaît |

---

# 🎯 5. Objectif et expérience utilisateur

Les anomalies de CAMPUS VOICE ont été pensées pour s'intégrer naturellement dans les fonctionnalités existantes du site.

Plutôt que de présenter une succession d'erreurs évidentes, le projet cherche à créer une expérience progressive :

- **Surprise :** l'utilisateur découvre un détail inhabituel.
- **Doute :** il commence à se demander si ce qu'il voit est normal.
- **Exploration :** il examine les autres fonctionnalités à la recherche d'incohérences.
- **Découverte :** il comprend que le site dissimule volontairement plusieurs anomalies.

Cette approche transforme la navigation classique en une expérience interactive où chaque élément peut cacher quelque chose d'inattendu.

# 🏁 Conclusion

À travers ses **29 anomalies**, CAMPUS VOICE propose une interprétation originale du défi « Bug dans la Matrice ».

En mélangeant des incohérences temporelles, des comportements impossibles, des informations contradictoires et des interactions inattendues, le projet brouille progressivement la frontière entre fonctionnement normal et dysfonctionnement volontaire.

Le visiteur n'est plus simplement un utilisateur du site : il devient un observateur qui doit apprendre à détecter les anomalies cachées dans son environnement numérique.

> **« Et si le bug n'était pas une erreur, mais un message ? »**

---

*Projet CAMPUS VOICE — Défi Bug dans la Matrice*