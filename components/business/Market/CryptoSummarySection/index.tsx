import Table from '@/components/common/Table';
import { ColumnDef } from '@/components/common/Table/types';

import { CryptoMarketData } from '../../PortfolioMain/constants';

export interface CryptoSummarySectionProps {
  data: CryptoMarketData[];
  columns: ColumnDef<CryptoMarketData>[];
  onRowTap?: (row: CryptoMarketData) => void;
}

export default function CryptoSummarySection({ data, columns, onRowTap }: CryptoSummarySectionProps) {
  return <Table tableClassName="mb-4" data={data} columns={columns} onRowTap={onRowTap} />;
}
