import React from 'react';
import { GuardOverlay } from './GuardOverlay';

interface Props { visible: boolean; message?: string; onClose?: () => void }

export function ThiefMessageView({ visible, message = 'This device is protected by GuardLock.', onClose }: Props): React.JSX.Element {
  return <GuardOverlay visible={visible} onClose={onClose} title="Owner message" body={message} />;
}
