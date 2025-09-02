import { Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import BaseButton from "../BaseButton";

export default function BalanceContainer() {
    return (
        <View className="rounded-2xl p-4 border border-neutral-200 bg-white">
            <Text className="text-lg font-semibold text-neutral-900 mb-3">Balances disponibles</Text>
            <View className="h-px w-full bg-neutral-200" />
            <View className="flex-row items-center justify-between mt-4">
                <Text className="text-xs text-neutral-500">Actual</Text>
                <Feather name="info" size={16} color="#6b7280" />
            </View>
            <Text className="text-2xl font-bold text-neutral-900 mb-3">25,00 USD</Text>

            <View className="flex-row gap-x-3">
                <BaseButton title="Depositar" onPress={() => {}} />
                <BaseButton title="Retirar" onPress={() => {}} />
            </View>
            <View className="h-px w-full bg-neutral-200 my-4" />
            <View className="flex-row items-center justify-between">
                <Text className="text-xs text-neutral-500">Para acciones</Text>
                <Feather name="info" size={16} color="#6b7280" />
            </View>
            <Text className="text-2xl font-bold text-neutral-900 mb-3">30,00 USD</Text>

            <View className="flex-row gap-x-3">
            <BaseButton title="Intercambiar" onPress={() => {}} />
            <BaseButton title="Comprar acciones" onPress={() => {}} />
            </View>
        </View>

    )
}