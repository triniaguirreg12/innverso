import background from '@/assets/images/background-1.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useUser } from '@/lib/api/auth/useUser';
import { useTranslation } from 'react-i18next';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface DetailFieldProps {
  label: string;
  value?: string | null;
}

function DetailField({ label, value }: DetailFieldProps) {
  return (
    <View className="gap-y-1">
      <Text className="text-sm text-neutral-500">{label}</Text>
      <View className="rounded-xl bg-white px-4 py-4">
        <Text className="text-base text-neutral-900">{value || '-'}</Text>
      </View>
    </View>
  );
}

export default function PersonalDetailsScreen() {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const { data: user } = useUser();

  const formatAddress = () => {
    const parts = [
      user?.details?.street,
      user?.details?.apartment,
      user?.details?.city,
      user?.details?.region,
      user?.details?.postal_code
    ].filter(Boolean);

    return parts.length > 0 ? parts.join(', ') : null;
  };

  const formatDateOfBirth = () => {
    if (!user?.details?.date_of_birth) return null;
    try {
      const date = new Date(user.details.date_of_birth);
      return date.toLocaleDateString();
    } catch {
      return user.details.date_of_birth;
    }
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tCommon('personalDetails')} />
        <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
          <View className="gap-y-4 py-5">
            <DetailField label={tCommon('firstName')} value={user?.details?.first_name} />

            <DetailField label={tCommon('lastName')} value={user?.details?.last_name} />

            <DetailField label={tCommon('dateOfBirth')} value={formatDateOfBirth()} />

            <DetailField label={tCommon('address')} value={formatAddress()} />

            <DetailField label={tCommon('phone')} value={user?.phone} />

            <DetailField label={tCommon('email')} value={user?.email} />
          </View>
        </ScrollView>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

