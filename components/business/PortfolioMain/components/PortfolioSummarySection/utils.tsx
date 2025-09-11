import Hourglass from '@/assets/svg/hourglass.svg';
import Tick from '@/assets/svg/tick.svg';
import UpAndDownSorting from '@/assets/svg/up-and-down-sorting.svg';
import { dSize } from '@/constants/dimensions';
import cn from 'classnames';
import { TFunction } from 'i18next';
import { Text, View } from 'react-native';

import { PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA, PropertyStatus } from '../../constants';

const getStatusIcon = (status: PropertyStatus) => {
  switch (status) {
    case PropertyStatus.HOLDING:
      return <Hourglass width={dSize} height={dSize} />;
    case PropertyStatus.FINANCED:
      return <Tick width={dSize} height={dSize} />;
  }
};

export const getColumns = (tPortfolio: TFunction) => {
  const headerClassName = 'text-sm font-medium';
  return [
    {
      accessorKey: 'name',
      header: () => <Text className={cn('text-start', headerClassName)}>{tPortfolio('realEstateName')}</Text>,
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
      cell: (row: (typeof PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA)[number]) => (
        <View className="flex-row items-center justify-center gap-2">
          <View className="h-4 w-4 justify-center">{getStatusIcon(row.status)}</View>
          <Text className={cn('text-center', headerClassName)}>{tPortfolio(`${row.status}Title`)}</Text>
        </View>
      )
    }
  ];
};
