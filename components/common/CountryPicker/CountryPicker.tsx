import { ComponentColors } from '@/constants/Colors';
import { dSizeX0_75, dSizeX0_625 } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import CountrySelect, { ICountry } from 'react-native-country-select';

interface CountryPickerComponentProps {
  selectedCountry: ICountry | null;
  onChangeSelectedCountry: (country: ICountry) => void;
  disabled?: boolean;
}

export default function CountryPickerComponent({
  selectedCountry,
  onChangeSelectedCountry,
  disabled = false
}: CountryPickerComponentProps) {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const [showPicker, setShowPicker] = useState(false);

  const handleCountrySelect = useCallback(
    (country: ICountry) => {
      onChangeSelectedCountry(country);
      setShowPicker(false);
    },
    [onChangeSelectedCountry]
  );

  return (
    <>
      <Pressable
        onPress={() => !disabled && setShowPicker(true)}
        disabled={disabled}
        style={{
          backgroundColor: disabled ? ComponentColors.tertiary[500] : ComponentColors.grayPhoneBackground,
          borderRadius: dSizeX0_75,
          borderWidth: 0.6,
          paddingVertical: dSizeX0_625,
          borderColor: ComponentColors.grayPhoneBorder,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 12,
          opacity: disabled ? 0.6 : 1
        }}
      >
        <View className="flex-1 flex-row items-center">
          {selectedCountry ? (
            <>
              <Text className="mr-2 text-2xl text-white">{selectedCountry.flag}</Text>
              <Text className="text-lg text-white">
                {selectedCountry.translations?.spa?.common || selectedCountry.name.common}
              </Text>
            </>
          ) : (
            <Text className="text-lg text-country-placeholder">{tCommon('selectCountry')}</Text>
          )}
        </View>
        {!disabled && <Text className="text-lg text-country-placeholder">▼</Text>}
      </Pressable>

      <CountrySelect
        visible={showPicker}
        onClose={() => setShowPicker(false)}
        onSelect={handleCountrySelect}
        theme="dark"
        modalType="popup"
        visibleCountries={['US', 'MX', 'CO', 'AR', 'CL', 'PE']}
        language="spa"
        searchPlaceholder={tCommon('searchCountry')}
        showAlphabetFilter={false}
        countrySelectStyle={{
          backdrop: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)'
          },
          container: {
            backgroundColor: ComponentColors.tertiary[500]
          },
          content: {
            backgroundColor: ComponentColors.tertiary[500]
          },
          searchInput: {
            backgroundColor: ComponentColors.grayPhoneBackground,
            color: ComponentColors.white,
            borderColor: ComponentColors.grayPhoneBorder
          },
          countryName: {
            color: ComponentColors.white
          },
          callingCode: {
            display: 'none'
          },
          sectionTitle: {
            color: ComponentColors.white
          }
        }}
      />
    </>
  );
}
