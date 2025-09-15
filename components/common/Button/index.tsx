import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { cx } from 'class-variance-authority';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';

import { ICON_SIZE, buttonIconStyles, buttonOnlyIconStyles, buttonStyles } from './styles';

export type ButtonIntents = 'primary' | 'secondary' | 'link' | 'primarySquare' | 'secondarySquare';
export type ButtonSizes = 'sm' | 'md' | 'lg' | 'xl';

export default function Button({
  title,
  onPress,
  intent = 'primary',
  size = 'md',
  width = 'fit',
  disabled,
  className,
  Icon,
  loading,
  loadingText
}: {
  title?: string;
  onPress: () => void;
  intent?: ButtonIntents;
  size?: ButtonSizes;
  width?: 'fit' | 'full';
  disabled?: boolean;
  className?: string;
  Icon?: React.FC<any>;
  loading?: boolean;
  loadingText?: string;
}) {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const showOnlyIcon = !title;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled || loading}
      className={cx(buttonStyles({ intent, size, width, className }), {
        [buttonOnlyIconStyles({ size })]: showOnlyIcon
      })}
    >
      {!!Icon && (
        <View
          className={cx(buttonIconStyles({ intent, size }), {
            'mr-2': !!title,
            'opacity-20': disabled
          })}
        >
          <Icon height={ICON_SIZE} width={ICON_SIZE} />
        </View>
      )}
      <Text
        className={cx('text-center text-base font-medium', {
          'text-neutral-900': intent === 'primary' || intent === 'primarySquare',
          'text-white': intent === 'secondary' || intent === 'secondarySquare'
        })}
      >
        {loading ? loadingText || tCommon('loading') : title}
      </Text>
    </Pressable>
  );
}
