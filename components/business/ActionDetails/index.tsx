import BuySellButtons from '@/components/common/BuySellButtons';
import DetailsSection from '@/components/common/DetailsSection';
import Graph from '@/components/common/Graph';
import { pointerLabelComponent } from '@/components/common/Graph/utils';
import GraphTimePeriods from '@/components/common/GraphTimePeriods';
import LoadingWrapper from '@/components/common/LoadingWrapper';
import TitleSection from '@/components/common/TitleSection';
import { TIME_PERIODS } from '@/constants/market';
import { Screens } from '@/constants/screens';
import { useStocks } from '@/lib/api/stocks';
import { Action, HistoricalDataValue } from '@/lib/types/actions';
import { TimePeriodType } from '@/lib/types/market';
import { getPercentageAndDifferencePerValue } from '@/utils/market';
import { useMemo, useState } from 'react';
import { View } from 'react-native';

import { ACTION_DETAILS_SECTIONS } from './components/ActionDetailsSection/constants';
import { FULL_ACTIONS } from './constants';

export default function ActionDetails({
  id,
  ticker,
  setScrollable
}: {
  id: string;
  ticker?: string;
  setScrollable: (scrollable: boolean) => void;
}) {
  const [selectedPeriod, setSelectedPeriod] = useState(TimePeriodType.LAST_DAY);
  const [historicalSelectedDataValue, setHistoricalSelectedDataValue] = useState<HistoricalDataValue | null>(
    null
  );

  const {
    isLoading: isLoadingStock,
    isFetching,
    data: stocksData
  } = useStocks({
    variables: {
      tickers: ticker ? [ticker] : []
    },
    enabled: !!ticker
  });

  const isLoading = !!ticker && (isLoadingStock || isFetching);

  const action: Action | undefined = useMemo(() => {
    if (ticker && stocksData?.data && stocksData.data.length > 0) {
      return stocksData.data[0] as Action;
    }
    return FULL_ACTIONS.find(action => action.id === id);
  }, [ticker, stocksData, id]);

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

  const getPeriodType = (period: TimePeriodType) => period;

  return (
    <LoadingWrapper loading={isLoading}>
      {action && (
        <View className="flex-1 flex-col items-start justify-start px-4 py-4">
          <TitleSection
            name={action.name}
            symbol={action.ticker}
            lastPrice={action.lastPrice}
            historicalSelectedDataValue={historicalSelectedDataValue}
            percentage={percentage}
            Icon={action.icon}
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
            id={action.id}
            name={action.name}
            symbol={action.ticker}
            lastPrice={action.lastPrice}
            buyScreen={Screens.BUY_STOCK_ACTIONS}
          />
          <DetailsSection
            item={action}
            sections={ACTION_DETAILS_SECTIONS}
            getHistoricalData={action => action.historicalPrices[0]}
          />
        </View>
      )}
    </LoadingWrapper>
  );
}
