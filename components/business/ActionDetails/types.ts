export type Action = {
  id: string;
  ticker: string;
  name: string;
  lastPrice: number;
  lastYieldPercentage: number;
  section: string;
  subSection: string;
  historicalPrices: {
    type: string;
    maxPrice: number;
    minPrice: number;
    volumeInPeriod: number;
    openPrice: number;
    closePrice: number;
    values: {
      timestamp: number;
      price: number;
    }[];
  }[];
};
