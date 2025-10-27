import { ComponentColors } from '@/constants/Colors';
import { CurrencyInputProps } from '@/lib/types/currencyInput';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

export function CurrencyInput({
  value,
  onChangeValue,
  placeholder = '0.00',
  enabled = true,
  error,
  showError = false,
  containerClassName = '',
  currency = 'USD',
  minValue = 0,
  decimalDigits = 2
}: CurrencyInputProps) {
  const [displayValue, setDisplayValue] = useState('0.00');
  const [isFocused, setIsFocused] = useState(false);
  const [inputSequence, setInputSequence] = useState('');

  const textInputRef = useRef<TextInput>(null);

  const formatAmount = useCallback(
    (amount: number) => {
      return amount.toLocaleString('en-US', {
        minimumFractionDigits: decimalDigits,
        maximumFractionDigits: decimalDigits
      });
    },
    [decimalDigits]
  );

  const handleTextChange = useCallback(
    (text: string) => {
      if (!enabled) return;
      const cleaned = text.replace(/[^0-9]/g, '');
      setInputSequence(cleaned);
      let currentValue = 0;

      if (cleaned.length > 0) {
        const numericValue = parseInt(cleaned, 10);
        currentValue = numericValue / 100;
      } else {
        currentValue = 0;
      }
      const clampedValue = Math.max(currentValue, minValue);
      const formattedValue = formatAmount(clampedValue);
      setDisplayValue(formattedValue);
      onChangeValue(clampedValue);
    },
    [enabled, minValue, formatAmount, onChangeValue]
  );

  const handleFocus = useCallback(() => {
    setIsFocused(true);
    const currentNumericValue = parseFloat(displayValue.replace(/,/g, '')) || 0;
    const currentSequence = Math.round(currentNumericValue * 100).toString();
    setInputSequence(currentSequence);

    textInputRef.current?.focus();
    if (textInputRef.current) {
      const textLength = currentSequence.length;
      textInputRef.current.setSelection(textLength, textLength);
    }
  }, [displayValue]);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
    const currentValue = inputSequence.length > 0 ? parseInt(inputSequence, 10) / 100 : 0;
    const clampedValue = Math.max(currentValue, minValue);
    const formattedValue = formatAmount(clampedValue);
    setDisplayValue(formattedValue);
    onChangeValue(clampedValue);
  }, [inputSequence, minValue, formatAmount, onChangeValue]);

  useEffect(() => {
    const formattedValue = formatAmount(value);
    if (formattedValue !== displayValue) {
      setDisplayValue(formattedValue);
    }
  }, [value, formatAmount, displayValue]);

  useEffect(() => {
    if (value === 0) {
      setInputSequence('');
    }
  }, [value]);

  const getDisplayText = () => {
    if (isFocused) {
      return displayValue;
    }
    return displayValue === formatAmount(0) || displayValue === '' ? formatAmount(0) : displayValue;
  };

  const getContainerStyle = () => {
    const baseStyle = 'px-4 py-3';
    const errorStyle = error ? 'border-b-2 border-red-500' : '';

    return `${baseStyle} ${errorStyle}`;
  };

  return (
    <View className={`w-full ${containerClassName}`}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={handleFocus}
        className={getContainerStyle()}
        disabled={!enabled}
      >
        <View className="flex-row items-center justify-center">
          <TextInput
            ref={textInputRef}
            value={getDisplayText()}
            onChangeText={handleTextChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={placeholder}
            placeholderTextColor={ComponentColors.inputPlaceholder}
            className="text-center text-4xl font-semibold text-primary-50"
            style={{ color: ComponentColors.primary[50] }}
            editable={enabled}
            keyboardType="numeric"
            returnKeyType="done"
            maxLength={10}
            caretHidden={true}
          />
          <Text className="ml-3 text-4xl font-medium text-primary-50">{currency}</Text>
        </View>
      </TouchableOpacity>

      {showError && error && (
        <View className="mt-2">
          <Text className="text-center text-sm font-normal text-red-500">{error}</Text>
        </View>
      )}
    </View>
  );
}
