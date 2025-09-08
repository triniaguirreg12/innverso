import React from "react";
import { Modal as RNModal, View, Text, Pressable } from "react-native";
import Button from "@/components/common/Button";
import InfoIcon from "@/assets/svg/info-modal.svg";

interface ModalProps {
  visible: boolean;
  title: string;
  content?: string;
  onCancel?: () => void;
  onAccept?: () => void;
  onlyShowCross?: boolean;
  cancelLabel?: string;
  acceptLabel?: string;
  showCloseIcon?: boolean;
  showCancelButton?: boolean;
  showAcceptButton?: boolean;
  CustomIcon?: React.FC<any>;
}

export function Modal({
  visible,
  title,
  content,
  onCancel,
  onAccept,
  onlyShowCross,
  cancelLabel,
  acceptLabel,
  showCloseIcon = true,
  showCancelButton = false,
  showAcceptButton = true,
  CustomIcon,
}: ModalProps) {
  const EffectiveIcon = (CustomIcon || InfoIcon) as React.ComponentType<any>;
  function handleClose() {
    if (onCancel) onCancel();
  }

  return (
    <RNModal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={handleClose}
    >
      <View className="flex-1 items-center justify-center bg-black/50 px-4">
        <Pressable
          accessibilityRole="button"
          onPress={handleClose}
          className="absolute inset-0"
        />

        <View className="w-[90%] max-w-[400px] rounded-2xl border border-neutral-200 bg-white p-6 shadow-lg shadow-black/10">
          {showCloseIcon && !onlyShowCross ? (
            <Pressable
              accessibilityLabel="Close"
              accessibilityRole="button"
              hitSlop={10}
              onPress={handleClose}
              className="absolute right-3 top-3 h-8 w-8 items-center justify-center"
            >
              <Text className="text-2xl leading-none text-neutral-900">×</Text>
            </Pressable>
          ) : null}

          <View className="mt-1 flex-row items-center justify-center">
            <EffectiveIcon height={60} width={60} />
            {onlyShowCross ? (
              <Pressable
                accessibilityLabel="Close"
                accessibilityRole="button"
                hitSlop={10}
                onPress={handleClose}
                className="ml-2 h-4 w-4 items-center justify-center"
              >
                <Text className="-mt-1 text-xl text-neutral-900">×</Text>
              </Pressable>
            ) : null}
          </View>

          <View className="mt-4 items-center">
            <Text className="text-center text-base font-semibold text-neutral-900">
              {title}
            </Text>
          </View>

          {content ? (
            <View className="mt-2 items-center">
              <Text className="text-center text-sm text-neutral-500">{content}</Text>
            </View>
          ) : null}

          {!onlyShowCross ? (
            <View className="mt-6 flex-row gap-x-3">
              {showCancelButton ? (
                  <Button
                    title={cancelLabel || "Depositar"}
                    onPress={onCancel || handleClose}
                    intent="primarySquare"
                    width="full"
                    className="bg-black border-black"
                  />
              ) : null}

              {showAcceptButton ? (
                  <Button
                    title={acceptLabel || "Retirar"}
                    onPress={onAccept || handleClose}
                    intent="secondarySquare"
                    width="full"
                    className="border-black text-black"
                  />
              ) : null}
            </View>
          ) : null}
        </View>
      </View>
    </RNModal>
  );
}

export default Modal;


