export function nextDifficulty(scorePercent, current) {
  if (scorePercent >= 80) return current === "easy" ? "medium" : "hard";
  if (scorePercent < 50) return "easy";
  return current;
}
