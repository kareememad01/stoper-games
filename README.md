# STOPER Games — by Kareem Emad

Arabic RTL games platform with **2400 playable levels** built on **24 original game engines**, each with 100 seeded levels/maps.

**Live:** https://kareememad01.github.io/stoper-games/

## How the 2400 count works (honestly)
24 engines x 100 levels/maps = 2400 catalog entries. Every entry launches its engine with its own seed, theme, difficulty and level parameters. They are labeled as levels in the UI — no fake games.

## Engines
Snake, 2048, Memory, Tic-Tac-Toe vs AI, Reaction, Breakout, Math Quiz, Letter Quiz, Color Match, Sliding Puzzle, Minesweeper, Whack-a-Mole, Simon, Typing, Aim Trainer, Neon Runner, Neon Racer, Platformer, Fruit Slice, Bubble Shooter, Hill Climb, Chess vs AI, Dominoes vs AI, Basra cards vs AI.

## Features
- Instant search with suggestions, categories, trending / favorites / recently-played rails
- Animated SVG game cards, favorites, best scores, stars, level unlock progress — saved locally, no visitor accounts
- Friends room-code play (create room, share code, join from another phone) and same-device 2-player
- 8 themes (dark lime default, light, purple, ocean, sunset, forest, candy, gold)
- Level-complete screens, confetti, pause/restart/fullscreen/share, sound toggle
- Lightweight: lazy-loaded engines + Firebase, CSS/SVG thumbnails, paginated grid, PWA + offline service worker
- Ad placeholder slots (header / in-grid / game page) — activate later from admin after AdSense approval and real traffic

## Admin (hidden, owner only)
`admin.html` is reachable by direct URL only (no public link). Google sign-in restricted to the owner account.
Dashboard: aggregate visitor stats (total / today / last 7 days / top games — no IPs or personal data),
announcements manager (banner / notification bell / popup, live on the public site), games manager (add/edit/hide, licensed embed URLs),
site settings and ad-slot code fields. Data lives in Firebase project `stoper-games` (Firestore + Auth);
the public site works fully from the built-in catalog if Firebase is empty.

## Tech
Plain HTML/CSS/JS (no build step) - GitHub Pages - Firebase Spark (free)

(c) 2026 STOPER Games — by Kareem Emad
