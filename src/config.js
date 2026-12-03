// ✏️ EDIT THIS FILE to personalise everything. Photos/videos/music live in public/assets (see README).
export const cfg = {
  name: 'Meri slishhtiiie',
  nickname: 'Biwi JI',            // "And it’s your birthday, ___!"
  birthday: '2008-12-04',             // e.g. 2026-12-15 (shown on the finale once it is a valid date)
  intro: 'As promised … here’s a little something for you ♡',  // shown on the first page
  music: 'assets/music/song.mp3',     // optional; she taps ♪ to play (never autoplays)
  garden: [   // cut-outs in public/assets/flowers. note = what pops up when she taps it
    { img: 'assets/flowers/flower1.webp', label: 'Tulip bouquet', note: 'Soft, bright, and impossible not to smile at. That’s you.' },
    { img: 'assets/flowers/flower2.webp', label: 'Pink rose bouquet', note: 'You make ordinary days feel like sunshine.' },
    { img: 'assets/flowers/flower3.webp', label: 'Tulips and forget-me-nots', note: 'Even the little things about you feel like a gift.' },
    { img: 'assets/flowers/flower4.webp', label: 'Wildflower bouquet', note: 'The simple joys are the best ones. You’re one of mine.' },
    { img: 'assets/flowers/flower5.webp', label: 'Peonies', note: 'Some things are beautiful without even trying. Like you.' },
    { img: 'assets/flowers/flower6.webp', label: 'Roses in a vase', note: 'Being around you feels like fresh flowers on the table.' },
    { img: 'assets/flowers/flower7.webp', label: 'White roses', note: 'Gentle, graceful, and totally unforgettable.' }
  ],
  teddies: [  // cut-outs in public/assets/teddies. p:'heart' makes that one throw hearts when tapped
    { img: 'assets/teddies/teddy1.webp', note: 'If I could send you the biggest hug through this screen, this little one would be carrying it.' },
    { img: 'assets/teddies/teddy2.webp', note: 'Don’t tell anyone, but he already tried a tiny bit of your cake.' },
    { img: 'assets/teddies/teddy3.webp', note: 'He’s saving the biggest slice for you.' },
    { img: 'assets/teddies/teddy4.webp', p: 'heart', note: 'Catch! This little heart is on its way to you.' },
    { img: 'assets/teddies/teddy5.webp', note: 'Shh… he’s listening to your favourite song.' },
    { img: 'assets/teddies/teddy6.webp', note: 'All these sparkles? They’re for you.' }
  ],
  stickers: {  // floating decorations (positions: D at the top of src/App.jsx)
    vinyl: 'assets/stickers/vinyl.webp', blossom: 'assets/stickers/blossom.webp',
    web: 'assets/stickers/web.webp', bow: 'assets/stickers/bow.webp'
  },
  finaleArt: ['assets/finale/flower.webp', 'assets/finale/hands.webp', 'assets/finale/mwah.webp'],  // tap-for-hearts stickers on the last page
  gift: 'Happy birthday! This little box is packed with hugs ♡',
  starNote: 'You found a secret star ✦ WRITE_A_SECRET_NOTE_HERE',
  secret: 'You found every surprise! WRITE_YOUR_SECRET_MESSAGE_HERE',
  letter: {
    opening: 'slishhtiiie,',
    body: 'Ohh my dear biwi ji ,aap meri life ki sabse best gift ho , mai bohot grateful hu ki aapke sath reh para hu and i love youu ekdum dil se that to yk , maine kabhi socha ni tha ki mere sapne aise sach honge mujhe like ye likhte hue bhi aanshu aare hehe mai bhi na ! mai bohot khush hu and i want ki aaghe life ham sath hi bitaye chahe kuch bhi ho , aapke aane se life mereko meaningful lagne lagi hai , mujhe khudpe bohot proud feel hora ki maina aapko us din pucha but thoda sa bura bhi ki jaldi kr dena tha but koina ,yk aap mere liye bohot special and I never want ki mai aapko kabhi rulao , dukhi kru , i and i confess ki jab jab maine aapko rote hue dekha ya suna hai , mujhe andhar se bohot bura laga hai aur mai raat bhar roya bhi hu jab call cut hojata aajtk ni bataya casue i never wanted ki baby mujhe aise dekhe , i want ki aap always haste raho sharmate raho , aur ye pehla Bday hai sath me bohot si cheeze plan ke hisab se ni hui hai uske liye mujhe regret rahega but ye time udaas hone ka ni hai its time to celebrate HAPPIE BIRTHDAY TO MY LOVELY BIWI MY Bestie MY GF MY BACCHA i hope sari wishes puri ho jaye aapki aur baaki mai to hu hi hehe , mai hamesha aapke side hu aapke sath hu so never hesitate okii janu , ik mai bohot pyaar me hu aapke sath like literally bohot zyada but ye chiz kabhi kamm ni hogi janu ye aapko jhelna hoga hehe , kabhi kabhi shayad kuch problems aaye but i want ki we figure it out together uske baad shutup bhi kr skte hai ek dusre ki khihihi,like meri life i mean wow yar T_T LYSM ,aur ha i remember first promise jo tha wo ye tha ki aapko acche se propose kru so it will happen ,now i dont want my baby to cry okii janu samjhe na... GOOD! IK maine baate repeat ki hogi but idk yar like i just labb youu dher sara mwuah!!!! once again HAPPIE BIRTHDAY TO MY LOVELY WIFIEE , I LOVE YOUUUU ♡♡♡♡♡♡♡♡♡♡♡♡♡♡♡♡',
    closing: 'Always yours,',
    signature: 'harshie♡'
  },
  final: {
    title: 'Happy Birthday, My Favv♡',
    sub: 'Out of all the beautiful things in this world, I’m happiest that I get to know you hehehe♡',
    message: 'lets just labb each other and shutup hehehe♡♡Alaabuuu cutu♡♡♡♡♡♡♡♡♡♡♡♡♡',
  }
}
// Add / remove / reorder freely. `ratio` only shapes the placeholder: '3/4' portrait, '1/1' square, '4/3' landscape.
export const memories = [
  { id: 1, image: 'assets/memories/photo1.jpg', caption: 'My 1st priority ♡', ratio: '3/4' },
  { id: 2, image: 'assets/memories/photo2.jpg', caption: 'This smile >>>', ratio: '1/1' },
  { id: 3, image: 'assets/memories/photo3.jpg', caption: 'Cutie Babyy', ratio: '4/3' },
  { id: 4, image: 'assets/memories/photo4.jpg', caption: 'My Lovely Biwi.', ratio: '3/4' },
  { id: 5, image: 'assets/memories/photo5.jpg', caption: 'A little moment, a big memory.', ratio: '1/1' },
  { id: 6, image: 'assets/memories/photo6.jpg', caption: 'Meri natkhat bacchi', ratio: '4/3' }
]
export const videos = [
  { id: 1, src: 'assets/videos/video1.mp4', caption: 'Happyiie Birthday!', ratio: '9/16' },
  { id: 2, src: 'assets/videos/video2.mp4', caption: 'Alaabuu cutu', ratio: '9/16' }
]
