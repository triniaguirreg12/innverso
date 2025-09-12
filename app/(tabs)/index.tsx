import BalanceContainer from '@/components/business/Balance/BalanceContainer';
import PortfolioSummary from '@/components/business/Portfolio/PortfolioSummary';
import TransactionsContainer from '@/components/business/Transactions/TransactionsContainer';
import HomeHeader from '@/components/common/HomeHeader';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

// asd
export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-main-background">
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
  );
}
