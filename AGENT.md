# AGENT.md — GuardLock Anti-Theft App

## Project Overview

GuardLock is a React Native (Bare Workflow) Android-first anti-theft and recovery mobile app.
The complete UI prototype exists as a single JSX file (`guardlock-phase6-final-7.jsx`). This file
is the **single source of truth for all screens, components, logic, and flows**. The agent's
job is to port this prototype into a production-grade React Native TypeScript codebase with real
native integrations.

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | React Native 0.74+ (Bare Workflow) | Native modules required (Device Admin, Camera, GPS) |
| Language | TypeScript (.tsx) | All files must use `.tsx` extension |
| Navigation | React Navigation v6 | Stack + Bottom Tabs |
| Auth | Firebase Auth | Email + OTP |
| Database | Firestore | Messages, logs, user data |
| Push | Firebase FCM | Remote commands |
| Storage | Firebase Storage | Photos, audio evidence |
| Payments | Razorpay React Native | UPI + card for India |
| Maps | react-native-maps (Google Maps) | Breadcrumb trail |
| PDF | react-native-html-to-pdf | Police report generator |
| State | React Context + useReducer | App-wide state |
| Local DB | MMKV | Fast key-value for PIN, settings |

---

## Package Installation

```bash
npx @react-native-community/cli init GuardLock --template react-native-template-typescript
cd GuardLock

npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs
npm install react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated

npm install @reduxjs/toolkit react-redux redux-persist

npm install @tanstack/react-query axios

npm install @react-native-firebase/app
npm install @react-native-firebase/auth
npm install @react-native-firebase/firestore
npm install @react-native-firebase/storage
npm install @react-native-firebase/messaging
npm install @react-native-firebase/crashlytics
npm install @react-native-firebase/analytics

npm install react-native-mmkv
npm install react-native-encrypted-storage

npm install react-hook-form zod @hookform/resolvers

npm install react-native-maps react-native-geolocation-service react-native-permissions

npm install react-native-vision-camera react-native-image-picker

npm install @notifee/react-native

npm install react-native-paper react-native-vector-icons react-native-svg react-native-linear-gradient react-native-modal react-native-toast-message lottie-react-native

npm install react-native-keychain react-native-biometrics react-native-root-detection react-native-jail-monkey

npm install react-native-fs react-native-share react-native-html-to-pdf

npm install react-native-razorpay

npm install dayjs uuid nanoid lodash

npm install --save-dev eslint prettier eslint-config-prettier eslint-plugin-react-hooks typescript
```

## Architecture

Presentation
- Screens
- Components
- Navigation

Business
- Redux Toolkit
- React Query
- Hooks

Data
- Firebase
- MMKV
- Native Modules

Native
- Kotlin
- Foreground Services
- Device Admin

## Coding Rules

- TypeScript Strict
- Functional Components
- No inline styles
- One component per file
- Reusable hooks
- Feature-based folders

## Testing

- Jest
- React Native Testing Library
- Detox

## CI/CD

- GitHub Actions
- ESLint
- Type Check
- Android Release Build

## Scripts

```json
{
  "android":"react-native run-android",
  "start":"react-native start",
  "lint":"eslint .",
  "format":"prettier --write .",
  "test":"jest"
}
```

## Note

Merge this content with your existing detailed AGENT.md (folder structure, screens, native modules, permissions, phases, and implementation details). This file provides the missing enterprise bootstrap and package installation sections.

## Folder Structure

