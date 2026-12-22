# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
The author and their classmates, memorising school subjects in Turkish: English vocabulary, formulas, chemistry, mnemonics (kodlama). Classmates may open it without any explanation.

## Product Purpose
Learn every card in a list: a check round tests all cards, missed ones are drilled three times, then stay until known two rounds in a row.

## Capabilities and Constraints
- One `index.html`, on GitHub Pages and served locally by `start.sh`; installable as an app and works offline (`manifest.webmanifest`, `sw.js`).
- Subjects hold topics, topics hold cards (question, answer, optional hint). Progress and stars live in the browser's localStorage; the storage keys and the built-in lists' ids (`All`, `L1`, `L2`) must not change, or people lose progress.
- Shared cards live in `kartlar.json`, pictures in `resimler/`. The `ezber-kartlari` skill writes, commits and pushes them; the page fetches the file on every visit and keeps a copy for offline. A card's `id` must not change, progress hangs on it.
- Cards can also be added by hand, or from a `#k=` link (zlib, base64url) when Claude has no access to the repository. These stay in that browser. The part after `#` never reaches a server.
- Yanlışlarım: missed exam questions with A-E choices, opened from `yanlislarim.json` (made by the `deneme-analiz` skill). Publishers own them, so they stay in the browser's IndexedDB and never enter this repository. Dates decide when they return (1, 3, 7, 21 days), not rounds.
- Formulas are LaTeX between `$` signs, drawn by the bundled KaTeX with mhchem.
- The interface is Turkish. In İngilizce the answers, the voice recognition and its spoken commands are English; voice is off elsewhere.
- Keyboard shortcuts and touch buttons; optional voice answers (Google Chrome, needs internet).
- No sounds.

## Evidence on Hand
Word lists L1 and L2 inside `index.html`. The words are given exactly and are not to be edited.
