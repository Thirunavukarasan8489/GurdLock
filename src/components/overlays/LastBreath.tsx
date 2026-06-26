import React from 'react';
import { GuardOverlay } from './GuardOverlay';

interface Props { visible: boolean; onClose?: () => void }

export function LastBreath({ visible, onClose }: Props): React.JSX.Element {
  return <GuardOverlay visible={visible} onClose={onClose} title="Last Breath" body="Capturing photo, GPS, audio, storage upload, and owner alert sequence." />;
}
