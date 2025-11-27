import InfoIcon from '@/assets/svg/info.svg';
import { Modal } from '@/components/common/Modals/Modal';
import { dSizeX1_5 } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';

interface MarketHeaderProps {
  title: string;
  infoTitle: string;
  infoContent: string;
}

export function MarketHeader({ title, infoTitle, infoContent }: MarketHeaderProps) {
  const [visible, setVisible] = useState(false);
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);

  const openInfo = () => {
    setVisible(true);
  };

  const closeInfo = () => {
    setVisible(false);
  };

  return (
    <View className="px-5 pt-5">
      <View className="flex-row items-center justify-between">
        <Text className="text-base text-neutral-900">{title}</Text>
        <Pressable accessibilityLabel="Información" accessibilityRole="button" onPress={openInfo}>
          <InfoIcon height={dSizeX1_5} width={dSizeX1_5} />
        </Pressable>
      </View>

      <Modal
        visible={visible}
        title={infoTitle}
        content={infoContent}
        onCancel={closeInfo}
        onAccept={closeInfo}
        acceptLabel={tCommon('withdraw')}
        cancelLabel={tCommon('deposit')}
      />
    </View>
  );
}

export default MarketHeader;
