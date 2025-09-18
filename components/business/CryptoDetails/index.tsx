import BuySellButtons from '@/components/common/BuySellButtons';
import DetailsSection from '@/components/common/DetailsSection';
import Graph from '@/components/common/Graph';
import { pointerLabelComponent } from '@/components/common/Graph/utils';
import GraphTimePeriods from '@/components/common/GraphTimePeriods';
import TitleSection from '@/components/common/TitleSection';
import { TIME_PERIODS } from '@/constants/market';
import { Screens } from '@/constants/screens';
import { TimePeriodType } from '@/lib/types/market';
import { getPercentageAndDifferencePerValue } from '@/utils/market';
import { useMemo, useState } from 'react';
import { View } from 'react-native';

import { CRYPTO_DETAILS_SECTIONS } from './components/CryptoDetailsSection/constants';
import { CRYPTO_ACTIONS } from './constants';
import { HistoricalDataValue } from './types';

export default function CryptoDetails({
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

  const crypto = useMemo(() => {
    return CRYPTO_ACTIONS.find(crypto => crypto.id === id);
  }, [id]);

  const historicalPrices = useMemo(
    () => crypto?.historicalPrices.find(price => price.type === selectedPeriod),
    [crypto, selectedPeriod]
  );

  const { percentage } = useMemo(() => {
    return getPercentageAndDifferencePerValue(
      historicalPrices?.openPrice || 0,
      historicalSelectedDataValue?.price || historicalPrices?.closePrice || 0
    );
  }, [historicalPrices, historicalSelectedDataValue]);

  const getPeriodType = (period: TimePeriodType) => period;

  return (
    <View className="flex-1 flex-col items-start justify-start px-4 py-4">
      <TitleSection
        name={crypto!.name}
        symbol={crypto!.symbol}
        lastPrice={crypto!.lastPrice}
        historicalSelectedDataValue={historicalSelectedDataValue}
        percentage={percentage}
        Icon={crypto!.icon}
      />
      <Graph
        setHistoricalSelectedDataValue={setHistoricalSelectedDataValue}
        historicalPrices={historicalPrices}
        selectedPeriod={selectedPeriod}
        setScrollable={setScrollable}
        getPointerLabelComponent={period => pointerLabelComponent(period, getPeriodType)}
      />
      <GraphTimePeriods
        selectedPeriod={selectedPeriod}
        setSelectedPeriod={setSelectedPeriod}
        timePeriods={TIME_PERIODS}
      />
      <BuySellButtons
        id={crypto!.id}
        name={crypto!.name}
        symbol={crypto!.symbol}
        lastPrice={crypto!.lastPrice}
        buyScreen={Screens.BUY_CRYPTO_ACTIONS}
      />
      <DetailsSection
        item={crypto!}
        sections={CRYPTO_DETAILS_SECTIONS}
        getHistoricalData={crypto => crypto.historicalPrices[0]}
      />
    </View>
  );
}
