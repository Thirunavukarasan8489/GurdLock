import React, {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type PropsWithChildren,
} from 'react';

import type { LogEntry, Settings } from '../types/app';
import { now8 } from '../utils/dateTime';
import { uid } from '../utils/uid';

export interface AppState {
  logs: LogEntry[];
  armed: boolean;
  settings: Settings;
  pinAttempts: number;
  isPro: boolean;
  daysLeft: number;
  micActive: boolean;
}

export type AppAction =
  | { type: 'ADD_LOG'; payload: LogEntry }
  | { type: 'SET_ARMED'; payload: boolean }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<Settings> }
  | { type: 'SET_PIN_ATTEMPTS'; payload: number }
  | { type: 'SET_PRO'; payload: boolean }
  | { type: 'SET_MIC_ACTIVE'; payload: boolean };

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  addLog: (type: LogEntry['type'], msg: string) => void;
}

export const initialSettings: Settings = {
  photoPin: true,
  gpsPin: true,
  simAlert: true,
  lastBreath: true,
  behaviorAI: true,
  micRecord: false,
  airBlock: true,
  powerBlock: true,
  resetBlock: true,
  smsAlert: true,
  emailAlert: true,
  cloud: true,
  alarmSMS: false,
  decoy: false,
  remoteWipe: false,
  geofence: false,
  flashMsg: true,
  fakeShutdown: false,
  batteryBurst: true,
  resetSurvival: true,
  messaging: true,
  twoWay: true,
  readReceipts: true,
  portal: true,
};

export const initialAppState: AppState = {
  logs: [
    {
      id: 'seed-1',
      type: 'success',
      msg: 'GuardLock initialized',
      time: now8(),
    },
  ],
  armed: true,
  settings: initialSettings,
  pinAttempts: 0,
  isPro: false,
  daysLeft: 7,
  micActive: false,
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_LOG':
      return {
        ...state,
        logs: [action.payload, ...state.logs],
      };
    case 'SET_ARMED':
      return {
        ...state,
        armed: action.payload,
      };
    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: {
          ...state.settings,
          ...action.payload,
        },
      };
    case 'SET_PIN_ATTEMPTS':
      return {
        ...state,
        pinAttempts: action.payload,
      };
    case 'SET_PRO':
      return {
        ...state,
        isPro: action.payload,
      };
    case 'SET_MIC_ACTIVE':
      return {
        ...state,
        micActive: action.payload,
      };
    default:
      return state;
  }
}

export function AppProvider({
  children,
}: PropsWithChildren): React.JSX.Element {
  const [state, dispatch] = useReducer(appReducer, initialAppState);

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      dispatch,
      addLog: (type, msg) => {
        dispatch({
          type: 'ADD_LOG',
          payload: {
            id: uid('log'),
            type,
            msg,
            time: now8(),
          },
        });
      },
    }),
    [state],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }

  return context;
}
