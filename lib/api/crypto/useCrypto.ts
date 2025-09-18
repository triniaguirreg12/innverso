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
import { CryptoMarketData } from '@/components/business/PortfolioMain/constants';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

export interface GetCryptoResponse {
  data: CryptoMarketData[];
  pagination: {
    limit: number;
    offset: number;
    total: number;
    previousOffset: number | null;
    nextOffset: number | null;
    totalPages: number;
  };
}

export interface GetCryptoRequestVariables {
  limit?: number;
  offset?: number;
}

const MOCK_CRYPTO: GetCryptoResponse = {
  data: [
    {
      id: '1',
      displayName: 'Bitcoin',
      symbol: 'BTC',
      lastPrice: 43250.5,
      intradayVariation: 2.5,
      marketCap: 850000000000,
      volume24h: 25000000000,
      icon: BtcIcon
    },
    {
      id: '2',
      displayName: 'Ethereum',
      symbol: 'ETH',
      lastPrice: 2650.75,
      intradayVariation: -1.2,
      marketCap: 320000000000,
      volume24h: 15000000000,
      icon: EthIcon
    },
    {
      id: '3',
      displayName: 'Binance Coin',
      symbol: 'BNB',
      lastPrice: 315.2,
      intradayVariation: 3.8,
      marketCap: 48000000000,
      volume24h: 2000000000,
      icon: BnbIcon
    },
    {
      id: '4',
      displayName: 'Solana',
      symbol: 'SOL',
      lastPrice: 98.45,
      intradayVariation: 5.2,
      marketCap: 42000000000,
      volume24h: 1800000000,
      icon: SolIcon
    },
    {
      id: '5',
      displayName: 'Cardano',
      symbol: 'ADA',
      lastPrice: 0.485,
      intradayVariation: -0.8,
      marketCap: 17000000000,
      volume24h: 800000000,
      icon: AdaIcon
    },
    {
      id: '6',
      displayName: 'Avalanche',
      symbol: 'AVAX',
      lastPrice: 25.3,
      intradayVariation: 4.1,
      marketCap: 6000000000,
      volume24h: 500000000,
      icon: AvaxIcon
    },
    {
      id: '7',
      displayName: 'Dogecoin',
      symbol: 'DOGE',
      lastPrice: 0.082,
      intradayVariation: 1.5,
      marketCap: 12000000000,
      volume24h: 600000000,
      icon: DogeIcon
    },
    {
      id: '8',
      displayName: 'Shiba Inu',
      symbol: 'SHIB',
      lastPrice: 0.0000085,
      intradayVariation: -2.3,
      marketCap: 5000000000,
      volume24h: 300000000,
      icon: ShibIcon
    },
    {
      id: '9',
      displayName: 'TRON',
      symbol: 'TRX',
      lastPrice: 0.105,
      intradayVariation: 0.9,
      marketCap: 9500000000,
      volume24h: 400000000,
      icon: TrxIcon
    },
    {
      id: '10',
      displayName: 'USD Coin',
      symbol: 'USDC',
      lastPrice: 1.0,
      intradayVariation: 0.01,
      marketCap: 28000000000,
      volume24h: 5000000000,
      icon: UsdcIcon
    },
    {
      id: '11',
      displayName: 'Tether',
      symbol: 'USDT',
      lastPrice: 1.0,
      intradayVariation: 0.02,
      marketCap: 95000000000,
      volume24h: 25000000000,
      icon: UsdtIcon
    },
    {
      id: '12',
      displayName: 'XRP',
      symbol: 'XRP',
      lastPrice: 0.62,
      intradayVariation: 2.1,
      marketCap: 35000000000,
      volume24h: 1200000000,
      icon: XrpIcon
    }
  ],
  pagination: {
    limit: 12,
    offset: 0,
    total: 12,
    previousOffset: null,
    nextOffset: null,
    totalPages: 1
  }
};

export const useCrypto = createQuery<
  GetCryptoResponse | undefined,
  GetCryptoRequestVariables,
  ApiErrorResponse<GetCryptoResponse>
>({
  queryKey: ['/crypto'],
  fetcher: async () => MOCK_CRYPTO
});
