export interface CurrencyInputProps {
  value: number;
  onChangeValue: (value: number) => void;
  placeholder?: string;
  enabled?: boolean;
  error?: string;
  showError?: boolean;
  containerClassName?: string;
  currency?: string;
  minValue?: number;
  decimalDigits?: number;
}

export interface CurrencyInputState {
  displayValue: string;
  isFocused: boolean;
  inputSequence: string;
}
