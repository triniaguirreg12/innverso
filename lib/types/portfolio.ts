export interface GetPortfolioResponse {
  stocks: {
    investedAssets: Stock[];
    totalInvested: number;
    yieldPercentage: number;
    totalValue: number;
  };
}

export interface Stock {
  contractId: number;
  id: number;
  name: string;
  ticker: string;
  quantity: number;
  totalInvested: number;
  totalYield: number;
  yieldPercentage: number;
  percentageOfTotalValue: number;
  totalValuePerInvestment: number;
  className: string;
}
