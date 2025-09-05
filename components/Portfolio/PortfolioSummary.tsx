import { Feather } from "@expo/vector-icons";
import { Text, View } from "react-native";
import Button from "../common/Button";
import { useTranslation } from "react-i18next";
import { TRANSLATIONS_NAMESPACES } from "@/constants/translations";
import { ComponentColors } from "@/constants/colors";

export default function PortfolioSummary() {
  const { t: tDashboard } = useTranslation(TRANSLATIONS_NAMESPACES.DASHBOARD);
  return (
    <View className="rounded-2xl p-5 items-center gap-y-3 bg-neutral-100">
      <View className="flex-row items-center gap-x-2">
        <Text className="text-base text-neutral-900">
          {tDashboard("portfolio")}
        </Text>
        <Feather name="eye" size={16} color={ComponentColors.darkGrey} />
      </View>
      <Text className="text-5xl font-extrabold tracking-tight text-neutral-900">
        {tDashboard("usdValue", {
          value: "150,00",
        })}
      </Text>
      <View className="px-3 py-1.5 rounded-full border border-green-200 bg-green-50">
        <Text className="text-xs text-green-600">▲ 20,4%</Text>
      </View>

      <View className="flex-row gap-x-3">
        <Button
          intent="primary"
          title={tDashboard("viewDetail")}
          onPress={() => {}}
        />
      </View>
    </View>
  );
}
