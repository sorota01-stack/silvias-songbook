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
],
    curation: {
  "archived": [
    {
      "t": "Brighter Than the Sun",
      "a": "Colbie Caillat",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Easy on Me",
      "a": "Adele",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Try",
      "a": "Colbie Caillat",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "When We Were Young",
      "a": "Adele",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "My Church",
      "a": "Maren Morris",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "July",
      "a": "Noah Cyrus",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Every Beginning Ends",
      "a": "Noah Cyrus",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "All I Ask",
      "a": "Adele",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Turning Tables",
      "a": "Adele",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Remedy",
      "a": "Adele",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Weißes Haus",
      "a": "AYLIVA",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Was mir gefällt",
      "a": "AYLIVA",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Was Besseres",
      "a": "AYLIVA",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Wind",
      "a": "AYLIVA",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Beifahrer",
      "a": "AYLIVA",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Sie weiß (feat. Mero)",
      "a": "AYLIVA",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Wunder",
      "a": "AYLIVA",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Nie deins",
      "a": "AYLIVA",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Mein Kopf ist leer",
      "a": "AYLIVA",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Aber sie",
      "a": "AYLIVA",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Wenn ich wein",
      "a": "AYLIVA",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Bei Nacht",
      "a": "AYLIVA",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Lass mich gehen",
      "a": "AYLIVA",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Deine Schuld",
      "a": "AYLIVA",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Hässlich",
      "a": "AYLIVA",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Ja sagen",
      "a": "Hava",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Moje Sve",
      "a": "Hava",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Dušo",
      "a": "Hava",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Sag mir nicht",
      "a": "Hava",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "ALLES KOMMT ZURÜCK (feat. Kurdo)",
      "a": "Lune",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Toxisch",
      "a": "Lune",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Komm in meine Arme",
      "a": "Lune",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Ein letztes Mal",
      "a": "Lune",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "ich vermisse dich.",
      "a": "Lune",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Sakura",
      "a": "Nina Chuba",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Fata Morgana",
      "a": "Nina Chuba",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Alles gleich",
      "a": "Nina Chuba",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Neben mir",
      "a": "Nina Chuba",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Wenn das Liebe ist",
      "a": "Nina Chuba",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "3 Sekunden (feat. Paula Hartmann)",
      "a": "CÉLINE",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Überall (Akustik Version)",
      "a": "CÉLINE",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "One More Time",
      "a": "CÉLINE",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Tränen aus Kajal",
      "a": "CÉLINE",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Feuer",
      "a": "CÉLINE",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Nie verliebt",
      "a": "Paula Hartmann",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "zwei Punkte",
      "a": "Paula Hartmann",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Warrior",
      "a": "Demi Lovato",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Dancing With the Devil",
      "a": "Demi Lovato",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Skyscraper",
      "a": "Demi Lovato",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Give Your Heart a Break",
      "a": "Demi Lovato",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Stone Cold",
      "a": "Demi Lovato",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Fingers Crossed",
      "a": "Lauren Spencer Smith",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "That Part",
      "a": "Lauren Spencer Smith",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Flowers",
      "a": "Lauren Spencer Smith",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Bigger Person",
      "a": "Lauren Spencer Smith",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "All I Want",
      "a": "Lauren Spencer Smith",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Narcissist",
      "a": "Lauren Spencer Smith",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "ceilings",
      "a": "Lizzy McAlpine",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Stealin' Love",
      "a": "Leigh-Anne",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Toxic",
      "a": "Kehlani",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Nights Like This (feat. Ty Dolla $ign)",
      "a": "Kehlani",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Out the Window",
      "a": "Kehlani",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Haunt Me",
      "a": "Yana",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Call Me Back",
      "a": "Yana",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Like You Do (Acoustic Version)",
      "a": "Yana",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "i love you",
      "a": "Billie Eilish",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "NDA",
      "a": "Billie Eilish",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "lovely (with Khalid)",
      "a": "Billie Eilish",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "when the party's over",
      "a": "Billie Eilish",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "BIRDS OF A FEATHER",
      "a": "Billie Eilish",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "WILDFLOWER",
      "a": "Billie Eilish",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "TV",
      "a": "Billie Eilish",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Bored",
      "a": "Billie Eilish",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Six Feet Under",
      "a": "Billie Eilish",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Happier Than Ever",
      "a": "Billie Eilish",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "CHIHIRO",
      "a": "Billie Eilish",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "hostage",
      "a": "Billie Eilish",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Dandelions",
      "a": "Ruth B.",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "28 (with Dean Lewis)",
      "a": "Ruth B.",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "If By Chance",
      "a": "Ruth B.",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Superficial Love",
      "a": "Ruth B.",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "World War 3",
      "a": "Ruth B.",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Escapism.",
      "a": "RAYE",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Flip A Switch.",
      "a": "RAYE",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Ice Cream Man.",
      "a": "RAYE",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Genesis.",
      "a": "RAYE",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Oscar Winning Tears.",
      "a": "RAYE",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "WHERE IS MY HUSBAND!",
      "a": "RAYE",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Who Do I Call Now? (Hellbent)",
      "a": "Sofia Camara",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Starlight",
      "a": "Sofia Camara",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Cinnamon Girl",
      "a": "Lana Del Rey",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "How to disappear",
      "a": "Lana Del Rey",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Chemtrails Over the Country Club",
      "a": "Lana Del Rey",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Mariners Apartment Complex",
      "a": "Lana Del Rey",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Say Yes To Heaven",
      "a": "Lana Del Rey",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Born To Die",
      "a": "Lana Del Rey",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Young and Beautiful",
      "a": "Lana Del Rey",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Video Games",
      "a": "Lana Del Rey",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Fur Elise",
      "a": "Faouzia",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Minefields",
      "a": "Faouzia & John Legend",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Porcelain",
      "a": "Faouzia",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "UNETHICAL",
      "a": "Faouzia",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Bitter",
      "a": "FLETCHER",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "It's ok I'm ok",
      "a": "Tate McRae",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Sports car",
      "a": "Tate McRae",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "exes",
      "a": "Tate McRae",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "you broke me first",
      "a": "Tate McRae",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "that way",
      "a": "Tate McRae",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "greedy",
      "a": "Tate McRae",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "chaotic",
      "a": "Tate McRae",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Locksmith",
      "a": "Sadie Jean",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "WYD Now?",
      "a": "Sadie Jean",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Best Thing I Never Had",
      "a": "Beyoncé",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "TEXAS HOLD 'EM",
      "a": "Beyoncé",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Beautiful Liar",
      "a": "Beyoncé",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Daddy Lessons",
      "a": "Beyoncé",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Broken-Hearted Girl",
      "a": "Beyoncé",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Pretty Hurts",
      "a": "Beyoncé",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "1+1",
      "a": "Beyoncé",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "I Was Here",
      "a": "Beyoncé",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Nobody Gets Me",
      "a": "SZA",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Open Arms (feat. Travis Scott)",
      "a": "SZA",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Good Days",
      "a": "SZA",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Blind",
      "a": "SZA",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Kill Bill",
      "a": "SZA",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Snooze (Acoustic) (feat. Justin Bieber)",
      "a": "SZA",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "I Hate U",
      "a": "SZA",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "birthday cake",
      "a": "Dylan Conrique",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "After All",
      "a": "Dylan Conrique",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "favorite crime",
      "a": "Olivia Rodrigo",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "deja vu",
      "a": "Olivia Rodrigo",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "happier",
      "a": "Olivia Rodrigo",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "vampire",
      "a": "Olivia Rodrigo",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "traitor",
      "a": "Olivia Rodrigo",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "enough for you",
      "a": "Olivia Rodrigo",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "drivers license",
      "a": "Olivia Rodrigo",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "All I Want",
      "a": "Olivia Rodrigo",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Young & Sad",
      "a": "Noah Cyrus",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "I Burned LA Down",
      "a": "Noah Cyrus",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Make Me (Cry)",
      "a": "Noah Cyrus",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "I Got So High That I Saw Jesus (feat. Miley Cyrus)",
      "a": "Noah Cyrus",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Joke's On You (Acoustic)",
      "a": "Charlotte Lawrence",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Why Do You Love Me (Acoustic)",
      "a": "Charlotte Lawrence",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "How Could You",
      "a": "Jessie Murph",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Texas (feat. Maren Morris)",
      "a": "Jessie Murph",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "While You're At It",
      "a": "Jessie Murph",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Always Been You",
      "a": "Jessie Murph",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Couldn't Be Worse",
      "a": "Jessie Murph",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "MAYBE.",
      "a": "SIENNA SPIRO",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Die On This Hill",
      "a": "SIENNA SPIRO",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Great Expectation",
      "a": "SIENNA SPIRO",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Pure",
      "a": "SIENNA SPIRO",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "TAXI DRIVER",
      "a": "SIENNA SPIRO",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "The Visitor",
      "a": "SIENNA SPIRO",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "we can't be friends (wait for your love)",
      "a": "Ariana Grande",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Love Me Harder",
      "a": "Ariana Grande",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "imperfect for you",
      "a": "Ariana Grande",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Tattooed Heart",
      "a": "Ariana Grande",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Just A Little Bit Of Your Heart",
      "a": "Ariana Grande",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "How I Look On You",
      "a": "Ariana Grande",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "One Last Time",
      "a": "Ariana Grande",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "My Everything",
      "a": "Ariana Grande",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Best Mistake",
      "a": "Ariana Grande",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "fake smile",
      "a": "Ariana Grande",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Just Look Up (From Don't Look Up)",
      "a": "Ariana Grande",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Stuck with U (with Justin Bieber)",
      "a": "Ariana Grande",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Rehab",
      "a": "Rihanna",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Close To You",
      "a": "Rihanna",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "What Now",
      "a": "Rihanna",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Te Amo",
      "a": "Rihanna",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Needed Me",
      "a": "Rihanna",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Love On The Brain",
      "a": "Rihanna",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Stupid In Love",
      "a": "Rihanna",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Disturbia",
      "a": "Rihanna",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "you look like you love me (feat. Riley Green)",
      "a": "Ella Langley",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "weren't for the wind",
      "a": "Ella Langley",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Choosin' Texas",
      "a": "Ella Langley",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Wish I Didn't Know Now",
      "a": "Ella Langley",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Loving Life Again",
      "a": "Ella Langley",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Speaking Terms",
      "a": "Ella Langley",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Tee Shirt",
      "a": "Birdy",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Not About Angels",
      "a": "Birdy",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Deep End",
      "a": "Birdy",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Start Again",
      "a": "Birdy",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Love In The Dark",
      "a": "Adele",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "I Drink Wine",
      "a": "Adele",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "One And Only",
      "a": "Adele",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Don't You Remember",
      "a": "Adele",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "I Would Die For You",
      "a": "Miley Cyrus",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Slide Away",
      "a": "Miley Cyrus",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Bad Mood",
      "a": "Miley Cyrus",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Flowers",
      "a": "Miley Cyrus",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Adore You",
      "a": "Miley Cyrus",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Party In The U.S.A.",
      "a": "Miley Cyrus",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Used To Be Young",
      "a": "Miley Cyrus",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "exile (feat. Bon Iver)",
      "a": "Taylor Swift",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "White Horse (Taylor's Version)",
      "a": "Taylor Swift",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Bad Blood",
      "a": "Taylor Swift",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "You Belong With Me (Taylor's Version)",
      "a": "Taylor Swift",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Delicate",
      "a": "Taylor Swift",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Don't Blame Me",
      "a": "Taylor Swift",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "All Too Well (10 Minute Version) (Taylor's Version)",
      "a": "Taylor Swift",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Please Please Please",
      "a": "Sabrina Carpenter",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Goodbye",
      "a": "Sabrina Carpenter",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Espresso",
      "a": "Sabrina Carpenter",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Stay",
      "a": "Gracie Abrams",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "That's So True",
      "a": "Gracie Abrams",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "I miss you, I'm sorry",
      "a": "Gracie Abrams",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "I Love You, I'm Sorry",
      "a": "Gracie Abrams",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "I know it won't work",
      "a": "Gracie Abrams",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Good For You",
      "a": "Selena Gomez",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Come & Get It",
      "a": "Selena Gomez",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "How Does It Feel To Be Forgotten",
      "a": "Selena Gomez",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Lose You To Love Me",
      "a": "Selena Gomez",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "The Heart Wants What It Wants",
      "a": "Selena Gomez",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Reckless",
      "a": "Madison Beer",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Make You Mine",
      "a": "Madison Beer",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Dead",
      "a": "Madison Beer",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Sorry",
      "a": "Halsey",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Helium",
      "a": "Sia",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Elastic Heart",
      "a": "Sia",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Bird Set Free",
      "a": "Sia",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Snowman",
      "a": "Sia",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Raise Your Glass",
      "a": "P!nk",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "What About Us",
      "a": "P!nk",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Bound To You",
      "a": "Christina Aguilera",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Candyman",
      "a": "Christina Aguilera",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Show Me How You Burlesque",
      "a": "Christina Aguilera",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Die With A Smile",
      "a": "Lady Gaga & Bruno Mars",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Look What I Found",
      "a": "Lady Gaga",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Just Dance",
      "a": "Lady Gaga",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Telephone",
      "a": "Lady Gaga",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Always Remember Us This Way",
      "a": "Lady Gaga",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "I Was Made For Loving You",
      "a": "Tori Kelly",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Psalm 42",
      "a": "Tori Kelly",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Scars To Your Beautiful",
      "a": "Alessia Cara",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "River Of Tears",
      "a": "Alessia Cara",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Out Of Love",
      "a": "Alessia Cara",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Here",
      "a": "Alessia Cara",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Unconditionally",
      "a": "Katy Perry",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Part Of Me",
      "a": "Katy Perry",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Wide Awake",
      "a": "Katy Perry",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "California Gurls",
      "a": "Katy Perry",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "What the Hell",
      "a": "Avril Lavigne",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Shout Out to My Ex",
      "a": "Little Mix",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Black Magic",
      "a": "Little Mix",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Wings",
      "a": "Little Mix",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Secret Love Song, Pt. II",
      "a": "Little Mix",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Worth It (feat. Kid Ink)",
      "a": "Fifth Harmony",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Miss Movin' On",
      "a": "Fifth Harmony",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Stay Ready (What A Life)",
      "a": "Jhené Aiko",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Bed Peace",
      "a": "Jhené Aiko",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Girls Need Love",
      "a": "Summer Walker",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Deep",
      "a": "Summer Walker",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Session 32",
      "a": "Summer Walker",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Don't Watch Me Cry",
      "a": "Jorja Smith",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "What A Time (feat. Niall Horan)",
      "a": "Julia Michaels",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "On My Love",
      "a": "Zara Larsson",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "I Can't Fall in Love Without You",
      "a": "Zara Larsson",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Lush Life",
      "a": "Zara Larsson",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Reasons",
      "a": "Mimi Webb",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Good Without",
      "a": "Mimi Webb",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Praying",
      "a": "Kesha",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "TiK ToK",
      "a": "Kesha",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Die Young",
      "a": "Kesha",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Bang Bang",
      "a": "Jessie J",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Masterpiece",
      "a": "Jessie J",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Who's Laughing Now",
      "a": "Jessie J",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Flashlight",
      "a": "Jessie J",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Domino",
      "a": "Jessie J",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Girls",
      "a": "Rachel Platten",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "If I Don't Leave I'm Gonna Stay",
      "a": "Carly Pearce",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "I Hope You're Happy Now",
      "a": "Carly Pearce",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "What He Didn't Do",
      "a": "Carly Pearce",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Austin (Boots Stop Workin')",
      "a": "Dasha",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "The Stranger",
      "a": "Ingrid Andress",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Man I Need",
      "a": "Olivia Dean",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Let Alone The One You Love",
      "a": "Olivia Dean",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Ok Love You Bye",
      "a": "Olivia Dean",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Baby Steps",
      "a": "Olivia Dean",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "A Couple Minutes",
      "a": "Olivia Dean",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Rush",
      "a": "Ayra Starr",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Heaven Baby (feat. ZAYN)",
      "a": "Ayra Starr",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "FOR YOU",
      "a": "Teni",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "DADS SONG",
      "a": "Teni",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "HUSTLE",
      "a": "Teni",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Long Way 2 Go",
      "a": "Cassie",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Me & U",
      "a": "Cassie",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Maneater",
      "a": "Nelly Furtado",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Independent Women, Pt. 1",
      "a": "Destiny's Child",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Bills, Bills, Bills",
      "a": "Destiny's Child",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Jumpin', Jumpin'",
      "a": "Destiny's Child",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Push the Button",
      "a": "Sugababes",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "About You Now",
      "a": "Sugababes",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Don't Cha",
      "a": "The Pussycat Dolls",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Buttons",
      "a": "The Pussycat Dolls",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Stickwitu",
      "a": "The Pussycat Dolls",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Big Girls Don't Cry (Personal)",
      "a": "Fergie",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Fergalicious",
      "a": "Fergie",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Glamorous",
      "a": "Fergie",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Girls (feat. Cardi B, Bebe Rexha & Charli XCX)",
      "a": "Rita Ora",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Pocketful of Sunshine",
      "a": "Natasha Bedingfield",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "So My Darling (Acoustic)",
      "a": "Rachel Chinouriri",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Dancing With Your Ghost",
      "a": "Sasha Alex Sloan",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Older",
      "a": "Sasha Alex Sloan",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "My Kind Of Love",
      "a": "Emeli Sandé",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Read All About It, Pt. III",
      "a": "Emeli Sandé",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Rescue",
      "a": "Lauren Daigle",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "You Say",
      "a": "Lauren Daigle",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Calm Down",
      "a": "Rema & Selena Gomez",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "I'm Tired",
      "a": "Labrinth & Zendaya",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "All For Us",
      "a": "Labrinth & Zendaya",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Fuck You",
      "a": "Lily Allen",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Water",
      "a": "Tyla",
      "reason": "Persönliche Pop-Auswahl"
    },
    {
      "t": "Ich lieb dich kaputt",
      "a": "Schmyt",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Liebe verloren",
      "a": "Schmyt",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Universum regelt",
      "a": "Schmyt",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Höhenangst",
      "a": "Schmyt",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Mach kaputt",
      "a": "Schmyt",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Abendkleider und Nadelstreifen",
      "a": "Schmyt",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Ich wünschte, du wärst verloren",
      "a": "Schmyt",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Oft gefragt",
      "a": "AnnenMayKantereit",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Barfuß am Klavier",
      "a": "AnnenMayKantereit",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Pocahontas",
      "a": "AnnenMayKantereit",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Tommi",
      "a": "AnnenMayKantereit",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Der Fels",
      "a": "Xavier Naidoo",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Mut zur Veränderung",
      "a": "Xavier Naidoo",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Ich kenne nichts (das so schön ist wie du)",
      "a": "Xavier Naidoo",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Abschied nehmen",
      "a": "Xavier Naidoo",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Dieser Weg",
      "a": "Xavier Naidoo",
      "reason": "Persönliche deutschsprachige Auswahl"
    },
    {
      "t": "Alles kann besser werden",
      "a": "Xavier Naidoo",
      "reason": "Persönliche deutschsprachige Auswahl"
    }
  ],
  "approved": [
    {
      "t": "Because of You",
      "a": "Kelly Clarkson"
    },
    {
      "t": "Bubbly",
      "a": "Colbie Caillat"
    },
    {
      "t": "Empire State of Mind (Part II) Broken Down",
      "a": "Alicia Keys"
    },
    {
      "t": "Fallin'",
      "a": "Alicia Keys"
    },
    {
      "t": "Fallin' for You",
      "a": "Colbie Caillat"
    },
    {
      "t": "Girl on Fire",
      "a": "Alicia Keys"
    },
    {
      "t": "If I Ain't Got You",
      "a": "Alicia Keys"
    },
    {
      "t": "Just Give Me a Reason",
      "a": "P!nk feat. Nate Ruess"
    },
    {
      "t": "Make You Feel My Love",
      "a": "Adele"
    },
    {
      "t": "No One",
      "a": "Alicia Keys"
    },
    {
      "t": "Poker Face",
      "a": "Lady Gaga"
    },
    {
      "t": "Realize",
      "a": "Colbie Caillat"
    },
    {
      "t": "Rolling in the Deep",
      "a": "Adele"
    },
    {
      "t": "Set Fire to the Rain",
      "a": "Adele"
    },
    {
      "t": "Wrecking Ball",
      "a": "Miley Cyrus"
    },
    {
      "t": "No Air (feat. Chris Brown)",
      "a": "Jordin Sparks"
    },
    {
      "t": "One Step At a Time",
      "a": "Jordin Sparks"
    },
    {
      "t": "Halo",
      "a": "Beyoncé"
    },
    {
      "t": "Listen",
      "a": "Beyoncé"
    },
    {
      "t": "If I Were a Boy",
      "a": "Beyoncé"
    },
    {
      "t": "Irreplaceable",
      "a": "Beyoncé"
    },
    {
      "t": "Crazy in Love (feat. Jay-Z)",
      "a": "Beyoncé"
    },
    {
      "t": "Russian Roulette",
      "a": "Rihanna"
    },
    {
      "t": "Unfaithful",
      "a": "Rihanna"
    },
    {
      "t": "Stay",
      "a": "Rihanna"
    },
    {
      "t": "Take A Bow",
      "a": "Rihanna"
    },
    {
      "t": "Umbrella",
      "a": "Rihanna"
    },
    {
      "t": "People Help the People",
      "a": "Birdy"
    },
    {
      "t": "Skinny Love",
      "a": "Birdy"
    },
    {
      "t": "Someone Like You",
      "a": "Adele"
    },
    {
      "t": "Hello",
      "a": "Adele"
    },
    {
      "t": "When I Look At You",
      "a": "Miley Cyrus"
    },
    {
      "t": "Love Story",
      "a": "Taylor Swift"
    },
    {
      "t": "Chandelier",
      "a": "Sia"
    },
    {
      "t": "Sober",
      "a": "P!nk"
    },
    {
      "t": "So What",
      "a": "P!nk"
    },
    {
      "t": "Fighter",
      "a": "Christina Aguilera"
    },
    {
      "t": "Beautiful",
      "a": "Christina Aguilera"
    },
    {
      "t": "Since U Been Gone",
      "a": "Kelly Clarkson"
    },
    {
      "t": "Breakaway",
      "a": "Kelly Clarkson"
    },
    {
      "t": "A Moment Like This",
      "a": "Kelly Clarkson"
    },
    {
      "t": "Stronger (What Doesn't Kill You)",
      "a": "Kelly Clarkson"
    },
    {
      "t": "Bad Romance",
      "a": "Lady Gaga"
    },
    {
      "t": "The One That Got Away",
      "a": "Katy Perry"
    },
    {
      "t": "Bleeding Love",
      "a": "Leona Lewis"
    },
    {
      "t": "Better in Time",
      "a": "Leona Lewis"
    },
    {
      "t": "I See You (Theme from Avatar)",
      "a": "Leona Lewis"
    },
    {
      "t": "Footprints in the Sand",
      "a": "Leona Lewis"
    },
    {
      "t": "My Happy Ending",
      "a": "Avril Lavigne"
    },
    {
      "t": "Leave (Get Out)",
      "a": "JoJo"
    },
    {
      "t": "Too Little Too Late",
      "a": "JoJo"
    },
    {
      "t": "Promiscuous",
      "a": "Nelly Furtado"
    },
    {
      "t": "Say It Right",
      "a": "Nelly Furtado"
    },
    {
      "t": "Survivor",
      "a": "Destiny's Child"
    },
    {
      "t": "Unwritten",
      "a": "Natasha Bedingfield"
    },
    {
      "t": "You Know I'm No Good",
      "a": "Amy Winehouse"
    },
    {
      "t": "a thousand years",
      "a": "Christina Perri"
    },
    {
      "t": "jar of hearts",
      "a": "Christina Perri"
    }
  ]
}
  };
  if (typeof module === "object" && module.exports) module.exports = data;
  else root.SongbookRepertoire = data;
})(globalThis);
