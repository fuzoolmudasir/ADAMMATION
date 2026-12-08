/* =========================================================
   ADAMMATION — site content
   Text, links and every piece of work live in this file.

   IMAGES   put files in /work and set "img" to the path.
   VIDEOS   music videos: "youtube" = the video ID (the part
            after v= in the link). The thumbnail comes from YouTube
            automatically (or set "img" to use your own).
            visualizers: "video" = a short looping .mp4 that
            plays on hover; "img" = a still frame.
   HOME PAGE "Selected work" tabs are chosen in "selected" below.
   A Work section only appears once it has at least one item
   with an "img", so empty sections never show on the site.
   Social links only show once they point to a profile
   (e.g. "https://instagram.com/adammation").
   ========================================================= */

window.SITE = {
  name: "ADAMMATION",

  // contact details
  email: "adammatioon@gmail.com",
  socials: [
    { label: "Instagram", url: "https://www.instagram.com/adammation/" },
    { label: "YouTube", url: "https://www.youtube.com/@adammationyt" }
  ],

  // the scrolling words under the big sentence
  marquee: ["Artworks", "Music videos", "Visualizers", "Commissions open"],

  // HOME PAGE "Selected work": the titles to show in each tab, in order
  // (must match a title below; anything not found is skipped)
  selected: {
    musicVideos: ["Heer", "Asra", "DA$ka"],
    artworks: ["Work It Out", "Gulab", "Almost Commercial", "Streets of Punjab", "Nasha", "Birds in the Trap"],
    visualizers: ["Cash", "Safar 2", "Tools"]
  },

  // reels: they come out of the spinning record (play silently, hover one for sound, click to watch big)
  reels: [
    { title: "Reel 01", year: 2026, role: "Animation reel", video: "work/videos/reel-1.mp4", img: "work/videos/reel-1.webp" },
    { title: "Reel 02", year: 2026, role: "Animation reel", video: "work/videos/reel-2.mp4", img: "work/videos/reel-2.webp" },
    // tall: true = vertical 9:16 reel
    { title: "Hania", year: 2026, role: "Animated reel", video: "work/videos/reel-6.mp4", img: "work/videos/reel-6.webp", tall: true },
    { title: "Out of Reach", year: 2026, role: "Animated reel", video: "work/videos/reel-7.mp4", img: "work/videos/reel-7.webp", tall: true },
    { title: "Upside Down", year: 2026, role: "Animated reel", video: "work/videos/reel-3.mp4", img: "work/videos/reel-3.webp", tall: true },
    { title: "TY", year: 2026, role: "Animated reel", video: "work/videos/reel-4.mp4", img: "work/videos/reel-4.webp", tall: true },
    { title: "Album Artwork Process", year: 2026, role: "Process reel", video: "work/videos/reel-5.mp4", img: "work/videos/reel-5.webp", tall: true }
  ],

  // artworks (newest first)
  artworks: [
    { title: "Work It Out", artist: "", year: 2026, medium: "Cover art", img: "work/artworks/work-it-out.webp" },
    { title: "Gulab", artist: "", year: 2026, medium: "Cover art", img: "work/artworks/gulab.webp" },
    { title: "Almost Commercial", artist: "", year: 2026, medium: "Album cover art", img: "work/artworks/almost-commercial.webp" },
    { title: "No Rush (EP)", artist: "", year: 2026, medium: "Cover art", img: "work/artworks/no-rush-ep.webp" },
    { title: "Kaise Badlu", artist: "", year: 2026, medium: "Cover art", img: "work/artworks/kaise-badlu.webp" },
    { title: "Let U Go", artist: "", year: 2026, medium: "Cover art", img: "work/artworks/let-u-go.webp" },
    { title: "Paas Tere", artist: "", year: 2026, medium: "Cover art", img: "work/artworks/paas-tere.webp" },
    { title: "Faded Si Yaadain", artist: "", year: 2026, medium: "Cover art", img: "work/artworks/faded-si-yaadain.webp" },
    { title: "Birds in the Trap", artist: "", year: 2026, medium: "Cover art", img: "work/artworks/birds-in-the-trap.webp" },
    { title: "Talk Sick", artist: "", year: 2025, medium: "Cover art", img: "work/artworks/talk-sick.webp" },
    { title: "Bethay Bethay", artist: "", year: 2025, medium: "Cover art", img: "work/artworks/bethay-bethay.webp" },
    { title: "Uraan", artist: "", year: 2025, medium: "Cover art", img: "work/artworks/uraan.webp" },
    { title: "Kyun", artist: "", year: 2025, medium: "Cover art", img: "work/artworks/kyun.webp" },
    { title: "Rul Gaya", artist: "", year: 2025, medium: "Cover art", img: "work/artworks/rul-gaya.webp" },
    { title: "Dil Nu Sata", artist: "", year: 2025, medium: "Cover art", img: "work/artworks/dil-nu-sata.webp" },
    { title: "Jaana", artist: "", year: 2025, medium: "Cover art", img: "work/artworks/jaana.webp" },
    { title: "Asra", artist: "", year: 2025, medium: "Cover art", img: "work/artworks/asra.webp" },
    { title: "Nasha", artist: "", year: 2025, medium: "Cover art", img: "work/artworks/nasha.webp" },
    { title: "Anxiety", artist: "", year: 2025, medium: "Cover art", img: "work/artworks/anxiety.webp" },
    { title: "Tham Ja", artist: "", year: 2025, medium: "Cover art", img: "work/artworks/tham-ja.webp" },
    { title: "Helwa El Dinya", artist: "", year: 2025, medium: "Cover art", img: "work/artworks/helwa-el-dinya.webp" },
    { title: "Khusiyan", artist: "", year: 2025, medium: "Cover art", img: "work/artworks/khusiyan.webp" },
    { title: "Streets of Punjab", artist: "", year: 2025, medium: "Cover art", img: "work/artworks/streets-of-punjab.webp" },
    { title: "SOP – Back", artist: "", year: 2025, medium: "Back cover art", img: "work/artworks/sop-back.webp" }
  ],

  // music videos
  musicVideos: [
    // just add the YouTube video ID — the thumbnail is pulled from YouTube automatically
    { title: "Heer", artist: "Afusic", year: 2024, role: "Official music video", youtube: "WgGV5EE-8Co" },
    { title: "Asra", artist: "Danish Roomi & Azlan", year: 2026, role: "Animated music video", youtube: "6VysbsmS6Gs" },
    { title: "Hath", artist: "Shahmir", year: 2026, role: "Animated lyrical video", youtube: "KmGdR40bsdg" },
    { title: "3 Peg", artist: "AHSAN, CGF & TayBeatz", year: 2025, role: "Official music video · Streets of Punjab (EP)", youtube: "bzGeWVBTV1w" },
    { title: "Reha", artist: "Faizullah Arain", year: 2025, role: "Official music video", youtube: "l6Sj_ygmdEY" },
    { title: "DA$ka", artist: "AHSAN", year: 2024, role: "Official music video", youtube: "4Y9caXiruvg" }
  ],

  // visualizers
  // visualizers: YouTube ID (thumbnail comes from YouTube), or a local looping .mp4 in "video" with a still in "img"
  visualizers: [
    { title: "Cash", artist: "KhullarG ft. ThugsFromOverseas & Ishh", year: 2026, role: "Official lyrical video", youtube: "Ahni9A7Vi4A" },
    { title: "Paas Tere", artist: "Josh Palijo x Ali Soomro", year: 2026, role: "Official visualizer", youtube: "byfGYKW0EY8" },
    { title: "Opium", artist: "Savage", year: 2026, role: "Official audio visual", youtube: "uXOB4lzCXX8" },
    { title: "Tools", artist: "AliSoomroMusic, Afusic & Derwaish", year: 2026, role: "Official visualizer · Birds in the Trap", youtube: "yZIf2ubp9Z8" },
    { title: "Safar 2", artist: "AHSAN & Talhah Yunus", year: 2025, role: "Official visualiser", youtube: "YxkOQ5BG0vI" },
    { title: "Nasha", artist: "AHSAN, Maanu & Rovalio", year: 2025, role: "Official visualiser", youtube: "K2TQ4n-3wmE" },
    { title: "Broken Heart", artist: "AHSAN", year: 2025, role: "Visualizer · Streets of Punjab (EP)", youtube: "rTszCrhOzE8" }
  ]
};
