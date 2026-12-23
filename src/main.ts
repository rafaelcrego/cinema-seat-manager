import { describeAdjacentSeats, describeCount, printRoom } from "./display";
import { createFullRoom, createPartlyFilledRoom, createScatteredRoom } from "./scenarios";
import { createRoom, reserveSeat } from "./seats";

// Shows one room, looks for two seats together and tries some reservations.
// Each request is a [row, seat] pair.
function runScenario(title: string, room: number[][], requests: number[][]): void {
  console.log(`\n=== ${title} ===`);
  printRoom(room);
  console.log(describeCount(room));
  console.log(describeAdjacentSeats(room));

  for (const [row, seat] of requests) {
    console.log(`> Reserve row ${row}, seat ${seat}`);
    console.log(`  ${reserveSeat(room, row, seat)}`);
  }

  console.log("After these requests:");
  printRoom(room);
  console.log(describeCount(room));
}

runScenario("Empty room", createRoom(), [[1, 1], [1, 1], [9, 1]]);
runScenario("Partly filled room", createPartlyFilledRoom(), [[2, 3], [2, 2], [1, 5]]);
runScenario("Nearly full room, only single seats", createScatteredRoom(), [[5, 5], [5, 4], [5, 5]]);
runScenario("Full room", createFullRoom(), [[8, 10]]);
