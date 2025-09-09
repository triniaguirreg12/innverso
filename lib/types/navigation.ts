export interface PrimaryAppBarProps {
  title: string;
  subtitle?: string;
  Leading?: React.ReactNode;
  Trailing?: React.ReactNode;
  buildDefaultLeading?: boolean;
  leadingSize?: number;
  onPop?: () => void;
  onPopNavigate?: () => void;
}
