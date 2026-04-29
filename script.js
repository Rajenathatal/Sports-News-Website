// Player Status Toggle 

// For each element with class 'player-status-row'
document.querySelectorAll('.player-status-row').forEach(row => {
  // Add a click event to toggle 'active' class
  row.addEventListener('click', () => {
    row.classList.toggle('active');
  });
});



// Match Timer and Controlled Scoring


/**
 * Starts a match timer and updates scores at random intervals.
 * {string} timerId - The ID of the HTML element showing the timer.
 * {string[]} scoreIds - Array of two score element IDs.
 * {number} matchDuration - Match duration in minutes (default is 90).
 */

function startMatchTimer(timerId, scoreIds, matchDuration = 90) {
  let totalSeconds = 0; // Total match time in seconds
  const timerElement = document.getElementById(timerId); // Timer display element
  const scoreElements = scoreIds.map(id => document.getElementById(id)); // Team score elements
  let interval;

  // Randomly determine the time (in seconds) for the next score update (between 10–20 minutes)
  let nextIncrementAt = getRandomIncrementTime();

  // Function to generate a random time between 10 and 20 minutes
  function getRandomIncrementTime() {
    return 60 * (10 + Math.random() * 10); // Convert minutes to seconds
  }

  // Function to update score of a randomly chosen team (max score = 8)
  function updateScore() {
    const eligibleScores = scoreElements.filter(el => Number(el.textContent) < 8);
    if (eligibleScores.length === 0) return; // Do nothing if both scores reached max

    const teamToIncrement = eligibleScores[Math.floor(Math.random() * eligibleScores.length)];
    const currentScore = Number(teamToIncrement.textContent);
    teamToIncrement.textContent = currentScore + 1;
  }

  // Run every second (simulating 1 match minute per real second)
  interval = setInterval(() => {
    totalSeconds += 60; // Advance match time by 1 minute (60 seconds)

    // Stop the match if full time is reached
    if (totalSeconds > matchDuration * 60) {
      clearInterval(interval);
      return;
    }

    // Calculate match time
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    const minStr = String(minutes).padStart(2, '0');
    const secStr = String(seconds).padStart(2, '0');
    timerElement.textContent = `${minStr}:${secStr}`; // Update clock display

    // Check if it's time for a score increment
    if (totalSeconds >= nextIncrementAt) {
      updateScore();
      nextIncrementAt += getRandomIncrementTime(); // Schedule next increment
    }
  }, 1000); // Run every 1000 milliseconds (1 second)
}


// Initialize 3 Match Timers

startMatchTimer("timer1", ["score1", "score2"]); // Match 1
startMatchTimer("timer2", ["score3", "score4"]); // Match 2
startMatchTimer("timer3", ["score5", "score6"]); // Match 3
