// ============================================================================
//  Déchiffrage Piano — les niveaux (contenu pédagogique)
//  © 2026 Mickael Le Van – Tous droits réservés (voir LICENSE).
//
//  Une ligne = un niveau. On peut modifier, ajouter ou déplacer des lignes sans toucher au code.
//  t : la phrase qui décrit le niveau (affichée quand on l'ouvre).
//
//  LECTURE DE NOTES
//    mains      : "md" main droite seule, "mg" main gauche seule, "alt" mains alternées (une mesure chacune),
//                 "ens" mains ensemble (la main droite lit la mélodie, la main gauche joue ce que dit mg)
//    mg         : avec mains "ens" : "unisson" (les deux mains à l'octave), "contraire" (mouvement contraire),
//                 "tenue" (fondamentale tenue toute la mesure), "blanches" (fondamentale puis quinte),
//                 "noires" (basse en noires), "quintes" (quinte à vide), "plaques" (accords plaqués),
//                 "accords" (basse + accords, comme une valse), "alberti" (basse d'Alberti), "arpeges" (arpèges brisés), "mix" (un peu de tout)
//    zone       : "pos5" position de 5 doigts sur la tonique (Do3 à Sol3 en C pour la main droite, Do2 à Sol2 pour la gauche),
//                 "pos5var" positions de 5 doigts qui changent (sur I, IV et V), "oct" une octave (passage du pouce),
//                 "oct2" deux octaves, "large" toute la tessiture (lignes supplémentaires)
//    armures    : les tonalités possibles, en nombre d'altérations (+ dièses, − bémols) ; "change" = changements d'armure
//    rythme     : la valeur la plus courte : 1 rondes, 2 blanches, 3 noires, 4 croches, 5 doubles croches, 6 syncopes
//    intervalle : l'intervalle mélodique le plus grand (1 seconde, 2 tierce … 7 octave)
//    mesures    : les chiffrages possibles ("4/4", "3/4", "2/4", "6/8")
//    altérations: true = quelques altérations accidentelles (notes de passage chromatiques)
//    articulations : "none", "stacc" (piqué), "acc" (accent) ou "mix"
//    nuances    : 0 aucune, 1 p et f (une nuance par phrase), 2 p, mp, mf, f, 3 + crescendo et decrescendo, 4 + pp, ff et contrastes subits
//    accompagnement : "none" (métronome seul), "pop", "ballade" ou "jazz" (batterie seule : le piano, c'est toi)
//    harmonie   : les enchaînements d'accords (dans l'ordre du cours d'harmonie) : "simple" (I et V), "tonal" (I, IV, V, ii, vi),
//                 "classique" (7e de dominante, dominantes secondaires, iv mineur), "jazz" (ii – V – I, accords de 7e),
//                 "couleurs" (Fauré, Debussy : 7e et 9e majeures, accords parallèles). Par défaut : "simple" en position de 5 doigts, "tonal" ailleurs.
//                 La mélodie suit l'accord : notes de l'accord sur les temps forts, notes de passage et broderies entre deux.
//
//  LECTURE DE GRILLE (accords en notation rythmique)
//    grilles    : les grilles de contenu/grilles.js (leur id)
//    accords    : "triades", "tetrades" ou "sansfond" (voicings de 4 sons sans fondamentale, types A et B)
//    voix       : "fond" (accords à l'état fondamental) ou "proches" (renversements : conduite des voix au plus près)
//    mg         : "non" (main droite seule) ou "fond" (la main gauche joue la fondamentale)
//    style      : "none", "pop", "ballade", "valse" (3/4), "funk" ou "jazz" (batterie et basse)
//    rythme     : 1 rondes, 2 blanches, 3 noires, 4 rythmes du style en croches, 5 en doubles croches
//    par        : "2" un accord pour 2 mesures, "1" un par mesure, "h" deux par mesure
// ============================================================================
const NIVEAUX={
notes:[
{t:"Main droite en position de Do (Do3 à Sol3), rondes et blanches, notes conjointes", mains:"md",zone:"pos5",armures:[0],rythme:2,intervalle:1},
{t:"Main droite en position de Do, jusqu'aux noires, notes conjointes", mains:"md",zone:"pos5",armures:[0],rythme:3,intervalle:1},
{t:"Main gauche en position de Do (Do2 à Sol2), en clé de Fa, rondes et blanches", mains:"mg",zone:"pos5",armures:[0],rythme:2,intervalle:1},
{t:"Main gauche en position de Do, jusqu'aux noires, avec des tierces", mains:"mg",zone:"pos5",armures:[0],rythme:3,intervalle:2},
{t:"Main droite en position de Do, tierces, à 4 et à 3 temps", mains:"md",zone:"pos5",armures:[0],rythme:3,intervalle:2,mesures:["4/4","3/4"]},
{nuances:1,t:"Mains alternées en position de Do : une mesure à droite, une mesure à gauche", mains:"alt",zone:"pos5",armures:[0],rythme:3,intervalle:2},
{nuances:1,t:"Mains ensemble à l'octave, en position de Do : les deux mains jouent la même mélodie", mains:"ens",mg:"unisson",zone:"pos5",armures:[0],rythme:3,intervalle:1},
{nuances:1,t:"Mains ensemble en mouvement contraire, depuis Do : les pouces partent du même Do, les mains s'écartent", mains:"ens",mg:"contraire",zone:"pos5",armures:[0],rythme:3,intervalle:1},
{nuances:1,t:"Mains ensemble : mélodie à droite, notes tenues à gauche (Do et Sol)", mains:"ens",mg:"tenue",zone:"pos5",armures:[0],rythme:3,intervalle:2},
{nuances:1,t:"Main droite en positions de Sol (un dièse) et de Fa (un bémol)", mains:"md",zone:"pos5",armures:[1,-1],rythme:3,intervalle:2},
{nuances:1,t:"Main gauche en positions de Sol et de Fa", mains:"mg",zone:"pos5",armures:[1,-1],rythme:3,intervalle:2},
{nuances:2,t:"Mains ensemble en C, G et F : la main gauche joue la fondamentale puis la quinte, en blanches", mains:"ens",mg:"blanches",zone:"pos5",armures:[0,1,-1],rythme:3,intervalle:2,mesures:["4/4","3/4"]},
{nuances:2,t:"Main droite : les positions changent (sur I, IV et V), jusqu'aux croches", mains:"md",zone:"pos5var",armures:[0,1,-1],rythme:4,intervalle:3},
{nuances:2,t:"Main droite sur une octave : passage du pouce", mains:"md",zone:"oct",armures:[0,1,-1],rythme:3,intervalle:2},
{nuances:2,t:"Main gauche sur une octave : passage du pouce", mains:"mg",zone:"oct",armures:[0,1,-1],rythme:3,intervalle:2},
{nuances:2,t:"Valse : la main gauche joue la basse puis l'accord sur 2 et 3", mains:"ens",mg:"accords",zone:"oct",armures:[0,1,-1],rythme:3,intervalle:3,mesures:["3/4"]},
{nuances:2,t:"Mains ensemble, accords plaqués à gauche, croches à droite ; tonalités jusqu'à 2 altérations", mains:"ens",mg:"plaques",zone:"oct",armures:[0,1,-1,2,-2],rythme:4,intervalle:3},
{nuances:3,t:"Basse d'Alberti à la main gauche, mélodie simple à droite", mains:"ens",mg:"alberti",zone:"pos5var",armures:[0,1,-1],rythme:3,intervalle:2},
{nuances:3,t:"Main droite sur deux octaves : sauts jusqu'à la sixte", mains:"md",zone:"oct2",armures:[0,1,-1,2,-2],rythme:4,intervalle:5},
{nuances:3,t:"Main gauche sur deux octaves : sauts jusqu'à la sixte", mains:"mg",zone:"oct2",armures:[0,1,-1,2,-2],rythme:4,intervalle:5},
{nuances:3,harmonie:"tonal",t:"Basse en noires et mélodie en croches, tonalités jusqu'à 3 altérations, avec batterie", mains:"ens",mg:"noires",zone:"oct",armures:[2,-2,3,-3],rythme:4,intervalle:3,accompagnement:"pop"},
{nuances:3,harmonie:"tonal",t:"Main droite jusqu'aux doubles croches", mains:"md",zone:"oct",armures:[0,1,-1,2,-2],rythme:5,intervalle:3},
{nuances:3,t:"À 6/8 : mélodie à droite, notes tenues à gauche", mains:"ens",mg:"tenue",zone:"oct",armures:[0,1,-1,2,-2],rythme:4,intervalle:3,mesures:["6/8"]},
{nuances:3,harmonie:"classique",t:"Arpèges brisés à la main gauche, tonalités jusqu'à 3 altérations, en ballade", mains:"ens",mg:"arpeges",zone:"oct",armures:[0,1,-1,2,-2,3,-3],rythme:3,intervalle:4,accompagnement:"ballade"},
{nuances:3,t:"Main droite dans toute la tessiture : lignes supplémentaires", mains:"md",zone:"large",armures:[0,1,-1,2,-2,3,-3],rythme:4,intervalle:4},
{nuances:4,t:"Main gauche dans toute la tessiture : lignes supplémentaires", mains:"mg",zone:"large",armures:[0,1,-1,2,-2,3,-3],rythme:4,intervalle:4},
{nuances:4,harmonie:"classique",t:"Basse d'Alberti, notes de passage chromatiques, tonalités jusqu'à 4 altérations", mains:"ens",mg:"alberti",zone:"oct",armures:[3,-3,4,-4],rythme:4,intervalle:3,"altérations":true},
{nuances:4,harmonie:"jazz",t:"Jazz : basse et accords de 7e à gauche (ii – V – I), mélodie en croches swing, avec batterie", mains:"ens",mg:"accords",zone:"oct",armures:[0,1,-1,2,-2,3,-3],rythme:4,intervalle:4,mesures:["4/4"],accompagnement:"jazz"},
{nuances:4,harmonie:"couleurs",t:"Couleurs de Fauré et de Debussy : accords de 7e et de 9e majeures, arpèges à gauche, accords parallèles", mains:"ens",mg:"arpeges",zone:"oct2",armures:[0,1,-1,2,-2,3,-3,4,-4],rythme:4,intervalle:4,mesures:["4/4","3/4"],accompagnement:"ballade"},
{nuances:4,harmonie:"classique",t:"Basse et accords à gauche, deux octaves à droite, tonalités jusqu'à 5 altérations, à 4 et à 3 temps", mains:"ens",mg:"accords",zone:"oct2",armures:[4,-4,5,-5],rythme:4,intervalle:4,mesures:["4/4","3/4"],accompagnement:"pop"},
{nuances:4,harmonie:"classique",t:"Tout mélangé : modulations aux tons voisins, accompagnements variés, doubles croches, articulations", mains:"ens",mg:"mix",zone:"oct2",armures:"change",rythme:5,intervalle:5,mesures:["4/4","3/4","6/8"],"altérations":true,articulations:"mix"}
],
grille:[
{t:"Accords majeurs C, F et G en rondes, à l'état fondamental (I – IV – V)", grilles:["i-iv-v"],accords:"triades",voix:"fond",mg:"non",style:"none",rythme:1,par:"1",armures:[0]},
{t:"Accords majeurs et mineurs en rondes : I – V – vi – IV", grilles:["pop","i-iv-v"],accords:"triades",voix:"fond",mg:"non",style:"none",rythme:1,par:"1",armures:[0]},
{t:"En blanches, dans les tonalités de C, G et F", grilles:["pop","vi-iv","doowop"],accords:"triades",voix:"fond",mg:"non",style:"none",rythme:2,par:"1",armures:[0,1,-1]},
{t:"La main gauche joue la fondamentale, la main droite l'accord", grilles:["pop","vi-iv","doowop","i-iv-v"],accords:"triades",voix:"fond",mg:"fond",style:"none",rythme:2,par:"1",armures:[0,1,-1]},
{t:"Voix proches : on choisit le renversement le plus proche de l'accord précédent ; en noires, avec batterie", grilles:["pop","vi-iv","doowop","i-iv-v"],accords:"triades",voix:"proches",mg:"fond",style:"pop",rythme:3,par:"1",armures:[0,1,-1]},
{t:"Valse : basse à gauche sur le 1, accord à droite sur 2 et 3", grilles:["i-iv-v","doowop","pop"],accords:"triades",voix:"proches",mg:"fond",style:"valse",rythme:4,par:"1",armures:[0,1,-1,2,-2]},
{t:"Rythmes pop en croches, tonalités jusqu'à 2 altérations", grilles:["pop","vi-iv","canon"],accords:"triades",voix:"proches",mg:"fond",style:"pop",rythme:4,par:"1",armures:[0,1,-1,2,-2]},
{t:"Deux accords par mesure", grilles:["canon","doowop","pop"],accords:"triades",voix:"proches",mg:"fond",style:"pop",rythme:3,par:"h",armures:[0,1,-1,2,-2]},
{t:"En mineur : cadence andalouse, en ballade", grilles:["andalouse"],accords:"triades",voix:"proches",mg:"fond",style:"ballade",rythme:4,par:"1",armures:[0,1,-1,2,-2]},
{t:"Échange intermodal : iv mineur, ♭VI et ♭VII", grilles:["iv-m","bvi-bvii"],accords:"triades",voix:"proches",mg:"fond",style:"ballade",rythme:3,par:"1",armures:[0,1,-1,2,-2]},
{t:"Accords de 4 sons à l'état fondamental : ii – V – I et I – vi – ii – V, en rondes", grilles:["ii-v-i","i-vi-ii-v"],accords:"tetrades",voix:"fond",mg:"non",style:"none",rythme:1,par:"1",armures:[0]},
{t:"Accords de 4 sons en voix proches, en blanches, à deux temps", grilles:["ii-v-i","i-vi-ii-v"],accords:"tetrades",voix:"proches",mg:"fond",style:"jazz",rythme:2,par:"1",armures:[0,1,-1,2,-2]},
{t:"Blues 12 mesures en 7e de dominante, rythmes swing (Charleston)", grilles:["blues"],accords:"tetrades",voix:"proches",mg:"fond",style:"jazz",rythme:4,par:"1",armures:[0,1,-1,-2]},
{t:"Voicings sans fondamentale (types A et B) sur ii – V – I : la contrebasse joue la fondamentale", grilles:["ii-v-i"],accords:"sansfond",voix:"proches",mg:"non",style:"jazz",rythme:2,par:"1",armures:[0,1,-1,2,-2]},
{t:"ii – V – i en mineur, voicings sans fondamentale, comping sur 2 et 4", grilles:["ii-v-i-m"],accords:"sansfond",voix:"proches",mg:"non",style:"jazz",rythme:3,par:"1",armures:[0,1,-1,2,-2,3,-3]},
{t:"Funk : accords de 7e en doubles croches", grilles:["vamp"],accords:"tetrades",voix:"proches",mg:"non",style:"funk",rythme:5,par:"1",armures:[0,1,-1,2,-2]},
{t:"Cycle des quintes en tétrades", grilles:["cycle"],accords:"tetrades",voix:"proches",mg:"fond",style:"ballade",rythme:3,par:"1",armures:[0,1,-1,2,-2,3,-3]},
{t:"Deux accords par mesure en jazz : I – vi – ii – V et blues jazz, voicings sans fondamentale", grilles:["anatole","blues-jazz"],accords:"sansfond",voix:"proches",mg:"non",style:"jazz",rythme:4,par:"1",armures:[0,1,-1,2,-2,3,-3,4,-4]},
{t:"Tout mélangé : toutes les grilles, toutes les tonalités", grilles:"toutes",accords:"tetrades",voix:"proches",mg:"fond",style:"mix",rythme:4,par:"1",armures:[0,1,-1,2,-2,3,-3,4,-4,5,-5]}
]
};
