import AdaIcon from '@/assets/svg/crypto/ada.svg';
import AvaxIcon from '@/assets/svg/crypto/avax.svg';
import BnbIcon from '@/assets/svg/crypto/bnb.svg';
import BtcIcon from '@/assets/svg/crypto/btc.svg';
import DogeIcon from '@/assets/svg/crypto/doge.svg';
import EthIcon from '@/assets/svg/crypto/eth.svg';
import ShibIcon from '@/assets/svg/crypto/shib.svg';
import SolIcon from '@/assets/svg/crypto/sol.svg';
import TrxIcon from '@/assets/svg/crypto/trx.svg';
import UsdcIcon from '@/assets/svg/crypto/usdc.svg';
import UsdtIcon from '@/assets/svg/crypto/usdt.svg';
import XrpIcon from '@/assets/svg/crypto/xrp.svg';
import { createCrypto } from '@/utils/market';

import { Crypto } from './types';

export const CRYPTO_ACTIONS: Crypto[] = [
  createCrypto(43250.5, {
    id: '1',
    displayName: 'Bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    lastPrice: 43250.5,
    lastYieldPercentage: 2.5,
    icon: BtcIcon,
    marketCap: 850000000000,
    volume24h: 100000000000
  }),
  createCrypto(2650.75, {
    id: '2',
    displayName: 'Ethereum',
    symbol: 'ETH',
    name: 'Ethereum',
    lastPrice: 2650.75,
    lastYieldPercentage: -1.2,
    icon: EthIcon,
    marketCap: 320000000000,
    volume24h: 100000000000
  }),
  createCrypto(315.2, {
    id: '3',
    displayName: 'Binance Coin',
    symbol: 'BNB',
    name: 'Binance Coin',
    lastPrice: 315.2,
    lastYieldPercentage: 3.8,
    icon: BnbIcon,
    marketCap: 320000000000,
    volume24h: 100000000000
  }),
  createCrypto(98.45, {
    id: '4',
    displayName: 'Solana',
    symbol: 'SOL',
    name: 'Solana',
    lastPrice: 98.45,
    lastYieldPercentage: 5.2,
    icon: SolIcon,
    marketCap: 320000000000,
    volume24h: 100000000000
  }),
  createCrypto(0.485, {
    id: '5',
    displayName: 'Cardano',
    symbol: 'ADA',
    name: 'Cardano',
    lastPrice: 0.485,
    lastYieldPercentage: -0.8,
    icon: AdaIcon,
    marketCap: 320000000000,
    volume24h: 100000000000
  }),
  createCrypto(25.3, {
    id: '6',
    displayName: 'Avalanche',
    symbol: 'AVAX',
    name: 'Avalanche',
    lastPrice: 25.3,
    lastYieldPercentage: 4.1,
    icon: AvaxIcon,
    marketCap: 320000000000,
    volume24h: 100000000000
  }),
  createCrypto(0.082, {
    id: '7',
    displayName: 'Dogecoin',
    symbol: 'DOGE',
    name: 'Dogecoin',
    lastPrice: 0.082,
    lastYieldPercentage: 1.5,
    icon: DogeIcon,
    marketCap: 320000000000,
    volume24h: 100000000000
  }),
  createCrypto(2650.75, {
    id: '2',
    displayName: 'Ethereum',
    symbol: 'ETH',
    name: 'Ethereum',
    lastPrice: 2650.75,
    lastYieldPercentage: -1.2,
    icon: EthIcon,
    marketCap: 320000000000,
    volume24h: 100000000000
  }),
  createCrypto(315.2, {
    id: '3',
    displayName: 'Binance Coin',
    symbol: 'BNB',
    name: 'Binance Coin',
    lastPrice: 315.2,
    lastYieldPercentage: 3.8,
    icon: BnbIcon,
    marketCap: 320000000000,
    volume24h: 100000000000
  }),
  createCrypto(98.45, {
    id: '4',
    displayName: 'Solana',
    symbol: 'SOL',
    name: 'Solana',
    lastPrice: 98.45,
    lastYieldPercentage: 5.2,
    icon: SolIcon,
    marketCap: 320000000000,
    volume24h: 100000000000
  }),
  createCrypto(0.485, {
    id: '5',
    displayName: 'Cardano',
    symbol: 'ADA',
    name: 'Cardano',
    lastPrice: 0.485,
    lastYieldPercentage: -0.8,
    icon: AdaIcon,
    marketCap: 320000000000,
    volume24h: 100000000000
  }),
  createCrypto(25.3, {
    id: '6',
    displayName: 'Avalanche',
    symbol: 'AVAX',
    name: 'Avalanche',
    lastPrice: 25.3,
    lastYieldPercentage: 4.1,
    icon: AvaxIcon,
    marketCap: 320000000000,
    volume24h: 100000000000
  }),
  createCrypto(0.082, {
    id: '7',
    displayName: 'Dogecoin',
    symbol: 'DOGE',
    name: 'Dogecoin',
    lastPrice: 0.082,
    lastYieldPercentage: 1.5,
    icon: DogeIcon,
    marketCap: 320000000000,
    volume24h: 100000000000
  }),
  createCrypto(0.0000085, {
    id: '8',
    displayName: 'Shiba Inu',
    symbol: 'SHIB',
    name: 'Shiba Inu',
    lastPrice: 0.0000085,
    lastYieldPercentage: -2.3,
    icon: ShibIcon,
    marketCap: 320000000000,
    volume24h: 100000000000
  }),
  createCrypto(0.105, {
    id: '9',
    displayName: 'TRON',
    symbol: 'TRX',
    name: 'TRON',
    lastPrice: 0.105,
    lastYieldPercentage: 0.9,
    icon: TrxIcon,
    marketCap: 320000000000,
    volume24h: 100000000000
  }),
  createCrypto(1.0, {
    id: '10',
    displayName: 'USD Coin',
    symbol: 'USDC',
    name: 'USD Coin',
    lastPrice: 1.0,
    lastYieldPercentage: 0.01,
    icon: UsdcIcon,
    marketCap: 320000000000,
    volume24h: 100000000000
  }),
  createCrypto(1.0, {
    id: '11',
    displayName: 'Tether',
    symbol: 'USDT',
    name: 'Tether',
    lastPrice: 1.0,
    lastYieldPercentage: 0.02,
    icon: UsdtIcon,
    marketCap: 320000000000,
    volume24h: 100000000000
  }),
  createCrypto(0.62, {
    id: '12',
    displayName: 'XRP',
    symbol: 'XRP',
    name: 'XRP',
    lastPrice: 0.62,
    lastYieldPercentage: 2.1,
    icon: XrpIcon,
    marketCap: 320000000000,
    volume24h: 100000000000
  })
];
