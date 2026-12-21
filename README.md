# Déchiffrage Piano

Une appli gratuite de **déchiffrage pour pianistes et claviéristes** : lecture de notes sur double portée (clé de Sol et clé de Fa), lecture de grilles d'accords en notation rythmique et morceaux du répertoire, toujours au métronome.

C'est la petite sœur de [Déchiffrage Guitare](https://mlevan8395.github.io/lecture-guitare/) et de [Déchiffrage Basse](https://mlevan8395.github.io/dechiffrage-basse/). Elle est conçue pour les élèves de piano et de clavier musiques actuelles et jazz en conservatoire.

👉 **Utiliser l'appli :** https://mlevan8395.github.io/dechiffrage-piano/

## Installer l'appli

- **Android** (Chrome) : ouvre le site, puis touche **Installer l'appli** en haut de la page, ou menu ⋮ → **Installer l'application**.
- **iPhone / iPad** (Safari) : bouton Partager → **Sur l'écran d'accueil**.
- **Ordinateur** (Chrome, Edge) : icône d'installation dans la barre d'adresse.

L'appli fonctionne ensuite **hors ligne**, son compris. Elle se met à jour toute seule à chaque ouverture avec une connexion.

## Ce qu'on y trouve

Les deux premiers onglets se travaillent de deux façons : par **niveaux** (une progression toute faite : 31 niveaux pour la lecture de notes, 19 pour la lecture de grille) ou en **réglages libres**.

| Onglet | Contenu |
|---|---|
| **Lecture de notes** | Partition générée sur la portée de chaque main : main droite seule, main gauche seule, mains alternées ou mains ensemble. La progression part de la position de Do (Do3 à Sol3 à droite, Do2 à Sol2 à gauche), passe par les mains à l'octave, le mouvement contraire, les notes tenues, les positions de Sol et de Fa, le passage du pouce, puis deux octaves et toute la tessiture. À la main gauche : notes tenues, fondamentale et quinte, basse en noires, accords plaqués, basse + accords (valse), basse d'Alberti, arpèges brisés. Les partitions suivent une vraie harmonie, dans l'ordre du cours d'harmonie : I et V, puis I – IV – V – ii – vi, la 7e de dominante, les dominantes secondaires et le iv mineur, le ii – V – I du jazz, enfin les couleurs de Fauré et de Debussy (7e et 9e majeures, accords parallèles). La mélodie pose une note de l'accord sur chaque temps fort, avec des notes de passage et des broderies entre deux. Tonalités jusqu'à 5 dièses ou 5 bémols (et modulations aux tons voisins), mesures à 4/4, 3/4, 2/4 et 6/8, des rondes aux doubles croches et aux syncopes, notes de passage chromatiques, articulations, et des nuances introduites peu à peu : p et f, puis mp et mf, les crescendos et decrescendos, enfin pp, ff et les contrastes subits (elles s'entendent dans le son). Batterie pop, ballade ou jazz en option. Réponse affichée sur le clavier (corail pour la main droite, violet pour la main gauche). |
| **Lecture de grille** | Une grille d'accords en notation rythmique (barres obliques) : on joue l'accord écrit sur le rythme écrit. Les grilles sont les séquences harmoniques usuelles : I – IV – V, I – V – vi – IV, doo-wop, canon, ii – V – I (majeur et mineur), I – vi – ii – V, cadence andalouse, échange intermodal (iv, ♭VI, ♭VII), cycle des quintes, blues 12 mesures, blues jazz, vamp funk. Triades, tétrades ou voicings sans fondamentale (types A et B) ; état fondamental ou voix proches (renversements choisis pour la conduite des voix) ; main gauche sur la fondamentale ou non. Styles pop, ballade, valse, funk et jazz, avec batterie et basse (contrebasse en walking pour le jazz). La réponse s'affiche sur le clavier **et sur la double portée**. |
| **Répertoire** | Des morceaux à lire tels qu'ils sont écrits, à deux mains ou main par main (l'appli joue alors l'autre main, en gris sur la partition), classés par niveau : comptines et thèmes simples (Frère Jacques, Au clair de la lune, Ah ! vous dirai-je, maman, l'Ode à la joie, Jingle Bells), le Menuet en Sol de Petzold, Greensleeves, la Mélodie op. 68 n° 1 de Schumann, le début du Prélude en Do de Bach et de la Lettre à Élise, la Sonate K. 545 et le thème de la K. 331 de Mozart, la Gymnopédie n° 1 de Satie, des préludes (n° 4, 6, 7, 20), des mazurkas et une valse de Chopin, la Consolation n° 3 de Liszt, et trois rags de Scott Joplin (The Entertainer, Solace, Maple Leaf Rag). Les nuances sont écrites sur la partition. |
| **Partager** | QR code et lien vers l'appli, ou vers l'exercice en cours (même niveau, mêmes réglages libres ou même morceau, même tempo) : en scannant le code, l'élève arrive directement sur l'exercice. |

