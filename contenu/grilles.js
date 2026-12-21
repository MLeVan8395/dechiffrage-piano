// ============================================================================
//  Déchiffrage Piano — séquences harmoniques usuelles (lecture de grille)
//  © 2026 Mickael Le Van – Tous droits réservés (voir LICENSE).
//
//  Chaque grille s'écrit en C (ou en A mineur avec mineur:true) : l'appli la transpose dans la tonalité demandée.
//    n   : la grille en triades ; n7 : la même en tétrades (accords de 4 sons). Sans n7, les tétrades reprennent n.
//    Les mesures sont séparées par « | » ; deux accords dans une mesure = 2 temps chacun.
//    Accords reconnus : C, Cm, Cdim, C7, CMaj7, Cm7, Cm7♭5, Cdim7, C6, Cm6 (et ♯ ou ♭ après la lettre : B♭, F♯m…).
//  Pour ajouter une grille : copier une ligne, changer id (sans espace), t (le nom affiché) et les accords.
// ============================================================================
const GRILLES=[
{id:"i-iv-v",   t:"I – IV – V – I",                         n:"C | F | G | C",                 n7:"CMaj7 | FMaj7 | G7 | CMaj7"},
{id:"pop",      t:"I – V – vi – IV (pop)",                  n:"C | G | Am | F",                n7:"CMaj7 | G7 | Am7 | FMaj7"},
{id:"vi-iv",    t:"vi – IV – I – V",                        n:"Am | F | C | G",                n7:"Am7 | FMaj7 | CMaj7 | G7"},
{id:"doowop",   t:"I – vi – IV – V (doo-wop)",              n:"C | Am | F | G",                n7:"CMaj7 | Am7 | FMaj7 | G7"},
{id:"canon",    t:"Canon : I – V – vi – iii – IV – I – IV – V", n:"C | G | Am | Em | F | C | F | G", n7:"CMaj7 | G7 | Am7 | Em7 | FMaj7 | CMaj7 | FMaj7 | G7"},
{id:"i-vi-ii-v",t:"I – vi – ii – V",                        n:"C | Am | Dm | G",               n7:"CMaj7 | Am7 | Dm7 | G7"},
{id:"ii-v-i",   t:"ii – V – I",                             n:"Dm | G | C | C",                n7:"Dm7 | G7 | CMaj7 | CMaj7"},
{id:"ii-v-i-m", t:"ii – V – i en mineur", mineur:true,      n:"Bdim | E | Am | Am",            n7:"Bm7♭5 | E7 | Am6 | Am6"},
{id:"andalouse",t:"Cadence andalouse : i – ♭VII – ♭VI – V", mineur:true, n:"Am | G | F | E",   n7:"Am7 | G7 | FMaj7 | E7"},
{id:"iv-m",     t:"Échange intermodal : I – IV – iv – I",   n:"C | F | Fm | C",                n7:"CMaj7 | FMaj7 | Fm6 | CMaj7"},
{id:"bvi-bvii", t:"Échange intermodal : I – ♭VI – ♭VII – I",n:"C | A♭ | B♭ | C",              n7:"CMaj7 | A♭Maj7 | B♭7 | CMaj7"},
{id:"cycle",    t:"Cycle des quintes", mineur:true,         n:"Am | Dm | G | C | F | Bdim | E | Am", n7:"Am7 | Dm7 | G7 | CMaj7 | FMaj7 | Bm7♭5 | E7 | Am6"},
{id:"blues",    t:"Blues 12 mesures",                       n:"C | F | C | C | F | F | C | C | G | F | C | G", n7:"C7 | F7 | C7 | C7 | F7 | F7 | C7 | C7 | G7 | F7 | C7 | G7"},
{id:"blues-jazz",t:"Blues jazz (avec ii – V)",              n:"C | F | C | Gm C | F | F♯dim | C | Em A | Dm | G | C A | Dm G", n7:"C7 | F7 | C7 | Gm7 C7 | F7 | F♯dim7 | C7 | Em7 A7 | Dm7 | G7 | C7 A7 | Dm7 G7"},
{id:"anatole",  t:"I – vi – ii – V à deux accords par mesure", n:"C Am | Dm G | Em A | Dm G | Gm C | F B♭ | Em A | Dm G", n7:"C6 Am7 | Dm7 G7 | Em7 A7 | Dm7 G7 | Gm7 C7 | FMaj7 B♭7 | Em7 A7 | Dm7 G7"},
{id:"vamp",     t:"Vamp funk : I7 – IV7",                   n:"C | C | F | C",                 n7:"C7 | C7 | F7 | C7"}
];
