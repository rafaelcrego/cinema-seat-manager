import assert from "node:assert/strict";
import { test } from "node:test";
import { describeAdjacentSeats, describeCount, formatRoom } from "./display";
import { createFullRoom, createPartlyFilledRoom, createScatteredRoom } from "./scenarios";
import { countSeats, createRoom, findAdjacentSeats, findNearestSeat, reserveSeat } from "./seats";

test("a new room has 8 rows of 10 available seats", () => {
  const room = createRoom();
  assert.equal(room.length, 8);
  for (const seats of room) {
    assert.deepEqual(seats, [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
  }
  assert.deepEqual(countSeats(room), [0, 80]);
});

test("reserving marks only that seat", () => {
  const room = createRoom();
  assert.equal(reserveSeat(room, 8, 10), "Reservation confirmed: row 8, seat 10.");
  assert.equal(room[7][9], 1);
  assert.deepEqual(countSeats(room), [1, 79]);
});

test("a taken seat is not reserved again and another one is suggested", () => {
  const room = createRoom();
  reserveSeat(room, 3, 1);
  assert.equal(
    reserveSeat(room, 3, 1),
    "Row 3, seat 1 is already taken. Nearest available in that row: seat 2.",
  );
  assert.deepEqual(countSeats(room), [1, 79]);
});

test("the suggestion is the nearest seat, and the lower one in a tie", () => {
  const room = createRoom();
  reserveSeat(room, 1, 5);
  assert.equal(findNearestSeat(room, 1, 5), 4);
  reserveSeat(room, 1, 4);
  assert.equal(findNearestSeat(room, 1, 5), 6);
  assert.equal(findNearestSeat(createFullRoom(), 1, 5), 0);
  assert.equal(findNearestSeat(createScatteredRoom(), 2, 1), 10);
});

test("a full row is reported instead of suggesting a seat", () => {
  assert.equal(
    reserveSeat(createFullRoom(), 1, 5),
    "Row 1, seat 5 is already taken, and row 1 is full.",
  );
});

test("seats that do not exist are rejected and nothing changes", () => {
  const room = createRoom();
  for (const [row, seat] of [[0, 1], [9, 1], [1, 0], [1, 11], [1.5, 1], [1, 2.5], [-1, 1], [NaN, 1]]) {
    assert.match(reserveSeat(room, row, seat), /does not exist/);
  }
  assert.deepEqual(countSeats(room), [0, 80]);
});

test("adjacent seats: the first pair in the same row", () => {
  assert.deepEqual(findAdjacentSeats(createRoom()), [1, 1, 2]);
  assert.deepEqual(findAdjacentSeats(createPartlyFilledRoom()), [2, 5, 6]);

  const lastPair = createFullRoom();
  lastPair[7][8] = 0;
  lastPair[7][9] = 0;
  assert.deepEqual(findAdjacentSeats(lastPair), [8, 9, 10]);
});

test("adjacent seats: none when they are single, in different rows or the room is full", () => {
  assert.deepEqual(findAdjacentSeats(createScatteredRoom()), []);
  assert.deepEqual(findAdjacentSeats(createFullRoom()), []);
  assert.equal(describeAdjacentSeats(createFullRoom()), "No two adjacent seats available.");
});

test("the map shows X, L and the row and seat numbers", () => {
  const room = createRoom();
  reserveSeat(room, 1, 2);
  const lines = formatRoom(room).split("\n");
  assert.equal(lines.length, 9);
  assert.equal(lines[0], "Seat    1  2  3  4  5  6  7  8  9 10");
  assert.equal(lines[1], "Row  1  L  X  L  L  L  L  L  L  L  L");
});

test("the messages say the right numbers in the right order", () => {
  const room = createPartlyFilledRoom();
  assert.equal(describeCount(room), "Occupied: 18. Available: 62.");
  assert.equal(describeAdjacentSeats(room), "Two adjacent seats: row 2, seats 5 and 6.");
});
