import React from 'react';

import { PLANS } from '../../constants/plans';
import { PlanCard } from '../../components/plans/PlanCard';
import { Screen } from '../../components/shared/Screen';
import { useAppContext } from '../../context/AppContext';
import { useAddLog } from '../../hooks/useAddLog';

export function PlansScreen(): React.JSX.Element {
  const { dispatch } = useAppContext();
  const addLog = useAddLog();

  return (
    <Screen title="Plans" subtitle="Razorpay checkout and subscription sync boundary.">
      {PLANS.map(plan => (
        <PlanCard
          key={plan.id}
          name={plan.name}
          price={plan.price}
          interval={plan.interval}
          features={plan.features}
          highlighted={'highlighted' in plan ? plan.highlighted : false}
          onPress={() => {
            dispatch({ type: 'SET_PRO', payload: true });
            addLog('success', `${plan.name} selected`);
          }}
        />
      ))}
    </Screen>
  );
}

