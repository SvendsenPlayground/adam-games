# Adam's Game-Making Adventure

Hello Adam! This folder is your game studio.

For 12 days you will make games that run in a web browser. First a warm-up in Scratch, then 2D games, then 3D, and at the end a Minecraft-style world you can walk around in.

You do not need to be an expert. You are the designer. You have ideas, you try things, and you make the games feel like *yours*.

## The team

- **Adam** (age 9) — designer and coder. You choose the ideas and help write the games.
- **Sean** (age 17) — co-pilot. Sean sits with you, helps when something is stuck, and codes alongside you.
- **Dad** (Jostein) — supervisor. Dad helps keep things safe, saves the work, and cheers you on.

## How to open a game

1. Find the game file. It ends in `.html`, like `day-01/index.html`.
2. **Double-click** it.
3. It should open in your web browser (Chrome, Safari, Edge, or Firefox).
4. Click the game once, then use the **arrow keys**.

You can also open `index.html` in this main folder. That page is **Adam's Arcade**, with a button for each day.

Want to see the kinds of games you will make? Open the **Showcase** on Adam's Arcade, or look in the `showcase` folder. The site has a retro arcade look, with a mute button if the blips are too loud.

## How to save your work with git

Git is a save button for the whole project. It remembers each version, so you can always go back.

When you finish a session, ask Sean or Dad to help with these three steps:

1. **Add** — tell git which files you changed.  
   `git add .`
2. **Commit** — give this save a short name, like "Day 1 coin game".  
   `git commit -m "Day 1 coin game"`
3. **Push** — send the save up to GitHub so it is safe online.  
   `git push`

That is it. Add, commit, push. Like saving a drawing, giving it a title, and putting it in a safe folder.

## The 12 days

| Day | What we do |
| --- | --- |
| 1 | Scratch warm-up, then our first canvas game |
| 2 | Draw and move things with code |
| 3 | Build a little 2D game |
| 4 | Add LittleJS and ZzFX sounds |
| 5 | Make your own 2D game |
| 6 | Polish your 2D game and show it off |
| Rest | Have a break after Day 6 |
| 7 | First 3D world with Three.js |
| 8 | Minecraft project starts — a voxel world |
| 9 | Walk around and change blocks |
| Rest | Have a break after Day 9 |
| 10 | Make the Minecraft world bigger |
| 11 | Save your world (optional extra) |
| 12 | Play together online (optional extra) and show-and-tell |

Each day has its own folder, from `day-01` to `day-12`. Days 8 to 12 share one Minecraft game in the `minecraft` folder, so the world grows across those days.

At the end of each day, fill in **What I made** and **What I learned** in that day's README.

If an AI prompt worked really well, paste it into `prompts/PROMPTS.md`.

## Adam's Arcade on the internet

Adam's Arcade is live here:

https://svendsenplayground.github.io/adam-games/

Double-clicking the HTML files still works too. The Showcase demos are in the `showcase` folder.

---

## For Sean & Dad

Keep the flow simple. Adam is 9, so fewer git ideas is better.

- Work on `main`. A branch-free flow is fine for this holiday project.
- Use **one folder per day** (`day-01` … `day-12`). Days 8–12 evolve the shared `minecraft/` game; the day folders hold the journal and point there.
- **Commit after each session**, with a short message Adam can read later.
- Push to GitHub so the work is backed up.
- Day 1 already has a tiny working game: move the square, collect the coin, hear a ZzFX beep.
- Games are single-file HTML. Double-click to play. No install needed for Day 1.
- Later days may load libraries from a CDN (LittleJS, Three.js, ZzFX, Trystero), so those days need the internet the first time they open.
- Optional extras for the capstone: save the voxel world, and Trystero multiplayer.
- Rest days come after Day 6 and Day 9.
- GitHub Pages is live from `main` at https://svendsenplayground.github.io/adam-games/
- Showcase demos live in `showcase/`. They are inspiration, not Adam's own day projects.