```
guardlock/
├── AGENT.md                        ← This file
├── android/                        ← Android native project (Bare Workflow)
│   └── app/src/main/
│       ├── java/com/guardlock/
│       │   ├── modules/            ← Native modules (Java/Kotlin)
│       │   │   ├── DeviceAdminModule.kt
│       │   │   ├── CameraModule.kt
│       │   │   ├── SilentCameraModule.kt
│       │   │   ├── SimMonitorModule.kt
│       │   │   └── AudioRecorderModule.kt
│       │   └── receivers/
│       │       ├── AdminReceiver.kt
│       │       └── SmsCommandReceiver.kt
│       └── res/xml/
│           └── device_admin.xml    ← Device Admin policy declaration
├── src/
│   ├── index.tsx                   ← Entry point, registers GuardLockApp
│   ├── App.tsx                     ← Root navigator, screen flow controller
│   │
│   ├── constants/
│   │   ├── colors.ts               ← Full C{} token map from prototype
│   │   ├── plans.ts                ← PLANS[], PRO_FEATURES[]
│   │   ├── commands.ts             ← CMDS[] remote command definitions
│   │   └── messageTypes.ts        ← MSG_TYPES[] definitions
│   │
│   ├── types/
│   │   ├── navigation.ts           ← Stack/Tab param lists
│   │   ├── app.ts                  ← LogEntry, ThreatSignal, Settings, Plan types
│   │   └── native.ts               ← NativeModule interfaces
│   │
│   ├── context/
│   │   ├── AppContext.tsx          ← Global state: logs, armed, settings, isPro
│   │   └── AuthContext.tsx         ← Firebase user session
│   │
│   ├── hooks/
│   │   ├── useAddLog.ts            ← addLog(type, msg) helper
│   │   ├── useToast.ts             ← showToast(msg) helper
│   │   ├── useThreatScore.ts       ← Rule-based score calculation from logs
│   │   ├── useSettings.ts          ← Read/write settings via MMKV
│   │   └── useSubscription.ts      ← isPro, daysLeft, trial logic
│   │
│   ├── navigation/
│   │   ├── RootNavigator.tsx       ← Splash → Onboard → Trial → Auth → PIN → App
│   │   └── MainTabNavigator.tsx    ← 8-tab bottom nav bar
│   │
│   ├── screens/
│   │   ├── SplashScreen.tsx        ← Animated shield logo, 2.9s auto-advance
│   │   ├── OnboardingScreen.tsx    ← 4-slide onboarding carousel
│   │   ├── TrialWelcomeScreen.tsx  ← 7-day free trial start screen
│   │   ├── AuthScreen.tsx          ← Register / Login + OTP verify
│   │   ├── PinSetupScreen.tsx      ← 4-digit PIN create + confirm
│   │   ├── ForgotPinScreen.tsx     ← Email OTP → new PIN 4-step flow
│   │   └── main/
│   │       ├── HomeScreen.tsx      ← Security self-check, threat engine, event log
│   │       ├── TrackScreen.tsx     ← Google Map breadcrumb trail + timeline
│   │       ├── CommandScreen.tsx   ← 6 remote command buttons + history
│   │       ├── MessageScreen.tsx   ← Compose, thread, recovery portal
│   │       ├── ProfileScreen.tsx   ← Intruder profile, device ID, police report
│   │       ├── TestScreen.tsx      ← QA panel — all overlay triggers
│   │       ├── PlansScreen.tsx     ← Pricing cards + Razorpay payment
│   │       └── SettingsScreen.tsx  ← All toggles, contacts, geofence, PIN
│   │
│   ├── components/
│   │   │
│   │   ├── micro/                  ← Atomic UI components (port from prototype)
│   │   │   ├── Dot.tsx             ← Pulsing status dot (Dot component)
│   │   │   ├── Chip.tsx            ← Monospace label chip (Chip component)
│   │   │   ├── Card.tsx            ← White surface card with border (Card component)
│   │   │   ├── SectionLabel.tsx    ← Divider with centered label (SLabel component)
│   │   │   ├── Toggle.tsx          ← Animated on/off toggle row (Toggle component)
│   │   │   ├── ThreatBar.tsx       ← Colored progress bar + label (TBar component)
│   │   │   └── EventRow.tsx        ← Single log entry row (ERow component)
│   │   │
│   │   ├── overlays/               ← Full-screen overlays shown on threat/events
│   │   │   ├── FlashMessage.tsx    ← 45s countdown "Thank you finder" screen
│   │   │   ├── FalseTriggerGuard.tsx ← 10s "Was this you?" prompt
│   │   │   ├── Interceptor.tsx     ← Airplane/power/reset/SIM/force block screen
│   │   │   ├── LastBreath.tsx      ← 6-step animated data burst sequence
│   │   │   ├── MicIndicator.tsx    ← Top banner: recording status + timer
│   │   │   ├── ThiefMessageView.tsx ← Full-screen message shown on stolen device
│   │   │   └── LockedGate.tsx      ← PRO feature upsell modal
│   │   │
│   │   ├── home/
│   │   │   ├── SecurityCheckCard.tsx ← Self-check hero card with scan animation
│   │   │   ├── ThreatEngine.tsx    ← Rule-based score display + signal bars
│   │   │   ├── ActiveProtections.tsx ← 4×4 grid of protection dots
│   │   │   └── EventLog.tsx        ← Scrollable event log list
│   │   │
│   │   ├── track/
│   │   │   ├── MiniMap.tsx         ← Google Maps with breadcrumb polyline
│   │   │   └── BehaviorTimeline.tsx ← Vertical timeline of security events
│   │   │
│   │   ├── message/
│   │   │   ├── MessageCenter.tsx   ← Hub with compose/thread/portal/preview
│   │   │   ├── ChatThread.tsx      ← Bubble chat UI with read receipts
│   │   │   ├── ComposeMessage.tsx  ← Message type selector + send
│   │   │   └── RecoveryPortal.tsx  ← Full-screen portal view (any device)
│   │   │
│   │   ├── plans/
│   │   │   ├── PlanCard.tsx        ← Single pricing card
│   │   │   └── PaymentSheet.tsx    ← UPI/card payment form with Razorpay
│   │   │
│   │   └── shared/
│   │       ├── TrialBanner.tsx     ← Trial days remaining banner
│   │       ├── PinPad.tsx          ← Reusable 12-key numeric pad
│   │       ├── OtpInput.tsx        ← 6-box OTP display + hidden input
│   │       └── SpinnerOverlay.tsx  ← Full-screen loading spinner
│   │
│   ├── native/                     ← JS bridge to native modules
│   │   ├── DeviceAdmin.ts          ← isAdminActive(), lockDevice(), wipeDevice()
│   │   ├── SilentCamera.ts         ← capturePhoto(): Promise<string>
│   │   ├── AudioRecorder.ts        ← startRecording(), stopRecording()
│   │   ├── SimMonitor.ts           ← getSimInfo(), onSimChange callback
│   │   └── LocationBurst.ts        ← getCurrentLocation(): Promise<Coords>
│   │
│   ├── services/
│   │   ├── firebase/
│   │   │   ├── auth.ts             ← register, login, sendOtp, verifyOtp
│   │   │   ├── firestore.ts        ← logs CRUD, messages CRUD, user profile
│   │   │   ├── storage.ts          ← uploadPhoto(), uploadAudio()
│   │   │   └── fcm.ts              ← sendRemoteCommand(), onCommandReceived()
│   │   ├── sms/
│   │   │   └── msg91.ts            ← sendOtp(), verifyOtp() via MSG91 REST API
│   │   └── payment/
│   │       └── razorpay.ts         ← openPaymentSheet(), verifyPayment()
│   │
│   └── utils/
│       ├── threatScore.ts          ← Rule-based score calculation (pure function)
│       ├── dateTime.ts             ← now8(), formatTimer() helpers
│       ├── colors.ts               ← tColor(score), tLabel(score), eColor(type)
│       └── uid.ts                  ← Auto-incrementing ID generator
│
├── package.json
├── tsconfig.json
└── .env                            ← Firebase config, MSG91 key, Razorpay key
```

