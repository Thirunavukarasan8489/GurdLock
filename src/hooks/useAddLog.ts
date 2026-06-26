import { useAppContext } from '../context/AppContext';

export function useAddLog() {
  return useAppContext().addLog;
}
