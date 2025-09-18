import Hourglass from '@/assets/svg/hourglass.svg';
import Tick from '@/assets/svg/tick.svg';
import UpAndDownSorting from '@/assets/svg/up-and-down-sorting.svg';
import ProfitTag from '@/components/common/ProfitTag';
import { ColumnDef } from '@/components/common/Table/types';
import { ComponentColors } from '@/constants/Colors';
import { dSize } from '@/constants/dimensions';
import {
  ActionsData,
  CryptoMarketData,
  PropertyStatus,
  RealEstateData,
  StockMarketData
} from '@/lib/types/market';
import { formatPercentageValue, formatUsdValue } from '@/utils/format';
import cn from 'classnames';
import { TFunction } from 'i18next';
import { Text, View } from 'react-native';

import { PortfolioInfoTab } from './components/PortfolioTabs/components/PortfolioTab';

const getStatusIcon = (status: PropertyStatus) => {
  switch (status) {
    case PropertyStatus.HOLDING:
      return <Hourglass width={dSize} height={dSize} stroke={ComponentColors.yellow['500']} />;
    case PropertyStatus.FINANCED:
      return <Tick width={dSize} height={dSize} stroke={ComponentColors.green['500']} />;
  }
};

export const getColumns = (
  activeTab: PortfolioInfoTab,
  tPortfolio: TFunction
): ColumnDef<RealEstateData | ActionsData>[] => {
  const headerClassName = 'text-md font-medium text-white';
  return activeTab === PortfolioInfoTab.ACTIONS
    ? [
        {
          accessorKey: 'name',
          header: () => (
            <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('asset')}</Text>
          ),
          columnClassName: 'items-start justify-center'
        },
        {
          accessorKey: 'quantity',
          header: () => (
            <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('quantity')}</Text>
          )
        },
        {
          accessorKey: 'yieldValue',
          header: () => (
            <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('yieldValue')}</Text>
          ),
          cell: (row: RealEstateData | ActionsData, cellClassName: string) => (
            <Text className={cellClassName}>{formatUsdValue((row as ActionsData).yieldValue, 0)}</Text>
          )
        },
        {
          accessorKey: 'yieldPercentage',
          header: () => (
            <Text className={cn(headerClassName, 'text-center text-xl')}>
              {tPortfolio('yieldPercentage')}
            </Text>
          ),
          cell: (row: RealEstateData | ActionsData, cellClassName: string) => (
            <Text className={cellClassName}>
              {formatPercentageValue((row as ActionsData).yieldPercentage)}
            </Text>
          ),
          columnClassName: 'items-end justify-center'
        }
      ]
    : [
        {
          accessorKey: 'name',
          header: () => (
            <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('realEstateName')}</Text>
          ),
          columnClassName: 'items-start justify-center'
        },
        {
          accessorKey: 'fractions',
          header: () => (
            <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('quantity')}</Text>
          )
        },
        {
          accessorKey: 'expectedReturn',
          header: () => (
            <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('expectedReturn')}</Text>
          )
        },
        {
          accessorKey: 'status',
          header: () => (
            <View className="flex-row items-center gap-2">
              <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('status')}</Text>
              <UpAndDownSorting stroke={ComponentColors.white} />
            </View>
          ),
          cell: (row: RealEstateData | ActionsData) => {
            const status = (row as RealEstateData).status;
            return (
              <View className="flex-row items-center justify-end gap-2">
                <View className="h-4 w-4 justify-center">{getStatusIcon(status)}</View>
                <Text
                  className={cn('text-md text-center', {
                    'text-green-500': status === PropertyStatus.FINANCED,
                    'text-yellow-500': status === PropertyStatus.HOLDING
                  })}
                >
                  {tPortfolio(`${status}Title`)}
                </Text>
              </View>
            );
          },
          columnClassName: 'items-end justify-center'
        }
      ];
};

export const getColumnsForMarketEquities = (tPortfolio: TFunction): ColumnDef<StockMarketData>[] => {
  const headerClassName = 'text-md font-medium text-primary-50';
  return [
    {
      accessorKey: 'displayName',
      header: () => (
        <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('symbol')}</Text>
      ),
      columnClassName: 'items-start justify-center'
    },
    {
      accessorKey: 'lastPrice',
      header: () => (
        <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('usdPrice')}</Text>
      ),
      cell: (row: StockMarketData, cellClassName: string) => (
        <Text className={cellClassName}>{formatUsdValue(row.lastPrice, 2)}</Text>
      )
    },
    {
      accessorKey: 'intradayVariation',
      header: () => (
        <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('variation')}</Text>
      ),
      cell: (row: StockMarketData) => <ProfitTag profit={row.intradayVariation} outlined />
    },
    {
      accessorKey: 'marketCap',
      header: () => (
        <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('marketCapTitle')}</Text>
      ),
      cell: (row: StockMarketData, cellClassName: string) => (
        <Text className={cellClassName}>
          {tPortfolio('marketCap', { marketCap: row.marketCap.toLocaleString() })}
        </Text>
      ),
      columnClassName: 'items-end justify-center'
    }
  ];
};

export const getColumnsForMarketCrypto = (tPortfolio: TFunction): ColumnDef<CryptoMarketData>[] => {
  const headerClassName = 'text-md font-medium text-primary-50';
  return [
    {
      accessorKey: 'symbol',
      header: () => (
        <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('symbol')}</Text>
      ),
      columnClassName: 'items-start justify-center'
    },
    {
      accessorKey: 'lastPrice',
      header: () => (
        <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('usdPrice')}</Text>
      ),
      cell: (row: CryptoMarketData, cellClassName: string) => (
        <Text className={cellClassName}>{formatUsdValue(row.lastPrice, 2)}</Text>
      )
    },
    {
      accessorKey: 'intradayVariation',
      header: () => (
        <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('variation')}</Text>
      ),
      cell: (row: CryptoMarketData) => <ProfitTag profit={row.intradayVariation} outlined />
    },
    {
      accessorKey: 'marketCap',
      header: () => (
        <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('marketCapTitle')}</Text>
      ),
      cell: (row: CryptoMarketData, cellClassName: string) => (
        <Text className={cellClassName}>
          {tPortfolio('marketCap', { marketCap: (row.marketCap / 1000000000).toFixed(2) })}
        </Text>
      ),
      columnClassName: 'items-end justify-center'
    }
  ];
};
