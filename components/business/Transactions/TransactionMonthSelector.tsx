import { MonthOption } from '@/utils/transactions';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

interface TransactionMonthSelectorProps {
  months: MonthOption[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  disabled?: boolean;
}

export const TransactionMonthSelector: React.FC<TransactionMonthSelectorProps> = ({
  months,
  selectedIndex,
  onSelect,
  disabled = false
}) => {
  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
      >
        {months.map((month, index) => {
          const isSelected = selectedIndex === index;
          return (
            <TouchableOpacity
              key={`${month.label}-${index}`}
              onPress={() => !disabled && onSelect(index)}
              disabled={disabled}
              className={`h-10 items-center justify-center rounded-full border px-4 ${
                isSelected
                  ? 'border-secondary-400 bg-secondary-400'
                  : 'border-white bg-black'
              } ${disabled ? 'opacity-50' : ''}`}
              activeOpacity={0.7}
            >
              <Text
                className={`text-sm font-normal ${
                  isSelected ? 'text-black' : 'text-white'
                }`}
              >
                {month.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

