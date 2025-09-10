import { Ionicons } from '@expo/vector-icons';

export interface InputIconProps {
  name: keyof typeof Ionicons.glyphMap;
  size?: number;
  color?: string;
  onPress?: () => void;
}
