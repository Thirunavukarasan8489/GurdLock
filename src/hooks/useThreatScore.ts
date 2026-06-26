import { useMemo } from 'react';

import { useAppContext } from '../context/AppContext';
import { calculateThreatScore } from '../utils/threatScore';

export function useThreatScore(): number {
  const {
    state: { pinAttempts, logs },
  } = useAppContext();

  return useMemo(
    () => calculateThreatScore(pinAttempts, logs),
    [pinAttempts, logs],
  );
}