---

## Design Tokens

All colors live in `src/constants/colors.ts`. Port the `C` object from the prototype exactly:

```typescript
// src/constants/colors.ts
export const C = {
  bg:       '#F8F9FF',
  surface:  '#FFFFFF',
  panel:    '#EEF0FA',
  card:     '#FFFFFF',
  cardAlt:  '#F3F4FE',
  border:   '#E2E4F3',
  border2:  '#C7C8E8',
  accent:   '#1A73E8',
  accentDim:'#1557B0',
  accentBg: '#E8F0FE',
  blue:     '#1A73E8',
  blueBg:   '#E8F0FE',
  green:    '#1E8E3E',
  greenBg:  '#E6F4EA',
  red:      '#D93025',
  redBg:    '#FCE8E6',
  orange:   '#E37400',
  orangeBg: '#FEF3E2',
  yellow:   '#F9AB00',
  yellowBg: '#FEF9E5',
  purple:   '#7B1FA2',
  purpleBg: '#F3E5F5',
  gold:     '#F9AB00',
  goldBg:   '#FEF9E5',
  text:     '#1F1F1F',
  muted:    '#5F6368',
  muted2:   '#80868B',
  white:    '#FFFFFF',
} as const;
```

---

## Screen Flow

```
SplashScreen (2.9s)
  → OnboardingScreen (4 slides, skip button)
    → TrialWelcomeScreen (7-day trial CTA)
      → AuthScreen (register/login + OTP verify)
        → PinSetupScreen (create + confirm PIN)
          → MainTabNavigator (8 tabs)
```

**Overlay routing (shown over MainTabNavigator):**
- `ForgotPinScreen` — rendered as a Stack screen over main app
- `PinSetupScreen` — reused for "Change PIN" flow from Settings
- All overlays in `components/overlays/` — rendered as React Native `Modal` components

