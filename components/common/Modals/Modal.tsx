import InfoIcon from '@/assets/svg/info-modal.svg';
import Button from '@/components/common/Button';
import { dSizeX3_75 } from '@/constants/dimensions';
import React from 'react';
import { Pressable, Modal as RNModal, Text, View } from 'react-native';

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
  CustomIcon
}: ModalProps) {
  const EffectiveIcon = (CustomIcon || InfoIcon) as React.ComponentType<any>;
  function handleClose() {
    if (onCancel) onCancel();
  }

  return (
    <RNModal transparent animationType="fade" visible={visible} onRequestClose={handleClose}>
      <View className="flex-1 items-center justify-center bg-black/90 px-4">
        <Pressable accessibilityRole="button" onPress={handleClose} className="absolute inset-0" />
        <View className="w-[90%] max-w-[400px] gap-y-3 rounded-2xl bg-primary-900 px-6 py-8 shadow-lg shadow-black/10">
          {showCloseIcon && !onlyShowCross ? (
            <Pressable
              accessibilityLabel="Close"
              accessibilityRole="button"
              hitSlop={10}
              onPress={handleClose}
              className="absolute right-3 top-3 h-8 w-8 items-center justify-center"
            >
              <Text className="text-4xl font-semibold leading-none text-white">×</Text>
            </Pressable>
          ) : null}

          <View className="mt-1 flex-row items-center justify-center">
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
            <Text className="text-center text-xl font-bold text-white">{title}</Text>
          </View>

          {content ? (
            <View className="mt-2 items-center">
              <Text className="text-md text-center font-normal text-white">{content}</Text>
            </View>
          ) : null}

          {!onlyShowCross ? (
            <View className="mt-6 h-28 flex-col gap-y-3">
              {showCancelButton ? (
                <Button
                  title={cancelLabel || 'Depositar'}
                  onPress={onCancel || handleClose}
                  intent="secondary"
                  width="full"
                />
              ) : null}

              {showAcceptButton ? (
                <Button
                  title={acceptLabel || 'Retirar'}
                  onPress={onAccept || handleClose}
                  intent="primary"
                  width="full"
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
