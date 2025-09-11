import Table from '@/components/common/Table';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA } from '../../constants';
import { getColumns } from './utils';

export interface PortfolioSummarySectionProps {
  data: typeof PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA;
}

export default function PortfolioSummarySection({ data }: PortfolioSummarySectionProps) {
  const { t: tPortfolio } = useTranslation(TRANSLATIONS_NAMESPACES.PORTFOLIO);
  const columns = useMemo(() => getColumns(tPortfolio), [tPortfolio]);

  return <Table tableClassName="mb-6" data={data} columns={columns} />;
}
