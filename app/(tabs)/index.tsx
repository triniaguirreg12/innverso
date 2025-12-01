import background from '@/assets/images/background-1.png';
import BalanceContainer from '@/components/business/Dashboard/Balance/BalanceContainer';
import HomeHeader from '@/components/business/Dashboard/HomeHeader/HomeHeader';
import PortfolioSummary from '@/components/business/Dashboard/Portfolio/PortfolioSummary';
import TransactionsContainer from '@/components/business/Dashboard/Transactions/TransactionsContainer';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import { useBalance } from '@/lib/api/balance';
import { usePortfolio } from '@/lib/api/portfolio';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  console.log('[DASHBOARD] Dashboard/Home screen rendered');

  // Fetch balance from backend and sync with store
  useBalance();

  // Fetch portfolio from backend and sync with store
  usePortfolio();

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <SafeAreaScrollView
          contentContainerClassName="px-5 pt-5 space-y-4 gap-y-4"
          contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
        >
          <HomeHeader />
          <PortfolioSummary />
          <BalanceContainer />
          <TransactionsContainer />
        </SafeAreaScrollView>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
