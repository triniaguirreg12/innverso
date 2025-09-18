import AdaIcon from '@/assets/svg/crypto/ada.svg';
import AvaxIcon from '@/assets/svg/crypto/avax.svg';
import BnbIcon from '@/assets/svg/crypto/bnb.svg';
import BtcIcon from '@/assets/svg/crypto/btc.svg';
import DogeIcon from '@/assets/svg/crypto/doge.svg';
import EthIcon from '@/assets/svg/crypto/eth.svg';
import ShibIcon from '@/assets/svg/crypto/shib.svg';
import SolIcon from '@/assets/svg/crypto/sol.svg';
import TrxIcon from '@/assets/svg/crypto/trx.svg';
import UsdcIcon from '@/assets/svg/crypto/usdc.svg';
import UsdtIcon from '@/assets/svg/crypto/usdt.svg';
import XrpIcon from '@/assets/svg/crypto/xrp.svg';

import { CryptoAction } from './types';

export enum TimePeriodType {
  LAST_DAY = 'lastDay',
  LAST_3_DAYS = 'last3Days',
  LAST_WEEK = 'lastWeek',
  LAST_MONTH = 'lastMonth',
  LAST_6_MONTHS = 'last6Months',
  LAST_YEAR = 'lastYear'
}

export const TIME_PERIODS = [
  { id: '24H', label: '24H', type: TimePeriodType.LAST_DAY },
  { id: '3D', label: '3D', type: TimePeriodType.LAST_3_DAYS },
  { id: '1W', label: '1W', type: TimePeriodType.LAST_WEEK },
  { id: '1M', label: '1M', type: TimePeriodType.LAST_MONTH },
  { id: '6M', label: '6M', type: TimePeriodType.LAST_6_MONTHS },
  { id: '1Y', label: '1Y', type: TimePeriodType.LAST_YEAR }
];

const STARTING_TIMESTAMP = 1715328000;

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

const createRandomHistoricalPrices = (lastPrice: number) =>
  Object.values(TimePeriodType).map(type => {
    const length = getLengthByType(type);
    const values = Array.from({ length }).map((_, index) => ({
      timestamp: STARTING_TIMESTAMP + index * getIntervalByType(type),
      price: index === length - 1 ? lastPrice : Math.random() * lastPrice * 2
    }));
    return {
      type: type as string,
      maxPrice: Math.max(...values.map(value => value.price)),
      minPrice: Math.min(...values.map(value => value.price)),
      volumeInPeriod: Number((Math.random() * 100).toFixed(0)),
      openPrice: values[0].price,
      closePrice: values[values.length - 1].price,
      values
    };
  });

export const CRYPTO_ACTIONS: CryptoAction[] = [
  {
    id: '1',
    symbol: 'BTC',
    name: 'Bitcoin',
    lastPrice: 43250.5,
    lastYieldPercentage: 2.5,
    historicalPrices: createRandomHistoricalPrices(43250.5),
    icon: BtcIcon
  },
  {
    id: '2',
    symbol: 'ETH',
    name: 'Ethereum',
    lastPrice: 2650.75,
    lastYieldPercentage: -1.2,
    historicalPrices: createRandomHistoricalPrices(2650.75),
    icon: EthIcon
  },
  {
    id: '3',
    symbol: 'BNB',
    name: 'Binance Coin',
    lastPrice: 315.2,
    lastYieldPercentage: 3.8,
    historicalPrices: createRandomHistoricalPrices(315.2),
    icon: BnbIcon
  },
  {
    id: '4',
    symbol: 'SOL',
    name: 'Solana',
    lastPrice: 98.45,
    lastYieldPercentage: 5.2,
    historicalPrices: createRandomHistoricalPrices(98.45),
    icon: SolIcon
  },
  {
    id: '5',
    symbol: 'ADA',
    name: 'Cardano',
    lastPrice: 0.485,
    lastYieldPercentage: -0.8,
    historicalPrices: createRandomHistoricalPrices(0.485),
    icon: AdaIcon
  },
  {
    id: '6',
    symbol: 'AVAX',
    name: 'Avalanche',
    lastPrice: 25.3,
    lastYieldPercentage: 4.1,
    historicalPrices: createRandomHistoricalPrices(25.3),
    icon: AvaxIcon
  },
  {
    id: '7',
    symbol: 'DOGE',
    name: 'Dogecoin',
    lastPrice: 0.082,
    lastYieldPercentage: 1.5,
    historicalPrices: createRandomHistoricalPrices(0.082),
    icon: DogeIcon
  },
  {
    id: '8',
    symbol: 'SHIB',
    name: 'Shiba Inu',
    lastPrice: 0.0000085,
    lastYieldPercentage: -2.3,
    historicalPrices: createRandomHistoricalPrices(0.0000085),
    icon: ShibIcon
  },
  {
    id: '9',
    symbol: 'TRX',
    name: 'TRON',
    lastPrice: 0.105,
    lastYieldPercentage: 0.9,
    historicalPrices: createRandomHistoricalPrices(0.105),
    icon: TrxIcon
  },
  {
    id: '10',
    symbol: 'USDC',
    name: 'USD Coin',
    lastPrice: 1.0,
    lastYieldPercentage: 0.01,
    historicalPrices: createRandomHistoricalPrices(1.0),
    icon: UsdcIcon
  },
  {
    id: '11',
    symbol: 'USDT',
    name: 'Tether',
    lastPrice: 1.0,
    lastYieldPercentage: 0.02,
    historicalPrices: createRandomHistoricalPrices(1.0),
    icon: UsdtIcon
  },
  {
    id: '12',
    symbol: 'XRP',
    name: 'XRP',
    lastPrice: 0.62,
    lastYieldPercentage: 2.1,
    historicalPrices: createRandomHistoricalPrices(0.62),
    icon: XrpIcon
  }
];
