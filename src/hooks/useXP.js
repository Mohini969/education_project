import { useLocalStorage } from "./useLocalStorage";

export function useXP() {
  const [xp, setXp] = useLocalStorage("careerPulse_xp", 0);
  const [level, setLevel] = useLocalStorage("careerPulse_level", 1);

  const addXP = (amount) => {
    const newXP = xp + amount;
    setXp(newXP);

    const newLevel = Math.max(1, Math.floor(newXP / 200) + 1);
    setLevel(newLevel);
  };

  return { xp, level, addXP };
}
