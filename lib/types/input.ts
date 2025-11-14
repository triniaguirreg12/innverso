import { TextInputProps } from 'react-native';

export enum InputType {
  password = 'password',
  autocomplete = 'autocomplete',
  phone = 'phone',
  number = 'number',
  text = 'text',
  email = 'email'
}

export enum InputStyle {
  normal = 'normal',
  medium = 'medium',
  large = 'large',
  disabled = 'disabled'
}

export interface BaseInputProps extends Omit<TextInputProps, 'style'> {
  // Core props
  hint?: string;
  label?: string;
  optionalLabel?: string;
  inputType?: InputType;
  enabled?: boolean;
  errorAvailable?: boolean;
  errorMessage?: string;
  roundedSize?: 'full' | 'lg' | 'md' | 'sm';
  // Layout props
  maxLines?: number;
  minLines?: number;
  maxLength?: number;
  collapsed?: boolean;
  inputStyle?: InputStyle;

  // Icon props
  suffixIcon?: React.ReactNode;
  prefixIcon?: React.ReactNode;
  onSuffixIconPressed?: () => void;
  onPrefixIconPressed?: () => void;

  // Special features
  withTypingIndicator?: boolean;
  withEditIndicator?: boolean;
  onTypingIconPressed?: () => void;
  onEditIconPressed?: () => void;
  debounceAction?: (text: string) => void;
  debounceDelay?: number;
  debounceOnEmpty?: boolean;

  // Password specific
  eyeButtonSize?: number;
  eyeIconSize?: number;

  // Validation
  validator?: (text: string) => string | null;

  // Container style
  containerClassName?: string;
}
