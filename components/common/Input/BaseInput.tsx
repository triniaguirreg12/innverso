import { ComponentColors } from '@/constants/Colors';
import { BaseInputProps, InputStyle, InputType } from '@/lib/types/input';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

const DEFAULT_DEBOUNCE_DELAY = 200;

export function BaseInput({
  hint,
  inputType = InputType.text,
  enabled = true,
  errorAvailable = false,
  errorMessage = '',
  maxLines = 1,
  minLines = 1,
  maxLength,
  inputStyle = InputStyle.normal,
  suffixIcon,
  prefixIcon,
  onSuffixIconPressed,
  onPrefixIconPressed,
  withTypingIndicator = false,
  withEditIndicator = false,
  onTypingIconPressed,
  onEditIconPressed,
  debounceAction,
  debounceDelay = DEFAULT_DEBOUNCE_DELAY,
  debounceOnEmpty = false,
  eyeButtonSize = 24,
  eyeIconSize = 16,
  validator,
  containerClassName = '',
  value,
  onChangeText,
  onFocus,
  onBlur,
  ...textInputProps
}: BaseInputProps) {
  const [internalText, setInternalText] = useState(value || '');
  const [isFocused, setIsFocused] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  const debounceRef = useRef<number | null>(null);
  const textInputRef = useRef<TextInput>(null);

  const currentText = internalText;
  const currentError = error;
  const currentIsFocused = isFocused;
  const currentIsTyping = isTyping;

  const handleTextChange = useCallback(
    (text: string) => {
      setInternalText(text);

      if (onChangeText) {
        onChangeText(text);
      }

      if (text.length > 0) {
        setError(null);
      }

      setIsTyping(true);

      if (debounceAction) {
        if (debounceRef.current) {
          clearTimeout(debounceRef.current);
        }

        debounceRef.current = setTimeout(() => {
          if (text.length > 0 || debounceOnEmpty) {
            debounceAction?.(text);
          }
          setIsTyping(false);
        }, debounceDelay);
      }
    },
    [onChangeText, debounceAction, debounceDelay, debounceOnEmpty]
  );

  const handleFocus = useCallback(
    (e: any) => {
      setIsFocused(true);

      if (onFocus) {
        onFocus(e);
      }
    },
    [onFocus]
  );

  const handleBlur = useCallback(
    (e: any) => {
      setIsFocused(false);

      if (onBlur) {
        onBlur(e);
      }

      if (validator) {
        const validationError = validator(currentText);
        if (validationError) {
          setError(validationError);
        }
      }
    },
    [onBlur, currentText, validator]
  );

  const handleFocusPress = useCallback(() => {
    textInputRef.current?.focus();
  }, []);

  const handleTypingIconPress = useCallback(() => {
    if (onTypingIconPressed) {
      onTypingIconPressed();
    } else {
      setInternalText('');
      if (onChangeText) {
        onChangeText('');
      }
    }
  }, [onTypingIconPressed, onChangeText]);

  const handleEditIconPress = useCallback(() => {
    setIsTyping(true);
    handleFocusPress();
    if (onEditIconPressed) {
      onEditIconPressed();
    }
  }, [onEditIconPressed, handleFocusPress]);

  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  // Update internal state when value prop changes
  useEffect(() => {
    if (value !== undefined && value !== currentText) {
      setInternalText(value);
    }
  }, [value, currentText]);

  const getTextClassName = () => {
    if (!enabled) {
      return `text-neutral-500 text-base font-normal`;
    }

    switch (inputStyle) {
      case InputStyle.normal:
        return `text-neutral-900 text-base font-normal`;
      case InputStyle.disabled:
        return `text-neutral-500 text-4xl font-semibold`;
      default:
        return `text-neutral-900 text-base font-normal`;
    }
  };

  return (
    <View className="w-full">
      <TouchableOpacity
        activeOpacity={1}
        onPress={handleFocusPress}
        className={`bg-secondary-gray mt-2 flex-row items-center rounded-2xl px-3 py-1`}
      >
        {prefixIcon && (
          <TouchableOpacity
            onPress={onPrefixIconPressed}
            className="mr-3 p-1"
            disabled={!onPrefixIconPressed}
          >
            {prefixIcon}
          </TouchableOpacity>
        )}

        <View className="flex-1 py-1">
          <TextInput
            ref={textInputRef}
            value={currentText}
            onChangeText={handleTextChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={hint}
            placeholderTextColor={ComponentColors.inputPlaceholder}
            className={`flex-1 ${getTextClassName()}`}
            editable={enabled}
            maxLength={maxLength}
            numberOfLines={1}
            multiline={false}
            {...textInputProps}
          />
        </View>

        {withTypingIndicator && currentText.length > 0 && currentIsTyping && (
          <TouchableOpacity
            onPress={handleTypingIconPress}
            className="ml-2 h-6 w-6 items-center justify-center"
          >
            <Text className="text-base text-neutral-500">×</Text>
          </TouchableOpacity>
        )}

        {withEditIndicator && !currentIsTyping && (
          <TouchableOpacity
            onPress={handleEditIconPress}
            className="ml-2 h-6 w-6 items-center justify-center"
          >
            <Text className="text-base text-neutral-500">✏️</Text>
          </TouchableOpacity>
        )}

        {suffixIcon && (
          <TouchableOpacity
            onPress={onSuffixIconPressed}
            className="ml-3 p-1"
            disabled={!onSuffixIconPressed}
          >
            {suffixIcon}
          </TouchableOpacity>
        )}
      </TouchableOpacity>

      {(errorAvailable || currentError) && (
        <View className="w-full pt-1">
          <Text className="text-error-500 text-sm font-normal">{currentError || errorMessage}</Text>
        </View>
      )}
    </View>
  );
}
