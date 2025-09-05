import { Tab } from "@/lib/types/tabs";
import { useTranslation } from "react-i18next";
import { TRANSLATIONS_NAMESPACES } from "@/constants/translations";
import { usePathname } from "expo-router";
import { View } from "react-native";
import TabItem from "./TabItem";

export default function TabBar() {
  const pathname = usePathname();
  const { t } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);

  const tabs: Tab[] = [
    { href: "/home", label: t("home"), icon: "home" },
    { href: "/portfolio", label: t("portfolio"), icon: "pie-chart" },
    { href: "/market", label: t("market"), icon: "bar-chart-2" },
  ];

  return (
    <View className="px-4 pb-5 pt-2 bg-primary-gray mx-4 mb-4 rounded-2xl">
      <View className="flex-row items-center">
        {tabs.map((t) => (
          <TabItem
            key={String(t.href)}
            href={t.href}
            label={t.label}
            icon={t.icon}
            active={pathname === t.href}
          />
        ))}
      </View>
    </View>
  );
}
