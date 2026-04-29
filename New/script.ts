// Simulate live scores fetch
document.addEventListener("DOMContentLoaded", () => {
  const scoresDiv = document.getElementById("scores");

  // Simulated fetch from API
  setTimeout(() => {
    scoresDiv.innerHTML = `
      <p>Team A: 2</p>
      <p>Team B: 1</p>
    `;
  }, 2000);
});