---

## State Architecture

### AppContext (`src/context/AppContext.tsx`)

```typescript
interface AppState {
  logs: LogEntry[];
  armed: boolean;
  settings: Settings;
  pinAttempts: number;
  isPro: boolean;
  daysLeft: number;
  micActive: boolean;
}

type AppAction =
  | { type: 'ADD_LOG'; payload: LogEntry }
  | { type: 'SET_ARMED'; payload: boolean }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<Settings> }
  | { type: 'SET_PIN_ATTEMPTS'; payload: number }
  | { type: 'SET_PRO'; payload: boolean }
  | { type: 'SET_MIC_ACTIVE'; payload: boolean };
```

### Settings shape (port from `INIT_S` in prototype)

```typescript
interface Settings {
  photoPin: boolean;
  gpsPin: boolean;
  simAlert: boolean;
  lastBreath: boolean;
  behaviorAI: boolean;
  micRecord: boolean;
  airBlock: boolean;
  powerBlock: boolean;
  resetBlock: boolean;
  smsAlert: boolean;
  emailAlert: boolean;
  cloud: boolean;
  alarmSMS: boolean;
  decoy: boolean;
  remoteWipe: boolean;
  geofence: boolean;
  flashMsg: boolean;
  fakeShutdown: boolean;
  batteryBurst: boolean;
  resetSurvival: boolean;
  messaging: boolean;
  twoWay: boolean;
  readReceipts: boolean;
  portal: boolean;
}
```

---

## Reusable Component Contracts

Each micro component must match this prop API exactly (ported from prototype):

### `Dot.tsx`
```typescript
interface DotProps {
  on: boolean;
  color?: string;   // default: C.green
  size?: number;    // default: 8
}
```

### `Chip.tsx`
```typescript
interface ChipProps {
  label: string;
  color?: string;   // default: C.accent
  style?: object;
}
```

### `Card.tsx`
```typescript
interface CardProps {
  children: React.ReactNode;
  style?: object;
  glow?: boolean;
  onPress?: () => void;
}
```

### `Toggle.tsx`
```typescript
interface ToggleProps {
  label: string;
  sub?: string;
  val: boolean;
  onChange: (val: boolean) => void;
  color?: string;
  locked?: boolean;  // shows PRO lock icon, blocks onChange
}
```

### `ThreatBar.tsx`
```typescript
interface ThreatBarProps {
  score: number;   // 0–100
  animated?: boolean;
}
```

### `PinPad.tsx` (shared, used in PinSetup + ForgotPin + TestScreen)
```typescript
interface PinPadProps {
  onPress: (key: string) => void;  // key: '0'–'9' | 'del'
}
```

### `OtpInput.tsx` (shared, used in Auth + ForgotPin)
```typescript
interface OtpInputProps {
  value: string;         // 0–6 digit string
  onChange: (val: string) => void;
}
```

---

## Threat Score Engine

Port this pure function to `src/utils/threatScore.ts`. **No changes to the logic.**

```typescript
export function calculateThreatScore(
  pinAttempts: number,
  logs: LogEntry[]
): number {
  const wrongPinCount = Math.min(5, pinAttempts);
  const simChangeCount = logs.some(e =>
    e.msg.toLowerCase().includes('sim')) ? 1 : 0;
  const geofenceBreach = logs.some(e =>
    e.msg.toLowerCase().includes('geofence') && e.type !== 'info') ? 1 : 0;
  const movementEvents = logs.filter(e =>
    ['alert', 'critical'].includes(e.type)).length;
  const blockAttempts = logs.filter(e =>
    e.msg.toLowerCase().includes('intercepted') ||
    e.msg.toLowerCase().includes('blocked')).length;

  return Math.min(100,
    wrongPinCount  * 15 +
    simChangeCount * 20 +
    geofenceBreach * 10 +
    Math.min(movementEvents, 3) * 8 +
    blockAttempts  * 5
  );
}
```

---

## DEV: Integration Points

Every `// DEV:` comment in the prototype marks a real native integration. Below is the
complete list. Implement these after UI porting is complete.

