import CircleExclamation from '@/assets/svg/circle-exclamation.svg';
import { ComponentColors } from '@/constants/Colors';
import { dSizeX1_25 } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import cn from 'classnames';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

export default function TokensInformationSection({ show }: { show: boolean }) {
  const { t: tPortfolio } = useTranslation(TRANSLATIONS_NAMESPACES.PORTFOLIO);
  return (
    <View
      className={cn('w-full flex-row items-start justify-start gap-2 pr-6', {
        hidden: !show
      })}
    >
      <CircleExclamation width={dSizeX1_25} height={dSizeX1_25} color={ComponentColors.white} />
      <Text className="text-md whitespace-pre-wrap font-normal leading-5 text-white">
        {tPortfolio('tokensInformation')}
      </Text>
    </View>
  );
}
