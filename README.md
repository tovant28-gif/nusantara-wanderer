# 🌏 Nusantara Wanderer — Jelajah Kampung Terbuka

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/tovant28-gif/nusantara-wanderer/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/tovant28-gif/nusantara-wanderer/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![license](https://img.shields.io/badge/license-MIT-2a9d8f)](LICENSE)
[![offline](https://img.shields.io/badge/plays-offline%2C%20no%20network-17301c)](#how-to-play--cara-main)

An original open-world exploration game in an Indonesian village world:
walk on foot or ride your motorbike across a big hand-drawn map — market,
terraced rice fields, bamboo bridge, rainbow waterfall, coffee slopes,
fishing harbour, lighthouse, crystal cave and a windy peak.

Game open world original: jalan kaki atau naik motor menjelajahi kampung
terbuka yang luas — pasar pagi, sawah terasering, jembatan bambu, air
terjun pelangi, kebun kopi, pelabuhan nelayan, mercusuar, gua kristal,
dan puncak angin. Selesaikan 6 quest sampai Festival Lentera menyala!

## The world / Dunianya

- **Map** — a 3600×2600 world with a live minimap (*Peta Kampung*) and a
  full map (**M** or click the minimap): routes, landmark icons, your
  position, the quest star ⭐, and click-to-set waypoint 📍.
- **Character** — you, with straw hat and backpack, walking animation,
  sprint, click-to-move, mouse-wheel zoom, and a golden compass arrow
  pointing to the current objective with distance in metres.
- **Routes** — 10 roads/trails connect every landmark; riding the
  motorbike 🏍️ is faster, faster still on roads. Dismount to talk and
  collect. The lake blocks walking except across the bamboo bridge.
- **9 landmarks** — Pasar Pagi 🧺, Pelabuhan Nelayan ⚓, Mercusuar
  Tanjung 🗼, Air Terjun Pelangi 🌈, Jembatan Bambu 🌉, Kebun Kopi
  Lereng ☕, Sawah Terasering 🌾, Gua Kristal 💎, Puncak Angin 🏔️ —
  each with a sign, discovery toast and map marker.
- **8 NPCs** — Bu Sari, Pak Darma, Nek Wulan, Mas Bimo, Dewi, Raka,
  Sinta and Pak Haji Umar wander their spots and chat (**E**).
- **6 quests** — deliver a package to the harbour, gather 5 glowing
  rare spices ✨, discover landmarks, carry coffee to the lighthouse,
  find 3 golden shells 🐚, then light the Festival Lantern 🏮 on the
  peak. Coins, XP and levels reward every step.

## How to play / Cara main

- **WASD / ←↑↓→** walk · **click ground** walk there · **SHIFT** run
- **E** talk / interact · **F** mount/dismount motorbike
- **M** full map (click to set waypoint) · **mouse wheel** zoom
- **Enter / click** start · **P** mute. Desktop keyboard+mouse, fully
  offline, one static file, tiny synthesized WebAudio blips.

## Run it / Menjalankan

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080
```

Screenshot staging (used for `screenshots/`): `game/index.html?shot=cover`,
`?shot=map`, `?shot=quest`, `?shot=vehicle` (1280×480).

## Tests

```sh
node tests/selftest.mjs        # 19 checks: simulates the full 6-quest chain
MAKEFUN_OUTPUT_DIR=out node main.ts   # builds dossier.json via vendor kit
```

All art, names and sounds are original and drawn/synthesized in code — no
images, no libraries, no network requests. MIT licensed.
