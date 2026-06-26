import React from 'react';

import { Card } from '../../components/micro/Card';
import { BehaviorTimeline } from '../../components/track/BehaviorTimeline';
import { MiniMap } from '../../components/track/MiniMap';
import { Screen } from '../../components/shared/Screen';

export function TrackScreen(): React.JSX.Element {
  return (
    <Screen title="Track" subtitle="Breadcrumb trail and timeline ready for Google Maps integration.">
      <MiniMap />
      <Card>
        <BehaviorTimeline />
      </Card>
    </Screen>
  );
}
