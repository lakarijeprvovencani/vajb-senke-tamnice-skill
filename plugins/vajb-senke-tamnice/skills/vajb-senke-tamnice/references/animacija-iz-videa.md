# Animacija iz videa

A clip shows how weight moves. It does not know your game's timing. Keep two clocks and connect them.

## 1. Study

```bash
node scripts/studija.mjs snimak.mp4 studija 1.2 4.0 120
```

You get `index.html` with frames and real timestamps plus `frames.json`. Nothing leaves the computer. Use clips you are allowed to use. Click the frames that matter: rest, load, top, release, **contact**, follow-through, settle.

## 2. Clip time and game time

Each mark has a second in the clip and a tick in the game (60 per second). Give the list to `uskladi()` in `js/jezgro/ritam.js`:

```js
const f = uskladi([{ takt: 0, snimak: 0 }, { takt: 73, snimak: 2.5 }, { takt: 179, snimak: 4.9 }]);
f(73).snimak   // 2.5, exactly the contact frame
```

The curve passes through every mark, never runs backwards and changes speed gently. `redni` and `predjeno` say between which two poses you are and how far. Ključar's chain (`LANAC_POZE`) uses the same curve without a clip: its progress is measured from how far the joints travel between poses.

Order of work:

1. Set contact to the tick the simulation uses (tick 73 for the chain).
2. Stretch the windup until the warning can be read.
3. Stretch the recovery until the weight feels right.
4. Leave contact alone.

## 3. Poses

Write joint angles yourself from what you see. Order the motion hips, chest, shoulder, elbow, wrist. Hide effects with F3: if the attack is not readable without sparks, the pose is wrong.

## 4. Seven knives

`LEPEZA` throws seven blades from one hand, one frame apart at 60 Hz. Arrival depends on distance, so a later blade can land first. The legs keep running because only the upper body plays the throw. Each trail narrows toward its tail and belongs to its own blade.

## 5. The chain

One end is pinned to the hand bone, the other to the hook. `tackeLanca()` puts the links on a curve between them. More sag on the return makes the iron feel heavy. After a miss the hook drops to the floor and scrapes.

## 6. Check

Look at the frame before contact, the contact frame, and the one after. At contact the hook must touch the body in the picture, on the same tick the simulation records the hit.