| Location | Component | What to implement |
|---|---|---|
| Auth register | `AuthScreen.tsx` | `Firebase.createUserWithEmailAndPassword()` |
| Auth login | `AuthScreen.tsx` | `Firebase.signInWithEmailAndPassword()` |
| OTP send | `AuthScreen.tsx` | MSG91 `/otp` endpoint or Firebase Phone Auth |
| OTP verify | `AuthScreen.tsx` | MSG91 `/otp/verify` or Firebase `confirmationResult.confirm()` |
| Forgot PIN OTP | `ForgotPinScreen.tsx` | SendGrid / AWS SES email OTP |
| Silent photo | `SilentCamera.ts` | Android CameraX via native module |
| GPS fetch | `LocationBurst.ts` | `FusedLocationProviderClient.getCurrentLocation()` |
| Mic recording | `AudioRecorder.ts` | `MediaRecorder` + foreground service notification |
| SIM monitor | `SimMonitor.ts` | `TelephonyManager.listen(PhoneStateListener)` |
| IMEI read | `ProfileScreen.tsx` | `TelephonyManager.getImei()` (fallback: `Build.SERIAL`) |
| Device Admin lock | `DeviceAdmin.ts` | `DevicePolicyManager.lockNow()` |
| Device Admin wipe | `DeviceAdmin.ts` | `DevicePolicyManager.wipeData()` |
| Interceptors | `Interceptor.tsx` | `DevicePolicyManager` — block airplane/power/reset via Device Owner |
| Last Breath | `LastBreath.tsx` | Chain: CameraX → FusedLocation → MediaRecorder → Firebase Storage → FCM |
| Remote commands | `CommandScreen.tsx` | FCM data message to device topic |
| Payment | `PaymentSheet.tsx` | `RazorpayCheckout.open()` |
| Subscription sync | `PlansScreen.tsx` | Write to Firestore + Google Play Billing `BillingClient` |
| Messages delivery | `ChatThread.tsx` | Firestore realtime listener + FCM to force-display on device |
| Evidence storage | `LastBreath.tsx` | Firebase Storage `uploadBytesResumable()` |
| Police report PDF | `ProfileScreen.tsx` | `react-native-html-to-pdf` |
| Read receipts | `ChatThread.tsx` | Firestore `onSnapshot` → update message `read: true` |
| Event log persistence | `AppContext.tsx` | Firestore collection `users/{uid}/logs` |

---

## Android Permissions Required

Add all of these to `android/app/src/main/AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
<uses-permission android:name="android.permission.READ_PHONE_STATE" />
<uses-permission android:name="android.permission.SEND_SMS" />
<uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />
<uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
<uses-permission android:name="android.permission.FOREGROUND_SERVICE_CAMERA" />
<uses-permission android:name="android.permission.FOREGROUND_SERVICE_MICROPHONE" />
<uses-permission android:name="android.permission.FOREGROUND_SERVICE_LOCATION" />
<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
<uses-permission android:name="android.permission.BIND_DEVICE_ADMIN" />
<uses-permission android:name="android.permission.MANAGE_DEVICE_ADMINS" />
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.VIBRATE" />
<uses-permission android:name="android.permission.WAKE_LOCK" />
```

---

## Build Order (Phase-by-Phase)

### Phase 1 — Project Setup 
- [ ] `npx react-native init GuardLock --template react-native-template-typescript`
- [ ] Install: `@react-navigation/native`, `@react-navigation/stack`, `@react-navigation/bottom-tabs`
- [ ] Install: `@react-native-firebase/app`, `@react-native-firebase/auth`, `@react-native-firebase/firestore`, `@react-native-firebase/storage`, `@react-native-firebase/messaging`
- [ ] Install: `react-native-mmkv`, `react-native-reanimated`, `react-native-gesture-handler`
- [ ] Create folder structure as above
- [ ] Port `src/constants/colors.ts` and `src/types/app.ts`
- [ ] Set up `AppContext.tsx` with all state and reducer

### Phase 2 — Auth + PIN 
- [ ] Port: `SplashScreen`, `OnboardingScreen`, `TrialWelcomeScreen`
- [ ] Build shared `PinPad.tsx` and `OtpInput.tsx`
- [ ] Port: `AuthScreen` with register/login tabs
- [ ] Port: `PinSetupScreen` with 4-dot indicator
- [ ] Port: `ForgotPinScreen` with 4-step flow
- [ ] Wire Firebase Auth + MSG91 OTP

### Phase 3 — Native Sensors 
- [ ] Build `SilentCameraModule.kt` → `src/native/SilentCamera.ts`
- [ ] Build `LocationBurst.ts` using `react-native-geolocation-service`
- [ ] Build `AudioRecorderModule.kt` + foreground service → `src/native/AudioRecorder.ts`
- [ ] Build `SimMonitorModule.kt` → `src/native/SimMonitor.ts`
- [ ] Port all overlays: `FlashMessage`, `FalseTriggerGuard`, `Interceptor`, `LastBreath`, `MicIndicator`
- [ ] Wire overlays to real sensor triggers

