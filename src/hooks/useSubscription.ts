import { useAppContext } from '../context/AppContext';

export function useSubscription() {
  const {
    state: { isPro, daysLeft },
  } = useAppContext();

  return {
    isPro,
    daysLeft,
    trialActive: !isPro && daysLeft > 0,
  };
}
