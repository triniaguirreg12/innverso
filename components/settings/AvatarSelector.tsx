import PencilIcon from '@/assets/svg/pencil.svg';
import UserIcon from '@/assets/svg/user.svg';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useAvatarMutations } from '@/lib/api/user/useUpdateAvatar';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActionSheetIOS, Alert, Image, Platform, Pressable, Text, View } from 'react-native';

interface AvatarSelectorProps {
  avatarUrl?: string | null;
  onAvatarUpdated?: () => void;
}

const AVATAR_SIZE = 120;

export default function AvatarSelector({ avatarUrl, onAvatarUpdated }: AvatarSelectorProps) {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const { updateAvatar, removeAvatar } = useAvatarMutations();
  const [isLoading, setIsLoading] = useState(false);

  const pickImageFromCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(tCommon('error'), tCommon('somethingWentWrong'));
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: 'images',
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8
    });

    if (!result.canceled && result.assets[0]) {
      await uploadAvatar(result.assets[0].uri);
    }
  };

  const pickImageFromLibrary = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(tCommon('error'), tCommon('somethingWentWrong'));
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: 'images',
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8
    });

    if (!result.canceled && result.assets[0]) {
      await uploadAvatar(result.assets[0].uri);
    }
  };

  const uploadAvatar = async (imageUri: string) => {
    setIsLoading(true);
    try {
      await updateAvatar.mutateAsync({ imageUri });
      Alert.alert(tCommon('success'), tCommon('avatarUploadSuccess'));
      onAvatarUpdated?.();
    } catch {
      Alert.alert(tCommon('error'), tCommon('avatarUploadError'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveAvatar = async () => {
    setIsLoading(true);
    try {
      await removeAvatar.mutateAsync();
      Alert.alert(tCommon('success'), tCommon('avatarRemoveSuccess'));
      onAvatarUpdated?.();
    } catch {
      Alert.alert(tCommon('error'), tCommon('avatarRemoveError'));
    } finally {
      setIsLoading(false);
    }
  };

  const showActionSheet = () => {
    const options = [
      tCommon('takePhoto'),
      tCommon('chooseFromLibrary'),
      ...(avatarUrl ? [tCommon('removePhoto')] : []),
      tCommon('dismiss')
    ];

    const cancelButtonIndex = options.length - 1;
    const destructiveButtonIndex = avatarUrl ? options.length - 2 : undefined;

    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options,
          cancelButtonIndex,
          destructiveButtonIndex
        },
        buttonIndex => {
          if (buttonIndex === 0) {
            pickImageFromCamera();
          } else if (buttonIndex === 1) {
            pickImageFromLibrary();
          } else if (buttonIndex === 2 && avatarUrl) {
            handleRemoveAvatar();
          }
        }
      );
    } else {
      Alert.alert(
        tCommon('selectLanguage'),
        undefined,
        [
          { text: tCommon('takePhoto'), onPress: pickImageFromCamera },
          { text: tCommon('chooseFromLibrary'), onPress: pickImageFromLibrary },
          ...(avatarUrl ? [{ text: tCommon('removePhoto'), onPress: handleRemoveAvatar, style: 'destructive' as const }] : []),
          { text: tCommon('dismiss'), style: 'cancel' as const }
        ]
      );
    }
  };

  return (
    <Pressable onPress={showActionSheet} disabled={isLoading} className="items-center">
      <View className="relative">
        <View
          style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }}
          className="items-center justify-center overflow-hidden rounded-full bg-neutral-300"
        >
          {avatarUrl ? (
            <Image
              source={{ uri: avatarUrl }}
              style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }}
              className="rounded-full"
            />
          ) : (
            <UserIcon width={64} height={64} color="#5B7A8A" />
          )}
        </View>
        <View className="absolute -bottom-1 -right-1 h-11 w-11 items-center justify-center rounded-full border-2 border-secondary-500 bg-secondary-500 shadow-md">
          <PencilIcon width={20} height={20} color="#343434" />
        </View>
      </View>
      {isLoading && <Text className="mt-2 text-sm text-neutral-500">{tCommon('loading')}</Text>}
    </Pressable>
  );
}

