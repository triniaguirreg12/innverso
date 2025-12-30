import background from '@/assets/images/background-1.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import CountryPickerComponent from '@/components/common/CountryPicker';
import { BaseInput } from '@/components/common/Input/BaseInput';
import { ComponentColors } from '@/constants/Colors';
import {
  COUNTRIES_WITH_TAX_ID_PRELOADED,
  DOCUMENTATION_BY_COUNTRY,
  GENERIC_TAX_ID_REGEX,
  getTributaryInformation
} from '@/constants/documentationRegex';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useConvertToFullUser, useSoftUserMe, useUpdateSoftUser } from '@/lib/api/auth';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useRouter } from 'expo-router';
import { Skeleton } from 'moti/skeleton';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TouchableWithoutFeedback,
  View
} from 'react-native';
import { ICountry, getCountryByCca2 } from 'react-native-country-select';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Toast } from 'toastify-react-native';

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
  const [taxIdNumber, setTaxIdNumber] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showDocumentTypePicker, setShowDocumentTypePicker] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<ICountry | null>(null);
  const [triggerValidations, setTriggerValidations] = useState(false);
  const [documentNumberError, setDocumentNumberError] = useState('');
  const [taxIdNumberError, setTaxIdNumberError] = useState('');

  const handleSelectCountry = useCallback((country: ICountry) => {
    setSelectedCountry(country);
    setDocumentNumberError('');
    setTaxIdNumberError('');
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
  const { data: softUser, isLoading } = useSoftUserMe(true);

  useEffect(() => {
    if (softUser?.session) {
      if (softUser.session.firstName) {
        setFirstName(softUser.session.firstName);
      }
      if (softUser.session.lastName) {
        setLastName(softUser.session.lastName);
      }
      if (softUser.date_of_birth) {
        setDateOfBirth(softUser.date_of_birth);
        const parsedDate = parseDateFromYYYYMMDD(softUser.date_of_birth);
        if (parsedDate) {
          setSelectedDate(parsedDate);
        }
      }
      if (softUser.session.country && !selectedCountry) {
        const country = getCountryByCca2(softUser.session.country);
        if (country) {
          setSelectedCountry(country);
        }
      }

      if (softUser.session.documentNumber) {
        setDocumentNumber(softUser.session.documentNumber);
      }

      if (
        COUNTRIES_WITH_TAX_ID_PRELOADED.includes(softUser.session.country || '') &&
        softUser.session.documentNumber
      ) {
        setTaxIdNumber(softUser.session.documentNumber);
      }

      if (softUser.session.label) {
        const matchingDocType = DOCUMENT_TYPES.find(docType => docType.value === softUser.session?.label);
        if (matchingDocType) {
          setSelectedDocumentType(matchingDocType);
        }
      }
    }
  }, [softUser, selectedCountry]);

  const handleSelectDocumentType = useCallback((docType: DocumentType) => {
    setSelectedDocumentType(docType);
    setShowDocumentTypePicker(false);
    setDocumentNumberError('');
  }, []);

  const getTaxIdRegexError = useCallback(
    (tributaryId: string, countryCode: string): string => {
      if (!tributaryId || !countryCode) return '';

      const countryConfig = DOCUMENTATION_BY_COUNTRY[countryCode];
      const tributaryRegex = countryConfig?.tributaryRegex || GENERIC_TAX_ID_REGEX;

      if (tributaryId) {
        const regex = new RegExp(tributaryRegex);
        if (!regex.test(tributaryId)) {
          return tAuth('validateKycTaxIdNumberInvalidError');
        }
      }

      return '';
    },
    [tAuth]
  );

  const getTaxIdLabel = useCallback((): string => {
    if (!selectedCountry?.cca2) return tAuth('taxIdNumber');

    const tributaryInfo = getTributaryInformation(selectedCountry.cca2);
    return tributaryInfo.tributaryId || tAuth('taxIdNumber');
  }, [selectedCountry, tAuth]);

  const formatDateToYYYYMMDD = useCallback((date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }, []);

  const parseDateFromYYYYMMDD = useCallback((dateString: string): Date | null => {
    if (!dateString || dateString.length !== 10) return null;
    const [year, month, day] = dateString.split('-').map(Number);
    if (isNaN(year) || isNaN(month) || isNaN(day)) return null;
    const date = new Date(year, month - 1, day);
    if (date.getFullYear() !== year || date.getMonth() + 1 !== month || date.getDate() !== day) {
      return null;
    }
    return date;
  }, []);

  const formatDateForDisplay = useCallback(
    (date: Date | string | null): string => {
      if (!date) return '';
      let dateObj: Date;
      if (typeof date === 'string') {
        const parsed = parseDateFromYYYYMMDD(date);
        if (!parsed) return date;
        dateObj = parsed;
      } else {
        dateObj = date;
      }
      const day = String(dateObj.getDate()).padStart(2, '0');
      const month = String(dateObj.getMonth() + 1).padStart(2, '0');
      const year = dateObj.getFullYear();
      return `${day}/${month}/${year}`;
    },
    [parseDateFromYYYYMMDD]
  );

  const handleDateChange = useCallback(
    (event: any, date?: Date) => {
      if (Platform.OS === 'android') {
        setShowDatePicker(false);
      }
      if (event.type === 'set' && date) {
        setSelectedDate(date);
        const formattedDate = formatDateToYYYYMMDD(date);
        setDateOfBirth(formattedDate);
      } else if (Platform.OS === 'ios' && event.type === 'dismissed') {
        setShowDatePicker(false);
      }
    },
    [formatDateToYYYYMMDD]
  );

  const isDateOfBirthPreFilled = Boolean(softUser?.date_of_birth);

  const handleDatePickerPress = useCallback(() => {
    if (!isDateOfBirthPreFilled) {
      setShowDatePicker(true);
    }
  }, [isDateOfBirthPreFilled]);

  const handleContinue = useCallback(async () => {
    setTriggerValidations(true);
    if (
      !firstName ||
      !lastName ||
      !dateOfBirth ||
      !selectedDocumentType ||
      !documentNumber ||
      !taxIdNumber ||
      !selectedCountry ||
      !selectedCountry.cca2
    ) {
      return;
    }

    // Validar formato de fecha YYYY-MM-DD
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(dateOfBirth)) {
      return;
    }

    // Validar que la fecha no sea futura
    const parsedDate = parseDateFromYYYYMMDD(dateOfBirth);
    if (!parsedDate || parsedDate > new Date()) {
      return;
    }

    const taxError = getTaxIdRegexError(taxIdNumber, selectedCountry.cca2);
    if (taxError) {
      setTaxIdNumberError(taxError);
      return;
    }

    try {
      console.log('Updating soft user with:', {
        first_name: firstName,
        last_name: lastName,
        date_of_birth: dateOfBirth,
        documentation_type: selectedDocumentType.value,
        document: documentNumber,
        document_country_code: selectedCountry.cca2,
        tax_id_number: taxIdNumber,
        partner_id: process.env.EXPO_PUBLIC_PARTNER_ID || ''
      });

      await updateSoftUser({
        first_name: firstName,
        last_name: lastName,
        date_of_birth: dateOfBirth,
        documentation_type: selectedDocumentType.value,
        document: documentNumber,
        document_country_code: selectedCountry.cca2,
        tax_id_number: taxIdNumber
      });

      console.log('Converting to full user with:', {
        partner_id: process.env.EXPO_PUBLIC_PARTNER_ID || ''
      });

      await convertToFullUser({ partnerId: process.env.EXPO_PUBLIC_PARTNER_ID || '' });

      router.push({
        pathname: Screens.WELCOME_SCREEN
      });
    } catch (error) {
      Toast.error(tAuth('errorSavingPersonalInformation'));
    }
  }, [
    firstName,
    lastName,
    dateOfBirth,
    selectedDocumentType,
    documentNumber,
    taxIdNumber,
    selectedCountry,
    router,
    convertToFullUser,
    updateSoftUser,
    getTaxIdRegexError,
    parseDateFromYYYYMMDD,
    tAuth
  ]);

  const isFormValid =
    firstName && lastName && dateOfBirth && selectedDocumentType && documentNumber && taxIdNumber;

  const isDocumentPreFilled = Boolean(softUser?.session?.documentNumber && softUser?.session?.label);
  const isNamePreFilled = Boolean(softUser?.session?.firstName && softUser?.session?.lastName);
  const shouldShowTaxIdInput = !COUNTRIES_WITH_TAX_ID_PRELOADED.includes(selectedCountry?.cca2 || '');
  const isTaxIdPreFilled = Boolean(
    COUNTRIES_WITH_TAX_ID_PRELOADED.includes(softUser?.session?.country || '') &&
      softUser?.session?.documentNumber
  );

  const PersonalInformationSkeleton = () => (
    <View className="flex-1 px-5 pb-10 pt-4">
      <Skeleton colorMode="dark" width={200} height={32} radius={8} />
      <View className="mt-2">
        <Skeleton colorMode="dark" width="80%" height={20} radius={4} />
      </View>

      <View className="mt-6 gap-y-3">
        {[1, 2, 3, 4, 5, 6].map(item => (
          <View key={item}>
            <Skeleton colorMode="dark" width={120} height={16} radius={4} />
            <View className="mt-2">
              <Skeleton colorMode="dark" width="100%" height={52} radius={12} />
            </View>
          </View>
        ))}
      </View>
    </View>
  );

  if (isLoading) {
    return (
      <BackgroundWrapper background={background}>
        <SafeAreaView className="flex-1 bg-transparent">
          <PrimaryAppBar buildDefaultLeading={false} title={tAuth('createAccount')} />
          <PersonalInformationSkeleton />
        </SafeAreaView>
      </BackgroundWrapper>
    );
  }

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar buildDefaultLeading={false} title={tAuth('createAccount')} />

        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <KeyboardAvoidingView
            className="flex-1"
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
          >
            <ScrollView
              className="flex-1 bg-transparent px-5 pb-10 pt-4"
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{ paddingBottom: 20 }}
            >
              <Text className="mb-2 text-2xl font-bold text-white">{tAuth('personalInformation')}</Text>
              <Text className="mb-6 text-base text-gray-400">{tAuth('personalInformationSubtitle')}</Text>

              <View className="gap-y-3">
                <View>
                  <Text className="mb-2 text-sm text-gray-400">{tAuth('firstName')}</Text>
                  <View style={{ opacity: isNamePreFilled ? 0.6 : 1 }}>
                    <BaseInput
                      className="py-2"
                      hint={tAuth('firstName')}
                      value={firstName}
                      onChangeText={setFirstName}
                      roundedSize="lg"
                      enabled={!isNamePreFilled}
                    />
                  </View>
                </View>

                <View>
                  <Text className="mb-2 text-sm text-gray-400">{tAuth('lastName')}</Text>
                  <View style={{ opacity: isNamePreFilled ? 0.6 : 1 }}>
                    <BaseInput
                      className="py-2"
                      hint={tAuth('lastName')}
                      value={lastName}
                      onChangeText={setLastName}
                      roundedSize="lg"
                      enabled={!isNamePreFilled}
                    />
                  </View>
                </View>

                <View>
                  <Text className="mb-2 text-sm text-gray-400">{tAuth('dateOfBirth')}</Text>
                  {isDateOfBirthPreFilled ? (
                    <View style={{ opacity: 0.6 }}>
                      <BaseInput
                        className="py-2"
                        hint={tAuth('dateOfBirthPlaceholder')}
                        value={formatDateForDisplay(dateOfBirth)}
                        roundedSize="lg"
                        enabled={false}
                      />
                    </View>
                  ) : (
                    <>
                      <Pressable onPress={handleDatePickerPress}>
                        <BaseInput
                          className="py-2"
                          hint={tAuth('dateOfBirthPlaceholder')}
                          value={selectedDate ? formatDateForDisplay(selectedDate) : ''}
                          roundedSize="lg"
                          enabled={false}
                          pointerEvents="none"
                        />
                      </Pressable>
                      {showDatePicker && (
                        <DateTimePicker
                          value={selectedDate || new Date()}
                          mode="date"
                          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                          onChange={handleDateChange}
                          maximumDate={new Date()}
                          minimumDate={new Date(1900, 0, 1)}
                        />
                      )}
                    </>
                  )}
                  {triggerValidations && !dateOfBirth && (
                    <Text className="mt-1 text-sm text-red-500">{tAuth('requiredErrorMessage')}</Text>
                  )}
                </View>

                <View>
                  <Text className="mb-2 text-sm text-gray-400">{tAuth('selectCountryForDocument')}</Text>
                  <View className="w-full">
                    <CountryPickerComponent
                      selectedCountry={selectedCountry}
                      onChangeSelectedCountry={handleSelectCountry}
                      disabled={isDocumentPreFilled}
                    />
                  </View>
                </View>

                <View>
                  <Text className="mb-2 text-sm text-gray-400">{tAuth('documentType')}</Text>
                  <Pressable
                    onPress={() => !isDocumentPreFilled && setShowDocumentTypePicker(!showDocumentTypePicker)}
                    disabled={isDocumentPreFilled}
                  >
                    <View
                      style={{
                        backgroundColor: ComponentColors.tertiary[500],
                        borderRadius: 12,
                        padding: 16,
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        opacity: isDocumentPreFilled ? 0.6 : 1
                      }}
                    >
                      <Text className="text-base text-white">
                        {selectedDocumentType
                          ? tAuth(selectedDocumentType.labelKey)
                          : tAuth('selectDocumentType')}
                      </Text>
                      {!isDocumentPreFilled && (
                        <Text className="text-white">{showDocumentTypePicker ? '▲' : '▼'}</Text>
                      )}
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
                  <View style={{ opacity: isDocumentPreFilled ? 0.6 : 1 }}>
                    <BaseInput
                      className="py-2"
                      hint={tAuth('documentNumber')}
                      value={documentNumber}
                      onChangeText={text => {
                        setDocumentNumber(text);
                        if (triggerValidations) {
                          setDocumentNumberError('');
                        }
                      }}
                      roundedSize="lg"
                      enabled={!isDocumentPreFilled}
                      maxLength={30}
                    />
                    {triggerValidations && documentNumberError && (
                      <Text className="mt-1 text-sm text-red-500">{documentNumberError}</Text>
                    )}
                    {triggerValidations && !documentNumber && (
                      <Text className="mt-1 text-sm text-red-500">{tAuth('requiredErrorMessage')}</Text>
                    )}
                  </View>
                </View>
                <View>
                  <Text className="mb-2 text-sm text-gray-400">{getTaxIdLabel()}</Text>
                  <View style={{ opacity: isTaxIdPreFilled ? 0.6 : 1 }}>
                    <BaseInput
                      enabled={!isTaxIdPreFilled}
                      className="py-2"
                      hint={getTaxIdLabel()}
                      value={taxIdNumber}
                      onChangeText={text => {
                        setTaxIdNumber(text);
                        if (triggerValidations) {
                          setTaxIdNumberError('');
                        }
                      }}
                      roundedSize="lg"
                      maxLength={30}
                    />
                  </View>
                  {triggerValidations && taxIdNumberError && (
                    <Text className="mt-1 text-sm text-red-500">{taxIdNumberError}</Text>
                  )}
                  {triggerValidations && !taxIdNumber && (
                    <Text className="mt-1 text-sm text-red-500">{tAuth('requiredErrorMessage')}</Text>
                  )}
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
          </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
