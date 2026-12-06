@AGENTS.md

# JS.Lingo: how it should look, sound and move

Read this before changing any UI, copy or animation. The goal is an app that feels made by a person with taste, not generated.
(Part of this is adapted from the ideas in the public "taste-skill" project by Leonxlnx, MIT licensed, boiled down for a mobile app. Its web-only parts, scripts and hooks are deliberately not used.)

## The user's rules (these win over everything else)
- Never use emojis. Icons are our own pixel art (`src/pixel/iconArt.js`).
- Copy sounds like a real Gen Z person talking: lowercase, short, direct, no corporate or "AI" phrasing, no exclamation spam.
- Animations are calm and clean. No bouncing loops, no wobbly springs, no zoom-pops. Every enter animation needs an exit animation.
- Nothing may push other content around (cards, banners and popups float over the content).
- No sticky banners, no pickers or controls that have no purpose.
- Lessons give small XP (6 to 14). Keep rewards modest.
- After any change that matters on a device, rebuild and install on the phone (`tools/build-android.ps1`) without asking. Test in the web preview first.

## Look
- One look everywhere: one type scale (Jersey 15 for titles, buttons and numbers; Nunito for sentences; IBM Plex Mono for code), one radius scale, one button style (`PixelButton`), one card style (`Panel`). Do not invent a new variant for a single screen.
- Do not nest boxes more than two deep. No staggered, overlapping or tilted elements, and no half-empty screens: if a screen is sparse, give it Cody or one clear focal point.
- Color has a job: unit colors mark units, mint is the main action, yellow is XP and goals, red is wrong. Do not add decoration colors. Avoid violet except the existing Unit 3 purple.
- Tap targets are at least 44 px. Text on dark backgrounds must stay easy to read (no dim gray for anything the user needs).
- Check every screen at a small phone width (360 px) and a normal one (390 px). Nothing may clip, wrap awkwardly or sit under the tab bar.

## Copy
- Headings name a thing ("daily goal", "free terminal"), not a slogan.
- Buttons are a verb plus an object ("start lesson", "keep going"). One main action per screen.
- Never invent numbers, quotes or claims. Show real data from the user's progress.
- Keep sentences short. If a line sounds like a motivational poster, rewrite it.

## Motion
- Use `Reveal`, `Pop` (a fade) and the `motion` timings in `src/theme.js`. Enter about 240 ms, exit about 140 ms.
- Press feedback on everything tappable (sink or small scale), done with timing or the damped springs in `theme.js`.
- Nothing loops except Cody's small idle bob, the START tag drifting up and down over the current lesson, and the small pixel effects on rare accessories (flames, sparkles, a scanning visor). Nothing moves just to look busy. Confetti only on the reward screens.
- Screens and popups both animate in and out (`Layer` in `App.js`, `exiting` props).
- Everything that appears fades in, and everything that goes away fades out. That covers popups, cards, banners, tooltips, results and anything new that shows up on a screen, not just full screens. Fade about 240 ms in and 140 ms out with an ease-out curve, and a popup may also rise about 14 px as it fades in. No bounce, no zoom, no instant pop. Build it that way from the start, do not wait to be asked.
- A popup is a small card floating over the screen, never a full screen takeover. It must not move, resize or hide anything underneath it, so on a phone put it in a `Modal` with its own fade (see `StreakSheet`). An absolute overlay inside the app layout broke the tab bar on Android once, and a style array on an animated overlay is the likely cause, so keep animated overlay styles to one plain object. Keep it compact: about two thirds of the screen at most, and scroll inside it if it needs more.
- Reanimated on web needs the shared values listed in every `useAnimatedStyle` dependency array.
