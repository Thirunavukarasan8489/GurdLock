import React from 'react';
import { GuardOverlay } from './GuardOverlay';

interface Props { visible: boolean; onClose?: () => void }

export function FlashMessage({ visible, onClose }: Props): React.JSX.Element {
  return <GuardOverlay visible={visible} onClose={onClose} title="Thank you" body="This phone is protected. Please contact the owner from the recovery message." />;
}
