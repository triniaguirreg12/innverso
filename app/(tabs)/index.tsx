import BalanceContainer from '@/components/Balance/BalanceContainer';
import HomeHeader from '@/components/common/HomeHeader';
import PortfolioSummary from '@/components/Portfolio/PortfolioSummary';
import TransactionsContainer from '@/components/Transactions/TransactionsContainer';
import React from 'react';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView className="bg-main-background flex-1">
      <SafeAreaScrollView contentContainerClassName="pb-10 px-5 pt-5 space-y-4 gap-y-4">
        <HomeHeader />
        <PortfolioSummary />
        <BalanceContainer />
        <TransactionsContainer />
      </SafeAreaScrollView>
    </SafeAreaView>
  );
}
