import BalanceContainer from '@/components/Balance/BalanceContainer';
import HomeHeader from '@/components/common/HomeHeader';
import PortfolioSummary from '@/components/portfolio/PortfolioSummary';
import TransactionsContainer from '@/components/transactions/TransactionsContainer';
import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <ScrollView contentContainerClassName="pb-6 px-5 pt-5 space-y-4 gap-y-4">
        <HomeHeader />
        <PortfolioSummary />
        <BalanceContainer />
        <TransactionsContainer />
      </ScrollView>
    </SafeAreaView>
  );
}
