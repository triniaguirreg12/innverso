import React from 'react';
import { View, Pressable, Text } from 'react-native';
import { Slot, Link, usePathname, type Href } from 'expo-router';
import { Feather } from '@expo/vector-icons';

type Tab = {
  href: Href;
  label: string;
  icon: React.ComponentProps<typeof Feather>['name'];
};

function TabItem({
  href,
  label,
  icon,
  active,
}: {
  href: Href;
  label: string;
  icon: React.ComponentProps<typeof Feather>['name'];
  active: boolean;
}) {
  return (
    <Link href={href} asChild>
      <Pressable
        accessibilityRole="button"
        className="flex-1 items-center justify-center py-2"
      >
        <Feather name={icon} size={22} color="#ffffff" />
        <Text className="mt-1 text-xs text-white">
          {label}
        </Text>
      </Pressable>
    </Link>
  );
}

function TabBar() {
  const pathname = usePathname();

  const tabs: Tab[] = [
    { href: '/home', label: 'Home', icon: 'home' },
    { href: '/portfolio', label: 'Portfolio', icon: 'pie-chart' },
    { href: '/market', label: 'Mercado', icon: 'bar-chart-2' },
  ];

  return (
    <View className="px-4 pb-5 pt-2 bg-[#343434] mx-4 mb-4 rounded-2xl">
      <View className="flex-row items-center">
        {tabs.map((t) => (
          <TabItem
            key={String(t.href)}
            href={t.href}
            label={t.label}
            icon={t.icon}
            active={typeof t.href === 'string' ? pathname === t.href : pathname === t.href.pathname}
          />
        ))}
      </View>
    </View>
  );
}

export default function MainLayout() {
  return (
    <View className="flex-1 bg-neutral-50">
      <View className="flex-1">
        <Slot />
      </View>
      <TabBar />
    </View>
  );
}
