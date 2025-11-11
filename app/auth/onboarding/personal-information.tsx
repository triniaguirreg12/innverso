import background from '@/assets/images/background-1.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import CountryPickerComponent from '@/components/common/CountryPicker';
import { BaseInput } from '@/components/common/Input/BaseInput';
import { ComponentColors } from '@/constants/Colors';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useConvertToFullUser, useUpdateSoftUser } from '@/lib/api/auth';
import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, Pressable, ScrollView, Text, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Toast } from 'toastify-react-native';
import { ICountry } from 'react-native-country-select';

interface DocumentType {
  id: string;
  labelKey: string;
  value: string;
}

export default function PersonalInformationScreen() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [selectedDocumentType, setSelectedDocumentType] = useState<DocumentType | null>(null);
  const [documentNumber, setDocumentNumber] = useState('');
  const [showDocumentTypePicker, setShowDocumentTypePicker] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<ICountry | null>(null);
  const handleSelectCountry = useCallback((country: ICountry) => {
    setSelectedCountry(country);
  }, []);
  const router = useRouter();

  const { t: tAuth } = useTranslation(TRANSLATIONS_NAMESPACES.AUTH);
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);

  const DOCUMENT_TYPES: DocumentType[] = [
    { id: 'PASSPORT', labelKey: 'documentTypePassport', value: 'PASSPORT' },
    { id: 'ID_CARD', labelKey: 'documentTypeNationalId', value: 'ID_CARD' },
    { id: 'DRIVERS_LICENSE', labelKey: 'documentTypeDriversLicense', value: 'DRIVERS_LICENSE' }
  ];
  const { mutateAsync: convertToFullUser, isPending: isConvertingToFullUser } = useConvertToFullUser();
  const { mutateAsync: updateSoftUser, isPending: isUpdating } = useUpdateSoftUser();

  const handleSelectDocumentType = useCallback((docType: DocumentType) => {
    setSelectedDocumentType(docType);
    setShowDocumentTypePicker(false);
  }, []);

  const handleContinue = useCallback(async () => {
    if (!firstName || !lastName || !selectedDocumentType || !documentNumber || !selectedCountry || !selectedCountry.cca2) return;

    try {
      console.log('Updating soft user with:', {
        first_name: firstName,
        last_name: lastName,
        documentation_type: selectedDocumentType.value,
        document: documentNumber,
        document_country_code: selectedCountry.cca2,
        tax_id_number: documentNumber,
        partner_id: process.env.EXPO_PUBLIC_PARTNER_ID || ''
      });

      await updateSoftUser({
        first_name: firstName,
        last_name: lastName,
        documentation_type: selectedDocumentType.value,
        document: documentNumber,
        document_country_code: selectedCountry.cca2,
        // TODO: Add tax id number to the form
        tax_id_number: documentNumber,
      });

      console.log('Converting to full user with:', {
        partner_id: process.env.EXPO_PUBLIC_PARTNER_ID || ''
      });

      await convertToFullUser({ partnerId: process.env.EXPO_PUBLIC_PARTNER_ID || '' });

      console.log('Pushing to welcome screen');

      router.push({
        pathname: Screens.WELCOME_SCREEN
      });
    } catch (error) {
      Toast.error(tAuth('errorSavingPersonalInformation'));
    }
  }, [firstName, lastName, selectedDocumentType, documentNumber, router, convertToFullUser, updateSoftUser, tAuth]);

  const isFormValid = firstName && lastName && selectedDocumentType && documentNumber;

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar buildDefaultLeading={false} title={tAuth('createAccount')} />

        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1">
            <ScrollView className="flex-1 bg-transparent px-5 pb-10 pt-4">
              <Text className="mb-2 text-2xl font-bold text-white">{tAuth('personalInformation')}</Text>
              <Text className="mb-6 text-base text-gray-400">{tAuth('personalInformationSubtitle')}</Text>

          <View className="gap-y-3">
            <View>
              <Text className="mb-2 text-sm text-gray-400">{tAuth('firstName')}</Text>
              <BaseInput
                className="py-2"
                hint={tAuth('firstName')}
                value={firstName}
                onChangeText={setFirstName}
                roundedSize="lg"
              />
            </View>

            <View>
              <Text className="mb-2 text-sm text-gray-400">{tAuth('lastName')}</Text>
              <BaseInput
                className="py-2"
                hint={tAuth('lastName')}
                value={lastName}
                onChangeText={setLastName}
                roundedSize="lg"
              />
            </View>

            <View>
              <Text className="mb-2 text-sm text-gray-400">{tAuth('selectCountryForDocument')}</Text>
              <View className="w-full">
                <CountryPickerComponent
                  selectedCountry={selectedCountry}
                  onChangeSelectedCountry={handleSelectCountry} 
                />
              </View>
            </View>

            <View>
              <Text className="mb-2 text-sm text-gray-400">{tAuth('documentType')}</Text>
              <Pressable onPress={() => setShowDocumentTypePicker(!showDocumentTypePicker)}>
                <View
                  style={{
                    backgroundColor: ComponentColors.tertiary[500],
                    borderRadius: 12,
                    padding: 16,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <Text className="text-base text-white">
                    {selectedDocumentType
                      ? tAuth(selectedDocumentType.labelKey)
                      : tAuth('selectDocumentType')}
                  </Text>
                  <Text className="text-white">{showDocumentTypePicker ? '▲' : '▼'}</Text>
                </View>
              </Pressable>

              {showDocumentTypePicker && (
                <View
                  style={{
                    backgroundColor: ComponentColors.tertiary[500],
                    borderRadius: 12,
                    marginTop: 8,
                    paddingVertical: 8,
                    paddingHorizontal: 12
                  }}
                >
                  {DOCUMENT_TYPES.map(docType => (
                    <Pressable
                      key={docType.id}
                      onPress={() => handleSelectDocumentType(docType)}
                      style={{
                        paddingVertical: 12,
                        paddingHorizontal: 8,
                        borderRadius: 8,
                        backgroundColor:
                          selectedDocumentType?.id === docType.id
                            ? ComponentColors.tertiary[400]
                            : 'transparent'
                      }}
                    >
                      <Text className="text-base text-white">{tAuth(docType.labelKey)}</Text>
                    </Pressable>
                  ))}
                </View>
              )}
            </View>

            <View>
              <Text className="mb-2 text-sm text-gray-400">{tAuth('documentNumber')}</Text>
              <BaseInput
                className="py-2"
                hint={tAuth('documentNumber')}
                value={documentNumber}
                onChangeText={setDocumentNumber}
                roundedSize="lg"
              />
            </View>
          </View>
            </ScrollView>

            <View className="px-5 pb-5">
              <Button
                className="py-3"
                onPress={handleContinue}
                title={isConvertingToFullUser || isUpdating ? tCommon('loading') : tAuth('continue')}
                disabled={!isFormValid || isConvertingToFullUser || isUpdating}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