Tempo lent, moyen ou rapide, réglable de 5 en 5 ; croches droites ou swing, et clic sur 2 et 4 en option.

## Clavier MIDI et correction

- **Clavier MIDI** (USB ou Bluetooth) : bouton « 🎹 Clavier MIDI », dans Chrome ou Edge (ordinateur, tablette Android). Safari, iPhone et iPad ne gèrent pas le MIDI.
- **Clavier à l'écran** : on peut aussi jouer directement sur le clavier affiché, à la souris ou au doigt.
- **Résultat** : dès qu'on joue au clavier MIDI (ou sur le clavier à l'écran), l'appli affiche à l'arrêt le pourcentage de notes correctes (justes et en place), ou d'accords corrects en lecture de grille. Rien ne s'affiche pendant le jeu.
- **Notes vertes ou rouges** (case à cocher) : chaque note passe en vert ou en rouge pendant le jeu.

## Principes

- **Aucune donnée collectée.** Pas de compte, pas de publicité ; les réglages restent dans le navigateur.
- **Notation française** : notes seules en Do, Ré, Mi… (le Do du milieu du clavier = Do3) ; accords et tonalités en lettres (C, Am7, « en G »).
- Les niveaux sont dans `contenu/niveaux.js`, une ligne par niveau : on peut les modifier, en ajouter ou les déplacer sans toucher au code.
- Les grilles sont dans `contenu/grilles.js` et les morceaux dans `contenu/repertoire.js` : on peut en ajouter sans toucher au code (le mode d'emploi est en tête de chaque fichier).

## Crédits

- Glyphes musicaux de la partition (clés, altérations, silences) : tracés de la police GNU FreeFont (FreeSerif), utilisés selon son exception de police ; dièse, bémol et bécarre : police DejaVu Sans.
- Piano (`sons/piano`) : [Salamander Grand Piano](https://archive.org/details/SalamanderGrandPianoV3) d'Alexander Holm, mis en forme par [Tone.js](https://github.com/Tonejs/audio), licence [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/deed.fr). Fichiers raccourcis et convertis en mono.
- Basse électrique (`sons/basse`) : échantillons de [Karoryfer Samples](https://www.karoryfer.com/karoryfer-samples), mis en forme par Nicholaus Brosowsky ([tonejs-instruments](https://github.com/nbrosowsky/tonejs-instruments)), licence [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/deed.fr).
- Batterie (`sons/batterie`) : Virtuosity Drums, domaine public ([CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.fr)).
- Contrebasse en pizzicato (`sons/contrebasse`) : [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE) de Versilian Studios, domaine public (CC0).
- Répertoire (`contenu/repertoire.js`, licence CC BY-NC-SA 4.0) : Chopin d'après les « First Editions of Fryderyk Chopin's Music » de l'Institut Fryderyk Chopin ([chopinscores.org](https://chopinscores.org), CC BY 4.0) ; Mozart et Joplin d'après les éditions numériques de [Craig Stuart Sapp](https://github.com/craigsapp) (CC BY-NC-SA 4.0) ; Liszt, Satie et Schumann d'après les saisies du [Mutopia Project](https://www.mutopiaproject.org) (CC BY 4.0, domaine public, CC BY-SA) ; arrangements des mains gauches des morceaux traditionnels © Mickael Le Van.
- Le métronome est un son de synthèse fabriqué par l'appli.

## Licence

© 2026 Mickael Le Van, **tous droits réservés** (voir [`LICENSE`](LICENSE)). Reproduction, diffusion et usage commercial interdits sans autorisation écrite de l'auteur. Les éléments de tiers cités restent sous leur propre licence.
