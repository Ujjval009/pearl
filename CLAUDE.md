# Pearl Pilates & Wellness: demo website

You are building a one-page demo website for Pearl Pilates & Wellness, a new boutique studio in Rajouri Garden, Delhi. They run everything from Instagram and have no website. Magdio (the agency) will show this demo to the owner to win the project.

**The page has one job:** make the owner say "this is us", and show how a visitor becomes a free trial booking.

Read this whole file before writing code. Look at `photo-guide.webp` and every file in `media/` before designing. Follow the build order in section 11. If a fact is not in section 1, do not write it on the site.

---

## 1. Facts

### Confirmed (from their Instagram and Google Maps listing, 27 December 2026)

| Item | Value |
|---|---|
| Name | Pearl Pilates & Wellness |
| Instagram | @the.pearlpilates |
| Founder | Priyanka (account in bio: @priyankaz.pearlz) |
| Address | 1st floor, B9/9, Block B, Rajouri Garden, New Delhi, Delhi 110027 |
| Phone | 070119 58312. Show as `+91 70119 58312`, link as `tel:+917011958312` |
| Google category | Fitness studio |
| Google rating | 5.0 from 8 reviews, checked 27 December 2026 |
| Plus code | J4XG+7F New Delhi, Delhi |
| Name in Hindi | पर्ल पिलेट्स एंड वेलनेस |
| Website on Google | None. The listing still shows "Add website" |
| Bio line | Premium Pilates Experience. Wellness Café & Recovery |
| Booking today | By Instagram DM |
| Offer | First trial class free. The reel says: follow, then DM the word PEARL |
| What they offer | Reformer and mat Pilates, aerial yoga, sound healing, red light and steam therapy, The Pearl Café |
| Opening date announced | Sunday 15 November 2026 |
| Seen in photos and video | Row of reformers, steam room, café with espresso machine, a wall signed by visitors called The Pearl Wall |
| Their own phrases | "A little world called Pearl", "Move with intention. Build strength with grace. Restore your balance.", "Matcha & mats" |

### Unknown (never guess these)

Prices, timetable, full opening hours, whether the phone number is on WhatsApp, email, instructor names and certifications, class size, café menu, parking, reviews.

Google showed only "Opens 8 AM" on one day. Closing time and other days are unknown, so `hours` stays `null`. Do not print "Open from 8 AM".

Store each unknown as `null` in `src/content.ts`. When a value is `null`, the element that would show it does not render. Never show "TBC", "Lorem ipsum" or a made-up number. The page must look finished without them.

### Claims to avoid

- No medical or body-result claims for red light, steam, sound healing or Pilates (no "heals", "detox", "burns fat", "cures back pain").
- No fake reviews, member counts or "as seen in" logos. The only rating allowed is the Google one above, used once, in Visit (5.10). Do not write or paraphrase any review text.
- The notes on the Pearl Wall stay inside the photo. Do not retype them as testimonials.
- Do not say "women only".

---

## 2. Design direction

**One sentence:** someone draws back a curtain and invites you into a softly lit private salon.

Three things carry the design:

1. **The mirror.** Real mirrors in their studio are tall, with rounded corners, a small gold crest on top and a glowing rim. Portrait photos and videos sit in this frame.
2. **The curtain.** The hero video shows a sheer curtain opening onto the PEARL sign. It is the visitor's entrance.
3. **The invitation.** Their free trial post is a lace card with a pink envelope and a shell wax seal. On the site it opens (section 6). This is the one interactive moment people should remember.

Everything else stays quiet. It must not look like a gym site, a spa template or a SaaS page.

---

## 3. Design tokens

Colours were sampled from their posts. Put them in `src/styles/tokens.css` and use only these.

```css
@theme {
  --color-paper:    #FBF7F4; /* page background */
  --color-cream:    #F1E9E1; /* invitation card, alternate sections */
  --color-blush:    #EACCC0; /* soft fields */
  --color-envelope: #EAC1C0; /* envelope only */
  --color-seal:     #E2A8AB; /* wax seal only */
  --color-clay:     #C39E83; /* hairlines, crest, decoration only */
  --color-rose:     #8F4F45; /* links, small emphasis */
  --color-mocha:    #7A5C4A; /* secondary text */
  --color-cocoa:    #463225; /* main text, primary button, footer */
  --color-glow:     #FFD9A0; /* mirror rim light only */

  --font-display: "Libre Caslon Display", "Times New Roman", serif;
  --font-script:  "Pinyon Script", cursive;
  --font-body:    "Figtree Variable", system-ui, sans-serif;
}
```

