import React from 'react';
import { GuardOverlay } from './GuardOverlay';

interface Props { visible: boolean; onClose?: () => void }

export function LockedGate({ visible, onClose }: Props): React.JSX.Element {
  return <GuardOverlay visible={visible} onClose={onClose} title="Pro feature" body="Upgrade to GuardLock Pro to unlock this recovery tool." action="Got it" />;
}
