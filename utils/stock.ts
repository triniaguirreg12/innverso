import { ActionsData, StockMarketData } from '@/components/business/PortfolioMain/constants';
import { StockDetails, StockItemPropsData } from '@/lib/types/stocks';
import { TFunction } from 'i18next';

const STOCK_DETAILS: StockDetails[] = [
  {
    key: 'title',
    translationKey: 'companyDetails',
    getParams: data =>
      data.companyName && data.stockName ? { companyName: data.companyName, stockName: data.stockName } : null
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
      displayName: `${stock.companyName} \n(${stock.stockName})`,
      lastPrice: stock.lastPrice,
      intradayVariation: stock.intradayVariation,
      marketCap: stock.marketCap
    };
  });
}
