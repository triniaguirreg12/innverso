import CryptoIcon from '@/assets/svg/crypto.svg';
import RealEstateIcon from '@/assets/svg/real-estate.svg';
import StocksDownIcon from '@/assets/svg/stocks-down.svg';
import StocksIcon from '@/assets/svg/stocks.svg';
import UserIcon from '@/assets/svg/user.svg';
import { ComponentColors } from '@/constants/Colors';
import { TransactionType } from '@/lib/types/transactions';
import React from 'react';
import { View } from 'react-native';

interface TransactionAvatarProps {
  type: TransactionType;
  size?: number;
}

export const TransactionAvatar: React.FC<TransactionAvatarProps> = ({ type, size = 40 }) => {
  const getBackgroundColor = (): string => {
    switch (type) {
      case 'deposit':
        return 'bg-green-50';
      case 'withdrawal':
      case 'external_transfer':
      case 'external_provider_transfer':
        return 'bg-yellow-50';
      case 'incoming_transfer':
        return 'bg-green-50';
      case 'outgoing_transfer':
        return 'bg-tag-red';
      case 'buy_stock':
      case 'sell_stock':
        return 'bg-secondary-50';
      case 'real_estate_investment':
        return 'bg-primary-100';
      case 'reward':
      case 'cashback':
        return 'bg-secondary-50';
      case 'reversal':
      case 'refund':
      case 'total_refund':
      case 'partial_reversal':
        return 'bg-green-50';
      default:
        return 'bg-tertiary-50';
    }
  };

  const getIconColor = (): string => {
    switch (type) {
      case 'deposit':
        return ComponentColors.green[800];
      case 'withdrawal':
      case 'external_transfer':
      case 'external_provider_transfer':
        return ComponentColors.yellow[700];
      case 'incoming_transfer':
        return ComponentColors.green[800];
      case 'outgoing_transfer':
        return '#991B1B';
      case 'buy_stock':
      case 'sell_stock':
        return ComponentColors.secondary[700];
      case 'real_estate_investment':
        return ComponentColors.primary[700];
      case 'reward':
      case 'cashback':
        return ComponentColors.secondary[700];
      default:
        return ComponentColors.tertiary[500];
    }
  };

  const renderIcon = () => {
    const iconSize = size * 0.5;
    const color = getIconColor();

    switch (type) {
      case 'deposit':
        return <CryptoIcon width={iconSize} height={iconSize} color={color} />;
      case 'withdrawal':
      case 'external_transfer':
      case 'external_provider_transfer':
        return <CryptoIcon width={iconSize} height={iconSize} color={color} />;
      case 'incoming_transfer':
      case 'outgoing_transfer':
        return <UserIcon width={iconSize} height={iconSize} color={color} />;
      case 'buy_stock':
        return <StocksIcon width={iconSize} height={iconSize} color={color} />;
      case 'sell_stock':
        return <StocksDownIcon width={iconSize} height={iconSize} color={color} />;
      case 'real_estate_investment':
        return <RealEstateIcon width={iconSize} height={iconSize} color={color} />;
      default:
        return <CryptoIcon width={iconSize} height={iconSize} color={color} />;
    }
  };

  return (
    <View
      className={`items-center justify-center rounded-full ${getBackgroundColor()}`}
      style={{ width: size, height: size }}
    >
      {renderIcon()}
    </View>
  );
};

