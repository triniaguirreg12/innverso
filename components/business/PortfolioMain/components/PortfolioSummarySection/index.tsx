import Table from '@/components/common/Table';
import { ColumnDef } from '@/components/common/Table/types';

import { ActionsData, PortfolioData, RealEstateData } from '../../constants';

export interface PortfolioSummarySectionProps {
  data: PortfolioData['data'];
  columns: ColumnDef<RealEstateData | ActionsData>[];
  onRowTap?: (row: RealEstateData | ActionsData) => void;
}

export default function PortfolioSummarySection({ data, columns, onRowTap }: PortfolioSummarySectionProps) {
  return <Table tableClassName="mb-6" data={data} columns={columns} onRowTap={onRowTap} />;
}
