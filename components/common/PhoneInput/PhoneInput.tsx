import { ComponentColors } from '@/constants/Colors';
import { dSizeX0_75, dSizeX0_625 } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useTranslation } from 'react-i18next';
import PhoneInput, { ICountry } from 'react-native-international-phone-number';
import { IPhoneInputStyles } from 'react-native-international-phone-number/lib/interfaces/phoneInputStyles';

type PhoneInputComponentProps = {
  inputValue: string;
  onChangePhoneNumber: (phoneNumber: string) => void;
  selectedCountry: ICountry | null;
  onChangeSelectedCountry: (country: ICountry) => void;
  defaultCountryCode?: string;
};

export default function PhoneInputComponent({
  inputValue,
  onChangePhoneNumber,
  selectedCountry,
  onChangeSelectedCountry,
  defaultCountryCode = 'US'
}: PhoneInputComponentProps) {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  return (
    <PhoneInput
      value={inputValue}
      onChangePhoneNumber={onChangePhoneNumber}
      selectedCountry={selectedCountry}
      onChangeSelectedCountry={onChangeSelectedCountry}
      defaultCountry={defaultCountryCode}
      placeholder={tCommon('phoneNumber')}
      popularCountries={['US', 'MX', 'CO', 'AR', 'CL', 'CR']}
      phoneInputStyles={{
        divider: {
          display: 'none'
        },
        caret: {
          display: 'none'
        },
        container: {
          backgroundColor: ComponentColors.grayPhoneBackground,
          borderRadius: dSizeX0_75,
          borderWidth: 0.6,
          paddingVertical: dSizeX0_625,
          borderColor: ComponentColors.grayPhoneBorder
        },
        flagContainer: {
          backgroundColor: ComponentColors.transparent,
          borderRightWidth: 1,
          borderRightColor: ComponentColors.grayPhoneBorder
        },
        callingCode: {
          color: ComponentColors.white
        },
        input: {
          color: ComponentColors.white
        }
      }}
    />
  );
}
