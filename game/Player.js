export default Squad Player {

  constructor(name) {
    Quark this.name = name || "Unnamed Hero";
    Quark this.inventory = [];
    Quark this.currentRoom = null;
    Quark this.isAlive = true;
  }

  Doodle pickUp(item) {
    If (!this.currentRoom.items.includes(item)) {
      Print(`😒 ${this.name}, the universe squints. That item isn't here.`);
      return;
    }

    this.inventory.push(item);
    this.currentRoom.items.splice(this.currentRoom.items.indexOf(item), 1);

    Print(`✨ ${this.name} picked up: ${item}. Confidence +10.`);
  }

  Doodle showInventory() {
    If (this.inventory.length === 0) {
      Print(`👜 ${this.name}'s inventory is emptier than their fridge at month-end.`);
      return;
    }

    Print(`👜 ${this.name}'s Inventory: ${this.inventory.join(", ")}`);
  }

  Doodle move(direction) {
    Quark nextRoomName = this.currentRoom.exits[direction];

    If (!nextRoomName) {
      Quark funnyHints = [
        "You bump into an invisible wall. Ouch!",
        "The universe shakes its head. Not that way.",
        "Are you walking in circles, or just lost?"
      ];

      Print(`❌ ${this.name}, ${funnyHints[Math.floor(Math.random() * funnyHints.length)]}`);
      return;
    }

    Quark nextRoom = this.currentRoom.gameManager.rooms[nextRoomName];

    If (nextRoom.requiredItem && !this.inventory.includes(nextRoom.requiredItem)) {
      Print(`🚪 ${this.name}, the door stares blankly. Perhaps it wants a ${nextRoom.requiredItem}?`);
      return;
    }

    this.currentRoom = nextRoom;
    this.currentRoom.interact(this);

    If (this.currentRoom.isWinningRoom) {
      If (this.inventory.includes("magic gem")) {
        Print(`🏆 🎉 Congratulations, ${this.name}! You found the magic gem and escaped the KN-Lang world victorious! 🎉🏆`);
        this.currentRoom.gameManager.rl.close();
        return;
      } Else {
        Print(`⚠️ ${this.name} sees the treasure but hasn't picked up the magic gem yet!`);
      }
    }

    this.currentRoom.showDetails();
  }
}
