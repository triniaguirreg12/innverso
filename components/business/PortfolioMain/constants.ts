import { PortfolioInfoTab } from './components/PortfolioTabs/components/PortfolioTab';

export enum PropertyStatus {
  HOLDING = 'holding',
  FINANCED = 'financed'
}

export type RealEstateData = {
  id: number;
  name: string;
  fractions: number;
  expectedReturn: number;
  totalInvested: number;
  status: PropertyStatus;
  className?: string;
};

export type ActionsData = {
  id: number;
  name: string;
  quantity: number;
  yieldPercentage: number;
  yieldValue: number;
  totalInvested: number;
  className?: string;
};

export type PortfolioData =
  | {
      type: PortfolioInfoTab.REAL_ESTATE;
      percentageYielded: number;
      data: RealEstateData[];
    }
  | {
      type: PortfolioInfoTab.ACTIONS;
      percentageYielded: number;
      data: ActionsData[];
    };

export const PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA: PortfolioData = {
  type: PortfolioInfoTab.REAL_ESTATE,
  percentageYielded: 10,
  data: [
    {
      id: 1,
      name: 'Los Angeles Skyline',
      fractions: 4,
      expectedReturn: 10,
      totalInvested: 100000,
      status: PropertyStatus.HOLDING,
      className: 'bg-pie-chart-color-1'
    },
    {
      id: 2,
      name: 'SF Tower 123',
      fractions: 2,
      expectedReturn: 15.2,
      totalInvested: 150000,
      status: PropertyStatus.FINANCED,
      className: 'bg-pie-chart-color-2'
    },
    {
      id: 4,
      name: 'SF Tower 123',
      fractions: 5,
      expectedReturn: 18.5,
      totalInvested: 250000,
      status: PropertyStatus.HOLDING,
      className: 'bg-pie-chart-color-4'
    },
    {
      id: 3,
      name: 'NY Skyline',
      fractions: 3,
      expectedReturn: 12.3,
      totalInvested: 200000,
      status: PropertyStatus.HOLDING,
      className: 'bg-pie-chart-color-3'
    }
  ]
};

// Mock data for Acciones (Stocks) portfolio
export const PORTFOLIO_ACCIONES_MOCKED_PIE_CHART_DATA = {
  type: PortfolioInfoTab.ACTIONS,
  percentageYielded: -5,
  data: [
    {
      id: 1,
      name: 'Apple Inc.',
      quantity: 10,
      yieldPercentage: 8.5,
      yieldValue: 50000,
      totalInvested: 50000,
      className: 'bg-pie-chart-color-1'
    },
    {
      id: 2,
      name: 'Microsoft Corp.',
      quantity: 5,
      yieldPercentage: 12.3,
      yieldValue: 75000,
      totalInvested: 75000,
      className: 'bg-pie-chart-color-2'
    },
    {
      id: 3,
      name: 'Tesla Inc.',
      quantity: 8,
      yieldPercentage: 15.7,
      yieldValue: 40000,
      totalInvested: 40000,
      className: 'bg-pie-chart-color-3'
    }
  ]
};

export const PIE_CHART_COLORS = ['#646464', '#414141', '#343434', '#7B7B7B', '#E9E9E9', '#D7D7D7'];
