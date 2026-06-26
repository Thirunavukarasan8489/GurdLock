import React from 'react';

import { Card } from '../../components/micro/Card';
import { SectionLabel } from '../../components/micro/SectionLabel';
import { ActiveProtections } from '../../components/home/ActiveProtections';
import { EventLog } from '../../components/home/EventLog';
import { SecurityCheckCard } from '../../components/home/SecurityCheckCard';
import { ThreatEngine } from '../../components/home/ThreatEngine';
import { Screen } from '../../components/shared/Screen';
import { useAppContext } from '../../context/AppContext';
import { useThreatScore } from '../../hooks/useThreatScore';

export function HomeScreen(): React.JSX.Element {
  const { state } = useAppContext();
  const score = useThreatScore();

  return (
    <Screen title="Home" subtitle="Live recovery posture and local event timeline.">
      <SecurityCheckCard armed={state.armed} score={score} />
      <Card>
        <ThreatEngine score={score} />
      </Card>
      <SectionLabel label="Active protections" />
      <ActiveProtections settings={state.settings} />
      <SectionLabel label="Event log" />
      <Card>
        <EventLog logs={state.logs} />
      </Card>
    </Screen>
  );
}