Contrast, already calculated:

| Pair | Ratio | Use |
|---|---|---|
| cocoa on paper, cream or blush | 8.0 to 11.3 | any text |
| mocha on paper or cream | 5.1 to 5.7 | body text |
| rose on paper or cream | 5.2 to 5.9 | links |
| mocha or rose on blush | about 4.1 | large text only (24px and up) |
| clay on paper | 2.3 | never text |

The magenta neon in their studio appears only inside photos. Do not use neon pink in the interface.

### Type

| Role | Face | Size | Notes |
|---|---|---|---|
| Hero headline | display | `clamp(2.9rem, 7vw, 6.5rem)` | line-height 1.0, letter-spacing -0.015em |
| Section headline | display | `clamp(2.1rem, 4.2vw, 3.75rem)` | line-height 1.08 |
| Menu item | display | `clamp(1.6rem, 2.8vw, 2.5rem)` | |
| Script | script | `clamp(2.2rem, 4vw, 3.5rem)`; hero word may match the headline size | maximum TWO uses: "Pearl" in the hero and "Claim your" on the card |
| Body | body | 1.0625rem, line-height 1.6 | maximum 62 characters per line |
| Small | body | 0.9rem | captions, footer |

Sentence case everywhere. No small uppercase label above each headline.

### Space and shape

- 12 columns desktop, 4 mobile. Maximum width 1280px. Side margin `clamp(1.25rem, 5vw, 5rem)`.
- Section padding `clamp(5rem, 11vw, 10rem)`, but vary it. Sections must not all be the same height.
- Mirror frame: corner radius about 12% of its width. Buttons: fully rounded. Everything else: square corners.
- No drop shadows, except one soft shadow under the envelope.

---

## 4. Tech stack

- Vite, React, TypeScript
- Tailwind CSS v4 through `@tailwindcss/vite`
- GSAP, for the envelope and mirror light only
- Fonts self-hosted: `@fontsource/libre-caslon-display`, `@fontsource/pinyon-script`, `@fontsource-variable/figtree`
- Host: Cloudflare Pages. Build command `npm run build`, output folder `dist`

No backend, database, UI kit, icon pack, Three.js, smooth-scroll library or cookie banner. Use native scrolling.

This folder already contains `CLAUDE.md`, `photo-guide.webp` and `media/`. Scaffold without deleting them.

```
media/                  numbered originals (keep, do not edit)
public/media/           copy of media/ WITHOUT the REFERENCE-ONLY file
src/content.ts          every word, link and fact on the site
src/styles/tokens.css
src/components/         Header, Mirror, LoopVideo, Hero, Words, Room, Menu,
                        Cafe, Invitation, Planner, PearlWall, Visit, Footer, BookBar
src/App.tsx
```

All copy lives in `src/content.ts`, so the owner's changes are quick.

---

## 5. Page, section by section

File numbers follow the page from top to bottom.

### 5.1 Header: `00-logo-dark.webp`
Logo left, about 96px wide. Right: `Classes`, `Visit`, and a "Free trial" button. Paper background. On mobile show only the logo and the button; no hamburger menu for a one-page site.

### 5.2 Hero: `01-hero-curtain.mp4`
```
desktop                                      mobile
| headline (cols 1-7)   |  mirror (8-12) |   | mirror with video     |
| A little world        |   ___^___      |   | A little world        |
| called Pearl          |  |       |     |   | called Pearl          |
| one sentence          |  | video |     |   | sentence              |
| [Claim free class]    |  |_______|     |   | [Claim free class]    |
```
- H1: **A little world called Pearl** ("Pearl" in script)
- Text: "Reformer and mat Pilates, aerial yoga, recovery and a café, all under one roof in Rajouri Garden."
- Button: "Claim your free trial class", goes to `#invitation`
- Text link: "See what's inside", goes to `#classes`
- Video: portrait 9:16, 3.1 seconds, plays **once** and holds on the last frame. Mirror height on desktop about 78vh, width never above 420px.
- On a 390x844 phone the headline and button must be visible without scrolling. Crop the mirror to about 4:5 with `object-position: 60% 40%` so the PEARL sign stays in view.

