import background from '@/assets/images/background-2.png';
import BankIcon from '@/assets/svg/bank.svg';
import SearchIcon from '@/assets/svg/search.svg';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { dSize, dSizeX2_5 } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useGetAvailableInstitutions } from '@/lib/api/withdrawal';
import { authActions } from '@/lib/store';
import { Institution } from '@/lib/types/withdrawal';
import { router } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Pressable, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SelectInstitutionScreen() {
  const { t: tWithdrawal } = useTranslation(TRANSLATIONS_NAMESPACES.WITHDRAWAL);
  const countryCode = authActions.getCountryCode() || 'CL';
  const [searchQuery, setSearchQuery] = useState('');

  const { data: institutions, isLoading } = useGetAvailableInstitutions(countryCode, searchQuery);

  const handleInstitutionSelect = useCallback((institution: Institution) => {
    router.push({
      pathname: Screens.WITHDRAWAL_ADD_BANK_ACCOUNT,
      params: {
        institutionCode: institution.bankCode,
        institutionName: institution.name
      }
    });
  }, []);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1">
          <PrimaryAppBar title={tWithdrawal('selectInstitution')} />
          
          {/* Search Bar */}
          <View className="px-7 pt-4">
            <View className="flex-row items-center rounded-full bg-secondary-gray px-4 py-3">
              <SearchIcon width={dSize} height={dSize} color={ComponentColors.primary[50]} />
              <TextInput
                className="ml-2 flex-1 text-base text-primary-50"
                placeholder={tWithdrawal('searchBanks')}
                placeholderTextColor={ComponentColors.primary[50] + '80'}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
          </View>

          {/* Institutions List */}
          <SafeAreaScrollView contentContainerClassName="gap-y-2 px-7 pt-4" className="flex-1">
            {isLoading ? (
              <View className="flex-1 items-center justify-center py-10">
                <ActivityIndicator size="large" color={ComponentColors.primary[50]} />
              </View>
            ) : institutions && institutions.length > 0 ? (
              institutions.map((institution) => (
                <Pressable
                  key={institution.bankCode}
                  accessibilityRole="button"
                  onPress={() => handleInstitutionSelect(institution)}
                  className="flex-row items-center rounded-2xl bg-secondary-gray px-4 py-4"
                >
                  <View
                    className="items-center justify-center rounded-full"
                    style={{
                      width: dSizeX2_5,
                      height: dSizeX2_5,
                      backgroundColor: ComponentColors.primary[50] + '20'
                    }}
                  >
                    <BankIcon width={dSize} height={dSize} color={ComponentColors.primary[50]} />
                  </View>
                  <Text className="ml-3 flex-1 text-base font-normal text-primary-50">
                    {institution.name}
                  </Text>
                </Pressable>
              ))
            ) : (
              <View className="flex-1 items-center justify-center py-10">
                <Text className="text-base font-normal text-primary-50">
                  {tWithdrawal('noBanksFound')}
                </Text>
              </View>
            )}
          </SafeAreaScrollView>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

