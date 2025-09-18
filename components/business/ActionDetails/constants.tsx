import AmazonIcon from '@/assets/svg/equities/amazon.svg';
import AppleIcon from '@/assets/svg/equities/apple.svg';
import CiscoIcon from '@/assets/svg/equities/cisco.svg';
import CocaColaIcon from '@/assets/svg/equities/coca-cola.svg';
import DisneyIcon from '@/assets/svg/equities/disney.svg';
import JPMorganIcon from '@/assets/svg/equities/jpmorgan.svg';
import McDonaldsIcon from '@/assets/svg/equities/mcdonalds.svg';
import MicrosoftIcon from '@/assets/svg/equities/microsoft.svg';
import NikeIcon from '@/assets/svg/equities/nike.svg';
import NvidiaIcon from '@/assets/svg/equities/nvidia.svg';
import TeslaIcon from '@/assets/svg/equities/tesla.svg';
import { Action } from '@/lib/types/actions';

import { createAction } from './utils';

export enum TimePeriodType {
  LAST_DAY = 'lastDay',
  LAST_3_DAYS = 'last3Days',
  LAST_WEEK = 'lastWeek',
  LAST_MONTH = 'lastMonth',
  LAST_6_MONTHS = 'last6Months',
  LAST_YEAR = 'lastYear'
}

export const TIME_PERIODS = [
  { id: '24H', label: '24H', type: TimePeriodType.LAST_DAY },
  { id: '3D', label: '3D', type: TimePeriodType.LAST_3_DAYS },
  { id: '1W', label: '1W', type: TimePeriodType.LAST_WEEK },
  { id: '1M', label: '1M', type: TimePeriodType.LAST_MONTH },
  { id: '6M', label: '6M', type: TimePeriodType.LAST_6_MONTHS },
  { id: '1Y', label: '1Y', type: TimePeriodType.LAST_YEAR }
];

export const STARTING_TIMESTAMP = 1715328000;

export const ACTIONS: Action[] = [
  createAction(238.15, {
    id: '1',
    ticker: 'AAPL',
    name: 'Apple Inc.',
    section: 'Technology',
    subSection: 'Consumer Electronics',
    lastPrice: 238.15,
    lastYieldPercentage: 20.2,
    icon: AppleIcon,
    activity: 'Tecnología',
    marketCap: 3.53
  }),
  createAction(509.04, {
    id: '2',
    ticker: 'MSFT',
    name: 'Microsoft Corp.',
    section: 'Technology',
    subSection: 'Software',
    lastPrice: 509.04,
    lastYieldPercentage: 5.2,
    icon: MicrosoftIcon,
    activity: 'Tecnología',
    marketCap: 3.78
  }),
  createAction(421.62, {
    id: '3',
    ticker: 'TSLA',
    name: 'Tesla inc.',
    section: 'Technology',
    subSection: 'Automotive',
    lastPrice: 421.62,
    lastYieldPercentage: 10.2,
    icon: TeslaIcon,
    activity: 'Consumo Cíclico',
    marketCap: 1.4
  })
];

export const FULL_ACTIONS: Action[] = [
  ...ACTIONS,
  createAction(176.18, {
    id: '4',
    ticker: 'NVDA',
    name: 'NVIDIA',
    section: 'Technology',
    subSection: 'Semiconductors',
    lastPrice: 176.18,
    lastYieldPercentage: 3.48,
    icon: NvidiaIcon,
    activity: 'Tecnología',
    marketCap: 1.6
  }),
  createAction(114.92, {
    id: '5',
    ticker: 'DIS',
    name: 'Walt Disney',
    section: 'Entertainment',
    subSection: 'Media',
    lastPrice: 114.92,
    lastYieldPercentage: -0.98,
    icon: DisneyIcon,
    activity: 'Entretenimiento',
    marketCap: 1.4
  }),
  createAction(310.44, {
    id: '6',
    ticker: 'JPM',
    name: 'JPMorgan',
    section: 'Finance',
    subSection: 'Banking',
    lastPrice: 310.44,
    lastYieldPercentage: 1.2,
    icon: JPMorganIcon,
    activity: 'Finanzas',
    marketCap: 1.5
  }),
  createAction(54.32, {
    id: '7',
    ticker: 'CSCO',
    name: 'Cisco Systems',
    section: 'Technology',
    subSection: 'Networking',
    lastPrice: 54.32,
    lastYieldPercentage: 0.5,
    icon: CiscoIcon,
    activity: 'Tecnología',
    marketCap: 1.7
  }),
  createAction(232.5, {
    id: '8',
    ticker: 'AMZN',
    name: 'Amazon',
    section: 'Technology',
    subSection: 'Internet',
    lastPrice: 232.5,
    lastYieldPercentage: -0.98,
    icon: AmazonIcon,
    activity: 'Tecnología',
    marketCap: 1.4
  }),
  createAction(66.64, {
    id: '9',
    ticker: 'KO',
    name: 'Coca-Cola',
    section: 'Consumo Cíclico',
    subSection: 'Bebidas',
    lastPrice: 66.64,
    lastYieldPercentage: -0.98,
    icon: CocaColaIcon,
    activity: 'Consumo Cíclico',
    marketCap: 1.4
  }),
  createAction(310.44, {
    id: '10',
    ticker: 'MCD',
    name: 'McDonalds',
    section: 'Consumo Cíclico',
    subSection: 'Restaurantes',
    lastPrice: 310.44,
    lastYieldPercentage: 1.2,
    icon: McDonaldsIcon,
    activity: 'Consumo Cíclico',
    marketCap: 1.5
  }),
  createAction(54.32, {
    id: '11',
    ticker: 'NKE',
    name: 'Nike',
    section: 'Consumo Cíclico',
    subSection: 'Calzado',
    lastPrice: 54.32,
    lastYieldPercentage: 0.5,
    icon: NikeIcon,
    activity: 'Consumo Cíclico',
    marketCap: 1.7
  })
];
