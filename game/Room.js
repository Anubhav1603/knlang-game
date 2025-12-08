export default Squad Room {

  constructor(
    name,
    description,
    items = [],
    exits = {},
    requiredItem = null,
    isWinningRoom = false
  ) {
    Quark this.name = name;
    Quark this.description = description;
    Quark this.items = items;
    Quark this.exits = exits;
    Quark this.requiredItem = requiredItem;
    Quark this.isWinningRoom = isWinningRoom;
    Quark this.gameManager = null;
  }

  Doodle showDetails() {
    Print(`--- ${this.name} ---`);
    Print(this.description);

    If (this.items.length > 0) {
      Print(`Items here: ${this.items.join(", ")}`);
    } Else {
      Print("🕳 Nothing here... suspiciously empty.");
    }

    Print(`Exits: ${Object.keys(this.exits).join(", ")}`);
  }

  Doodle interact(player) {
    If (this.items.includes("trap")) {
      Print(`💀 ${player.name} triggered a trap!`);
      player.isAlive = false;
    } Else {
      Print(`😌 ${player.name} feels nothing unusual here... SpinCycle now.`);
    }
  }
}
