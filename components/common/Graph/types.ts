export type HistoricalDataValue = {
  timestamp: number;
  price: number;
};

export type HistoricalData = {
  type: string;
  maxPrice: number;
  minPrice: number;
  volumeInPeriod: number;
  openPrice: number;
  closePrice: number;
  values: HistoricalDataValue[];
};
