export type Action = {
  id: string;
  ticker: string;
  name: string;
  lastPrice: number;
  lastYieldPercentage: number;
  historicalPrices: {
    type: string;
    values: {
      timestamp: number;
      price: number;
    }[];
  }[];
};
