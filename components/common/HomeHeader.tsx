import { Feather } from "@expo/vector-icons";
import { Text, View } from "react-native";
import { TRANSLATIONS_NAMESPACES } from "@/constants/translations";
import { useTranslation } from "react-i18next";
import { ComponentColors } from "@/constants/colors";

export default function HomeHeader() {
  const { t: tDashboard } = useTranslation(TRANSLATIONS_NAMESPACES.DASHBOARD);
  return (
    <View className="flex-row items-center justify-between">
      <View className="flex-row items-center gap-x-3">
        <View className="w-9 h-9 rounded-full items-center justify-center bg-neutral-200">
          <Text className="text-xs font-semibold text-neutral-700">
            {tDashboard("userInitials", {
              initials: "DS",
            })}
          </Text>
        </View>
        <Text className="text-base font-medium text-neutral-900">
          {tDashboard("welcomeMessage", {
            name: "David",
          })}
        </Text>
      </View>
      <View className="flex-row items-center gap-x-3">
        <Feather
          onPress={() => console.log("bell")}
          name="bell"
          size={20}
          color={ComponentColors.darkGrey}
        />
        <Feather
          onPress={() => console.log("settings")}
          name="settings"
          size={20}
          color={ComponentColors.darkGrey}
        />
      </View>
    </View>
  );
}
