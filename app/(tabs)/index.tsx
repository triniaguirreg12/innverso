import background from '@/assets/images/background-1.png';
import BalanceContainer from '@/components/business/Dashboard/Balance/BalanceContainer';
import HomeHeader from '@/components/business/Dashboard/HomeHeader/HomeHeader';
import PortfolioSummary from '@/components/business/Dashboard/Portfolio/PortfolioSummary';
import SkeletonDashboard from '@/components/business/Dashboard/Skeleton/SkeletonDashboard';
import TransactionsContainer from '@/components/business/Dashboard/Transactions/TransactionsContainer';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import { useLogin } from '@/lib/api/login';
import { authActions } from '@/lib/store';
import { useNavigation } from 'expo-router';
import React, { useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const navigation = useNavigation();
  const { isLoading } = useLogin({
    variables: {
      userId: process.env.EXPO_PUBLIC_TEST_USER_ID || '',
      clientId: process.env.EXPO_PUBLIC_TEST_CLIENT_ID || '',
      clientSecret: process.env.EXPO_PUBLIC_TEST_CLIENT_SECRET || ''
    }
  });

  useEffect(() => {
    navigation.setOptions({
      tabBarStyle: isLoading ? { display: 'none' } : undefined
    });
  }, [isLoading, navigation]);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <SafeAreaScrollView
          contentContainerClassName="px-5 pt-5 space-y-4 gap-y-4"
          contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
        >
          {isLoading ? (
            <SkeletonDashboard />
          ) : (
            <>
              <HomeHeader />
              <PortfolioSummary />
              <BalanceContainer />
              <TransactionsContainer />
            </>
          )}
        </SafeAreaScrollView>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
