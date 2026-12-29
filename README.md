# silasheaphy.dev

Plain HTML, CSS and JavaScript. No build step. GitHub Pages serves whatever is on `main`.

## Layout

```
index.html              Home: headshot, intro, links, five main projects, Other projects
about.html              Redirects to the home page
404.html                Not-found page (GitHub Pages uses it automatically)
work/<project>.html     One page per project
assets/css/simple.css   Every visible page
assets/css/site.css     Older styles, only used by the hidden Dice Bowling and It's About Slime pages. Colors, fonts and sizes are tokens at the top
silas-heaphy-resume.pdf Public resume (no phone number), linked from the home page
assets/js/game.js       Project pages: screenshot zoom, keeps header footage playing
assets/js/site.js       Hover previews, lightbox, YouTube embeds, copy button, launch countdown
assets/js/critters-sim.js   The Critters and You simulation, ported from the GameMaker source
assets/js/critters-hero.js  Runs the sim live behind the title on the Critters page
assets/js/critters-view.js  Older, fuller sim display (legend, graph, spear). No page uses it now
assets/fonts/           Funnel Display, Funnel Sans, Martian Mono, UnifrakturMaguntia (SIL Open Font License)
media/<project>/        capsule.png/.jpg (460x215 shape, home page), logo.webp, poster.webp or backdrop.webp, shot-NN.webp (+ -sm), loop.webm/.mp4, thumb.webp
beachCar.html, beachCarOG.html, beachCar/, html5game/   The playable Beach Car builds (unchanged)
```

## Common edits

**Change text on a project.** Open `work/<project>.html` and edit the `<p>` paragraphs. The gray role and engine line is `<p class="facts">`.

**Change a project's color.** Each page sets it on `<body style="--c: #43eb56">`. The home page sets it as `--c` on each `project`, for the title and capsule border.

**Add a project.**
1. Copy an existing `work/*.html` file and rename it.
2. Put media in `media/<slug>/`. WebP for images, about 1600px wide for screenshots and 720px for the `-sm` gallery thumbnails.
3. Copy an `<article class="project">` in `index.html`, in the top section or under Other projects.
4. Fix the Previous/Next links at the bottom of its neighbors.

## Video

Project headers use one `header.mp4` (H.264, about 1600px wide) and a `header.jpg` poster of its first frame. The older `loop.*` files are only used by the hidden pages, if at all.

Nitrojet and “Safe Travels!” are pixel art, so it is saved at exactly 2x the game's pixels (480 wide, 199 rows after the wide crop, which also hides a boss health bar) and scaled up with `image-rendering: pixelated` (the `pixel` class). Never resize pixel footage by a fraction; that is what blurs it.

## The Critters simulation

`critters-sim.js` follows `simulate_creatures`, `simulate_grass_growth`, `create_creature` and the `obj_game` step event from the Critters repo, with the same constants and update order. The player, hunger, shop and house are left out, the way the game's title screen runs it. Creatures are drawn at the game's own sizes: a 2x2 sprite scaled by `creaSize`, so an elk is two cells wide and a mouse half a cell.
