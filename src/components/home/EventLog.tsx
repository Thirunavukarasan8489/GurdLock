import React from 'react';
import { View } from 'react-native';

import type { LogEntry } from '../../types/app';
import { EventRow } from '../micro/EventRow';

interface EventLogProps {
  logs: LogEntry[];
}

export function EventLog({ logs }: EventLogProps): React.JSX.Element {
  return (
    <View>
      {logs.slice(0, 8).map(entry => (
        <EventRow key={entry.id} entry={entry} />
      ))}
    </View>
  );
}