### 5.3 Three words: `02`, `03`, `04`
Their own caption, set large. Three rows, each with a wide photo and a line of display type:
1. "Move with intention." with `02-words-movement.webp`
2. "Build strength with grace." with `03-words-strength.webp`
3. "Restore your balance." with `04-words-restore.webp`

Desktop: photo in 6 columns, text in 5, second row reversed. Mobile: photo above text. Square corners here, not mirrors.

### 5.4 The room: `05-room-day.mp4`, `06-room-evening.webp`
Cream background. Headline: "Gold by day, pink by night." Text: "Soft light, tall mirrors and a row of reformers. The same room, two moods."
Two mirrors of different heights, offset. Day video left (seamless loop), evening photo right and larger.

### 5.5 What's inside (`id="classes"`): `07`, `08`, `09`
A printed menu. Each row: name in display type, one line of description, and an "Ask about this" link that preselects the item in the planner (5.8). Clay hairline between rows. No icons, no cards, no numbers.

| Group | Item | Line | Mirror shows |
|---|---|---|---|
| Move | Reformer Pilates | Spring-resistance work on the reformer, slow and controlled. | `07-classes-move.webp` |
| Move | Mat Pilates | The same principles on the floor, using your own body weight. | `07` |
| Move | Aerial yoga | Yoga poses and stretches supported by a fabric hammock. | `07` |
| Restore | Sound healing | Lie down, close your eyes and listen. | `08-classes-restore.mp4` |
| Restore | Red light and steam therapy | Quiet, warm time for yourself. | `08` |
| Stay | The Pearl Café | Sit down, order something, and don't rush off. | `09-classes-stay.webp` |

Desktop: one sticky mirror beside the list. It crossfades (300ms) as each group reaches the middle of the screen. Mobile: each group has its own image above its rows.

The steam video is dark and quiet. Do not brighten it.

### 5.6 The café: `10-cafe-evening.webp`
Headline: "Matcha & mats." Text: "The Pearl Café sits right beside the studio, so class can end at a table."
Photo large, 7 columns, square corners, uncropped. Lots of empty paper around it.

### 5.7 The invitation (`id="invitation"`)
The signature moment. See section 6. Blush background, full width, one screen tall.

### 5.8 Plan your visit (`id="plan"`)
Shows the owner what a website can do that Instagram cannot. A visitor builds a ready-to-send message:
1. What would you like to try? (chips from the menu, several allowed)
2. When suits you? (Weekday morning, Weekday evening, Weekend)
3. Have you done Pilates before? (First time, A few classes, Regularly)
4. Your name (optional)

A live preview shows the message, for example:
> PEARL. Hi, I'm Riya. I'd like to try reformer Pilates and aerial yoga. Weekday evenings suit me best, and it's my first time. What's available?

Button: **"Copy message and open Instagram"**. It copies the text, shows "Copied. Paste it in the chat.", and opens `https://ig.me/m/the.pearlpilates` in a new tab. Instagram cannot be relied on to prefill the text, so never claim the message was sent. If copying fails, select the text so the visitor can copy it by hand.

Under the button, a text link: "Prefer to talk? Call +91 70119 58312".

`content.whatsapp` stays `null` until Magdio confirms the number is on WhatsApp. When it is not null, the button becomes "Send on WhatsApp" and uses `https://wa.me/<number>?text=<encoded message>`.

Nothing is stored or sent to a server. Do not add a fake "Booking confirmed" state.

### 5.9 The Pearl Wall: `12-pearl-wall.webp`, `13-props-shelf.webp`
Headline: "There's a wall for your name." Text: "Friends and first visitors signed The Pearl Wall when the studio opened."
Wall photo large and uncropped so the handwriting can be read. Shelf photo small, offset lower. Square corners.

### 5.10 Visit (`id="visit"`): `14-visit-mirror.webp`
Cocoa background, cream text. Address in large display type, on three lines: "1st floor, B9/9, Block B" / "Rajouri Garden" / "New Delhi 110027". Buttons: "Get directions", "Call the studio" and "Message us on Instagram". Below them, one small line linking to the Google listing: "5.0 on Google, from 8 reviews". Text only, no star graphics. Keep the rating, count and date checked together in `content.ts`, and hide the line if they are `null`. The gold mirror photo stands on the right, small, about 260px wide.
Directions: `https://www.google.com/maps/search/?api=1&query=Pearl+Pilates+and+Wellness%2C+B9%2F9+Block+B%2C+Rajouri+Garden%2C+New+Delhi+110027`
Hours and email render only when they are not null. Do not embed a map.

