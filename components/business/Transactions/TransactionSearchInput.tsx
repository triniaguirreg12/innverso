import SearchIcon from '@/assets/svg/search.svg';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TextInput, TouchableOpacity, View } from 'react-native';

interface TransactionSearchInputProps {
  value: string;
  onSearch: (term: string) => void;
  disabled?: boolean;
  debounceDelay?: number;
}

export const TransactionSearchInput: React.FC<TransactionSearchInputProps> = ({
  value,
  onSearch,
  disabled = false,
  debounceDelay = 1000
}) => {
  const { t } = useTranslation(TRANSLATIONS_NAMESPACES.TRANSACTIONS);
  const [internalValue, setInternalValue] = useState(value);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    setInternalValue(value);
  }, [value]);

  const handleChange = useCallback(
    (text: string) => {
      setInternalValue(text);

      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      debounceRef.current = setTimeout(() => {
        onSearch(text);
      }, debounceDelay);
    },
    [onSearch, debounceDelay]
  );

  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  return (
    <View className="h-12 flex-row items-center rounded-full border border-white bg-black px-4">
      <SearchIcon width={20} height={20} color="#9CA3AF" />
      <TextInput
        ref={inputRef}
        value={internalValue}
        onChangeText={handleChange}
        placeholder={t('searchTransactions')}
        placeholderTextColor="#9CA3AF"
        className="ml-3 flex-1 text-base text-white"
        style={{ padding: 0, margin: 0, includeFontPadding: false }}
        editable={!disabled}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
      />
    </View>
  );
};

