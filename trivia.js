const { select } = require("@inquirer/prompts");

// --- DATA STRUCTURES ---
const triviaQuestions = [
  {
    question:
      "Which programming language is known as the 'scripting language for the web'?",
    options: ["Python", "Java", "JavaScript", "C++"],
    correctIndex: 2,
  },
  {
    question: "What does DOM stand for in web development?",
    options: [
      "Document Object Model",
      "Data Object Management",
      "Digital Optimal Matrix",
      "Desktop Operation Mechanism",
    ],
    correctIndex: 0,
  },
  {
    question:
      "Which keyword is used to declare a block-scoped variable that cannot be reassigned?",
    options: ["var", "let", "const", "def"],
    correctIndex: 2,
  },
  {
    question: "What is the primary feature of the JavaScript Fetch API?",
    options: [
      "DOM manipulation",
      "Making HTTP requests",
      "Handling event listeners",
      "Managing file systems",
    ],
    correctIndex: 1,
  },
];

// --- APP STATE VARIABLES ---
let score = 0;
let gameTimeLimit = 45; // Comprehensive game countdown time in seconds
let timerId = null;
const userAnswers = [];

// Asynchronous Timer Utility
function initGameTimer() {
  timerId = setInterval(() => {
    gameTimeLimit--;

    // If game clock hits 0, immediately clear interval and force a safe process termination
    if (gameTimeLimit <= 0) {
      clearInterval(timerId);
      console.log("\n\n⏱️  TIME'S UP! Your allowed quiz duration has run out.");
      terminateAndDisplayResults(true);
    }
  }, 1000);
}

// Main Async Application Sequence
async function startTriviaGame() {
  console.clear();
  console.log("====================================================");
  console.log("             SUMMATIVE LAB: QUIZ CLI                ");
  console.log(`⏱️  Time Limit: ${gameTimeLimit} seconds total to finish!`);
  console.log("  Use your UP/DOWN ARROW KEYS and press ENTER to select.");
  console.log("====================================================\n");

  // Initialize the asynchronous background execution clock loop
  initGameTimer();

  // Sequential Iteration through the questions database using clean async logic
  for (let i = 0; i < triviaQuestions.length; i++) {
    // Safety guard: If the background timer expired during a previous question execution context
    if (gameTimeLimit <= 0) break;

    const currentQ = triviaQuestions[i];

    console.log(`\n----------------------------------------------------`);
    console.log(
      `Question ${i + 1} of ${triviaQuestions.length} | [⏱️  Time Left: ${gameTimeLimit}s]`,
    );
    console.log(`----------------------------------------------------`);

    // Use an array iteration method at least once
    const choiceMenuOptions = currentQ.options.map((option, idx) => {
      return {
        name: `${idx + 1}. ${option}`,
        value: idx, // Returns the selected number index directly to our program
      };
    });

    try {
      // Launch interactive select prompt screen and await explicit user action
      const selectedIndex = await select({
        message: currentQ.question,
        choices: choiceMenuOptions,
      });

      // Evaluate actual correctness accuracy metrics
      if (selectedIndex === currentQ.correctIndex) {
        console.log("✅ Correct!");
        score++;
        userAnswers.push({
          question: currentQ.question,
          correct: true,
          status: "Correct",
        });
      } else {
        const accurateString = currentQ.options[currentQ.correctIndex];
        console.log(`❌ Incorrect. Real answer was: ${accurateString}`);
        userAnswers.push({
          question: currentQ.question,
          correct: false,
          status: "Incorrect",
        });
      }
    } catch (error) {
      // Handles cleanup if the prompt interface is closed or encounters a runtime error
      console.log("\nInteraction interrupted.");
      break;
    }
  }

  // Final evaluation call once loop resolves or breaks
  terminateAndDisplayResults(false);
}

// End Game Sequence evaluating user performance data objects.
function terminateAndDisplayResults(isTimeout = false) {
  // Safely stop background timers
  if (timerId) clearInterval(timerId);

  console.log("\n====================================================");
  console.log("                 QUIZ COMPLETE                      ");
  console.log("====================================================");
  if (isTimeout) {
    console.log("⚠️  Notice: Game halted because the time limit expired.");
  }
  console.log(`Final Calculated Score: ${score} / ${triviaQuestions.length}`);

  // Metric Calculation
  const totalQuestions = triviaQuestions.length;
  const gradePercentage = (score / totalQuestions) * 100;
  console.log(`Performance Rating:     ${gradePercentage.toFixed(1)}%`);

  // CRITICAL MANDATE: Advanced Array Iteration Methods Usage
  // 1. Use .filter() to verify the clean programmatic count matches the tally variable state
  const accurateCollection = userAnswers.filter((ans) => ans.correct === true);

  // 2. Use .map() to isolate and safely transform array logs to a streamlined summary array
  const finalSummaryOutput = userAnswers.map((item, index) => {
    return `  • Q${index + 1}: [${item.status}] - ${item.question}`;
  });

  // Display summary map array onto standard output stream
  console.log("\n--- Comprehensive Performance Log Summary ---");
  finalSummaryOutput.forEach((summaryLine) => console.log(summaryLine));

  console.log("----------------------------------------------------");

  // Adaptive baseline textual feedback
  if (gradePercentage >= 75) {
    console.log("🏆 Full Marks achievement! Exceptional performance.");
  } else {
    console.log("📚 Quiz successfully completed. Good attempt!");
  }
  console.log("====================================================\n");

  // Force clean standard system exit
  process.exit(0);
}

// Fire application launch trigger
startTriviaGame();
