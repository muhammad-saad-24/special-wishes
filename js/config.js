/* ============================================================
   EASY SETTINGS - edit this file to personalise the website.
   1) Copy your photos into the folders under /assets (see README.md)
   2) Change the names, captions and message below.
   Keep the quotation marks "" and commas , exactly as they are.
   ============================================================ */
const CONFIG = {
  herName: "Saadiyaa..❤️",                                   // shown in "HAPPY BIRTHDAY, HER NAME!"

  landingPhoto: "assets/landing/landing-photo.jpg",      // Photo 1  - landing page background
  hajmolaPhoto: "assets/hajmola/hajmola-packet.png",     // Photo 2  - the Hajmola packet
  finalGiftPhoto: "assets/final-gift/final-gift.jpg",    // Photo 22 - the real gift

  // Photos 3-6: four memory tablets. Each photo has ITS OWN caption.
  memories: [
    { image: "assets/memories/memory1.jpg", caption: "Janamdin Mubarak Ho! ❤️🎂" },
    { image: "assets/memories/memory2.jpg", caption: "Puttinaroju Subhakankshalu! 🌸💐" },
    { image: "assets/memories/memory3.jpg", caption: "Eid Milad Saeed! ✨🤍" },
    { image: "assets/memories/memory4.jpg", caption: "Otanjoubi Omedetou! 🌸🎐   (zyadha soch nakko, Japanese oo)" }
  ],

  // Message under the final gift photo (use \n for a new line)
  finalMessage: "After all those little memories and challenges, here's something special for you! \u2764\ufe0f\n\nHope this brings the biggest smile to your face!",

  // THE 12 GUESSING PHOTOS - asked one after another in THIS ORDER (top = first question).
  // Put your already-cropped photos in assets/challenge/ as photo01.jpg ... photo12.jpg.
  //   image   = the photo file
  //   name    = the correct answer
  //   options = (optional) the 4 answers you want to show, e.g. options: ["Amma", "Dad", "Rahul", "Sana"]
  //             it must include the correct name. If you leave it out, 3 wrong answers are
  //             picked automatically from the other names.
  challenge: [
    { image: "assets/challenge/photo01.jpg", name: "Dademmi" },
    { image: "assets/challenge/photo02.jpg", name: "Samiya" },
    { image: "assets/challenge/photo03.jpg", name: "Ammi" },
    { image: "assets/challenge/photo04.jpg", name: "Deedhi" },
    { image: "assets/challenge/photo05.jpg", name: "Pappa" },
    { image: "assets/challenge/photo06.jpg", name: "Nana" },
    { image: "assets/challenge/photo07.jpg", name: "Badebba" },
    { image: "assets/challenge/photo08.jpg", name: "Dada" },
    { image: "assets/challenge/photo09.jpg", name: "Amma" },
    { image: "assets/challenge/photo10.jpg", name: "Saadiya" },
    { image: "assets/challenge/photo11.jpg", name: "Bademmi" },
    { image: "assets/challenge/photo12.jpg", name: "Bhaiya" }
  ],
  shuffleOptions: true,   // true = the 4 answers appear in a random order each time; false = exactly as you wrote them

  // Sounds. Replace the files in /audio with your own (same name, or change the name here).
  audio: {
    volume: 0.6,
    music: "audio/music.wav",
    sfx: {
      click: "audio/click.wav", sparkle: "audio/sparkle.wav", pop: "audio/pop.wav", celebrate: "audio/celebrate.wav",
      tear: "audio/tear.wav", tablet: "audio/tablet.wav", tap: "audio/tap.wav", magic: "audio/magic.wav",
      correct: "audio/correct.wav", wrong: "audio/wrong.wav", suspense: "audio/suspense.wav",
      giftopen: "audio/giftopen.wav", victory: "audio/victory.wav"
    }
  }
};
