import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, Text } from "react-native";
import { TRANSLATIONS_NAMESPACES } from "@/constants/translations";
import { useTranslation } from "react-i18next";

export default function PortfolioScreen() {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <ScrollView contentContainerClassName="pb-6 px-5 pt-5 space-y-4">
        <Text>{tCommon("portfolioScreen")}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
