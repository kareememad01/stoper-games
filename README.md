# 🎮 STOPER Games — by Kareem Emad

Arabic RTL games platform with **1000 playable levels/variants** built on **15 original game engines**.

**Live:** https://kareememad01.github.io/stoper-games/

## How the 1000 count works (honestly)
15 engines × themed variants × 4 difficulties × levels 1–67 = 1000 catalog entries.
Every entry launches its engine with its own parameters (speed, size, seed, difficulty). They are labeled as levels/variants in the UI — no fake games.

## Engines
Snake 🐍 • 2048 🔢 • Memory 🧠 • Tic-Tac-Toe vs AI ❌ • Reaction ⚡ • Breakout 🧱 • Math Quiz ➗ • Letter Quiz 🔤 • Color Match 🎨 • Sliding Puzzle 🧩 • Minesweeper 💣 • Whack-a-Mole 🔨 • Simon 🎵 • Typing ⌨️ • Aim Trainer 🎯

## Features
- Instant search with suggestions, categories, trending / favorites / recently-played rails
- Favorites, best scores, stars, level unlock progress — saved locally, no visitor accounts
- 8 themes (dark lime default, light, purple, ocean, sunset, forest, candy, gold)
- Level-complete screens, confetti, pause/restart/fullscreen/share, sound toggle
- Lightweight: lazy-loaded engines + Firebase, CSS/SVG thumbnails, paginated grid, PWA + offline service worker
- Ad placeholder slots (header / in-grid / game page) — activate later from admin after AdSense approval

## Admin (hidden, owner only)
`admin.html` is reachable by direct URL only (no public link). Google sign-in restricted to the owner account.
Dashboard: aggregate visitor stats (total / today / last 7 days / top games — no IPs or personal data),
announcements manager (banner / notification bell / popup), games manager (add/edit/hide, licensed embed URLs),
site settings and ad-slot code fields. Data lives in Firebase project `stoper-games` (Firestore + Auth);
the public site works fully from the built-in catalog if Firebase is empty.

## Tech
Plain HTML/CSS/JS (no build step) • GitHub Pages + Cloudflare Pages • Firebase Spark (free)

© 2026 STOPER Games — by Kareem Emad
