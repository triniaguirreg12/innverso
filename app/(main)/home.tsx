import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';
import HomeHeader from '@/components/HomeHeader';
import PortfolioSummary from '@/components/Portfolio/PortfolioSummary';
import BalanceContainer from '@/components/Balance/BalanceContainer';
import TransactionsContainer from '@/components/Transactions/TransactionsContainer';

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <ScrollView contentContainerClassName="pb-6 px-5 pt-5 space-y-4 gap-y-4">
        <HomeHeader/>
        <PortfolioSummary/>
        <BalanceContainer/>
        <TransactionsContainer/>
      </ScrollView>
    </SafeAreaView>
  );
}
