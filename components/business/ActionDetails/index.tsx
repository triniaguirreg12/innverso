import { Action, HistoricalDataValue } from '@/lib/types/actions';
import { useMemo, useState } from 'react';
import { View } from 'react-native';

import ActionDetailsSection from './components/ActionDetailsSection';
import ActionGraph from './components/ActionGraph';
import ActionsTitleSection from './components/ActionsTitleSection';
import BuySellButtons from './components/BuySellButtons';
import GraphTimePeriods from './components/GraphTimePeriods';
import { FULL_ACTIONS, TIME_PERIODS, TimePeriodType } from './constants';
import { getPercentageAndDifferencePerValue } from './utils';

export default function ActionDetails({
  id,
  setScrollable
}: {
  id: string;
  setScrollable: (scrollable: boolean) => void;
}) {
  const [selectedPeriod, setSelectedPeriod] = useState(TimePeriodType.LAST_DAY);
  const [historicalSelectedDataValue, setHistoricalSelectedDataValue] = useState<HistoricalDataValue | null>(
    null
  );

  const action: Action | undefined = useMemo(() => {
    return FULL_ACTIONS.find(action => action.id === id);
  }, [id]);

  const historicalPrices = useMemo(
    () => action?.historicalPrices.find(price => price.type === selectedPeriod),
    [action, selectedPeriod]
  );

  const { percentage, difference } = useMemo(() => {
    return getPercentageAndDifferencePerValue(
      historicalPrices?.openPrice || 0,
      historicalSelectedDataValue?.price || historicalPrices?.closePrice || 0
    );
  }, [historicalPrices, historicalSelectedDataValue]);

  return (
    <View className="flex-1 flex-col items-start justify-start px-4 py-4">
      <ActionsTitleSection
        action={action!}
        historicalSelectedDataValue={historicalSelectedDataValue}
        percentage={percentage}
        difference={difference}
      />
      <ActionGraph
        setHistoricalSelectedDataValue={setHistoricalSelectedDataValue}
        historicalPrices={historicalPrices}
        selectedPeriod={selectedPeriod}
        setScrollable={setScrollable}
      />
      <GraphTimePeriods
        selectedPeriod={selectedPeriod}
        setSelectedPeriod={setSelectedPeriod}
        timePeriods={TIME_PERIODS}
      />
      <BuySellButtons actionItem={action!} />
      <ActionDetailsSection action={action!} />
    </View>
  );
}
