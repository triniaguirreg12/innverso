import AmazonIcon from '@/assets/svg/equities/amazon.svg';
import AppleIcon from '@/assets/svg/equities/apple.svg';
import GoogleIcon from '@/assets/svg/equities/google.svg';
import MetaIcon from '@/assets/svg/equities/meta.svg';
import MicrosoftIcon from '@/assets/svg/equities/microsoft.svg';
import NetflixIcon from '@/assets/svg/equities/netflix.svg';
import NvidiaIcon from '@/assets/svg/equities/nvidia.svg';
import TeslaIcon from '@/assets/svg/equities/tesla.svg';
import { HistoricalData } from '@/lib/types/actions';
import { InteractiveBrokerPeriod, StockMarketData, TimePeriodType } from '@/lib/types/market';
import {
  GetStocksInfoResponse,
  Period,
  StockDetails,
  StockItemPropsData,
  StocksObtainerContract
} from '@/lib/types/stocks';
import { TFunction } from 'i18next';
import { FC } from 'react';
import { SvgProps } from 'react-native-svg';

const STOCK_ICONS: Record<string, FC<SvgProps>> = {
  AAPL: AppleIcon,
  AMZN: AmazonIcon,
  CSCO: TeslaIcon,
  GOOG: GoogleIcon,
  META: MetaIcon,
  MSFT: MicrosoftIcon,
  NFLX: NetflixIcon,
  NVDA: NvidiaIcon,
  TSLA: TeslaIcon
};

const STOCK_DETAILS: StockDetails[] = [
  {
    key: 'title',
    translationKey: 'companyDetails',
    getParams: data => (data.name && data.ticker ? { companyName: data.name, stockName: data.ticker } : null)
  },
  {
    key: 'marketCap',
    translationKey: 'marketCap',
    getParams: data => (data.marketCap ? { marketCap: data.marketCap } : null)
  },
  {
    key: 'lastPrice',
    translationKey: 'lastPrice',
    getParams: data => (data.lastPrice ? { lastPrice: data.lastPrice } : null)
  }
];

export function getStockDetails(data: StockItemPropsData, tMarket: TFunction): string[] {
  return STOCK_DETAILS.flatMap(({ translationKey, getParams }) => {
    const params = getParams(data);
    return params ? [tMarket(translationKey, params) as string] : [];
  });
}

export function transformStocksToActionsData(stocks: StockItemPropsData[]): StockMarketData[] {
  return stocks.map(stock => {
    return {
      id: stock.id,
      displayName: `${stock.name} \n(${stock.ticker})`,
      lastPrice: stock.lastPrice,
      intradayVariation: stock.intradayVariation,
      marketCap: stock.marketCap,
      historicalPrices: stock.historicalPrices
    };
  });
}

function transformPeriodToHistoricalData(periodKey: InteractiveBrokerPeriod, period: Period): HistoricalData {
  return {
    type: mapIbPeriodToKey(periodKey),
    maxPrice: period.highestPriceInPeriod,
    minPrice: period.lowestPriceInPeriod,
    volumeInPeriod: period.volumeInPeriod,
    openPrice: period.openingPriceOfPeriod,
    closePrice: period.closingPriceInPeriod,
    values: period.graph.map(candle => ({
      timestamp: Math.floor(new Date(candle.timestamp).getTime() / 1000),
      price: candle.closingPrice
    }))
  };
}

function mapIbPeriodToKey(period: InteractiveBrokerPeriod): string {
  switch (period) {
    case InteractiveBrokerPeriod.LAST_DAY:
      return TimePeriodType.LAST_DAY;
    case InteractiveBrokerPeriod.LAST_3_DAYS:
      return TimePeriodType.LAST_3_DAYS;
    case InteractiveBrokerPeriod.LAST_WEEK:
      return TimePeriodType.LAST_WEEK;
    case InteractiveBrokerPeriod.LAST_MONTH:
      return TimePeriodType.LAST_MONTH;
    case InteractiveBrokerPeriod.LAST_6_MONTHS:
      return TimePeriodType.LAST_6_MONTHS;
    case InteractiveBrokerPeriod.LAST_YEAR:
      return TimePeriodType.LAST_YEAR;
  }
  return TimePeriodType.LAST_DAY;
}

function getStockIcon(ticker: string): FC<SvgProps> {
  return STOCK_ICONS[ticker] || AppleIcon; //TO-DO Set default until we have all the icons from Backend
}

function transformStockObtainerToStockItem(stock: StocksObtainerContract) {
  const historicalPrices: HistoricalData[] = Object.entries(stock.history.periods).map(([key, period]) =>
    transformPeriodToHistoricalData(key as InteractiveBrokerPeriod, period)
  );

  return {
    id: stock.conId,
    ticker: stock.ticker,
    name: stock.name,
    lastPrice: stock.lastPrice,
    lastYieldPercentage: stock.changePercentageSinceClosing,
    section: stock.section,
    subSection: stock.sectionGroup,
    historicalPrices,
    icon: getStockIcon(stock.ticker),
    activity: stock.section,
    marketCap: 0, // TODO: Backend should provide marketCap field
    intradayVariation: stock.changePercentageSinceClosing
  };
}

export function transformBackendStocksResponse(response: GetStocksInfoResponse) {
  return response.stocks.map(transformStockObtainerToStockItem);
}
