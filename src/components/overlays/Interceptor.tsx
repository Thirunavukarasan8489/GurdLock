import React from 'react';
import { GuardOverlay } from './GuardOverlay';

interface Props { visible: boolean; onClose?: () => void; reason?: string }

export function Interceptor({ visible, onClose, reason = 'System action blocked' }: Props): React.JSX.Element {
  return <GuardOverlay visible={visible} onClose={onClose} title="Intercepted" body={reason} />;
}
