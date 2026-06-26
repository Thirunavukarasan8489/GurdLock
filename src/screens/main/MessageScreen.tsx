import React from 'react';

import { Card } from '../../components/micro/Card';
import { ChatThread } from '../../components/message/ChatThread';
import { ComposeMessage } from '../../components/message/ComposeMessage';
import { MessageCenter } from '../../components/message/MessageCenter';
import { RecoveryPortal } from '../../components/message/RecoveryPortal';
import { Screen } from '../../components/shared/Screen';

export function MessageScreen(): React.JSX.Element {
  return (
    <Screen title="Messages" subtitle="Compose, thread, and recovery portal surfaces.">
      <Card><MessageCenter /></Card>
      <Card><ComposeMessage /></Card>
      <Card><ChatThread /></Card>
      <RecoveryPortal />
    </Screen>
  );
}
