import { Tab } from "@/lib/types/tabs";
import { useTranslation } from "react-i18next";
import { TRANSLATIONS_NAMESPACES } from "@/constants/translations";
import { usePathname } from "expo-router";
import { View } from "react-native";
import TabItem from "./TabItem";
import HomeIcon from "@/assets/home.svg";
import PortfolioIcon from "@/assets/portfolio.svg";
import MarketIcon from "@/assets/market.svg";

export default function TabBar() {
  const pathname = usePathname();
  const { t } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);

  const tabs: Tab[] = [
    { href: "/home", label: t("home"), icon: HomeIcon },
    { href: "/portfolio", label: t("portfolio"), icon: PortfolioIcon },
    { href: "/market", label: t("market"), icon: MarketIcon },
  ];

  return (
    <View className="px-4 pb-5 pt-2 bg-primary-gray mx-4 mb-4 rounded-2xl">
      <View className="flex-row items-center">
        {tabs.map((t) => (
          <TabItem
            key={String(t.href)}
            href={t.href}
            label={t.label}
            Icon={t.icon}
            active={pathname === t.href}
          />
        ))}
      </View>
    </View>
  );
}
