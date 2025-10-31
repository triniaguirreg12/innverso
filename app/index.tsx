import background from '@/assets/images/background-1.png';
import WelcomeIcon from '@/assets/svg/welcome.svg';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { dSizeX8_75 } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useCheckAuth } from '@/lib/api/login/useLogin';
import { router } from 'expo-router';
import { useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

export default function Index() {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);

  const { data: isUserAuthenticated, isLoading: isLoadingUser } = useCheckAuth();
  useEffect(() => {
    if (!isLoadingUser && isUserAuthenticated) {
      router.replace({
        pathname: Screens.DASHBOARD
      });
    }
  }, [isLoadingUser, isUserAuthenticated]);

  const handleRegisterOnPress = useCallback(() => {
    console.log('register');
  }, []);

  const handleAlreadyHaveAnAccountOnPress = useCallback(() => {
    router.push({
      pathname: Screens.AUTH_LOGIN
    });
  }, []);

  if (isLoadingUser || isUserAuthenticated) {
    return (
      <BackgroundWrapper background={background}>
        <></>
      </BackgroundWrapper>
    );
  }

  return (
    <BackgroundWrapper background={background}>
      <View className="flex-1 items-center justify-between bg-transparent px-5 pb-10 pt-20">
        <View className="flex-1 items-center justify-center">
          <Text className="text-2xl font-medium text-white">{tCommon('welcome')}</Text>
          <WelcomeIcon height={dSizeX8_75} width={dSizeX8_75} />
        </View>
        <View className="w-full gap-y-4">
          <Button className="py-3" title={tCommon('register')} onPress={handleRegisterOnPress} />
          <Button
            className="py-3"
            intent="secondary"
            title={tCommon('alreadyHaveAnAccount')}
            onPress={handleAlreadyHaveAnAccountOnPress}
          />
        </View>
      </View>
    </BackgroundWrapper>
  );
}
