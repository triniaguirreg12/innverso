import { InformationLineProps } from '@/lib/types/common';
import { TimePeriodType } from '@/lib/types/market';
import { TFunction } from 'i18next';
import { SvgProps } from 'react-native-svg';

export interface StockTransactionData {
  id: string;
  name: string;
  ticker: string;
  lastPrice: number;
  totalValue: number;
  quantity: number;
  transactionFee: number;
  total: number;
}

export interface StockInformationLineConfig {
  label: string;
  value: string;
  valueColor: string;
  getParams: (data: StockTransactionData) => Record<string, string | number> | null;
}

export function getStockInformationLines(
  id: string,
  name: string,
  ticker: string,
  lastPrice: number,
  tMarket: TFunction,
  informationLines: StockInformationLineConfig[],
  totalValue: number,
  quantity?: number,
  transactionFee?: number,
  total?: number
): InformationLineProps[] {
  return informationLines.map(({ label, value, valueColor, getParams }) => {
    const fullData: StockTransactionData = {
      id,
      name,
      ticker,
      lastPrice,
      totalValue,
      quantity: quantity || 0,
      transactionFee: transactionFee || 0,
      total: total || 0
    };

    const params = getParams(fullData);
    return {
      label: tMarket(label) as string,
      value: tMarket(value, params || {}) as string,
      valueColor
    };
  });
}

export const getPercentageAndDifferencePerValue = (
  initialValue: number,
  finalValue: number
): { percentage: number; difference: number } => {
  const percentage = ((finalValue - initialValue) / initialValue) * 100;
  const difference = finalValue - initialValue;
  return { percentage, difference };
};

const getLengthByType = (type: TimePeriodType) => {
  switch (type) {
    case TimePeriodType.LAST_DAY:
      return 24;
    case TimePeriodType.LAST_3_DAYS:
      return 24 * 3;
    case TimePeriodType.LAST_WEEK:
      return 24 * 7;
    case TimePeriodType.LAST_MONTH:
      return 30;
    case TimePeriodType.LAST_6_MONTHS:
      return 30 * 6;
    case TimePeriodType.LAST_YEAR:
      return 12;
  }
};

const getIntervalByType = (type: TimePeriodType) => {
  switch (type) {
    case TimePeriodType.LAST_DAY:
    case TimePeriodType.LAST_3_DAYS:
      return 3600;
    case TimePeriodType.LAST_WEEK:
      return 3600 * 3;
    case TimePeriodType.LAST_MONTH:
      return 3600 * 24;
    case TimePeriodType.LAST_6_MONTHS:
      return 3600 * 24;
    case TimePeriodType.LAST_YEAR:
      return 3600 * 24 * 30;
  }
};

export const STARTING_TIMESTAMP = 1715328000;

const createRandomHistoricalPrices = (lastPrice: number) =>
  Object.values(TimePeriodType).map(type => {
    const length = getLengthByType(type);
    const values = Array.from({ length }).map((_, index) => ({
      timestamp: STARTING_TIMESTAMP + index * getIntervalByType(type),
      price: index === length - 1 ? lastPrice : lastPrice * (0.8 + Math.random() * 0.4)
    }));
    return {
      type: type as string,
      maxPrice: Math.max(...values.map(value => value.price)),
      minPrice: Math.min(...values.map(value => value.price)),
      volumeInPeriod: Number((lastPrice * 0.1 + Math.random() * lastPrice * 0.8).toFixed(0)),
      openPrice: values[0].price,
      closePrice: values[values.length - 1].price,
      values
    };
  });

export const createAction = (
  lastPrice: number,
  action: {
    id: string;
    ticker: string;
    name: string;
    lastPrice: number;
    lastYieldPercentage: number;
    section: string;
    subSection: string;
    icon: React.FC<SvgProps>;
    activity: string;
    marketCap: number;
  }
) => {
  const historicalPrices = createRandomHistoricalPrices(lastPrice);
  const lastDayHistoricalPrices = historicalPrices.find(price => price.type === TimePeriodType.LAST_DAY);
  const { percentage } = getPercentageAndDifferencePerValue(
    lastDayHistoricalPrices?.openPrice || 0,
    lastDayHistoricalPrices?.closePrice || 0
  );
  return {
    ...action,
    historicalPrices,
    intradayVariation: percentage
  };
};

export const createCrypto = (
  lastPrice: number,
  crypto: {
    id: string;
    displayName: string;
    symbol: string;
    name: string;
    lastPrice: number;
    lastYieldPercentage: number;
    icon: React.FC<SvgProps>;
    marketCap: number;
    volume24h: number;
  }
) => {
  const historicalPrices = createRandomHistoricalPrices(lastPrice);
  const lastDayHistoricalPrices = historicalPrices.find(price => price.type === TimePeriodType.LAST_DAY);
  const { percentage } = getPercentageAndDifferencePerValue(
    lastDayHistoricalPrices?.openPrice || 0,
    lastDayHistoricalPrices?.closePrice || 0
  );
  return {
    ...crypto,
    historicalPrices,
    intradayVariation: percentage
  };
};
