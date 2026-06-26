import React from 'react';
import { GuardOverlay } from './GuardOverlay';

interface Props { visible: boolean; onClose?: () => void }

export function FalseTriggerGuard({ visible, onClose }: Props): React.JSX.Element {
  return <GuardOverlay visible={visible} onClose={onClose} title="Was this you?" body="Confirm quickly to prevent theft mode escalation." action="It was me" />;
}
