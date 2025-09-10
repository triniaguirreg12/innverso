import React from 'react';
import { TextInput, Text, View } from 'react-native';
import { dSizeX1_25 } from '@/constants/dimensions';
import { SvgProps } from 'react-native-svg';
import InfoIcon from '@/assets/svg/info.svg';

type InputProps = {
  label?: string;
  error?: string;
  Icon?: React.FC<SvgProps>;
  containerStyle?: any;
  inputStyle?: any;
  variant?: 'default' | 'outlined';
  size?: 'sm' | 'md' | 'lg';
  placeholder?: string;
} & React.ComponentProps<typeof TextInput>;

export default function Input({
  label,
  error,
  Icon,
  containerStyle,
  inputStyle,
  variant = 'default',
  size = 'md',
  placeholder,
  ...props
}: InputProps) {
  return (
    <View className={`w-full rounded-lg bg-gray-50 ${containerStyle ?? ''}`}>
      {label && <Text className="mb-2 text-sm font-medium text-gray-700">{label}</Text>}

      <View className={`h-12 flex-row items-center px-4 ${error ? 'border border-red-500' : ''}`}>
        {Icon && (
          <View className={`ml-1`}>
            <Icon width={dSizeX1_25} height={dSizeX1_25} />
          </View>
        )}

        <TextInput
          className="flex-1 text-base"
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          style={inputStyle}
          {...props}
        />
      </View>

      {error && <Text className="mt-1 text-sm text-red-500">{error}</Text>}
    </View>
  );
}
