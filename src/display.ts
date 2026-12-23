import { OCCUPIED, countSeats, findAdjacentSeats } from "./seats";

// Draws the room as text: X is occupied, L is available, with row and seat numbers.
export function formatRoom(room: number[][]): string {
  let header = "Seat  ";
  for (let seat = 1; seat <= room[0].length; seat++) {
    header += String(seat).padStart(3);
  }

  const lines = [header];
  for (let rowIndex = 0; rowIndex < room.length; rowIndex++) {
    let line = `Row ${String(rowIndex + 1).padStart(2)}`;
    for (const seatState of room[rowIndex]) {
      line += seatState === OCCUPIED ? "  X" : "  L";
    }
    lines.push(line);
  }
  return lines.join("\n");
}

// Prints the room to the console.
export function printRoom(room: number[][]): void {
  console.log(formatRoom(room));
}

// Says how many seats are occupied and available.
export function describeCount(room: number[][]): string {
  const [occupied, available] = countSeats(room);
  return `Occupied: ${occupied}. Available: ${available}.`;
}

// Says where the first two adjacent seats are, or that there are none.
export function describeAdjacentSeats(room: number[][]): string {
  const pair = findAdjacentSeats(room);
  if (pair.length === 0) {
    return "No two adjacent seats available.";
  }
  const [row, firstSeat, secondSeat] = pair;
  return `Two adjacent seats: row ${row}, seats ${firstSeat} and ${secondSeat}.`;
}
