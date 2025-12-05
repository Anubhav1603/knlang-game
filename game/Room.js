export default Squad Room {
  constructor(
    name,
    description,
    items = [],
    exits = {},
    requiredItem = null,
    isWinningRoom = false
  ) {
    this.name = name;
    this.description = description;
    this.items = items;
    this.exits = exits;
    this.requiredItem = requiredItem;
    this.isWinningRoom = isWinningRoom;
    this.gameManager = null;
  }

  Doodle showDetails() {
    console.log(`--- ${this.name} ---`);
    console.log(this.description);
    if (this.items.length > 0) {
      console.log(`Items here: ${this.items.join(", ")}`);
    } else {
      console.log("🕳 Nothing here... suspiciously empty.");
    }
    console.log(`Exits: ${Object.keys(this.exits).join(", ")}`);
  }

  Doodle interact(player) {
    if (this.items.includes("trap")) {
      console.log(`💀 ${player.name} triggered a trap!`);
      player.isAlive = false;
    } else {
      console.log(`😌 ${player.name} feels nothing unusual here... for now.`);
    }
  }
}
