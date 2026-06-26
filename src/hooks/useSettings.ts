import { useCallback } from 'react';

import { useAppContext } from '../context/AppContext';
import type { Settings } from '../types/app';

export function useSettings() {
  const {
    state: { settings },
    dispatch,
  } = useAppContext();

  const updateSettings = useCallback(
    (patch: Partial<Settings>) => {
      dispatch({ type: 'UPDATE_SETTINGS', payload: patch });
    },
    [dispatch],
  );

  return {
    settings,
    updateSettings,
  };
}
