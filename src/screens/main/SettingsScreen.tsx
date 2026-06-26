import React from 'react';

import { Card } from '../../components/micro/Card';
import { Toggle } from '../../components/micro/Toggle';
import { Screen } from '../../components/shared/Screen';
import { useSettings } from '../../hooks/useSettings';
import type { Settings } from '../../types/app';

const SETTING_LABELS: Array<[keyof Settings, string, string]> = [
  ['photoPin', 'Wrong PIN photo', 'Capture evidence after failed PIN attempts'],
  ['gpsPin', 'GPS burst', 'Attach location to security events'],
  ['simAlert', 'SIM alert', 'Detect SIM change signals'],
  ['lastBreath', 'Last Breath', 'Burst evidence during shutdown threats'],
  ['micRecord', 'Mic recording', 'Record with foreground notification'],
  ['airBlock', 'Airplane block', 'Intercept airplane mode attempts'],
  ['remoteWipe', 'Remote wipe', 'Device Admin wipe command'],
  ['messaging', 'Recovery messages', 'Show owner message to finder'],
  ['portal', 'Recovery portal', 'Browser reply surface'],
];

export function SettingsScreen(): React.JSX.Element {
  const { settings, updateSettings } = useSettings();

  return (
    <Screen title="Settings" subtitle="Persistent MMKV-backed settings are ready for native storage binding.">
      <Card>
        {SETTING_LABELS.map(([key, label, sub]) => (
          <Toggle
            key={key}
            label={label}
            sub={sub}
            val={settings[key]}
            locked={key === 'remoteWipe'}
            onChange={val => updateSettings({ [key]: val })}
          />
        ))}
      </Card>
    </Screen>
  );
}
