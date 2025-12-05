import GameManager from "./game/GameManager.js";
import { createInterface } from "readline";

const rl = createInterface({ input: process.stdin, output: process.stdout });

rl.question("Enter your hero name: ", (name) => {
  const game = new GameManager(name || "Unnamed Hero", rl);
  game.startGame();
});
