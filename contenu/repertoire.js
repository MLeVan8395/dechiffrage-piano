// ============================================================================
//  Déchiffrage Piano — répertoire : morceaux à lire tels qu'ils sont écrits
//
//  Mélodies du domaine public (traditionnels, Beethoven, Bach, Petzold, Pierpont). Les mains gauches
//  marquées « arrangement » sont des accompagnements simples écrits pour l'appli. Le blues est une composition originale.
//  © 2026 Mickael Le Van pour les arrangements et la saisie (voir LICENSE).
//
//  Comment écrire un morceau :
//    met    : chiffrage ("4/4", "3/4", "2/4", "6/8", "3/8")
//    sig    : armure (+ dièses, − bémols) ; tempo : tempo conseillé (à la noire, à la croche en 3/8)
//    swing  : true = croches ternaires
//    md, mg : main droite (clé de Sol) et main gauche (clé de Fa), les mesures séparées par « | ».
//             Chaque note s'écrit Hauteur.Durée : hauteur en notation anglo-saxonne avec le numéro d'octave
//             (C4 = le Do du milieu du clavier, Do3 en français ; # dièse, b bémol), durée en douzièmes de noire
//             (3 double croche, 6 croche, 9 croche pointée, 12 noire, 18 noire pointée, 24 blanche, 36 blanche pointée, 48 ronde).
//             Accord : les notes reliées par +  (C3+G3.48). Silence : r.12. Un ~ à la fin : liée à la note suivante.
//    Quand le morceau commence par une levée, la première mesure est complétée par des silences.
// ============================================================================
const _rep=(s,n)=>Array(n).fill(s).join('|');
// Prélude en Do : chaque mesure = deux fois le même arpège (2 notes à gauche, 3 à droite, répétées)
const _prel=[["C4","E4","G4","C5","E5"],["C4","D4","A4","D5","F5"],["B3","D4","G4","D5","F5"],["C4","E4","G4","C5","E5"],["C4","E4","A4","E5","A5"],["C4","D4","F#4","A4","D5"],["B3","D4","G4","D5","G5"],["B3","C4","E4","G4","C5"],["A3","C4","E4","G4","C5"],["D3","A3","D4","F#4","C5"],["G3","B3","D4","G4","B4"]];
const _prelMD=_prel.map(([a,b,c,d,e])=>{const h=`r.6 ${c}.3 ${d}.3 ${e}.3 ${c}.3 ${d}.3 ${e}.3`;return h+' '+h;}).join('|');
const _prelMG=_prel.map(([a,b])=>{const h=`${a}.3 ${b}.3 r.6 r.12`;return h+' '+h;}).join('|');
const _odeA="E4.12 E4.12 F4.12 G4.12|G4.12 F4.12 E4.12 D4.12|C4.12 C4.12 D4.12 E4.12";
const _jbA="E4.12 E4.12 E4.24|E4.12 E4.12 E4.24|E4.12 G4.12 C4.18 D4.6|E4.48";
const _menA="D5.12 G4.6 A4.6 B4.6 C5.6|D5.12 G4.12 G4.12|E5.12 C5.6 D5.6 E5.6 F#5.6|G5.12 G4.12 G4.12|C5.12 D5.6 C5.6 B4.6 A4.6|B4.12 C5.6 B4.6 A4.6 G4.6";
const _menG="G3.24 A3.12|B3.36|C4.36|B3.36|A3.36|G3.36";
const _feA="E5.3 D#5.3 E5.3 B4.3 D5.3 C5.3|A4.6 r.3 C4.3 E4.3 A4.3|B4.6 r.3 E4.3 G#4.3 B4.3|C5.6 r.3 E4.3 E5.3 D#5.3|E5.3 D#5.3 E5.3 B4.3 D5.3 C5.3|A4.6 r.3 C4.3 E4.3 A4.3|B4.6 r.3 E4.3 C5.3 B4.3";
const _feG="r.18|A2.3 E3.3 A3.3 r.3 r.6|E2.3 E3.3 G#3.3 r.3 r.6|A2.3 E3.3 A3.3 r.3 r.6|r.18|A2.3 E3.3 A3.3 r.3 r.6|E2.3 E3.3 G#3.3 r.3 r.6";
const _bC="C3+G3.12 C3+A3.12 C3+Bb3.12 C3+A3.12",_bF="F2+C3.12 F2+D3.12 F2+Eb3.12 F2+D3.12",_bG="G2+D3.12 G2+E3.12 G2+F3.12 G2+E3.12";

