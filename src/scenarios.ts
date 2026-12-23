import { AVAILABLE, OCCUPIED, createRoom } from "./seats";

// Creates a room where every seat is occupied.
export function createFullRoom(): number[][] {
  const room = createRoom();
  for (const seats of room) {
    seats.fill(OCCUPIED);
  }
  return room;
}

// Creates a room with a few groups already seated. Row 1 is full.
export function createPartlyFilledRoom(): number[][] {
  const room = createRoom();
  room[0].fill(OCCUPIED);
  const takenSeats = [[2, 1], [2, 3], [2, 4], [4, 5], [4, 6], [5, 4], [5, 5], [5, 6]];
  for (const [row, seat] of takenSeats) {
    room[row - 1][seat - 1] = OCCUPIED;
  }
  return room;
}

// Creates an almost full room where the available seats are never side by side.
// Row 2 seat 10 and row 3 seat 1 are available, but they are in different rows.
export function createScatteredRoom(): number[][] {
  const room = createFullRoom();
  const freeSeats = [[2, 10], [3, 1], [5, 4], [5, 6], [8, 9]];
  for (const [row, seat] of freeSeats) {
    room[row - 1][seat - 1] = AVAILABLE;
  }
  return room;
}
