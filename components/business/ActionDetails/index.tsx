import { useMemo, useState } from 'react';
import { View } from 'react-native';

import ActionGraph from './components/ActionGraph';
import ActionsTitleSection from './components/ActionsTitleSection';
import GraphTimePeriods from './components/GraphTimePeriods';
import { ACTIONS, TIME_PERIODS, TimePeriodType } from './constants';

export default function ActionDetails({ id }: { id: string }) {
  const [selectedPeriod, setSelectedPeriod] = useState(TimePeriodType.LAST_DAY);

  const action = useMemo(() => {
    return ACTIONS.find(action => action.id === id);
  }, [id]);
  return (
    <View className="flex-1 flex-col items-start justify-start px-4 py-4">
      <ActionsTitleSection action={action!} />
      <ActionGraph action={action!} selectedPeriod={selectedPeriod} />
      <GraphTimePeriods
        selectedPeriod={selectedPeriod}
        setSelectedPeriod={setSelectedPeriod}
        timePeriods={TIME_PERIODS}
      />
    </View>
  );
}