const REPERTOIRE=[
{id:"frere-jacques",t:"Frère Jacques",comp:"Traditionnel",arr:"main gauche : bourdon Do – Sol (arrangement)",niveau:1,met:"4/4",sig:0,tempo:100,
 md:"C4.12 D4.12 E4.12 C4.12|C4.12 D4.12 E4.12 C4.12|E4.12 F4.12 G4.24|E4.12 F4.12 G4.24|G4.6 A4.6 G4.6 F4.6 E4.12 C4.12|G4.6 A4.6 G4.6 F4.6 E4.12 C4.12|C4.12 G3.12 C4.24|C4.12 G3.12 C4.24",
 mg:_rep("C3+G3.48",8)},
{id:"clair-de-lune",t:"Au clair de la lune",comp:"Traditionnel",arr:"main gauche : arrangement",niveau:1,met:"4/4",sig:0,tempo:90,
 md:[1,1,0,1].map(a=>a?"C4.12 C4.12 C4.12 D4.12|E4.24 D4.24|C4.12 E4.12 D4.12 D4.12|C4.48":"D4.12 D4.12 D4.12 D4.12|A3.24 A3.24|D4.12 C4.12 B3.12 A3.12|G3.48").join('|'),
 mg:[1,1,0,1].map(a=>a?"C3.48|C3.24 G2.24|C3.24 G2.24|C3.48":"G2.48|D3.48|G2.24 D3.24|G2.48").join('|')},
{id:"maman",t:"Ah ! vous dirai-je, maman",comp:"Traditionnel",arr:"main gauche : arrangement",niveau:1,met:"4/4",sig:0,tempo:100,
 md:"C4.12 C4.12 G4.12 G4.12|A4.12 A4.12 G4.24|F4.12 F4.12 E4.12 E4.12|D4.12 D4.12 C4.24|G4.12 G4.12 F4.12 F4.12|E4.12 E4.12 D4.24|G4.12 G4.12 F4.12 F4.12|E4.12 E4.12 D4.24|C4.12 C4.12 G4.12 G4.12|A4.12 A4.12 G4.24|F4.12 F4.12 E4.12 E4.12|D4.12 D4.12 C4.24",
 mg:"C3.48|F3.24 C3.24|F3.24 C3.24|G2.24 C3.24|C3.24 G2.24|C3.24 G2.24|C3.24 G2.24|C3.24 G2.24|C3.48|F3.24 C3.24|F3.24 C3.24|G2.24 C3.24"},
{id:"ode",t:"Ode à la joie (thème de la 9e symphonie)",comp:"Ludwig van Beethoven",arr:"mélodie simplifiée, main gauche : arrangement",niveau:1,met:"4/4",sig:0,tempo:100,
 md:_odeA+"|E4.18 D4.6 D4.24|"+_odeA+"|D4.18 C4.6 C4.24|D4.12 D4.12 E4.12 C4.12|D4.12 E4.6 F4.6 E4.12 C4.12|D4.12 E4.6 F4.6 E4.12 D4.12|C4.12 D4.12 G3.24|"+_odeA+"|D4.18 C4.6 C4.24",
 mg:"C3.48|G2.48|C3.48|C3.24 G2.24|C3.48|G2.48|C3.48|G2.24 C3.24|G2.24 C3.24|G2.24 C3.24|G2.48|G2.48|C3.48|G2.48|C3.48|G2.24 C3.24"},
{id:"jingle",t:"Jingle Bells (refrain)",comp:"James Lord Pierpont",arr:"main gauche : arrangement",niveau:2,met:"4/4",sig:0,tempo:110,
 md:_jbA+"|F4.12 F4.12 F4.18 F4.6|F4.12 E4.12 E4.12 E4.6 E4.6|E4.12 D4.12 D4.12 E4.12|D4.24 G4.24|"+_jbA+"|F4.12 F4.12 F4.18 F4.6|F4.12 E4.12 E4.12 E4.6 E4.6|G4.12 G4.12 F4.12 D4.12|C4.48",
 mg:"C3.48|C3.48|C3.48|C3.48|F3.48|C3.48|D3.48|G2.48|C3.48|C3.48|C3.48|C3.48|F3.48|C3.48|G2.48|C3.48"},
{id:"menuet",t:"Menuet en Sol (BWV Anh. 114)",comp:"Christian Petzold",arr:"main gauche simplifiée",niveau:3,met:"3/4",sig:1,tempo:100,
 md:_menA+"|F#4.12 G4.6 A4.6 B4.6 G4.6|A4.36|"+_menA+"|A4.12 B4.6 A4.6 G4.6 F#4.6|G4.36",
 mg:_menG+"|D4.12 B3.12 G3.12|D3.36|"+_menG+"|D4.24 D3.12|G3.12 G2.24"},
{id:"greensleeves",t:"Greensleeves",comp:"Traditionnel anglais",arr:"main gauche : arrangement (quintes)",niveau:3,met:"3/4",sig:0,tempo:90,
 md:"r.24 A4.12|C5.24 D5.12|E5.18 F5.6 E5.12|D5.24 B4.12|G4.18 A4.6 B4.12|C5.24 A4.12|A4.18 G#4.6 A4.12|B4.24 G#4.12|E4.24 A4.12|C5.24 D5.12|E5.18 F5.6 E5.12|D5.24 B4.12|G4.18 A4.6 B4.12|C5.18 B4.6 A4.12|G#4.18 F#4.6 G#4.12|A4.36",
 mg:"r.36|A2+E3.36|C3+G3.36|G2+D3.36|E2+B2.36|A2+E3.36|A2+E3.36|E2+B2.36|A2+E3.36|A2+E3.36|C3+G3.36|G2+D3.36|E2+B2.36|A2+E3.36|E2+B2.36|A2+E3.36"},
{id:"blues-do",t:"Blues en Do",comp:"Mickael Le Van",arr:"composition originale",niveau:3,met:"4/4",sig:0,tempo:100,swing:true,
 md:"C5.12 Eb5.6 E5.6 G5.12 r.12|C5.12 Eb5.6 E5.6 G5.12 r.12|Bb4.12 A4.12 G4.12 Eb4.6 E4.6|C4.24 r.24|C5.12 Eb5.6 F5.6 A5.12 r.12|C5.12 Eb5.6 F5.6 A5.12 r.12|G4.6 Bb4.6 C5.12 Eb5.6 E5.6 C5.12|G4.24 r.24|B4.12 D5.12 F5.12 G5.12|A4.12 C5.12 Eb5.12 F5.12|E5.12 C5.12 Bb4.12 G4.12|F4.12 G4.12 B4.24",
 mg:[_bC,_bC,_bC,_bC,_bF,_bF,_bC,_bC,_bG,_bF,_bC,_bG].join('|')},
{id:"prelude",t:"Prélude en Do (BWV 846), mesures 1 à 11",comp:"Jean-Sébastien Bach",arr:"main gauche : les notes tenues sont écrites sans leur durée",niveau:4,met:"4/4",sig:0,tempo:60,
 md:_prelMD,mg:_prelMG},
{id:"fur-elise",t:"Lettre à Élise (début)",comp:"Ludwig van Beethoven",arr:"",niveau:4,met:"3/8",sig:0,tempo:120,
 md:"r.12 E5.3 D#5.3|"+_feA+"|A4.6 r.6 E5.3 D#5.3|"+_feA+"|A4.6 r.12",
 mg:"r.18|"+_feG+"|A2.3 E3.3 A3.3 r.3 r.6|"+_feG+"|A2.3 E3.3 A3.3 r.3 r.6"}
];
