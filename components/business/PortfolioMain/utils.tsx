import Hourglass from '@/assets/svg/hourglass.svg';
import Tick from '@/assets/svg/tick.svg';
import UpAndDownSorting from '@/assets/svg/up-and-down-sorting.svg';
import ProfitTag from '@/components/common/ProfitTag/ProfitTag';
import { ColumnDef } from '@/components/common/Table/types';
import { ComponentColors } from '@/constants/Colors';
import { dSize } from '@/constants/dimensions';
import { ActionsData, CryptoData, PortfolioData, PropertyStatus, RealEstateData } from '@/lib/types/market';
import { GetPortfolioResponse } from '@/lib/types/portfolio';
import { formatPercentageValue, formatUsdValue } from '@/utils/format';
import cn from 'classnames';
import { TFunction } from 'i18next';
import { Text, View } from 'react-native';

import { PortfolioInfoTab } from './components/PortfolioTabs/components/PortfolioTab';
import { PIE_CHART_COLORS } from './constants';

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
): ColumnDef<RealEstateData | ActionsData | CryptoData>[] => {
  const headerClassName = 'text-md font-medium text-white';

  if (activeTab === PortfolioInfoTab.REAL_ESTATE) {
    return getRealEstateColumns(headerClassName, tPortfolio);
  }

  if (activeTab === PortfolioInfoTab.CRYPTO) {
    return getCryptoColumns(headerClassName, tPortfolio);
  }

  return getActionsColumns(headerClassName, tPortfolio);
};

const getActionsColumns = (
  headerClassName: string,
  tPortfolio: TFunction
): ColumnDef<ActionsData | RealEstateData | CryptoData>[] => {
  return [
    {
      accessorKey: 'ticker',
      header: () => <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('asset')}</Text>,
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
      cell: (row: RealEstateData | ActionsData | CryptoData, cellClassName: string) => (
        <Text className={cellClassName}>{formatUsdValue((row as ActionsData).yieldValue, 2)}</Text>
      )
    },
    {
      accessorKey: 'yieldPercentage',
      header: () => (
        <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('yieldPercentage')}</Text>
      ),
      cell: (row: RealEstateData | ActionsData | CryptoData) => (
        <ProfitTag outlined profit={(row as ActionsData).yieldPercentage} />
      ),
      columnClassName: 'items-end justify-center'
    }
  ];
};

const getRealEstateColumns = (
  headerClassName: string,
  tPortfolio: TFunction
): ColumnDef<ActionsData | RealEstateData | CryptoData>[] => {
  return [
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
      cell: (row: RealEstateData | ActionsData | CryptoData) => {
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

const getCryptoColumns = (
  headerClassName: string,
  tPortfolio: TFunction
): ColumnDef<ActionsData | RealEstateData | CryptoData>[] => {
  return [
    {
      accessorKey: 'name',
      header: () => (
        <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('cryptoName')}</Text>
      ),
      columnClassName: 'items-start justify-center'
    },
    {
      accessorKey: 'quantity',
      header: () => (
        <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('quantity')}</Text>
      ),
      columnClassName: 'items-center justify-center'
    },
    {
      accessorKey: 'yieldValue',
      header: () => (
        <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('yieldValue')}</Text>
      ),
      cell: (row: RealEstateData | ActionsData | CryptoData, cellClassName: string) => (
        <Text className={cellClassName}>{formatUsdValue((row as ActionsData).yieldValue, 0)}</Text>
      )
    },
    {
      accessorKey: 'yieldPercentage',
      header: () => (
        <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('yieldPercentage')}</Text>
      ),
      cell: (row: RealEstateData | ActionsData | CryptoData, cellClassName: string) => (
        <Text className={cellClassName}>{formatPercentageValue((row as ActionsData).yieldPercentage)}</Text>
      ),
      columnClassName: 'items-end justify-center'
    }
  ];
};

const PIE_CHART_COLOR_CLASSNAMES = [
  'bg-pie-chart-color-1',
  'bg-pie-chart-color-2',
  'bg-pie-chart-color-3',
  'bg-pie-chart-color-4',
  'bg-pie-chart-color-5',
  'bg-pie-chart-color-6'
];

export function mapPortfolioToRealEstateData(portfolio: GetPortfolioResponse): PortfolioData {
  const { realEstate } = portfolio;

  return {
    type: PortfolioInfoTab.REAL_ESTATE,
    percentageYielded: realEstate.yieldPercentage * 100,
    data: realEstate.investedAssets.map((asset, index) => ({
      id: asset.id,
      name: asset.name,
      quantity: asset.quantity,
      fractions: asset.quantity,
      expectedReturn: `${asset.yieldPercentage * 100}%`,
      yieldValue: asset.totalYield,
      yieldPercentage: asset.yieldPercentage,
      status: getRealEstateStatus(asset.status) ?? PropertyStatus.HOLDING,
      totalInvested: asset.totalInvested,
      className: PIE_CHART_COLOR_CLASSNAMES[index % PIE_CHART_COLOR_CLASSNAMES.length],
      totalValuePerInvestment: asset.totalInvested + asset.totalYield,
      percentageOfTotalValue: asset.percentageOfTotalValue,
      ticker: asset.ticker,
      contractId: asset.id
    }))
  };
}

const getRealEstateStatus = (status: string): PropertyStatus | undefined => {
  switch (status) {
    case 'createdAndFinancing':
      return PropertyStatus.HOLDING;
    case 'financed':
      return PropertyStatus.FINANCED;
  }
};

export function mapPortfolioToActionsData(portfolio: GetPortfolioResponse): PortfolioData {
  const { stocks } = portfolio;

  return {
    type: PortfolioInfoTab.ACTIONS,
    percentageYielded: stocks.yieldPercentage,
    data: stocks.investedAssets.map((stock, index) => ({
      id: stock.contractId,
      name: stock.name,
      quantity: stock.quantity,
      yieldValue: stock.totalYield,
      yieldPercentage: stock.yieldPercentage,
      totalInvested: stock.totalInvested,
      className: PIE_CHART_COLOR_CLASSNAMES[index % PIE_CHART_COLOR_CLASSNAMES.length],
      totalValuePerInvestment: stock.totalValuePerInvestment,
      percentageOfTotalValue: stock.percentageOfTotalValue,
      ticker: stock.ticker,
      contractId: stock.contractId
    }))
  };
}
