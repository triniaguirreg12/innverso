import { Text, View, Pressable } from "react-native";
import Button from "../common/Button";
import { useTranslation } from "react-i18next";
import { TRANSLATIONS_NAMESPACES } from "@/constants/translations";
import InfoIcon from "@/assets/svg/info.svg";
import { ComponentColors } from "@/constants/Colors";
import DashboardModal from "../common/Modals/DashboardModal";
import InfoModalIcon from "@/assets/svg/info-modal.svg";
import { useState, useMemo, useCallback } from "react";
import Modal from "../common/Modals/Modal";

type DialogKey = "current" | "forStocks";

export default function BalanceContainer() {
  const { t: tDashboard } = useTranslation(TRANSLATIONS_NAMESPACES.DASHBOARD);
  const [activeDialog, setActiveDialog] = useState<DialogKey | null>(null);

  const openDialog = useCallback((key: DialogKey) => {
    setActiveDialog(key);
  }, []);

  const closeDialog = useCallback(() => {
    setActiveDialog(null);
  }, []);
  const isOpen = (key: DialogKey) => activeDialog === key;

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
        <Pressable accessibilityRole="button" onPress={() => openDialog("current")}>
          <InfoIcon height={16} width={16} color={ComponentColors.makoGrey} />
        </Pressable>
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
        <Pressable accessibilityRole="button" onPress={() => openDialog("forStocks")} >
          <InfoIcon height={16} width={16} color={ComponentColors.makoGrey} />
        </Pressable>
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
      <Modal
        visible={isOpen("current")}
        title={tDashboard("modals.current.title")}
        content={tDashboard("modals.current.content")}
        onCancel={closeDialog}
        onAccept={closeDialog}
        showCancelButton
        showAcceptButton
        cancelLabel={tDashboard("modals.current.cancelLabel")}
        acceptLabel={tDashboard("modals.current.acceptLabel")}
        CustomIcon={InfoModalIcon}
      />
      <Modal
        visible={isOpen("forStocks")}
        title={tDashboard("modals.forStocks.title")}
        content={tDashboard("modals.forStocks.content")}
        onCancel={closeDialog}
        onAccept={closeDialog}
        showCancelButton
        showAcceptButton
        cancelLabel={tDashboard("modals.forStocks.cancelLabel")}
        acceptLabel={tDashboard("modals.forStocks.acceptLabel")}
        CustomIcon={InfoModalIcon}
      />
    </View>
  );
}
