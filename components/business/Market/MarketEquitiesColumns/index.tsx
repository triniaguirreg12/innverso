import ProfitTag from '@/components/common/ProfitTag/ProfitTag';
import { ColumnDef } from '@/components/common/Table/types';
import { StockMarketData } from '@/lib/types/market';
import { formatUsdValue } from '@/utils/format';
import cn from 'classnames';
import { TFunction } from 'i18next';
import { Text, View } from 'react-native';

import TableActionGraph from '../../TableActionGraph';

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
      accessorKey: 'intradayVariation',
      header: () => (
        <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('variation')}</Text>
      ),
      cell: (row: StockMarketData) => (
        <TableActionGraph
          historicalPrices={row.historicalPrices[0]}
          intradayVariation={row.intradayVariation}
        />
      )
    },
    {
      accessorKey: 'lastPrice',
      header: () => (
        <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('usdPrice')}</Text>
      ),
      columnClassName: 'items-end justify-center',
      cell: (row: StockMarketData, cellClassName: string) => (
        <View className="flex-1 items-end justify-center">
          <Text className={cn(cellClassName, 'pr-1')}>{formatUsdValue(row.lastPrice, 2)}</Text>
          <ProfitTag profit={row.intradayVariation} outlined needsPadding={false} />
        </View>
      )
    }
  ];
};