### 5.11 Footer: `00-logo-light.webp`
Same cocoa background. Logo, Instagram link, phone, address, and this line, always visible while `content.isDemo` is true:
"Design concept by Magdio. Not yet the official website of Pearl Pilates & Wellness."

### 5.12 Mobile book bar
On phones, a slim bar at the bottom with one button, "Free trial class". It appears after the hero and hides while the invitation or planner is on screen.

---

## 6. Signature moment: the invitation

Built in SVG, CSS and GSAP. Match the look of `media/11-invitation-REFERENCE-ONLY.webp`: lace edge, pink envelope, shell seal. **That file is a reference. Never place it on the page or copy it to `public/`.**

**Closed:** the pink envelope, slightly rotated (-2deg), with a fine clay edge so it reads clearly on the blush background. A wax seal with a simple scallop shell sits on the flap. Under it: "Open your invitation".

**Opening, about 1.8 seconds, triggered by click, tap, Enter or Space:**
1. Seal presses in (scale 0.94), then fades with the flap. 0.25s
2. Flap rotates open: `rotateX(0)` to `rotateX(180deg)`, origin top, perspective 1200px. 0.6s, `power2.inOut`
3. Card slides up out of the envelope. Swap z-index once the flap passes 90 degrees. 0.7s, `power3.out`
4. Card settles in front at full size and rotation returns to 0. 0.35s

**The card:** cream paper, scalloped lace-style edge drawn with an SVG path, small bow in a thin clay line. Text:

> Claim your *(script)*
> **First free trial class** *(display)*
> 1. Follow @the.pearlpilates
> 2. Send us the word PEARL
> [Message us on Instagram]
> or plan your visit below

**Rules**
- The envelope is a real `<button>` with `aria-expanded`. After opening, focus moves to the card heading.
- If the visitor has not opened it after the section has been 60% visible for 2.5 seconds, open it automatically, without moving focus.
- With `prefers-reduced-motion`, or if the animation fails, the card is shown open.
- The card text is real HTML, never part of an image.
- It must fit at 360px wide with no clipping.

---

## 7. Video and motion rules

**Hero video**
- `<video muted playsinline preload="auto" poster="/media/01-hero-curtain-start.webp">`, no `loop`, no controls.
- Start it when the page is ready. When it ends, leave it on the last frame.
- If autoplay is blocked, or with `prefers-reduced-motion`, show `01-hero-curtain-end.webp` instead.
- The headline and button never wait for the video.

**Looping videos (`05`, `08`)**
- One `LoopVideo` component: muted, `playsinline`, `loop`, `preload="none"`, poster is the `.webp` with the same name.
- Load and play only when near the screen. Pause when off screen.
- A small pause/play button in the corner, at least 44px tap area, with a clear label.
- With `prefers-reduced-motion`, show the poster only.
- All videos are already silent. Do not add music.

**Other motion**
- Hero mirror rim light warms up from 0 to full over 1.2s, once (opacity of a `--color-glow` box-shadow).
- Links and buttons: 150ms colour change.
- Nothing else. No fade-up on every section, parallax, marquee, custom cursor or loading screen.

---

## 8. Media list

Everything is in one folder, `media/`, already cropped, compressed and numbered in page order. Photos are WebP. Do not rename, recompress, upscale or replace them, and do not add stock photos.

