import Table from '@/components/common/Table';
import { ColumnDef } from '@/components/common/Table/types';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { StockMarketData } from '@/lib/types/market';
import { useTranslation } from 'react-i18next';

import EmptyEquitiyStatus from '../../../common/Table/components/EmptyTableStatus';
import EmptyTableStatus from '../../../common/Table/components/EmptyTableStatus';

export interface StockSummarySectionProps {
  data: StockMarketData[];
  columns: ColumnDef<StockMarketData>[];
  onRowTap?: (row: StockMarketData) => void;
}

export default function StockSummarySection({ data, columns, onRowTap }: StockSummarySectionProps) {
  const { t: tPortfolio } = useTranslation(TRANSLATIONS_NAMESPACES.PORTFOLIO);
  return data.length > 0 ? (
    <Table tableClassName="mb-4" data={data} columns={columns} onRowTap={onRowTap} />
  ) : (
    <EmptyTableStatus title={tPortfolio('noStocksFound')} description={tPortfolio('tryDifferentSearch')} />
  );
}
