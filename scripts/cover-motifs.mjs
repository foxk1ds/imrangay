// LEVEL UP · original line illustrations for the library covers. Drawn for LEVEL UP: no photos, no generated pictures, no
// publisher artwork. Every motif lives in a 100 × 100 box; `s` is the stroke colour and `a` the accent colour.
const L = (s, w = 2.6) => `fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const F = c => `fill="${c}" stroke="none"`;

export const MOTIFS = {
  cat: (s, a) => `<path ${L(s)} d="M28 70 V40 L36 26 L44 38 H56 L64 26 L72 40 V70 Q50 80 28 70 Z"/><circle ${F(a)} cx="41" cy="52" r="3"/><circle ${F(a)} cx="59" cy="52" r="3"/><path ${L(s)} d="M47 60 L50 63 L53 60 M30 58 H18 M30 63 L19 67 M70 58 H82 M70 63 L81 67"/>`,
  basket: (s, a) => `<circle ${F(a)} cx="38" cy="44" r="9"/><circle ${F(s)} cx="54" cy="40" r="8" opacity=".85"/><circle ${F(a)} cx="66" cy="47" r="7" opacity=".8"/><path ${L(s)} d="M22 52 H78 L71 78 H29 Z M32 52 L40 78 M50 52 V78 M68 52 L60 78 M26 64 H74"/>`,
  mountainPhone: (s, a) => `<path ${L(s)} d="M12 78 L38 38 L52 58 L62 46 L88 78 Z M32 47 L38 38 L44 47"/><rect ${L(a)} x="58" y="14" width="18" height="30" rx="3"/><path ${L(a)} d="M64 38 H70"/>`,
  apple: (s, a) => `<path ${F(a)} d="M50 34 C38 26 22 34 24 52 C26 70 38 82 50 76 C62 82 74 70 76 52 C78 34 62 26 50 34 Z"/><path ${L(s)} d="M50 34 V22 M50 28 C56 20 64 20 68 24 C62 30 56 30 50 28 M50 42 V74"/>`,
  train: (s, a) => `<circle ${F(a)} cx="78" cy="20" r="7"/><path ${L(s)} d="M14 70 H86 M18 62 V44 Q18 38 24 38 H80 Q86 38 86 44 V62 H18 Z"/><rect ${F(a)} x="26" y="45" width="10" height="8" rx="1"/><rect ${F(a)} x="42" y="45" width="10" height="8" rx="1"/><rect ${F(a)} x="58" y="45" width="10" height="8" rx="1"/><circle ${L(s)} cx="30" cy="68" r="4"/><circle ${L(s)} cx="70" cy="68" r="4"/><path ${L(s, 1.6)} d="M10 78 H90"/>`,
  robot: (s, a) => `<path ${L(s)} d="M50 18 V28 M34 28 H66 Q72 28 72 34 V56 Q72 62 66 62 H34 Q28 62 28 56 V34 Q28 28 34 28 Z M38 62 V76 H62 V62 M22 40 V50 M78 40 V50"/><circle ${F(s)} cx="50" cy="16" r="3"/><circle ${F(a)} cx="41" cy="44" r="4"/><circle ${F(a)} cx="59" cy="44" r="4"/><path ${L(s)} d="M43 54 H57"/>`,
  candle: (s, a) => `<path ${F(a)} d="M50 14 C56 24 58 30 50 38 C42 30 44 24 50 14 Z"/><path ${L(s)} d="M42 42 H58 V78 H42 Z M50 38 V42 M30 82 H70 M36 78 H64"/><path ${L(s, 1.4)} d="M24 24 L28 28 M76 24 L72 28 M20 40 H25 M80 40 H75"/>`,
  swallow: (s, a) => `<path ${L(s)} d="M30 44 Q44 30 60 36 Q70 26 84 22 Q76 34 70 40 Q78 42 86 52 Q72 50 64 46 Q54 60 34 60 L22 70 L26 56 Q20 52 30 44 Z"/><circle ${F(a)} cx="58" cy="40" r="2.4"/><path ${L(a)} d="M18 84 H42 M30 76 V84"/>`,
  statue: (s, a) => `<circle ${L(a)} cx="50" cy="22" r="7"/><path ${L(s)} d="M50 29 V64 M38 38 L50 34 L62 38 M40 64 H60 L64 76 H36 Z M30 82 H70"/><path ${F(a)} d="M46 31 L54 31 L56 56 L44 56 Z" opacity=".55"/>`,
  clock: (s, a) => `<circle ${L(s)} cx="50" cy="50" r="30"/><path ${L(a)} d="M50 50 V30 M50 50 L64 58"/><circle ${F(a)} cx="50" cy="50" r="3"/><path ${L(s)} d="M50 22 V26 M50 74 V78 M22 50 H26 M74 50 H78"/>`,
  stoppedClock: (s, a) => `<circle ${L(s)} cx="50" cy="46" r="26"/><path ${L(a)} d="M50 46 V28 M50 46 L38 36"/><path ${L(s)} d="M34 76 L28 86 M66 76 L72 86 M40 16 H60"/><path ${L(s, 1.4)} d="M72 22 L80 14 M28 22 L20 14"/>`,
  island: (s, a) => `<path ${L(s)} d="M14 74 Q50 60 86 74 M54 64 Q52 44 56 30 M56 30 Q42 22 30 30 M56 30 Q66 18 80 24 M56 30 Q46 36 40 46 M56 30 Q68 34 72 46"/><path ${L(a, 3.2)} d="M26 78 L36 88 M36 78 L26 88"/><path ${L(s, 1.4)} d="M10 84 H20 M70 84 H90"/>`,
  ship: (s, a) => `<path ${L(s)} d="M18 64 H82 L72 78 H28 Z M50 64 V16 M50 20 L72 40 H50 M50 24 L32 46 H50"/><path ${F(a)} d="M50 14 L62 18 L50 22 Z"/><path ${L(s, 1.6)} d="M10 86 Q20 82 30 86 T50 86 T70 86 T90 86"/>`,
  emeraldCity: (s, a) => `<path ${L(s)} d="M24 70 V44 L30 34 L36 44 V70 M40 70 V30 L48 16 L56 30 V70 M60 70 V40 L67 28 L74 40 V70 M18 70 H82"/><path ${F(a)} d="M42 86 L58 86 L54 72 L46 72 Z" opacity=".75"/>`,
  rabbit: (s, a) => `<path ${L(s)} d="M42 44 Q34 14 40 12 Q48 14 48 42 M56 42 Q60 14 66 14 Q70 20 60 46 M34 62 Q34 44 50 42 Q66 42 66 60 Q66 76 50 78 Q34 78 34 62 Z"/><circle ${F(s)} cx="44" cy="56" r="2.4"/><circle ${F(s)} cx="56" cy="56" r="2.4"/><path ${F(a)} d="M47 63 H53 L50 66 Z"/><path ${L(a)} d="M30 84 Q50 78 70 84"/>`,
  carrot: (s, a) => `<path ${F(a)} d="M42 34 L60 34 L52 84 Z"/><path ${L(s)} d="M51 34 Q44 18 38 14 M51 34 Q52 18 50 10 M51 34 Q58 20 66 16 M45 46 L51 48 M47 60 L53 58 M49 72 L52 71"/>`,
  hen: (s, a) => `<path ${L(s)} d="M30 60 Q28 40 42 34 Q44 22 54 24 Q60 26 58 34 Q74 36 76 52 Q78 70 56 74 Q36 76 30 60 Z M42 74 V84 M54 74 V84"/><path ${F(a)} d="M58 28 L66 30 L58 33 Z M52 20 Q50 16 54 16 Q56 12 58 17 Z"/><circle ${F(s)} cx="54" cy="29" r="1.8"/><path ${L(a, 1.6)} d="M16 84 L20 62 M20 62 L16 66 M20 62 L24 66 M20 68 L16 72 M20 68 L24 72"/>`,
  toyRabbit: (s, a) => `<path ${L(s)} d="M40 40 Q30 18 36 14 Q44 16 46 38 M54 38 Q58 16 64 16 Q68 22 60 40 M34 56 Q34 40 50 38 Q66 40 66 56 Q66 66 58 70 L62 82 H38 L42 70 Q34 66 34 56 Z"/><circle ${F(s)} cx="44" cy="52" r="2.2"/><circle ${F(s)} cx="56" cy="52" r="2.2"/><path ${F(a)} d="M50 74 C46 70 42 72 44 76 L50 81 L56 76 C58 72 54 70 50 74 Z"/>`,
  openBook: (s, a) => `<path ${L(s)} d="M50 30 Q36 22 16 26 V74 Q36 70 50 78 Q64 70 84 74 V26 Q64 22 50 30 Z M50 30 V78"/><path ${L(a, 1.8)} d="M24 38 H42 M24 46 H42 M24 54 H38 M58 38 H76 M58 46 H76 M58 54 H72"/>`,
  keyRose: (s, a) => `<circle ${L(s)} cx="30" cy="62" r="10"/><path ${L(s)} d="M40 62 H82 M72 62 V70 M80 62 V72"/><path ${F(a)} d="M58 22 C50 18 46 26 50 32 C46 34 48 42 56 40 C60 46 68 42 66 36 C72 34 70 24 64 26 C64 20 60 18 58 22 Z"/><path ${L(s)} d="M58 40 V54 M58 48 Q64 44 68 46"/>`,
  horse: (s, a) => `<path ${L(s)} d="M36 84 L40 60 Q30 54 30 44 Q30 30 44 24 L46 14 L52 22 Q66 22 72 36 L76 52 Q72 58 66 54 L60 46 Q58 58 62 84"/><circle ${F(s)} cx="50" cy="34" r="2.4"/><path ${L(a)} d="M44 24 Q38 34 40 46 Q36 54 40 60"/>`,
  railway: (s, a) => `<path ${L(s)} d="M28 88 L44 40 M72 88 L56 40 M32 78 H68 M36 66 H64 M40 54 H60 M43 46 H57"/><path ${L(s)} d="M20 40 V14"/><path ${F(a)} d="M20 14 L40 19 L20 25 Z"/>`,
  gable: (s, a) => `<path ${L(s)} d="M22 82 V48 L50 22 L78 48 V82 Z M16 52 L50 18 L84 52 M44 82 V64 H56 V82"/><rect ${F(a)} x="30" y="54" width="9" height="9"/><rect ${F(a)} x="61" y="54" width="9" height="9"/><path ${L(a, 1.6)} d="M45 36 H55 V44 H45 Z"/>`,
  paw: (s, a) => `<path ${F(a)} d="M50 52 C38 52 30 64 34 72 C38 78 46 74 50 74 C54 74 62 78 66 72 C70 64 62 52 50 52 Z"/><ellipse ${F(s)} cx="34" cy="44" rx="6" ry="8"/><ellipse ${F(s)} cx="46" cy="34" rx="6" ry="8"/><ellipse ${F(s)} cx="58" cy="34" rx="6" ry="8"/><ellipse ${F(s)} cx="70" cy="44" rx="6" ry="8"/>`,
  ghost: (s, a) => `<path ${L(s)} d="M30 82 V44 Q30 22 50 22 Q70 22 70 44 V82 L63 76 L56 82 L50 76 L44 82 L37 76 Z"/><circle ${F(a)} cx="43" cy="44" r="3.5"/><circle ${F(a)} cx="57" cy="44" r="3.5"/><path ${L(s)} d="M45 56 Q50 60 55 56"/><path ${L(s, 1.4)} d="M80 22 L84 18 M78 32 H85"/>`,
  hound: (s, a) => `<circle ${F(a)} cx="70" cy="26" r="10" opacity=".9"/><path ${L(s)} d="M18 74 L26 54 Q24 44 34 42 L40 32 L44 40 Q52 40 54 48 L74 52 Q84 54 82 66 L80 74 M30 74 L34 60 M64 74 L66 62 M54 48 L58 44"/><circle ${F(s)} cx="38" cy="46" r="2"/><path ${L(s, 1.6)} d="M10 80 H90"/>`,
  rowingBoat: (s, a) => `<path ${L(s)} d="M20 58 H80 Q74 70 62 70 H38 Q26 70 20 58 Z M34 46 L66 76 M50 50 V58"/><path ${L(a)} d="M14 78 Q24 74 34 78 T54 78 T74 78 T94 78"/><path ${L(s, 1.8)} d="M14 46 V24 M14 30 Q10 26 12 22 M20 46 V30 M20 34 Q24 30 22 26 M84 46 V26 M84 32 Q88 28 86 24"/>`,
  wolf: (s, a) => `<path ${L(s)} d="M26 26 L38 40 L50 36 L62 40 L74 26 L72 50 L60 70 L50 80 L40 70 L28 50 Z M40 70 L50 66 L60 70"/><path ${F(a)} d="M38 50 L46 52 L42 55 Z M62 50 L54 52 L58 55 Z"/><path ${F(s)} d="M47 74 H53 L50 78 Z"/>`,
  peak: (s, a) => `<circle ${F(a)} cx="72" cy="24" r="8"/><path ${L(s)} d="M10 80 L36 34 L48 52 L58 40 L90 80 Z M30 44 L36 34 L42 44 Q39 48 36 44 Q33 48 30 44"/><path ${L(s, 1.6)} d="M22 88 H78"/>`,
  hatGlasses: (s, a) => `<path ${L(s)} d="M24 42 H76 M34 42 V22 Q34 18 38 18 H62 Q66 18 66 22 V42 M34 34 H66"/><circle ${L(a)} cx="40" cy="58" r="8"/><circle ${L(a)} cx="60" cy="58" r="8"/><path ${L(a)} d="M48 58 H52 M32 58 L24 54 M68 58 L76 54"/><path ${L(s, 1.6)} d="M36 76 Q50 82 64 76"/>`,
  tripod: (s, a) => `<path ${L(s)} d="M34 34 Q34 20 50 20 Q66 20 66 34 Z M38 34 L22 82 M50 34 V84 M62 34 L78 82"/><circle ${F(a)} cx="50" cy="28" r="3.5"/><path ${L(a, 1.8)} d="M66 30 L88 40 M88 36 V44"/>`,
  quill: (s, a) => `<path ${L(s)} d="M72 14 Q42 26 36 64 L32 78 M36 64 Q50 58 60 46 M40 52 Q54 44 64 30"/><path ${F(a)} d="M24 80 H64 V86 H24 Z" opacity=".8"/><path ${L(s)} d="M30 74 Q28 80 34 82"/>`,
  teacupKey: (s, a) => `<path ${L(s)} d="M26 50 H66 Q66 74 46 74 Q26 74 26 50 Z M66 54 Q78 54 76 62 Q74 68 64 66 M30 82 H62"/><path ${L(a)} d="M40 42 Q36 36 40 30 M50 42 Q46 34 50 26"/><circle ${L(a)} cx="74" cy="22" r="5"/><path ${L(a)} d="M74 27 V42 M74 36 H79 M74 40 H78"/>`,
  magnifier: (s, a) => `<circle ${L(s, 3)} cx="44" cy="42" r="18"/><path ${L(s, 5)} d="M57 55 L78 76"/><path ${L(a)} d="M34 36 Q38 30 44 30"/><path ${L(a, 1.6)} d="M22 82 L28 78 M30 86 L36 82 M38 90 L44 86"/>`,
  boatThree: (s, a) => `<path ${L(s)} d="M16 62 H84 Q78 74 64 74 H36 Q22 74 16 62 Z"/><circle ${F(a)} cx="34" cy="48" r="5"/><circle ${F(a)} cx="50" cy="46" r="5"/><circle ${F(a)} cx="66" cy="48" r="5"/><path ${L(s)} d="M34 53 V62 M50 51 V62 M66 53 V62 M44 56 L80 40"/><path ${L(s, 1.6)} d="M10 84 Q20 80 30 84 T50 84 T70 84 T90 84"/>`,
  bolt: (s, a) => `<path ${F(a)} d="M56 12 L32 52 H48 L40 88 L70 42 H52 Z"/><path ${L(s, 1.6)} d="M22 28 L28 34 M78 62 L72 68 M20 66 H28 M74 26 H82"/>`,
  flask: (s, a) => `<path ${L(s)} d="M42 16 H58 M45 16 V40 L26 76 Q24 82 30 82 H70 Q76 82 74 76 L55 40 V16"/><path ${F(a)} d="M34 62 H66 L72 76 Q73 79 70 79 H30 Q27 79 28 76 Z" opacity=".85"/><circle ${L(s, 1.6)} cx="62" cy="30" r="3"/><circle ${L(s, 1.6)} cx="68" cy="20" r="2"/>`,
  window: (s, a) => `<path ${L(s)} d="M28 84 V34 Q28 16 50 16 Q72 16 72 34 V84 Z M50 16 V84 M28 52 H72"/><path ${F(a)} d="M58 64 C62 58 66 62 64 66 C66 70 60 74 58 70 Z" opacity=".9"/><path ${L(a, 1.8)} d="M38 30 L44 26 L40 34"/>`,
  letter: (s, a) => `<path ${L(s)} d="M18 32 H82 V74 H18 Z M18 32 L50 56 L82 32"/><circle ${F(a)} cx="50" cy="58" r="7"/><path ${L(s, 1.6)} d="M30 84 Q40 80 50 84 Q60 88 70 84"/>`,
};

/** Which motif belongs to which book (by catalogue id). */
export const MOTIF_OF = {
  'lu-lost-cat': 'cat', 'lu-market-day': 'basket', 'lu-mountain-phone': 'mountainPhone', 'lu-new-school': 'apple', 'lu-night-train': 'train',
  'lu-robot-homework': 'robot', 'lu-christmas-carol': 'candle', 'lu-happy-prince': 'statue', 'lu-time-machine': 'clock', 'lu-treasure-island': 'island',
  'lu-wizard-of-oz': 'emeraldCity', 'peter-rabbit': 'rabbit', 'benjamin-bunny': 'carrot', 'little-red-hen': 'hen', 'velveteen-rabbit': 'toyRabbit',
  'fifty-famous-stories': 'openBook', 'wizard-of-oz': 'emeraldCity', 'happy-prince': 'swallow', 'secret-garden': 'keyRose', 'black-beauty': 'horse',
  'railway-children': 'railway', 'anne-of-green-gables': 'gable', 'jungle-book': 'paw', 'christmas-carol': 'candle', 'treasure-island': 'ship',
  'time-machine': 'clock', 'canterville-ghost': 'ghost', 'hound-of-the-baskervilles': 'hound', 'wind-in-the-willows': 'rowingBoat', 'white-fang': 'wolf',
  'call-of-the-wild': 'peak', 'invisible-man': 'hatGlasses', 'war-of-the-worlds': 'tripod', 'little-women': 'quill', alice: 'teacupKey',
  'sherlock-holmes': 'magnifier', 'three-men-in-a-boat': 'boatThree', frankenstein: 'bolt', 'jekyll-and-hyde': 'flask', 'jane-eyre': 'window',
  'great-expectations': 'stoppedClock', 'pride-and-prejudice': 'letter'
};
