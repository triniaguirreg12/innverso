import Hourglass from '@/assets/svg/hourglass.svg';
import Tick from '@/assets/svg/tick.svg';
import UpAndDownSorting from '@/assets/svg/up-and-down-sorting.svg';
import { ColumnDef } from '@/components/common/Table/types';
import { dSize } from '@/constants/dimensions';
import cn from 'classnames';
import { TFunction } from 'i18next';
import { Text, View } from 'react-native';

import { PortfolioInfoTab } from './components/PortfolioTabs/components/PortfolioTab';
import { ActionsData, PropertyStatus, RealEstateData } from './constants';

const CURRENCY_FORMATTER = new Intl.NumberFormat('en-US', {
  currency: 'USD',
  style: 'currency'
});

const PERCENTAGE_FORMATTER = new Intl.NumberFormat('en-US', {
  style: 'percent',
  minimumFractionDigits: 2
});

export const formatPercentageValue = (value: number) => {
  return PERCENTAGE_FORMATTER.format(value / 100);
};

export const formatUsdValue = (value: number, digits: number = 2) => {
  if (digits !== 2) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    }).format(value);
  }

  return CURRENCY_FORMATTER.format(value);
};

const getStatusIcon = (status: PropertyStatus) => {
  switch (status) {
    case PropertyStatus.HOLDING:
      return <Hourglass width={dSize} height={dSize} />;
    case PropertyStatus.FINANCED:
      return <Tick width={dSize} height={dSize} />;
  }
};

export const getColumns = (
  activeTab: PortfolioInfoTab,
  tPortfolio: TFunction
): ColumnDef<RealEstateData | ActionsData>[] => {
  const headerClassName = 'text-sm font-medium';
  return activeTab === PortfolioInfoTab.ACTIONS
    ? [
        {
          accessorKey: 'name',
          header: () => <Text className={cn('text-start', headerClassName)}>{tPortfolio('asset')}</Text>,
          columnClassName: 'items-start justify-center'
        },
        {
          accessorKey: 'quantity',
          header: tPortfolio('quantity')
        },
        {
          accessorKey: 'yieldPercentage',
          header: tPortfolio('yieldPercentage'),
          cell: (row: RealEstateData | ActionsData, cellClassName: string) => (
            <Text className={cellClassName}>
              {formatPercentageValue((row as ActionsData).yieldPercentage)}
            </Text>
          )
        },
        {
          accessorKey: 'yieldValue',
          header: tPortfolio('yieldValue'),
          cell: (row: RealEstateData | ActionsData, cellClassName: string) => (
            <Text className={cellClassName}>{formatUsdValue((row as ActionsData).yieldValue, 0)}</Text>
          )
        }
      ]
    : [
        {
          accessorKey: 'name',
          header: () => (
            <Text className={cn('text-start', headerClassName)}>{tPortfolio('realEstateName')}</Text>
          ),
          columnClassName: 'items-start justify-center'
        },
        {
          accessorKey: 'fractions',
          header: tPortfolio('quantity')
        },
        {
          accessorKey: 'expectedReturn',
          header: tPortfolio('expectedReturn')
        },
        {
          accessorKey: 'status',
          header: () => (
            <View className="flex-row items-center gap-2">
              <Text className={cn('text-center', headerClassName)}>{tPortfolio('status')}</Text>
              <UpAndDownSorting />
            </View>
          ),
          cell: (row: RealEstateData | ActionsData) => (
            <View className="flex-row items-center justify-center gap-2">
              <View className="h-4 w-4 justify-center">{getStatusIcon((row as RealEstateData).status)}</View>
              <Text className={cn('text-center', headerClassName)}>
                {tPortfolio(`${(row as RealEstateData).status}Title`)}
              </Text>
            </View>
          )
        }
      ];
};
