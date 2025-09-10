import EyeIcon from '@/assets/svg/eye.svg';
import { ComponentColors } from '@/constants/Colors';
import { dSize } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

import Button from '../../common/Button';

export default function PortfolioSummary() {
  const { t: tDashboard } = useTranslation(TRANSLATIONS_NAMESPACES.DASHBOARD);
  return (
    <View className="items-center gap-y-3 rounded-2xl bg-neutral-100 p-5">
      <View className="flex-row items-center gap-x-2">
        <Text className="text-base text-neutral-900">{tDashboard('portfolio')}</Text>
        <EyeIcon height={dSize} width={dSize} color={ComponentColors.makoGrey} />
      </View>
      <Text className="text-5xl font-extrabold tracking-tight text-neutral-900">
        {tDashboard('usdValue', {
          value: '150,00'
        })}
      </Text>
      <View className="rounded-full border border-green-200 bg-green-50 px-3 py-1.5">
        <Text className="text-xs text-green-600">▲ 20,4%</Text>
      </View>

      <View className="flex-row gap-x-3">
        <Button intent="primary" title={tDashboard('viewDetail')} onPress={() => {}} />
      </View>
    </View>
  );
}
