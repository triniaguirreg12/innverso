import Table from '@/components/common/Table';
import { ColumnDef } from '@/components/common/Table/types';
import { ActionsData, CryptoData, PortfolioData, RealEstateData } from '@/lib/types/market';

export interface PortfolioSummarySectionProps {
  data: PortfolioData['data'];
  columns: ColumnDef<RealEstateData | ActionsData | CryptoData>[];
  onRowTap?: (row: RealEstateData | ActionsData | CryptoData) => void;
}

export default function PortfolioSummarySection({ data, columns, onRowTap }: PortfolioSummarySectionProps) {
  return <Table tableClassName="mb-4" data={data} columns={columns} onRowTap={onRowTap} />;
}
