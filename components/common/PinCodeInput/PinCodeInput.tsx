import { ComponentColors } from '@/constants/Colors';
import React, { useState } from 'react';
import { Text, View } from 'react-native';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell
} from 'react-native-confirmation-code-field';

interface PinCodeInputProps {
  length?: number;
  onChanged: (value: string) => void;
  error?: string;
  value?: string;
}

export function PinCodeInput({ length = 6, onChanged, error, value: externalValue }: PinCodeInputProps) {
  const [internalValue, setInternalValue] = useState('');
  const value = externalValue !== undefined ? externalValue : internalValue;

  const ref = useBlurOnFulfill({ value, cellCount: length });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue: val => {
      if (externalValue === undefined) {
        setInternalValue(val);
      }
      onChanged(val);
    }
  });

  const handleTextChange = async (text: string) => {
    if (externalValue === undefined) {
      setInternalValue(text);
    }
    onChanged(text);
  };

  const borderColor = error ? ComponentColors.red : ComponentColors.grayPhoneBorder;

  return (
    <View className="w-full items-center">
      <CodeField
        ref={ref}
        {...props}
        value={value}
        onChangeText={handleTextChange}
        cellCount={length}
        rootStyle={{ gap: 8, justifyContent: 'flex-start' }}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="sms-otp"
        renderCell={({ index, symbol, isFocused }) => (
          <View
            key={index}
            onLayout={getCellOnLayoutHandler(index)}
            className="h-14 w-14 items-center justify-center rounded-lg"
            style={{
              backgroundColor: ComponentColors.grayPhoneBackground,
              borderWidth: 1,
              borderColor: borderColor
            }}
          >
            <Text className="text-center text-lg font-bold" style={{ color: ComponentColors.white }}>
              {symbol || (isFocused ? <Cursor /> : null)}
            </Text>
          </View>
        )}
      />

      {error && (
        <View className="mt-3">
          <Text className="text-center text-sm font-normal text-red-500">{error}</Text>
        </View>
      )}
    </View>
  );
}
