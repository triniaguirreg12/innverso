import ProfitTag from '@/components/common/ProfitTag/ProfitTag';
import { ColumnDef } from '@/components/common/Table/types';
import { CryptoMarketData } from '@/lib/types/market';
import { formatUsdValue } from '@/utils/format';
import cn from 'classnames';
import { TFunction } from 'i18next';
import { Text, View } from 'react-native';

import TableActionGraph from '../../TableActionGraph';

export const getColumnsForMarketCrypto = (tPortfolio: TFunction): ColumnDef<CryptoMarketData>[] => {
  const headerClassName = 'text-md font-medium text-primary-50';
  return [
    {
      accessorKey: 'symbol',
      header: () => (
        <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('symbol')}</Text>
      ),
      columnClassName: 'items-start justify-center',
      cell: (row: CryptoMarketData) => (
        <Text
          className={cn(headerClassName, 'text-md text-start')}
        >{`${row.displayName}\n(${row.symbol})`}</Text>
      )
    },
    {
      accessorKey: 'intradayVariation',
      header: () => (
        <Text className={cn(headerClassName, 'text-center text-xl')}>{tPortfolio('variation')}</Text>
      ),
      cell: (row: CryptoMarketData) => (
        <TableActionGraph
          historicalPrices={row.historicalPrices[0]}
          intradayVariation={row.intradayVariation}
        />
      )
    },
    {
      accessorKey: 'lastPrice',
      header: () => (
        <Text className={cn(headerClassName, 'text-right text-xl')}>{tPortfolio('usdPrice')}</Text>
      ),
      columnClassName: 'flex-1 items-end justify-end',
      cell: (row: CryptoMarketData, cellClassName: string) => (
        <View className="flex-1 items-end justify-center">
          <Text className={cn(cellClassName, 'pr-1')}>{formatUsdValue(row.lastPrice, 2)}</Text>
          <ProfitTag profit={row.intradayVariation} outlined needsPadding={false} />
        </View>
      )
    }
  ];
};
