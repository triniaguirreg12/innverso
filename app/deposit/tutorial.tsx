import background from '@/assets/images/background-2.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { ComponentColors } from '@/constants/Colors';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { router, useLocalSearchParams } from 'expo-router';
import { VideoView, useVideoPlayer } from 'expo-video';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DepositTutorialScreen() {
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const { retailer, address } = useLocalSearchParams<{ retailer?: string; address?: string }>();

  const player = useVideoPlayer(require('@/assets/videos/how-to-en-US.mp4'), player => {
    player.loop = false;
    player.play();
  });

  useEffect(() => {
    // Restart video when screen is focused
    const subscription = player.addListener('playToEnd', () => {
      // Video ended, can restart if needed
    });

    return () => {
      subscription?.remove();
    };
  }, [player]);

  const handleNext = () => {
    router.push({
      pathname: Screens.DEPOSIT_INSTRUCTIONS,
      params: {
        retailer: retailer || '',
        address: address || ''
      }
    });
  };

  const handleRestartVideo = () => {
    player.seekTo(0);
    player.play();
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title="" buildDefaultLeading={false} />
        <View className="flex-1 px-5 pt-4 pb-5">
          <View className="flex-1 justify-center">
            <VideoView
              style={styles.video}
              player={player}
              allowsFullscreen={false}
              allowsPictureInPicture={false}
              contentFit="contain"
              nativeControls={true}
            />
          </View>
          <View className="mt-4">
            <Button
              className="py-3"
              title={tDeposit('tutorialNext')}
              onPress={handleNext}
              intent="primary"
            />
          </View>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

const styles = StyleSheet.create({
  video: {
    width: '100%',
    height: 300,
    backgroundColor: ComponentColors.tertiary[500]
  }
});

