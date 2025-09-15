export interface InformationLineProps {
  value: string;
  label: string;
  valueColor?: string;
}

export interface QuantitySelectorProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
}
