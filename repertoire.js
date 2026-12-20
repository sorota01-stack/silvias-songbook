// Reviewed, reversible overlays for the original repertoire. No source rows are deleted.
(function(root) {
  const data = {
    corrections: [
  {
    "t": "Gloria Gaynor (1978)",
    "a": "I Will Survive",
    "title": "I Will Survive (1978)",
    "artist": "Gloria Gaynor",
    "source": "https://www.gloriagaynor.com/videos/i-will-survive/"
  },
  {
    "t": "I Will Survive + Lyrics [Best Version]",
    "a": "Gloria Gaynor",
    "title": "I Will Survive (Best Version)",
    "source": "https://www.gloriagaynor.com/videos/i-will-survive/"
  },
  {
    "t": "Alles nur geklaut (Offizielles Musikvideo)",
    "a": "Die Prinzen",
    "title": "Alles nur geklaut",
    "source": "https://www.youtube.com/watch?v=yMR45cZbvDw"
  },
  {
    "t": "Deutschland (Offizielles Musikvideo)",
    "a": "Die Prinzen",
    "title": "Deutschland",
    "source": "https://www.youtube.com/watch?v=gF2kl7K-sP0"
  },
  {
    "t": "Get Down On It HD 1080p",
    "a": "Kool & The Gang",
    "title": "Get Down On It (HD 1080p)",
    "source": "https://www.youtube.com/watch?v=qchPLaiKocI"
  },
  {
    "t": "IMAGINE. (Ultimate Mix, 2020) - John Lennon & The Plastic Ono Band (with the Flux Fiddlers) HD",
    "a": "John Lennon",
    "title": "Imagine (Ultimate Mix, 2020)",
    "source": "https://johnlennon.lnk.to/Imaginestream"
  },
  {
    "t": "Lady Marmalade (Voulez-Vous Coucher Avec Moi Ce Soir ) 1974 • TopPop",
    "a": "Labelle",
    "title": "Lady Marmalade (TopPop 1974)",
    "source": "https://www.loc.gov/programs/national-recording-preservation-board/recording-registry/registry-by-induction-years/2020/"
  },
  {
    "t": "Sie Ist Weg (Offizielles Musikvideo)",
    "a": "Die Fantastischen Vier",
    "title": "Sie ist weg",
    "source": "https://www.youtube.com/watch?v=3vP2T9nTZtw"
  },
  {
    "t": "No Women No Cry (Original)",
    "a": "Bob Marley",
    "title": "No Woman, No Cry (Original)",
    "source": "https://www.bobmarley.com/release/legend-1984/"
  },
  {
    "t": "Ich Trink Auf Dein Wohl Marie 'ZANDERS ZORN' Album (HITBOX)",
    "a": "FRANK ZANDER",
    "title": "Ich trink' auf dein Wohl, Marie (Zanders Zorn)",
    "artist": "Frank Zander",
    "source": "https://www.youtube.com/watch?v=bQjz0K9_kLM"
  }
],
    chordLinks: [
  {
    "t": "(Everything I Do) I Do It for You",
    "a": "Bryan Adams",
    "url": "https://www.e-chords.com/keyboards/bryan-adams/everything-i-do-i-do-it-for-you",
    "source": "Everything I Do I Do It For You Keyboards… | E-CHORDS",
    "keyboard": true
  },
  {
    "t": "All for Love",
    "a": "Bryan Adams, Sting & Rod Stewart",
    "url": "https://www.e-chords.com/en/chords/bryan-adams/all-for-love",
    "source": "All For Love Chords - Bryan Adams | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "All Night Long (All Night)",
    "a": "Lionel Richie",
    "url": "https://chordify.net/chords/lionel-richie-songs/all-night-long-all-night-3-chords",
    "source": "All Night Long (All Night) Chords & Lyrics by Lionel Richie - Chordify",
    "keyboard": false
  },
  {
    "t": "Baby Can I Hold You",
    "a": "Tracy Chapman",
    "url": "https://www.e-chords.com/keyboards/tracy-chapman/baby-can-i-hold-you",
    "source": "Baby Can I Hold You Keyboards - Tracy Chapman | E-CHORDS",
    "keyboard": true
  },
  {
    "t": "Breathless",
    "a": "The Corrs",
    "url": "https://www.e-chords.com/chords/the-corrs/breathless",
    "source": "Breathless Chords - The Corrs | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "Bubbly",
    "a": "Colbie Caillat",
    "url": "https://www.e-chords.com/chords/colbie-caillat/bubbly",
    "source": "Bubbly Chords - Colbie Caillat | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "Cloud Number Nine",
    "a": "Bryan Adams",
    "url": "https://www.e-chords.com/chords/bryan-adams/cloud-number-nine",
    "source": "Cloud number nine Chords - Bryan Adams | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "Dancing Queen",
    "a": "Meryl Streep, Julie Walters & Christine Baranski",
    "url": "https://chordu.com/chords-tabs-dancing-queen-meryl-streep-julie-walters-christine-baranski-mamma-mia-the-movie-audio--id_9ZF26hRaVKY",
    "source": "Dancing Queen - Meryl Streep, Julie Walters & Christine Baranski [Mamma Mia! The Movie] (Audio) Chords - ChordU",
    "keyboard": false
  },
  {
    "t": "Der Weg",
    "a": "Herbert Grönemeyer",
    "url": "https://chordify.net/de/chords/herbert-gronemeyer-songs/der-weg-chords",
    "source": "Herbert Grönemeyer - Der Weg Akkorde - Chordify",
    "keyboard": false
  },
  {
    "t": "Dixie Flyer",
    "a": "Randy Newman",
    "url": "https://chordu.com/chords-tabs-dixie-flyer-randy-newman-album-version-id_XxmZ_dFhhLg",
    "source": "Dixie Flyer Chords- Randy Newman album version - ChordU",
    "keyboard": false
  },
  {
    "t": "Dreams",
    "a": "Fleetwood Mac",
    "url": "https://www.e-chords.com/en/chords/fleetwood-mac/dreams",
    "source": "Dreams Chords - Fleetwood Mac | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "Earth Song",
    "a": "Michael Jackson",
    "url": "https://www.e-chords.com/keyboards/michael-jackson/earth-song",
    "source": "Earth Song Keyboards - Michael Jackson | E-CHORDS",
    "keyboard": true
  },
  {
    "t": "Falling in Love",
    "a": "Randy Newman",
    "url": "https://www.e-chords.com/keyboards/randy-newman/falling-in-love",
    "source": "Falling in Love Keyboards - Randy Newman | E-CHORDS",
    "keyboard": true
  },
  {
    "t": "Fields of Gold",
    "a": "Sting",
    "url": "https://chordify.net/de/chords/sting-songs/fields-of-gold-3-chords",
    "source": "Sting - Fields Of Gold Akkorde - Chordify",
    "keyboard": false
  },
  {
    "t": "Free / One (Medley)",
    "a": "Lighthouse Family",
    "url": "https://www.guitartabsexplorer.com/lighthouse-family/i-wish-i-knew-how-it-would-feel-to-be-free---one-chords",
    "source": "I Wish I Knew How It Would Feel To Be Free - One Chords by Lighthouse Family",
    "keyboard": false
  },
  {
    "t": "Ghost Train",
    "a": "Marc Cohn",
    "url": "https://www.gotabs.com/marc-cohn/ghost-train-keyboard",
    "source": "Ghost Train Keyboard Chords - Marc Cohn | GOTABS.COM",
    "keyboard": true
  },
  {
    "t": "Give a Little Bit",
    "a": "Supertramp",
    "url": "https://www.e-chords.com/chords/supertramp/give-a-little-bit",
    "source": "Give a Little Bit Chords - Supertramp | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "Happy Ending",
    "a": "MIKA",
    "url": "https://www.e-chords.com/chords/mika/happy-ending",
    "source": "Happy Ending Chords - Mika | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "Have I Told You Lately",
    "a": "Rod Stewart",
    "url": "https://www.e-chords.com/en/chords/rod-stewart/have-i-told-you-lately",
    "source": "Have I Told You Lately Chords - Rod Stewart | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "Have You Ever Really Loved a Woman?",
    "a": "Bryan Adams",
    "url": "https://www.e-chords.com/chords/bryan-adams/have-you-ever-really-loved-a-woman",
    "source": "Have You Ever Really Loved A Woman Chords… | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "Heast as net",
    "a": "Hubert von Goisern und die Alpinkatzen",
    "url": "https://chordify.net/chords/hubert-von-goisern-und-die-alpinkatzen-songs/heast-as-nit-chords",
    "source": "Hubert von Goisern und Die Alpinkatzen - Heast as net Chords - Chordify",
    "keyboard": false
  },
  {
    "t": "High",
    "a": "Lighthouse Family",
    "url": "https://www.e-chords.com/keyboards/lighthouse-family/high",
    "source": "High Keyboards - Lighthouse Family | E-CHORDS",
    "keyboard": true
  },
  {
    "t": "I Don't Want to Talk About It",
    "a": "Rod Stewart",
    "url": "https://www.e-chords.com/keyboards/rod-stewart/i-dont-want-to-talk-about-it-ver4",
    "source": "I Don't Want To Talk About It Keyboards - Rod… | E-CHORDS",
    "keyboard": true
  },
  {
    "t": "I Just Can't Stop Loving You",
    "a": "Michael Jackson & Siedah Garrett",
    "url": "https://www.e-chords.com/en/chords/michael-jackson/i-just-cant-stop-loving-you",
    "source": "I Just Can`t Stop Loving You Chords - Michael… | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "I Want to Break Free",
    "a": "Queen",
    "url": "https://chordify.net/chords/queen-songs/i-want-to-break-free-7-chords",
    "source": "Queen - I Want To Break Free (Lyrics) Chords - Chordify",
    "keyboard": false
  },
  {
    "t": "Into the Mystic",
    "a": "Van Morrison",
    "url": "https://www.e-chords.com/keyboards/van-morrison/into-the-mystic",
    "source": "Into the Mystic Keyboards - Van Morrison | E-CHORDS",
    "keyboard": true
  },
  {
    "t": "Islands in the Stream",
    "a": "Dolly Parton & Kenny Rogers",
    "url": "https://www.e-chords.com/en/chords/dolly-parton-and-kenny-rogers/islands-in-the-stream",
    "source": "Islands In The Stream Chords - Dolly Parton and… | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "Jessie",
    "a": "Joshua Kadison",
    "url": "https://www.e-chords.com/keyboards/joshua-kadison/jessie",
    "source": "Jessie Keyboards - Joshua Kadison | E-CHORDS",
    "keyboard": true
  },
  {
    "t": "Mamma Mia",
    "a": "Meryl Streep",
    "url": "https://chordify.net/chords/meryl-streep-songs/mamma-mia-chords",
    "source": "Mamma Mia Chords & Lyrics by Meryl Streep - Chordify",
    "keyboard": false
  },
  {
    "t": "Mandolin Rain",
    "a": "Bruce Hornsby & The Range",
    "url": "https://www.e-chords.com/fr/chords/bruce-hornsby/mandolin-rain",
    "source": "Mandolin Rain Accords - Bruce Hornsby | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "Mr Rock & Roll",
    "a": "Amy Macdonald",
    "url": "https://www.e-chords.com/en/chords/amy-macdonald/mr-rock-n-roll",
    "source": "Mr. Rock 'n Roll Chords - Amy Macdonald | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "Music",
    "a": "John Miles",
    "url": "https://www.e-chords.com/keyboards/john-miles/music",
    "source": "Music Keyboards - John Miles | E-CHORDS",
    "keyboard": true
  },
  {
    "t": "No Man's Land",
    "a": "Beverley Knight",
    "url": "https://chordify.net/chords/beverley-knight-songs/no-man-s-land-2-chords",
    "source": "Beverley Knight - No Man's Land Akkoorden - Chordify",
    "keyboard": false
  },
  {
    "t": "Not Ready to Make Nice",
    "a": "The Chicks",
    "url": "https://chordify.net/chords/dixie-chicks-songs/not-ready-to-make-nice-chords",
    "source": "The Chicks - Not Ready To Make Nice Akkoorden - Chordify",
    "keyboard": false
  },
  {
    "t": "Over My Shoulder",
    "a": "Mike + The Mechanics",
    "url": "https://chordify.net/chords/mike-the-mechanics-songs/looking-back-over-my-shoulder-chords",
    "source": "Mike + The Mechanics - Over My Shoulder (Official HD Music Video) Accords - Chordify",
    "keyboard": false
  },
  {
    "t": "Respect",
    "a": "Aretha Franklin",
    "url": "https://www.e-chords.com/keyboards/aretha-franklin/respect",
    "source": "Respect Keyboards - Aretha Franklin | E-CHORDS",
    "keyboard": true
  },
  {
    "t": "Runaway",
    "a": "The Corrs",
    "url": "https://www.e-chords.com/chords/the-corrs/runaway",
    "source": "Runaway Chords - The Corrs | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "Sailing",
    "a": "Christopher Cross",
    "url": "https://www.e-chords.com/chords/christopher-cross/sailing",
    "source": "Sailing Chords - Christopher Cross | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "Satisfy My Soul",
    "a": "Paul Carrack",
    "url": "https://www.gotabs.com/paul-carrack/satisfy-my-soul-chords",
    "source": "Satisfy My Soul Chords - Paul Carrack | GOTABS.COM",
    "keyboard": false
  },
  {
    "t": "Silver Thunderbird",
    "a": "Marc Cohn",
    "url": "https://www.e-chords.com/chords/marc-cohn/silver-thunderbird",
    "source": "Silver Thunderbird Chords - Marc Cohn | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "Straight from the Heart",
    "a": "Bryan Adams",
    "url": "https://www.e-chords.com/keyboards/bryan-adams/straight-from-the-heart",
    "source": "Straight From The Heart Keyboards - Bryan Adams | E-CHORDS",
    "keyboard": true
  },
  {
    "t": "Tears in Heaven",
    "a": "Eric Clapton",
    "url": "https://www.e-chords.com/en/chords/eric-clapton/tears-in-heaven",
    "source": "Tears in Heaven Chords - Eric Clapton | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "The End of the Innocence",
    "a": "Don Henley",
    "url": "https://www.e-chords.com/keyboards/don-henley/the-end-of-the-innocence",
    "source": "The end of the innocence Keyboards - Don Henley | E-CHORDS",
    "keyboard": true
  },
  {
    "t": "The Living Years",
    "a": "Mike + The Mechanics",
    "url": "https://chordify.net/chords/mike-the-mechanics-the-living-years-2014-remastered-2014",
    "source": "Mike + The Mechanics - The Living Years 2014 (Remastered 2014) Chords - Chordify",
    "keyboard": false
  },
  {
    "t": "The Logical Song",
    "a": "Supertramp",
    "url": "https://www.e-chords.com/en/chords/supertramp/the-logical-song",
    "source": "The Logical Song Chords - Supertramp | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "The Right Time",
    "a": "The Corrs",
    "url": "https://www.e-chords.com/keyboards/the-corrs/the-right-time",
    "source": "The Right Time Keyboards - The Corrs | E-CHORDS",
    "keyboard": true
  },
  {
    "t": "The Things We've Handed Down",
    "a": "Marc Cohn",
    "url": "https://www.e-chords.com/chords/marc-cohn/the-things-weve-handed-down",
    "source": "The Things Weve Handed Down Chords - Marc Cohn | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "The Way It Is",
    "a": "Bruce Hornsby & The Range",
    "url": "https://www.e-chords.com/keyboards/bruce-hornsby/the-way-it-is",
    "source": "The way it is Keyboards - Bruce Hornsby | E-CHORDS",
    "keyboard": true
  },
  {
    "t": "They Don't Care About Us",
    "a": "Michael Jackson",
    "url": "https://www.e-chords.com/chords/michael-jackson/they-dont-care-about-us",
    "source": "They Dont Care About Us Chords - Michael Jackson | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "This Is the Life",
    "a": "Amy Macdonald",
    "url": "https://www.e-chords.com/keyboards/amy-mcdonald/this-is-the-life",
    "source": "This Is The Life Keyboards - Amy Mcdonald | E-CHORDS",
    "keyboard": true
  },
  {
    "t": "Toss the Feathers",
    "a": "The Corrs",
    "url": "https://www.e-chords.com/keyboards/the-corrs/toss-the-feathers",
    "source": "Toss The Feathers Keyboards - The Corrs | E-CHORDS",
    "keyboard": true
  },
  {
    "t": "True Companion",
    "a": "Marc Cohn",
    "url": "https://www.e-chords.com/keyboards/marc-cohn/true-companion",
    "source": "True Companion Keyboards - Marc Cohn | E-CHORDS",
    "keyboard": true
  },
  {
    "t": "Unchain My Heart",
    "a": "Joe Cocker",
    "url": "https://www.e-chords.com/chords/joe-cocker/unchain-my-heart",
    "source": "Unchain My Heart Chords - Joe Cocker | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "Up Where We Belong",
    "a": "Joe Cocker & Jennifer Warnes",
    "url": "https://www.e-chords.com/chords/joe-cocker-jennifer-warnes/up-where-we-belong",
    "source": "Up where we belong Chords - Joe Cocker &… | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "Walking in Memphis",
    "a": "Marc Cohn",
    "url": "https://www.e-chords.com/chords/marc-cohn/walking-in-memphis",
    "source": "Walking In Memphis Chords - Marc Cohn | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "We Are the World 25 for Haiti",
    "a": "Artists for Haiti",
    "url": "https://chordify.net/chords/artists-for-haiti-songs/we-are-the-world-25-for-haiti-chords",
    "source": "We Are The World 25 For Haiti - Lyrics Acordes - Chordify",
    "keyboard": false
  },
  {
    "t": "Weiss Nid Was Es Isch",
    "a": "Stephan Eicher",
    "url": "https://chordify.net/chords/stephan-eicher-songs/weiss-nid-was-es-isch-chords",
    "source": "Weiss nid was es isch Chords - Chordify",
    "keyboard": false
  },
  {
    "t": "You Can Leave Your Hat On",
    "a": "Joe Cocker",
    "url": "https://www.e-chords.com/en/chords/joe-cocker/you-can-leave-your-hat-on",
    "source": "You Can Leave Your Hat On Chords - Joe Cocker | E-CHORDS",
    "keyboard": false
  },
  {
    "t": "You're the One",
    "a": "Tracy Chapman",
    "url": "https://www.e-chords.com/chords/tracy-chapman/youre-the-one",
    "source": "You're The One Chords - Tracy Chapman | E-CHORDS",
    "keyboard": false
  }
]
  };
  if (typeof module === "object" && module.exports) module.exports = data;
  else root.SongbookRepertoire = data;
})(globalThis);
