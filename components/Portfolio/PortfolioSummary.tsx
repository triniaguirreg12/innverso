import { Feather } from "@expo/vector-icons";
import { Text, View } from "react-native";
import BaseButton from "../BaseButton";

export default function PortfolioSummary() {
    return (
        <View className="rounded-2xl p-5 items-center gap-y-3 bg-neutral-100">
          <View className="flex-row items-center gap-x-2">
            <Text className="text-base text-neutral-900">Portfolio</Text>
            <Feather name="eye" size={16} color="#6b7280" />
          </View>
          <Text className="text-5xl font-extrabold tracking-tight text-neutral-900">
            50,00 USD
          </Text>
          <View className="px-3 py-1.5 rounded-full border border-green-200 bg-green-50">
            <Text className="text-xs text-green-600">▲ 20,4%</Text>
          </View>

          {/* Hacer que el botón ocupe todo el ancho */}
          <View className="flex-row gap-x-3">
            <BaseButton title="Ver detalle" onPress={() => {}} />
          </View>
        </View>
    )
}