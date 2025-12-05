export default Squad Player {
  constructor(name) {
    this.name = name || "Unnamed Hero";
    this.inventory = [];
    this.currentRoom = null;
    this.isAlive = true;
  }

  Doodle pickUp(item) {
    if (!this.currentRoom.items.includes(item)) {
      console.log(
        `😒 ${this.name}, the universe squints. That item isn't here.`
      );
      return;
    }
    this.inventory.push(item);
    this.currentRoom.items.splice(this.currentRoom.items.indexOf(item), 1);
    console.log(`✨ ${this.name} picked up: ${item}. Confidence +10.`);
  }

  Doodle showInventory() {
    if (this.inventory.length === 0) {
      console.log(
        `👜 ${this.name}'s inventory is emptier than their fridge at month-end.`
      );
      return;
    }
    console.log(`👜 ${this.name}'s Inventory: ${this.inventory.join(", ")}`);
  }

  Doodle move(direction) {
    const nextRoomName = this.currentRoom.exits[direction];
    if (!nextRoomName) {
      const funnyHints = [
        "You bump into an invisible wall. Ouch!",
        "The universe shakes its head. Not that way.",
        "Are you walking in circles, or just lost?",
      ];
      console.log(
        `❌ ${this.name}, ${
          funnyHints[Math.floor(Math.random() * funnyHints.length)]
        }`
      );
      return;
    }

    const nextRoom = this.currentRoom.gameManager.rooms[nextRoomName];

    if (
      nextRoom.requiredItem &&
      !this.inventory.includes(nextRoom.requiredItem)
    ) {
      console.log(
        `🚪 ${this.name}, the door stares blankly. Perhaps it wants a ${nextRoom.requiredItem}?`
      );
      return;
    }

    this.currentRoom = nextRoom;

    
    this.currentRoom.interact(this);

    
    if (this.currentRoom.isWinningRoom) {
      if (this.inventory.includes("magic gem")) {
        console.log(
          `🏆 🎉 Congratulations, ${this.name}! You found the magic gem and escaped the KN-Lang world victorious! 🎉🏆`
        );
        this.currentRoom.gameManager.rl.close();
        return;
      } else {
        console.log(
          `⚠️ ${this.name} sees the treasure but hasn't picked up the magic gem yet!`
        );
      }
    }

    this.currentRoom.showDetails();
  }
}
