# Plan: Cinema Seat Manager

## Goal
A console prototype for a room of 8 rows and 10 seats, useful to the box office staff.

## Decisions taken before building
1. Use: an automatic demo of the four rooms in the brief. No menu.
2. Taken seat: say so and suggest the nearest available seat in the same row.
3. Optional web map: not now. It is not evaluated and can be added later.

## Limits from the brief
- One two-dimensional array with `0` and `1`. No objects or classes.
- The first pair found is the one returned.

## Steps
1. Create the room, reserve, count and find two seats together.
2. Draw the map with row and seat numbers.
3. Build the four rooms and the demo.
4. Test the edges: seats that do not exist, a full row, the last pair of the room, and single seats in different rows.
