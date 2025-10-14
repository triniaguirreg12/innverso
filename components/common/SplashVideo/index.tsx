import { VideoView, useVideoPlayer } from 'expo-video';
import { useEffect } from 'react';
import { StyleSheet } from 'react-native';

interface SplashVideoProps {
  onFinish: () => void;
}

export const SplashVideo = ({ onFinish }: SplashVideoProps) => {
  const player = useVideoPlayer(require('../../../assets/videos/splash.mp4'), player => {
    player.loop = false;
    player.play();
  });

  useEffect(() => {
    const subscription = player.addListener('playToEnd', () => {
      onFinish();
    });

    return () => {
      subscription?.remove();
    };
  }, [player, onFinish]);

  return (
    <VideoView
      style={StyleSheet.absoluteFill}
      player={player}
      allowsFullscreen={false}
      allowsPictureInPicture={false}
      contentFit="cover"
      nativeControls={false}
    />
  );
};
