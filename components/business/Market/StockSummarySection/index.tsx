import Table from '@/components/common/Table';
import { ColumnDef } from '@/components/common/Table/types';

import { StockMarketData } from '../../PortfolioMain/constants';

export interface StockSummarySectionProps {
  data: StockMarketData[];
  columns: ColumnDef<StockMarketData>[];
  onRowTap?: (row: StockMarketData) => void;
}

export default function StockSummarySection({ data, columns, onRowTap }: StockSummarySectionProps) {
  return <Table tableClassName="mb-4" data={data} columns={columns} onRowTap={onRowTap} />;
}
