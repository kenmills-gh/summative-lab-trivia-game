# Summative Lab: Interactive CLI Trivia Game

An interactive, timed command-line interface (CLI) trivia application built natively with Node.js and powered by `@inquirer/prompts`. This application tests a player's JavaScript core knowledge while strictly monitoring progress via a background asynchronous execution clock.

---

## 🚀 Getting Started

Follow these steps to configure your environment and boot the application locally.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your computer. You can check your version by running:

```bash
node -v
```

## 🛠️ Game Setup Steps

```bash
# Create a new directory for your lab project and navigate into it
mkdir js-cli-trivia
cd js-cli-trivia

# Initialize a standard package.json file
npm init -y

# Install the required interactive CLI prompt package
npm install @inquirer/prompts

# Launch the Game
node trivia.js
```

## 🕹️ How to Play

- Read the Question: Every question displays your current progression and the total time remaining on the global game clock.

- Navigate Options: Use the UP and DOWN ARROW KEYS on your keyboard to toggle through choices.

- Submit Answer: Press ENTER to lock in your selection. You will receive immediate feedback stating whether you were correct or incorrect.

- Beat the Clock: You have 45 seconds total to finish the entire quiz. If time runs out, the game finishes immediately!

## 🛠️ Customizing the Questions

Want to use this repo as a template for your own trivia topic? You can easily change or add new questions.

Open trivia.js and locate the triviaQuestions array at the top of the file. You can inject your own question objects following this exact schema:

```bash
{
  question: "Your custom question text goes here?",
  options: ["Option A", "Option B", "Option C", "Option D"],
  correctIndex: 2 // The 0-based array index of the correct answer (e.g., 2 = Option C)
}
```
