// Seat logic. The room is a plain two-dimensional array: no objects, no classes.
// Rows and seats are numbered from 1, the way staff and customers say them.

const TOTAL_ROWS = 8;
const SEATS_PER_ROW = 10;

export const AVAILABLE = 0;
export const OCCUPIED = 1;

// Creates the room with every seat available.
export function createRoom(): number[][] {
  const room: number[][] = [];
  for (let row = 0; row < TOTAL_ROWS; row++) {
    const seats: number[] = [];
    for (let seat = 0; seat < SEATS_PER_ROW; seat++) {
      seats.push(AVAILABLE);
    }
    room.push(seats);
  }
  return room;
}

// Tells whether that row and seat exist in the room.
export function seatExists(room: number[][], row: number, seat: number): boolean {
  if (!Number.isInteger(row) || row < 1 || row > room.length) {
    return false;
  }
  return Number.isInteger(seat) && seat >= 1 && seat <= room[row - 1].length;
}

// Finds the available seat closest to the given one, in the same row.
// If two are equally close, returns the lower number. Returns 0 if there is none.
export function findNearestSeat(room: number[][], row: number, seat: number): number {
  if (!seatExists(room, row, seat)) {
    return 0;
  }
  const seats = room[row - 1];
  for (let distance = 1; distance < seats.length; distance++) {
    if (seats[seat - 1 - distance] === AVAILABLE) {
      return seat - distance;
    }
    if (seats[seat - 1 + distance] === AVAILABLE) {
      return seat + distance;
    }
  }
  return 0;
}

// Reserves a seat if it is available (this changes the room) and returns a message for the staff.
// If the seat is taken, the message suggests the nearest one in that row.
export function reserveSeat(room: number[][], row: number, seat: number): string {
  if (!seatExists(room, row, seat)) {
    return `Row ${row}, seat ${seat} does not exist. Use rows 1-${room.length} and seats 1-${room[0].length}.`;
  }

  if (room[row - 1][seat - 1] === OCCUPIED) {
    const nearestSeat = findNearestSeat(room, row, seat);
    if (nearestSeat === 0) {
      return `Row ${row}, seat ${seat} is already taken, and row ${row} is full.`;
    }
    return `Row ${row}, seat ${seat} is already taken. Nearest available in that row: seat ${nearestSeat}.`;
  }

  room[row - 1][seat - 1] = OCCUPIED;
  return `Reservation confirmed: row ${row}, seat ${seat}.`;
}

// Counts the seats and returns two numbers: [occupied, available].
export function countSeats(room: number[][]): [number, number] {
  let occupied = 0;
  let available = 0;
  for (const seats of room) {
    for (const seat of seats) {
      if (seat === OCCUPIED) {
        occupied++;
      } else {
        available++;
      }
    }
  }
  return [occupied, available];
}

// Finds the first two available seats side by side, from row 1 and from the left.
// Returns [row, first seat, second seat], or an empty array if there are none.
export function findAdjacentSeats(room: number[][]): number[] {
  for (let row = 0; row < room.length; row++) {
    for (let seat = 0; seat < room[row].length - 1; seat++) {
      if (room[row][seat] === AVAILABLE && room[row][seat + 1] === AVAILABLE) {
        return [row + 1, seat + 1, seat + 2];
      }
    }
  }
  return [];
}
