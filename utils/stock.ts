import { StockMarketData } from '@/lib/types/market';
import { StockDetails, StockItemPropsData } from '@/lib/types/stocks';
import { TFunction } from 'i18next';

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
