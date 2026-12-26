# Vajb Senke Tamnice

**Claude Code skill: viteška 3D avantura u browseru, sa drevnom tvrđavom, bossovima i herojima.**
**A Claude Code skill for a heroic 3D fantasy adventure in the browser, with an ancient fortress, bosses and heroes.**

![SENKE TAMNICE](docs/preview.jpg)

---

## 🇷🇸 Srpski

Napišeš Claude-u kakvu igru želiš, a on kreće od gotove igre **SENKE TAMNICE** i menja je po tvojoj želji: nove likove, bossove, spratove i priču. Igra radi u browseru, bez instalacije.

**Šta dobijaš:**

- pet spratova koji se svaki put drugačije slože: Začarana fruškogorska šuma, Drevna tvrđava, Viteška kapela, Kamene dvorane i Pećina tirkizne reke
- tri heroja: **Čarobnica** (munja, vatra, led, šumski duh), **Hajduk** (sedam noževa u jednom dahu) i **Vitez** (štit i grimizni luk)
- četiri velika bossa: Paučara, Ključar tamnice, Troglava Ala i Bledi jelen, uz Mističnog čuvara i Poslednju stražu
- borbu u kojoj uvek možeš da odgovoriš: izmakni se, kotrljaj se, digni štit ili spusti kapiju
- likove sa slojevitom odećom, oklopom, plaštom i pravim pokretima
- baklje, mesečinu, kišu, vodu i zrake svetla
- HUD na srpskom: sova i anđeo sa kuglama života i mane, inventar, mapa, dan i noć
- alate za proveru: testove, ponavljanje borbe, slike tačnih kadrova i tlocrte spratova

### Instalacija

U Claude Code-u:

```
/plugin marketplace add lakarijeprvovencani/vajb-senke-tamnice-skill
/plugin install vajb-senke-tamnice@vajbkodiranje
```

### Kako se koristi

Samo napiši Claude-u, na primer:

> Napravi mi vitešku avanturu u planinama Srbije, sa zmajem kao glavnim bossom.

> Dodaj četvrtu klasu, vidara koji leči i baca trave.

Igru možeš da pokreneš i bez Claude-a:

```bash
cd plugins/vajb-senke-tamnice/skills/vajb-senke-tamnice/template
python3 -m http.server 8917
# otvori http://localhost:8917
```

**Komande:** klik ili WASD za kretanje, klik na neprijatelja ili F za napad, G fenjer, Shift blok, razmak kotrljanje, 1–4 veštine, R i T napici, E radnja, I inventar, M mapa. Najbolje radi na računaru sa mišem.

### ChatGPT, Cursor i drugi AI alati
Skill radi svuda, ne samo u Claude Code-u. Fajl je `plugins/vajb-senke-tamnice/skills/vajb-senke-tamnice/SKILL.md`.
- **ChatGPT:** napravi novi Project ili Custom GPT, nalepi sadržaj `SKILL.md` u Instructions i dodaj fajlove iz `template/js/` kao Knowledge.
- **Cursor:** iskopiraj `SKILL.md` u `.cursor/rules/vajb-senke-tamnice.mdc`, a `template/` i `scripts/` u svoj projekat.
- **Bilo koji drugi AI:** nalepi `SKILL.md` na početak razgovora pa opiši igru.

---

## 🇬🇧 English

Tell Claude what kind of game you want. It starts from the finished game **SENKE TAMNICE** (Shadows of the Dungeon) and changes the heroes, bosses, floors and story. It runs in the browser with no install.

**What you get:**

- five floors built from a seed: an enchanted forest, an ancient fortress, a knights' chapel, stone halls and a cave with a turquoise river
- three heroes with their own look and skills: Sorceress, Hajduk (knife fighter) and Knight
- four main bosses and two smaller ones, each with a readable warning and more than one right answer
- sculpted, rigged characters with layered clothes, armour and moving capes
- torches, moonlight, rain, water, soft shadows and light shafts, with three quality levels
- a Serbian HUD with inventory, map and a day and night clock
- tests, a fight replay, exact frame capture and floor plans as SVG

### Install

```
/plugin marketplace add lakarijeprvovencani/vajb-senke-tamnice-skill
/plugin install vajb-senke-tamnice@vajbkodiranje
```

### Use

> Build me a knight's adventure set in a snowy mountain fortress, with a dragon as the boss.

To run the bundled game without Claude:

```bash
cd plugins/vajb-senke-tamnice/skills/vajb-senke-tamnice/template
python3 -m http.server 8917
```

**Controls:** click or WASD to move, click an enemy or F to attack, G lantern, Shift block, Space roll, 1–4 skills, R and T potions, E interact, I inventory, M map.

### ChatGPT, Cursor and other AI tools
The skill works anywhere. The file is `plugins/vajb-senke-tamnice/skills/vajb-senke-tamnice/SKILL.md`.
- **ChatGPT:** create a Project or Custom GPT, paste `SKILL.md` into Instructions and add the files from `template/js/` as Knowledge.
- **Cursor:** copy `SKILL.md` to `.cursor/rules/vajb-senke-tamnice.mdc`, and `template/` and `scripts/` into your project.
- **Any other AI:** paste `SKILL.md` at the start of the chat, then describe your game.

## Struktura / Layout

```
.claude-plugin/marketplace.json     marketplace "vajbkodiranje"
plugins/vajb-senke-tamnice/
  .claude-plugin/plugin.json
  skills/vajb-senke-tamnice/
    SKILL.md        instructions Claude reads
    template/       the working game (no build step)
    references/     bosses, animation from video, procedural floors
    scripts/        replay, tests, frame capture, floor plans, sculpting
docs/preview.jpg
```

Fan igra, demo. Svi likovi su izmišljeni. / Fan game, demo. All characters are fictional.

Napravio / Made by **[Vajb Kodiranje](https://vajbkodiranje.com/?utm_source=github&utm_medium=readme&utm_campaign=senke-tamnice)**. MIT, `LICENSE`. three.js i fontovi imaju svoje licence u `template/vendor/`. / three.js and the fonts keep their own licences in `template/vendor/`.
