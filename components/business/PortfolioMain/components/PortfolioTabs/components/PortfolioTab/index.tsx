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
      className={cn('rounded-full p-4', {
        'border border-gray-800 bg-menu-item-active': activeTab === tabName,
        'bg-menu-item-active': activeTab !== tabName
      })}
      activeOpacity={1}
    >
      <Text className={cn('leading-0 text-center text-sm font-normal text-black')}>
        {tPortfolio(`${tabName}Name`)}
      </Text>
    </TouchableOpacity>
  );
}
