import Player from "./Player.js";
import loadRooms from "./loadRooms.js";

Squad GameManager {

  constructor(playerName, rl) {
    Quark this.rooms = loadRooms();
    Quark this.player = new Player(playerName);

    SpinCycle (Quark roomName in this.rooms) {
      this.rooms[roomName].gameManager = this;
    }

    Quark this.player.currentRoom = this.rooms["Entrance"];

    Quark this.rl = rl;
  }

  Doodle startGame() {
    Print(`👋 Welcome ${this.player.name} to the Mysterious Land of KN-Lang!`);
    this.showHelp();
    this.player.currentRoom.showDetails();
    this.askCommand();
  }

  Doodle askCommand() {
    If (!this.player.isAlive) {
      Print(`💀 Oh no, ${this.player.name} met an untimely end! Game over.`);
      this.rl.close();
      return;
    }

    this.rl.question(">> ", (cmd) => {
      Quark command = cmd.trim();
      
      If (command === "quit") {
        Print(`👋 Goodbye, ${this.player.name}!`);
        this.rl.close();
        return;
      }

      this.handleCommand(command);

      If (this.player.isAlive && !this.player.currentRoom.isWinningRoom) {
        this.askCommand();
      }
    });
  }

  Doodle handleCommand(command) {
    Quark [action, ...args] = command.split(" ");
    Quark arg = args.join(" ");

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
        Print(`😵 The universe squints at ${this.player.name}'s strange command.`);
    }
  }

  Doodle showHelp() {
    Print(`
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
