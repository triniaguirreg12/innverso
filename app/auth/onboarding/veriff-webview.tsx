import background from '@/assets/images/background-1.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import LoadingWrapper from '@/components/common/LoadingWrapper';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { Audio } from 'expo-av';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

export default function VeriffWebViewScreen() {
  const router = useRouter();
  const { t: tAuth } = useTranslation(TRANSLATIONS_NAMESPACES.AUTH);
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const { verificationUrl } = useLocalSearchParams<{ verificationUrl: string }>();
  
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [audioPermissionStatus, setAudioPermissionStatus] = useState<string | null>(null);
  const [permissionsGranted, setPermissionsGranted] = useState(false);
  const [isRequestingPermissions, setIsRequestingPermissions] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        // Request camera permission
        const cameraStatus = await requestCameraPermission();
        
        // Request audio permission
        const audioStatus = await Audio.requestPermissionsAsync();
        setAudioPermissionStatus(audioStatus.status);

        if (cameraStatus.granted && audioStatus.granted) {
          setPermissionsGranted(true);
        } else {
          Alert.alert(
            tAuth('permissionsRequired') || 'Permissions Required',
            tAuth('cameraAndMicrophoneNeeded') || 'Camera and microphone access is required for identity verification. Please enable these permissions in your device settings.',
            [
              {
                text: tCommon('cancel') || 'Cancel',
                style: 'cancel',
                onPress: () => router.back()
              },
              {
                text: tCommon('retry') || 'Retry',
                onPress: () => {
                  setIsRequestingPermissions(true);
                  requestCameraPermission();
                }
              }
            ]
          );
        }
      } catch (error) {
        console.error('Error requesting permissions:', error);
        Alert.alert(
          tCommon('error') || 'Error',
          tAuth('permissionError') || 'Failed to request permissions. Please try again.',
          [
            {
              text: tCommon('ok') || 'OK',
              onPress: () => router.back()
            }
          ]
        );
      } finally {
        setIsRequestingPermissions(false);
      }
    })();
  }, []);

  const handleWebViewNavigationStateChange = useCallback((navState: any) => {
    const url = navState.url.toLowerCase();
    if (url === process.env.EXPO_PUBLIC_VERIFF_URL) {
      router.replace(Screens.AUTH_ONBOARDING_PROCESSING_VERIFICATION);
    }
  }, []);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tAuth('verifyYourIdentity')} buildDefaultLeading={false} />

        {isRequestingPermissions ? (
          <LoadingWrapper loading={true}>
            <View />
          </LoadingWrapper>
        ) : !permissionsGranted ? (
          <View className="flex-1 items-center justify-center px-6">
            <Text className="text-center text-lg text-white">
              {tAuth('permissionsNotGranted') || 'Permissions are required to continue with identity verification.'}
            </Text>
          </View>
        ) : (
          <WebView
            source={{ uri: "https://magic.veriff.me/v/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3NjI4OTQ2NjYsInNlc3Npb25faWQiOiI1NWViMTdjNi0xOWNjLTQ0NTYtODc2Mi0wZjI0MjFlZmI4OGIiLCJpaWQiOiJiOWZjNzRiZi00MTZkLTRhODEtYTI3MC1hYjJiNTZhN2QxMWEiLCJ2aWQiOiI5NDhkNjIwZi1iNWZiLTQ1NDQtYThjYy0zOWUyNjcyYTI3YTIiLCJjaWQiOiJmYWxjb24tMSIsImV4cCI6MTc2MzQ5OTQ2Nn0.i0y9CNAWJiMD8opCzA3JCFlZW57laXa9WIOFI7YPCsI" }}
            style={{ flex: 1 }}
            originWhitelist={['*']}
            onLoadStart={() => console.log('Veriff WebView loading started')}
            onLoadEnd={() => console.log('Veriff WebView loading ended')}
            onError={(syntheticEvent) => {
              const { nativeEvent } = syntheticEvent;
              console.error('WebView error: ', nativeEvent);
            }}
            onNavigationStateChange={handleWebViewNavigationStateChange}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            startInLoadingState={true}
            allowsInlineMediaPlayback={true}
            mediaPlaybackRequiresUserAction={false}
            allowsMediaCapture={true}
            mediaCapturePermissionGrantType="grantIfSameHostElsePrompt"
          />
        )}
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