| No. | File | Size | Shows | Largest display width |
|---|---|---|---|---|
| 00 | `00-logo-dark.webp`, `00-logo-light.webp` | 392x235 | Logo, transparent | 196px |
| 01 | `01-hero-curtain.mp4` | 720x1280, 3.1s | Curtain opens onto the café | 420px |
| 01 | `01-hero-curtain-start.webp`, `-end.webp` | 720x1280 | First and last frame | 420px |
| 02 | `02-words-movement.webp` | 1080x448 | Side-lying work on a reformer | 640px |
| 03 | `03-words-strength.webp` | 1080x448 | Seated side stretch | 640px |
| 04 | `04-words-restore.webp` | 1080x448 | Strap and towel on a green mat | 640px |
| 05 | `05-room-day.mp4`, `.webp` | 720x1280, 6s loop | Studio in daylight | 400px |
| 06 | `06-room-evening.webp` | 1086x1448 | Studio with pink light | 560px |
| 07 | `07-classes-move.webp` | 720x1280 | Woman on a reformer, seen from behind | 400px |
| 08 | `08-classes-restore.mp4`, `.webp` | 720x1280, 5s loop | Steam room | 400px |
| 09 | `09-classes-stay.webp` | 720x1280 | Café tables by the window | 400px |
| 10 | `10-cafe-evening.webp` | 1086x1448 | Café, chandelier and PEARL sign | 640px |
| 11 | `11-invitation-REFERENCE-ONLY.webp` | 720x1280 | Their invitation artwork | not used on page |
| 12 | `12-pearl-wall.webp` | 1086x1448 | Wall signed by visitors | 600px |
| 13 | `13-props-shelf.webp` | 640x1140 | Shelf with balls, rings and mats | 340px |
| 14 | `14-visit-mirror.webp` | 720x1280 | Gold oval mirror and stone basin | 300px |

- **No photo or video is wide enough to fill a desktop screen.** Never use one as a full-width background.
- Set `width` and `height` on every image and video. Everything below the hero: `loading="lazy"`.
- Alt text describes what is visible. Do not name people.

---

## 9. Copy rules

- Warm, short, calm. Like a host, not an advertiser.
- Indian English spelling (colour, centre).
- Never use: elevate, unleash, transform your body, journey, sanctuary, oasis, luxury redefined.
- No exclamation marks. No em dashes. No emoji.
- Buttons say what happens: "Get directions", not "Learn more".

---

## 10. Quality bar

- Works at 360, 390, 768, 1280 and 1440px with no sideways scrolling.
- Lighthouse mobile: Performance 90+, Accessibility 95+.
- LCP under 2.5s, CLS under 0.1, JavaScript under 150 KB gzipped.
- One `h1`, correct heading order, visible focus ring in rose, tap targets at least 44px.
- Everything works by keyboard.
- `<meta name="robots" content="noindex, nofollow">` while `content.isDemo` is true.
- Title: "Pearl Pilates & Wellness, Rajouri Garden". Description: use the hero sentence.
- Open Graph image: a 1200x630 JPG, cream background, logo and `10-cafe-evening` in a mirror frame.

---

## 11. Build order

Finish a stage, run it, look at it in a browser, then stop and wait for approval before the next one.

1. **Foundation.** Scaffold, tokens, fonts, `content.ts`, copy media to `public/media/`. Show a plain page with the type styles, colours and one mirror frame.
2. **Hero and header.** Desktop and mobile, with the curtain video.
3. **All other sections, static.** Words, room, menu, café, Pearl Wall, visit, footer. Posters in place of the looping videos.
4. **Looping videos and the menu's changing mirror.**
5. **Invitation.** Open card first, then the animation, then keyboard and reduced motion.
6. **Planner and mobile book bar.** Test the message with 0, 1 and 3 choices, and with no name.
7. **Polish.** Check section 10 at every width with screenshots. Fix what looks wrong. Then remove one decorative element.
8. **Deploy.** Only when asked. Push to a new GitHub repo and connect it to Cloudflare Pages.

### Check before saying "done"
- [ ] Every fact on the page appears in section 1
- [ ] No price, timing, review or instructor was invented
- [ ] Every numbered file except 11 is used, in the right section
- [ ] The REFERENCE-ONLY file is not in `public/` or `dist/`
- [ ] Script typeface used twice at most
- [ ] Curtain video plays once on iPhone and Android and holds its last frame
- [ ] Envelope opens by mouse, touch and keyboard, and is already open with reduced motion
- [ ] Instagram, call, directions and planner buttons all work, and directions opens the correct Google listing
- [ ] The Google rating was rechecked on the day the demo is shown
- [ ] Demo notice in the footer and `noindex` are present

---

## 12. When the owner says yes

Collect: written permission for all photos and video (including the people in them), confirmation of who owns the images in 02, 03 and 04, original files, vector logo, prices, timetable, full hours, whether +91 70119 58312 is on WhatsApp, instructor details, café menu, and which free trial rule is current (DM PEARL or comment PEARL). Then set `isDemo` to `false`, fill the `null` values, add LocalBusiness structured data (name, address, phone, hours; no rating), connect the real domain, and add the website link to their Google listing. Online booking and payment are a separate phase.
