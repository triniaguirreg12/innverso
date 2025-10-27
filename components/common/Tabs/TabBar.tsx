import { ComponentColors } from '@/constants/Colors';
import { dSizeX1_25 } from '@/constants/dimensions';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Text, TouchableOpacity, View } from 'react-native';
import { SvgProps } from 'react-native-svg';

export default function TabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const shouldHideTabBar = Object.values(descriptors).some(
    descriptor =>
      descriptor.options.tabBarStyle &&
      typeof descriptor.options.tabBarStyle === 'object' &&
      'display' in descriptor.options.tabBarStyle &&
      descriptor.options.tabBarStyle.display === 'none'
  );

  if (shouldHideTabBar) {
    return null;
  }

  return (
    <View className="absolute bottom-5 left-0 right-0 bg-transparent">
      <View className="mx-5 mb-4 flex-row items-center justify-between rounded-full bg-primary-800 py-4">
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const computedTitle = options.title !== undefined ? options.title : route.name;
          const labelContent = (() => {
            if (typeof options.tabBarLabel === 'function') {
              return options.tabBarLabel({
                focused: state.index === index,
                color: state.index === index ? ComponentColors.white : ComponentColors.whiteWithOpacity,
                position: 'below-icon',
                children: String(computedTitle)
              });
            }
            if (typeof options.tabBarLabel === 'string') return options.tabBarLabel;
            return String(computedTitle);
          })();

          const isFocused = state.index === index;
          const IconComp = options.tabBarIcon as React.ComponentType<SvgProps> | undefined;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          return (
            <TouchableOpacity
              key={route.name}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              onPress={onPress}
              activeOpacity={1}
              className={`flex-1 items-center justify-center gap-x-1`}
            >
              {IconComp && (
                <IconComp
                  width={dSizeX1_25}
                  height={dSizeX1_25}
                  color={isFocused ? ComponentColors.white : ComponentColors.whiteWithOpacity}
                />
              )}
              <Text className={`text-sm ${isFocused ? 'text-white' : 'text-white/50'}`}>{labelContent}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
