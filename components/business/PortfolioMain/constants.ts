export enum PropertyStatus {
  HOLDING = 'holding',
  FINANCED = 'financed'
}

export const PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA = [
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
];

export const PIE_CHART_COLORS = ['#646464', '#414141', '#343434', '#7B7B7B', '#E9E9E9', '#D7D7D7'];
