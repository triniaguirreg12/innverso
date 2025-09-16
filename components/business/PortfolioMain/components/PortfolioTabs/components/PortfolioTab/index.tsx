import cn from 'classnames';
import { Text, TouchableOpacity, View } from 'react-native';

export enum PortfolioInfoTab {
  ACTIONS = 'actions',
  REAL_ESTATE = 'realEstate'
}

interface PortfolioTabProps {
  onTabChange: (tab: PortfolioInfoTab) => void;
  activeTab: PortfolioInfoTab;
  tabName: PortfolioInfoTab;
  tPortfolio: (key: string) => string;
}

export default function PortfolioTab({ onTabChange, activeTab, tabName, tPortfolio }: PortfolioTabProps) {
  return (
    <TouchableOpacity
      onPress={() => onTabChange(tabName)}
      className={cn('rounded-full border bg-primary-500/20 p-4', {
        'border-white': activeTab === tabName,
        'border-primary-500/20': activeTab !== tabName
      })}
      activeOpacity={1}
    >
      <Text className={cn('leading-0 text-center text-sm font-normal text-white')}>
        {tPortfolio(`${tabName}Name`)}
      </Text>
    </TouchableOpacity>
  );
}
