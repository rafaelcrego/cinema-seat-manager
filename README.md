# Cinema Seat Manager

The seat logic for a cinema room with 8 rows of 10 seats: show the map, reserve a seat, count what is left and find two seats together. It is a console prototype with an automatic demo, so nothing has to be typed.

## Run it

You need Node 20 or later.

```bash
npm install
npm run console
```

It runs four rooms by itself: empty, partly filled, nearly full with only single seats, and full. For each one it prints the map, the count and the first two seats together, or says there are none. Then it tries one or more reservations and prints the map again. To try your own, change the `[row, seat]` pairs at the end of `src/main.ts`.

```text
=== Nearly full room, only single seats ===
...
Occupied: 75. Available: 5.
No two adjacent seats available.
> Reserve row 5, seat 5
  Row 5, seat 5 is already taken. Nearest available in that row: seat 4.
```

In the map, `X` is occupied and `L` is available.

Other commands:

- `npm test` runs the tests.
- `npm run typecheck` checks the types.

## Decisions

- **A taken seat gets an alternative.** The customer is standing at the box office, so "no" is not enough: the message also gives the nearest available seat in that row. If two are equally close, it gives the lower number.
- **A demo instead of a menu.** One command shows every case the cinema asked about, with nothing to type.
- **Rows and seats start at 1.** That is how people say them. The code converts them to array positions.
- **Seats that do not exist are rejected.** Row 9 or seat 11 gets a message and the room stays as it was.
- **"First" pair means row 1 first, then left to right.** The last seat of a row and the first of the next one are not together.

The room is a two-dimensional array of `0` (available) and `1` (occupied). There are no objects or classes, as the brief asks, so functions that return several numbers return a short array.

## Files

- `src/seats.ts`: create the room, reserve, count and search.
- `src/display.ts`: the map and the messages.
- `src/scenarios.ts`: the rooms used in the demo and the tests.
- `src/main.ts`: the demo.
- `src/seats.test.ts`: the tests.
- `plans/plan.md`: the plan.

## Not included

Reservations are not saved: each run starts again. There is no web page yet; the brief leaves it as an optional extra.

Built from the [typescript-hello](https://github.com/4GeeksAcademy/typescript-hello) template, without its web page files.
