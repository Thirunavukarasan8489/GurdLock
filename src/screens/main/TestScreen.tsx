import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { C } from '../../constants/colors';
import { FalseTriggerGuard } from '../../components/overlays/FalseTriggerGuard';
import { FlashMessage } from '../../components/overlays/FlashMessage';
import { Interceptor } from '../../components/overlays/Interceptor';
import { LastBreath } from '../../components/overlays/LastBreath';
import { LockedGate } from '../../components/overlays/LockedGate';
import { ThiefMessageView } from '../../components/overlays/ThiefMessageView';
import { Screen } from '../../components/shared/Screen';

const TRIGGERS = ['flash', 'false', 'interceptor', 'last', 'thief', 'locked'] as const;
type Trigger = (typeof TRIGGERS)[number];

export function TestScreen(): React.JSX.Element {
  const [active, setActive] = useState<Trigger | null>(null);
  const close = () => setActive(null);

  return (
    <Screen title="QA Panel" subtitle="Trigger overlays and recovery states manually.">
      <View style={styles.grid}>
        {TRIGGERS.map(trigger => (
          <Pressable key={trigger} style={styles.button} onPress={() => setActive(trigger)}>
            <Text style={styles.buttonText}>{trigger}</Text>
          </Pressable>
        ))}
      </View>
      <FlashMessage visible={active === 'flash'} onClose={close} />
      <FalseTriggerGuard visible={active === 'false'} onClose={close} />
      <Interceptor visible={active === 'interceptor'} onClose={close} />
      <LastBreath visible={active === 'last'} onClose={close} />
      <ThiefMessageView visible={active === 'thief'} onClose={close} />
      <LockedGate visible={active === 'locked'} onClose={close} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  button: {
    alignItems: 'center',
    backgroundColor: C.surface,
    borderColor: C.border,
    borderRadius: 8,
    borderWidth: 1,
    padding: 14,
    width: '48%',
  },
  buttonText: {
    color: C.text,
    fontSize: 13,
    fontWeight: '800',
  },
});