### Phase 4 — Device Admin 
- [ ] Create `AdminReceiver.kt` and `device_admin.xml`
- [ ] Build `DeviceAdminModule.kt` → `src/native/DeviceAdmin.ts`
- [ ] Implement `lockDevice()`, `wipeDevice()`, `blockSystemActions()`
- [ ] Wire `Interceptor.tsx` overlays to Device Admin events
- [ ] Test on physical Android device — Device Admin cannot be emulated

### Phase 5 — Backend + FCM 
- [ ] Set up Firestore data model: `users`, `logs`, `messages`, `commands`
- [ ] Implement `src/services/firebase/fcm.ts` — send/receive remote commands
- [ ] Port `CommandScreen.tsx` — wire `fire()` to FCM data messages
- [ ] Persist event logs to Firestore
- [ ] Set up Firebase Storage for evidence uploads

### Phase 6 — Messaging 
- [ ] Port `MessageScreen.tsx` with 3 views: center, compose, thread
- [ ] Build `ChatThread.tsx` with Firestore realtime listener
- [ ] Implement read receipts via Firestore update
- [ ] Build `RecoveryPortal.tsx` as a full-screen recovery view
- [ ] Port `ThiefMessageView.tsx` overlay — shown on stolen device via FCM

### Phase 7 — Payments 
- [ ] Install `react-native-razorpay`
- [ ] Port `PlansScreen.tsx` with plan selection + billing toggle
- [ ] Build `PaymentSheet.tsx` with UPI/card options
- [ ] Wire `razorpay.ts` → on success write to Firestore + set `isPro: true`
- [ ] Implement subscription status check on app start

### Phase 8 — QA + Store 
- [ ] Test on 5+ physical Android devices (Samsung, Xiaomi, OnePlus, Realme, Motorola)
- [ ] Test Device Admin provisioning via QR code
- [ ] Battery optimization whitelist instructions for users
- [ ] Generate `google-services.json` for production Firebase project
- [ ] Write Play Store privacy policy covering all permissions
- [ ] Submit for Google Play Device Admin permission declaration
- [ ] Build signed APK / AAB → submit to Play Store

---

## Key Implementation Rules

1. **All files must be `.tsx`** — no `.js` or `.jsx` in `src/`
2. **Never import from the prototype JSX file** — port logic manually
3. **All `DEV:` comments** in the prototype map to a real integration above — do not leave them as simulations
4. **Threat score** must only use real device signals — no AI prediction claims, no "dark web" claims
5. **Device Admin features** require testing on a physical Android device — the emulator cannot provision Device Admin
6. **Background camera** requires a visible foreground service notification (Android 9+)
7. **IMEI** is restricted on Android 10+ — use `Build.SERIAL` or `Settings.Secure.ANDROID_ID` as fallback
8. **All overlay components** must use React Native `Modal` with `animationType="fade"` — not `position: fixed`
9. **PinPad** is shared between `PinSetupScreen`, `ForgotPinScreen`, and `TestScreen` — build it once in `components/shared/`
10. **Settings** must persist across app restarts — use MMKV, not React state alone

---

## Environment Variables (.env)

```
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=
MSG91_API_KEY=
RAZORPAY_KEY_ID=
GOOGLE_MAPS_API_KEY=
```

---

## Testing Checklist (before Play Store submission)

- [ ] Wrong PIN × 3 → photo + GPS fires → threat score hits 80+ → device locks
- [ ] SIM swap → interceptor overlay appears → GPS burst fires
- [ ] Airplane mode attempt → Interceptor overlay blocks it
- [ ] Force shutdown → Last Breath sequence completes within 2s
- [ ] Remote LOCK command via FCM reaches device and locks it
- [ ] Remote WIPE shows confirmation → executes Device Admin wipe
- [ ] Payment flow: UPI → success → isPro = true → all 44 features unlock
- [ ] Recovery portal accessible from browser on any device
- [ ] Finder reply → read receipt delivered to owner within 3s
- [ ] False Trigger Guard: 10s timeout auto-triggers theft mode
- [ ] App survives device restart (foreground service restarts via BOOT_COMPLETED)
- [ ] Background service alive after 30 min on Xiaomi MIUI (battery optimization)

