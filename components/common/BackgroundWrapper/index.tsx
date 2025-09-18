import { ImageBackground, ImageSourcePropType, View } from 'react-native';

export default function BackgroundWrapper({
  children,
  background
}: {
  children: React.ReactNode;
  background: ImageSourcePropType;
}) {
  return (
    <View className="flex-1 bg-cod-gray">
      <ImageBackground
        source={background}
        className="absolute inset-0"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />
      {children}
    </View>
  );
}
