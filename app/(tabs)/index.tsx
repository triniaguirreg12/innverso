import homeBackground from '@/assets/images/home-background.png';
import BalanceContainer from '@/components/business/Balance/BalanceContainer';
import PortfolioSummary from '@/components/business/Portfolio/PortfolioSummary';
import TransactionsContainer from '@/components/business/Transactions/TransactionsContainer';
import HomeHeader from '@/components/common/HomeHeader';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import { ImageBackground } from 'expo-image';
import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <View className="bg-cod-gray flex-1">
      <ImageBackground
        source={homeBackground}
        className="absolute inset-0"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />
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
    </View>
  );
}
