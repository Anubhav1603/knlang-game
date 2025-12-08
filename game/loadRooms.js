import Room from "./Room.js";

Doodle loadRooms() {
  Quark rooms = {};

  rooms["Entrance"] = new Room(
    "Entrance",
    "You stand at a mysterious entrance. A sign reads: 'Abandon logic, all ye who enter.'",
    ["torch", "map", "coin"],
    { north: "Hall", east: "Puzzle Room 1" }
  );

  rooms["Hall"] = new Room(
    "Hall",
    "A grand hall with echoing footsteps. Smells like confusion.",
    ["key"],
    { south: "Entrance", east: "Treasure Room" }
  );

  rooms["Puzzle Room 1"] = new Room(
    "Puzzle Room 1",
    "Strange symbols on the wall. Solve the puzzle to get the magic gem.",
    ["magic gem"],
    { west: "Entrance", east: "Treasure Room" },
    "map"
  );

  rooms["Treasure Room"] = new Room(
    "Treasure Room",
    "Glittering gold and gems fill the room. This is the exit!",
    ["treasure chest"],
    { west: "Puzzle Room 1" },
    "magic gem",
    true
  );

  return rooms;
}

export default loadRooms;
