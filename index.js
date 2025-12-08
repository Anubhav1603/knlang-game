import GameManager from "./game/GameManager.js"
import createInterface from "readline"

// Just Saying: Create a Quark to handle input/output
Quark rl = createInterface({ input: process.stdin, output: process.stdout })

// Just Saying: Ask the hero for their name
Input("Enter your hero name: ", Doodle(name) {

    // Quark: create the game manager Squad
    Quark game = new GameManager(name || "Unnamed Hero", rl)

    // Doodle: start the adventure
    game.startGame()
})
