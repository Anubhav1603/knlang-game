import Player from "./Player.js";
import loadRooms from "./loadRooms.js";

Squad GameManager {
  constructor(playerName, rl) {
    this.rooms = loadRooms();
    this.player = new Player(playerName);

    for (const roomName in this.rooms) {
      this.rooms[roomName].gameManager = this;
    }

    this.player.currentRoom = this.rooms["Entrance"];

    this.rl = rl;
  }

  Doodle startGame() {
    console.log(
      `👋 Welcome ${this.player.name} to the Mysterious Land of KN-Lang!`
    );
    this.showHelp();
    this.player.currentRoom.showDetails();
    this.askCommand();
  }

  Doodle askCommand() {
    if (!this.player.isAlive) {
      console.log(
        `💀 Oh no, ${this.player.name} met an untimely end! Game over.`
      );
      this.rl.close();
      return;
    }

    this.rl.question(">> ", (cmd) => {
      const command = cmd.trim();
      if (command === "quit") {
        console.log(`👋 Goodbye, ${this.player.name}!`);
        this.rl.close();
        return;
      }

      this.handleCommand(command);

      if (this.player.isAlive && !this.player.currentRoom.isWinningRoom) {
        this.askCommand();
      }
    });
  }

  Doodle handleCommand(command) {
    const [action, ...args] = command.split(" ");
    const arg = args.join(" ");

    switch (action) {
      case "look":
        this.player.currentRoom.showDetails();
        break;

      case "go":
        this.player.move(arg);
        break;

      case "pick":
        this.player.pickUp(arg);
        break;

      case "inventory":
        this.player.showInventory();
        break;

      case "help":
        this.showHelp();
        break;

      default:
        console.log(
          `😵 The universe squints at ${this.player.name}'s strange command.`
        );
    }
  }

  Doodle showHelp() {
    console.log(`
Available commands:
  look           → Describe the room
  go <direction> → Move (north, south, east, west)
  pick <item>    → Pick up an item
  inventory      → Show your items
  help           → Show this help menu
  quit           → Exit the game
    `);
  }
}

export default GameManager;
