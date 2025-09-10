import { BaseInputProps, InputStyle, InputType } from '@/lib/types/input';
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { TextInput, Text, View, TouchableOpacity, TextInputProps } from 'react-native';

const DEFAULT_DEBOUNCE_DELAY = 200;

export function BaseInput({
  hint,
  label,
  optionalLabel,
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
  const [obscureText, setObscureText] = useState(inputType === InputType.password);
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

  const togglePasswordVisibility = useCallback(() => {
    setObscureText(!obscureText);
  }, [obscureText]);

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
      return 'text-gray-500 text-base font-normal';
    }

    switch (inputStyle) {
      case InputStyle.normal:
        return 'text-gray-900 text-base font-normal';
      case InputStyle.medium:
        return 'text-gray-900 text-3xl font-semibold';
      case InputStyle.large:
        return 'text-gray-900 text-4xl font-semibold';
      case InputStyle.disabled:
        return 'text-gray-500 text-4xl font-semibold';
      default:
        return 'text-gray-900 text-base font-normal';
    }
  };

  const getContainerClassName = () => {
    const baseClasses = 'flex-row items-center px-4 py-3 rounded-full border';
    const heightClass = 'min-h-[48px]';
    const errorClasses =
      errorAvailable || currentError ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-white';
    const disabledClasses = !enabled ? 'bg-gray-100 border-gray-200' : '';

    return `${baseClasses} ${heightClass} ${errorClasses} ${disabledClasses} ${containerClassName}`.trim();
  };

  const shouldShowLabel = label && (currentText.length > 0 || currentIsFocused);

  return (
    <View className="w-full">
      <TouchableOpacity activeOpacity={1} onPress={handleFocusPress} className={getContainerClassName()}>
        {prefixIcon && (
          <TouchableOpacity
            onPress={onPrefixIconPressed}
            className="mr-3 p-1"
            disabled={!onPrefixIconPressed}
          >
            {prefixIcon}
          </TouchableOpacity>
        )}

        <View className="flex-1">
          {label && shouldShowLabel && (
            <Text className="mb-1 text-xs font-normal text-gray-500">{label}</Text>
          )}

          <TextInput
            ref={textInputRef}
            value={currentText}
            onChangeText={handleTextChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={hint}
            placeholderTextColor="#9CA3AF"
            className={`flex-1 ${getTextClassName()}`}
            editable={enabled}
            multiline={maxLines > 1}
            numberOfLines={maxLines}
            maxLength={maxLength}
            secureTextEntry={obscureText}
            textContentType={
              inputType === InputType.password
                ? 'password'
                : inputType === InputType.email
                  ? 'emailAddress'
                  : inputType === InputType.phone
                    ? 'telephoneNumber'
                    : 'none'
            }
            keyboardType={
              inputType === InputType.number
                ? 'numeric'
                : inputType === InputType.phone
                  ? 'phone-pad'
                  : 'default'
            }
            {...textInputProps}
          />
        </View>

        {withTypingIndicator && currentText.length > 0 && currentIsTyping && (
          <TouchableOpacity
            onPress={handleTypingIconPress}
            className="ml-2 h-6 w-6 items-center justify-center"
          >
            <Text className="text-base text-gray-500">×</Text>
          </TouchableOpacity>
        )}

        {withEditIndicator && !currentIsTyping && (
          <TouchableOpacity
            onPress={handleEditIconPress}
            className="ml-2 h-6 w-6 items-center justify-center"
          >
            <Text className="text-base text-gray-500">✏️</Text>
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

        {inputType === InputType.password && (
          <TouchableOpacity
            onPress={togglePasswordVisibility}
            className="ml-2 h-6 w-6 items-center justify-center"
          >
            <Text className="text-base text-gray-500">{obscureText ? '👁️' : '🙈'}</Text>
          </TouchableOpacity>
        )}
      </TouchableOpacity>

      {optionalLabel && <Text className="mt-1 text-xs font-normal text-gray-500">{optionalLabel}</Text>}

      {(errorAvailable || currentError) && (
        <View className="w-full pt-1">
          <Text className="text-sm font-normal text-red-500">{currentError || errorMessage}</Text>
        </View>
      )}
    </View>
  );
}
