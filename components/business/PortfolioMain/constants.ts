import { PortfolioData, PropertyStatus } from '@/lib/types/market';

import { PortfolioInfoTab } from './components/PortfolioTabs/components/PortfolioTab';

export const PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA: PortfolioData = {
  type: PortfolioInfoTab.REAL_ESTATE,
  percentageYielded: 10.3,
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
export const PORTFOLIO_ACCIONES_MOCKED_PIE_CHART_DATA: PortfolioData = {
  type: PortfolioInfoTab.ACTIONS,
  percentageYielded: 12.35,
  data: [
    {
      id: 1,
      name: 'Apple Inc.',
      ticker: 'AAPL',
      quantity: 10,
      yieldValue: 50000,
      yieldPercentage: 8.5,
      totalInvested: 50000,
      className: 'bg-pie-chart-color-1'
    },
    {
      id: 2,
      name: 'Microsoft Corp.',
      ticker: 'MSFT',
      quantity: 5,
      yieldValue: 75000,
      yieldPercentage: 12.3,
      totalInvested: 75000,
      className: 'bg-pie-chart-color-2'
    },
    {
      id: 3,
      name: 'Tesla Inc.',
      ticker: 'TSLA',
      quantity: 8,
      yieldValue: 40000,
      yieldPercentage: 15.7,
      totalInvested: 40000,
      className: 'bg-pie-chart-color-3'
    }
  ]
};

// Mock data for Crypto portfolio
export const PORTFOLIO_CRYPTO_MOCKED_PIE_CHART_DATA: PortfolioData = {
  type: PortfolioInfoTab.CRYPTO,
  percentageYielded: 8.7,
  data: [
    {
      id: 1,
      name: 'Bitcoin',
      symbol: 'BTC',
      quantity: 0.00132,
      yieldValue: 12405.5,
      yieldPercentage: 6.2,
      totalInvested: 12405.5,
      className: 'bg-pie-chart-color-1'
    },
    {
      id: 2,
      name: 'Ethereum',
      symbol: 'ETH',
      quantity: 0.00023,
      yieldValue: 6534.3,
      yieldPercentage: 10.2,
      totalInvested: 6534.3,
      className: 'bg-pie-chart-color-2'
    },
    {
      id: 3,
      name: 'Solana',
      symbol: 'SOL',
      quantity: 0.00413,
      yieldValue: 5301.2,
      yieldPercentage: 3.42,
      totalInvested: 5301.2,
      className: 'bg-pie-chart-color-3'
    }
  ]
};

export const PIE_CHART_COLORS = ['#646464', '#DDBF5E', '#F97066', '#6CE9A6', '#A4BCFD', '#D7D7D7'];
