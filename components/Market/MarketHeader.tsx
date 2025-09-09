import InfoIcon from '@/assets/svg/info.svg';
import { Modal } from '@/components/common/Modals/Modal';
import React from 'react';
import { Pressable, Text, View } from 'react-native';

interface MarketHeaderProps {
  title: string;
  infoTitle: string;
  infoContent: string;
}

export function MarketHeader({ title, infoTitle, infoContent }: MarketHeaderProps) {
  const [visible, setVisible] = React.useState(false);

  function openInfo() {
    setVisible(true);
  }

  function closeInfo() {
    setVisible(false);
  }

  return (
    <View className="px-5 pt-5">
      <View className="flex-row items-center justify-between">
        <Text className="text-base text-neutral-900">{title}</Text>
        <Pressable accessibilityLabel="Información" accessibilityRole="button" onPress={openInfo}>
          <InfoIcon height={24} width={24} />
        </Pressable>
      </View>

      <Modal
        visible={visible}
        title={infoTitle}
        content={infoContent}
        onCancel={closeInfo}
        onAccept={closeInfo}
      />
    </View>
  );
}

export default MarketHeader;
