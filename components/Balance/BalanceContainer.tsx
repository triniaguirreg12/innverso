import { Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import Button from "../common/Button";
import { useTranslation } from "react-i18next";
import { TRANSLATIONS_NAMESPACES } from "@/constants/translations";
import { ComponentColors } from "@/constants/colors";

export default function BalanceContainer() {
  const { t: tDashboard } = useTranslation(TRANSLATIONS_NAMESPACES.DASHBOARD);
  return (
    <View className="rounded-2xl p-4 border border-neutral-200 bg-white">
      <Text className="text-lg font-semibold text-neutral-900 mb-3">
        {tDashboard("availableBalances")}
      </Text>
      <View className="h-px w-full bg-neutral-200" />
      <View className="flex-row items-center justify-between mt-4">
        <Text className="text-xs text-neutral-500">
          {tDashboard("current")}
        </Text>
        <Feather name="info" size={16} color={ComponentColors.darkGrey} />
      </View>
      <Text className="text-2xl font-bold text-neutral-900 mb-3">
        {tDashboard("usdValue", {
          value: "25,00",
        })}
      </Text>

      <View className="flex-row gap-x-3">
        <View className="flex-1">
          <Button title={tDashboard("deposit")} onPress={() => {}} />
        </View>
        <View className="flex-1">
          <Button title={tDashboard("withdraw")} onPress={() => {}} />
        </View>
      </View>
      <View className="h-px w-full bg-neutral-200 my-4" />
      <View className="flex-row items-center justify-between">
        <Text className="text-xs text-neutral-500">
          {tDashboard("forStocks")}
        </Text>
        <Feather name="info" size={16} color={ComponentColors.darkGrey} />
      </View>
      <Text className="text-2xl font-bold text-neutral-900 mb-3">
        30,00 USD
      </Text>

      <View className="flex-row gap-x-3">
        <View className="flex-1">
          <Button title={tDashboard("exchange")} onPress={() => {}} />
        </View>
        <View className="flex-1">
          <Button title={tDashboard("buy")} onPress={() => {}} />
        </View>
      </View>
    </View>
  );
}
