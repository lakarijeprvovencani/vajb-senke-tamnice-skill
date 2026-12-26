# Proceduralni nivoi

One cell is one metre. Four values: wall, floor, bridge, chasm. Collision, wall meshes, water, minimap, editor and SVG all read the same array.

## From seed to floor

1. A plan in `NACRTI` places rooms with roles (`ulaz`, `izlaz`, `gazda`, `blago`) and lists the links between them.
2. Corridors are carved with a width. The chasm shape is applied. Where a route crosses it, the cells become a bridge.
3. `ispitaj()` in `ispravnost.js` runs the floor through a list of rules. Each rule yields a sentence per problem.
4. `ukrasi()` adds props, lights, windows and gates without changing the grid.

`tok(identitet, ime)` gives each step its own random stream. You can add a hundred barrels and the walls stay where they were.

## What the check proves

- exactly one entrance, exit, boss room and reward
- the room graph is connected, has at least one loop, and the reward is a dead end
- every walkable cell can be reached by flood fill
- a body of real width reaches every room, not only a point
- the boss room has 7×7 dry cells and two free 3×3 places for escorts
- the boss is far from both stairs
- the cave river has exactly two bridges

If a seed fails, `pouzdanSprat()` reports it and takes the next one. The tests stop at the **first failing seed** and print it, so it can be repeated.

```bash
node scripts/spratovi.mjs proveri 600
node scripts/spratovi.mjs svg tlocrti 41
```

## Five recognisable shapes

| Floor | Shape |
|---|---|
| Začarana fruškogorska šuma | winding path, stream, clearings, rain |
| Drevna tvrđava | square galleries around a pit, barred gates, a shortcut to the next floor |
| Viteška kapela | long central aisle, rosette light |
| Kamene dvorane | ring around a shaft |
| Pećina tirkizne reke | river, two bridges, chest on the far bank |

If two floors look alike in the SVG, they will feel alike in the game. Change the plan, not only the texture.

## Walls and the camera

The camera always looks from the same corner, so `visinaZida()` lowers walls in front of a floor and keeps the ones behind. Props and gate frames between the camera and the hero or the boss dissolve in a dotted pattern.

## Editor

F2 opens the grid. Paint cells, watch the check result change, and save the plan as SVG.
