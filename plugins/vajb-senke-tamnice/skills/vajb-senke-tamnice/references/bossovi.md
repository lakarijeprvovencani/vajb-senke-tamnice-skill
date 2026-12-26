# Bossovi

A boss is a set of questions with fair answers. The player sees a warning, understands the shape, answers, and gets an opening.

## One attack

Every attack is a row in `POTEZI` (`js/jezgro/borba.js`), in seconds. `raspored()` in `js/jezgro/presuda.js` turns it into whole ticks, and `otkucaj()` moves the attack by one tick:

| Field | Meaning |
|---|---|
| `zamah` | seconds from start to release |
| `prati` | share of the windup during which the boss still turns toward the target |
| `udari[]` | strikes: time `t`, window `prozor`, shape `oblik`, reach, damage, pull or push |
| `zavrsi`, `oporavak` | end of motion, then the time the player may punish |

Shapes: `zrak` (narrow line), `luk` (arc), `krug` (ring), `tacka` (remembered point), `nalet` (moving body), `hitac` (projectile).

## The chain, tick by tick

At 60 ticks per second, from `LANAC_TAKTOVI` in `js/jezgro/ritam.js`. The attack table and the animation both read it:

| Tick | What happens |
|---|---|
| 0–22 | Ključar turns with the hero |
| 23 | the direction locks |
| 59 | the hook leaves the hand |
| 73 | first possible contact |
| 81 | the window closes: a hit was decided or it is a miss |
| 106 | recovery starts |
| 179 | next decision |

| Answer | Result |
|---|---|
| stand still at 5 m | −4 and a pull |
| side step after the lock | miss, the hook lands at 6.5 m and scrapes the stone |
| drop the gate | the hook stops at 2 m |
| roll | passes through |
| shield | blocked, costs stamina |

After a miss the boss takes full damage (`kaz`). While he attacks he takes 30 %. This makes the opening worth waiting for. Phase two throws `lanac2`: the same first beat, then a late second strike that turns once more. The lesson from phase one still works, but relaxing early does not.

## The other fights

- **Paučara:** the web lands where the hero stood at the lock, so move early. She also calls three spiders at a time, five at most.
- **Troglava Ala:** lightning, fire and frost leave three different mouths at different times. Each shot is checked against cover on its own, so a pillar that stops one may not stop another.
- **Bledi jelen:** a long charge in a locked line, a turn with the antlers, and a kick for anyone hiding behind.
- **Mistični čuvar, Poslednja straža:** shorter lists, same rules.

## Details that are easy to miss

- Check cover from release to the end of the window. A gate that falls mid-flight shortens the reach; one that rises does not give it back.
- Hit-stop freezes the whole simulation, so attack ticks never drift. Presses made during it are kept.
- A defeat or a stagger cancels an attack before its strike: `prekini()`.
- Payouts go through `isplati()`, once per floor and enemy, also after a reload.
- Put the weakness in the boss bar in plain words: "Slab na sunce".

## Test a new attack

Copy the pattern from `scripts/testovi/borba.test.mjs`: one test for standing still, one for each answer, one for the lock. Then step through the contact frame with `pregled/kadrovi.mjs`.
