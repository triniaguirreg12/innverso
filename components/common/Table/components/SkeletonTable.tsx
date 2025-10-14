import Separator from '@/components/common/Separator';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { Skeleton } from 'moti/skeleton';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

import SkeletonRow from './SkeletonRow';

interface SkeletonTableProps {
  rows?: number;
  showHeaders?: boolean;
  columnsTitles?: string[];
}

export default function SkeletonTable({ rows = 5, showHeaders = true, columnsTitles }: SkeletonTableProps) {
  const { t: tPortfolio } = useTranslation(TRANSLATIONS_NAMESPACES.PORTFOLIO);

  return (
    <View className="mb-4 w-full flex-col items-center justify-start">
      {showHeaders && (
        <>
          <View className="mb-2 flex-1 flex-row">
            {columnsTitles?.map(title => (
              <View className="flex-1 items-start justify-center" key={title}>
                <Text className="text-md text-center text-xl font-medium text-primary-50">
                  {tPortfolio(title)}
                </Text>
              </View>
            ))}
          </View>
          <Separator className="mb-2" />
        </>
      )}
      <View className="w-full flex-1 flex-col">
        {Array.from({ length: rows }).map((_, index) => (
          <SkeletonRow key={index} rowIndex={index} />
        ))}
      </View>
    </View>
  );
}
