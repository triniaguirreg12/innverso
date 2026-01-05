import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { settingsActions, SupportedLocale, useLocale } from '@/lib/store/settingsStore';
import { useTranslation } from 'react-i18next';
import { Modal, Pressable, Text, View } from 'react-native';

interface LanguageSelectorProps {
  visible: boolean;
  onClose: () => void;
}

interface LanguageOption {
  code: SupportedLocale;
  name: string;
  flag: string;
}

export default function LanguageSelector({ visible, onClose }: LanguageSelectorProps) {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const currentLocale = useLocale();

  const languages: LanguageOption[] = [
    { code: 'es', name: tCommon('spanish'), flag: '🇪🇸' },
    { code: 'en', name: tCommon('english'), flag: '🇺🇸' }
  ];

  const handleSelectLanguage = (locale: SupportedLocale) => {
    settingsActions.setLocale(locale);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable className="flex-1 justify-end bg-black/50" onPress={onClose}>
        <Pressable className="rounded-t-3xl bg-white px-5 pb-10 pt-5" onPress={e => e.stopPropagation()}>
          <View className="mb-5 flex-row items-center justify-between">
            <Pressable onPress={onClose}>
              <Text className="text-lg">✕</Text>
            </Pressable>
            <Text className="text-center text-lg font-bold text-neutral-900">{tCommon('selectLanguage')}</Text>
            <View className="w-5" />
          </View>

          <View className="gap-y-2">
            {languages.map(language => (
              <Pressable
                key={language.code}
                onPress={() => handleSelectLanguage(language.code)}
                className={`flex-row items-center gap-x-4 rounded-xl px-6 py-4 ${
                  currentLocale === language.code ? 'bg-primary-100' : 'bg-neutral-50'
                }`}
              >
                <Text className="text-3xl">{language.flag}</Text>
                <Text
                  className={`text-base ${
                    currentLocale === language.code ? 'font-semibold text-primary-700' : 'text-neutral-900'
                  }`}
                >
                  {language.name}
                </Text>
                {currentLocale === language.code && (
                  <View className="ml-auto">
                    <Text className="text-primary-700">✓</Text>
                  </View>
                )}
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

