# ADAMMATION — portfolio website

A static site (plain HTML, CSS and JS) with no build step. It works on any host.

## Music videos only play on a web address
YouTube refuses to play embedded videos when the page is opened straight from the file (double-clicking `index.html`).
Use **Live Server** in VS Code, or put the site online, and the videos play inside the site.
When opened as a file, clicking a video shows its thumbnail with a "Watch on YouTube" button instead.

## Open it in VS Code
1. Unzip this folder and open it in VS Code (File → Open Folder).
2. Install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.
   (Opening the file by double-clicking also works, but Live Server reloads as you edit.)

## Changing things later
In VS Code, press **Cmd+Shift+F** and search for the word in the right column.

| What | File | Search for |
|---|---|---|
| Hero (tracklist, small print) | `index.html` | `HERO TEXT` |
| About text | `index.html` | `ABOUT TEXT` |
| Work page intro line | `index.html` | `WORK TEXT` |
| Contact headline | `index.html` | `CONTACT TEXT` |
| Email + social links | `js/content.js` | `email` / `socials` |
| Scrolling words | `js/content.js` | `marquee` |
| Artworks | `js/content.js` | `artworks` (images in `work/artworks/`) |
| Reels (the record) | `js/content.js` | `reels` (videos in `work/videos/`; add `tall: true` for vertical 9:16 reels) |
| Music videos | `js/content.js` | `musicVideos` |
| Visualizers | `js/content.js` | `visualizers` (YouTube ID, or a local .mp4 in `work/videos/`) |
| Home "Selected work" tabs | `js/content.js` | `selected` (list the titles to show) |

**Music videos / visualizers:** those sections stay hidden until they have at least one item.
Add one like the example line in `js/content.js` and the section appears on its own.

**Social links:** they only show once they point to a real profile, e.g. `https://instagram.com/adammation`.

## Pages
- `#home` is the sky hero with the tracklist, the spinning record, selected work and About.
- `#work` is Artworks, Music videos and Visualizers.
- The Contact section sits at the end of both.

## Sound effects
Clicks make little PS1 / 8-bit style sounds, generated live in `js/sfx.js` (no audio files).
Visitors can mute them with the speaker button in the header. To change which click makes which sound, see "click sound effects" near the end of `js/main.js`.

## Fonts
The site uses **Neue Haas Grotesk Display** or **SF Pro Display** when the visitor's device has them (every Mac, iPhone and iPad shows SF Pro automatically).
Everyone else gets **Inter Tight**, a free look-alike that ships in `fonts/`.
Neue Haas Grotesk and SF Pro can't be bundled into a public website without a web licence. If Adam buys a Neue Haas Grotesk web licence, drop the .woff2 files in `fonts/` and add an `@font-face` at the top of `css/style.css` with the name "Neue Haas Grotesk Display Pro".

## Logo
The sky, clouds and hills behind the hero and contact sections are drawn in code (search `scene` in `index.html`); colours live at the top of the sky section in `css/style.css`.
`img/logo.svg` is Adam's head logo as a clean vector (magenta + yellow). The same drawing is inlined at the top of `index.html` (symbol `logo`) so it can change colour and blink.

## Put it online (free)
- **Netlify Drop:** go to app.netlify.com/drop and drag this folder in. That's it.
- **Vercel:** push the folder to GitHub, then import it at vercel.com.

## Editing with Claude Code
Open the folder in VS Code, open Claude Code and ask things like:
"Add 4 more artworks from /work to content.js" or "Make the ring spin slower".
