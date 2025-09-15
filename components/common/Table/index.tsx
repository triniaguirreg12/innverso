import Separator from '@/components/common/Separator';
import cn from 'classnames';
import { Text, TouchableOpacity, View } from 'react-native';

import { ColumnDef } from './types';

export type TableProps<TData> = {
  data: TData[];
  columns: ColumnDef<TData>[];
  tableClassName?: string;
  columnsContainerClassName?: string;
  rowsContainerClassName?: string;
  rowContainerClassName?: string;
  onRowTap?: (row: TData) => void;
};

export default function Table<TData>({
  data,
  columns,
  tableClassName,
  columnsContainerClassName,
  rowsContainerClassName,
  rowContainerClassName,
  onRowTap
}: TableProps<TData>) {
  return (
    <View className={cn('w-full flex-col items-center justify-start', tableClassName)}>
      <View className={cn('mb-2 flex-1 flex-row', columnsContainerClassName)}>
        {columns.map(column => (
          <View
            key={column.accessorKey}
            className={`flex-1 ${column.columnClassName ?? 'items-center justify-center'}`}
          >
            {typeof column.header === 'function' ? (
              column.header()
            ) : (
              <Text className="whitespace-wrap text-center text-sm font-medium">{column.header}</Text>
            )}
          </View>
        ))}
      </View>
      <Separator className="mb-2" />
      <View className={cn('w-full flex-1 flex-col', rowsContainerClassName)}>
        {data.map((row, index) => {
          const rowKeys = Object.keys(row as object).filter(key =>
            columns.some(column => column.accessorKey === key)
          );

          const Container = onRowTap ? TouchableOpacity : View;
          return (
            <Container
              className={cn('mb-2 min-h-[55px] w-full flex-col', rowContainerClassName)}
              key={`${index}-${rowKeys.join('-')}`}
              onPress={onRowTap ? () => onRowTap(row) : undefined}
            >
              <View className="mb-2 w-full flex-1 flex-row">
                {rowKeys.map(rowKey => {
                  const column = columns.find(column => column.accessorKey === rowKey);
                  const cellClassName = 'text-base font-medium';

                  return (
                    <View
                      className={`flex-1 ${column?.columnClassName ?? 'items-center justify-center'}`}
                      key={`${rowKey}-${index}`}
                    >
                      {typeof column?.cell === 'function' ? (
                        column.cell(row, cellClassName)
                      ) : (
                        <Text className={cellClassName}>{row[rowKey as keyof TData] as string}</Text>
                      )}
                    </View>
                  );
                })}
              </View>
              <Separator />
            </Container>
          );
        })}
      </View>
    </View>
  );
}
