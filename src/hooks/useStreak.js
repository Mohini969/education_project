import { useLocalStorage } from "./useLocalStorage";

export function useStreak() {
  const [streak, setStreak] = useLocalStorage("careerPulse_streak", 0);
  const [lastActive, setLastActive] = useLocalStorage("careerPulse_lastActive", null);

  const markActiveToday = () => {
    const today = new Date().toDateString();

    if (!lastActive) {
      setStreak(1);
      setLastActive(today);
      return;
    }

    const last = new Date(lastActive).toDateString();

    if (last === today) return;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (new Date(lastActive).toDateString() === yesterday.toDateString()) {
      setStreak(streak + 1);
    } else {
      setStreak(1);
    }

    setLastActive(today);
  };

  return { streak, markActiveToday };
}
