import background from '@/assets/images/background-1.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import CountryPickerComponent from '@/components/common/CountryPicker';
import { BaseInput } from '@/components/common/Input/BaseInput';
import { ComponentColors } from '@/constants/Colors';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useUpdateSoftUser } from '@/lib/api/auth';
import { useSearchPlace } from '@/lib/api/geolocation';
import { useGetCoordinatesFromAddress } from '@/lib/api/geolocation/useSearchPlace';
import { authActions } from '@/lib/store';
import type { ParsedAddress, SearchedPlace } from '@/lib/types/geolocation';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  Keyboard,
  Pressable,
  ScrollView,
  Text,
  TouchableWithoutFeedback,
  View
} from 'react-native';
import { ICountry, getCountryByCca2 } from 'react-native-country-select';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Toast } from 'toastify-react-native';

export default function OperationalAddressScreen() {
  const { countryCode } = useLocalSearchParams<{ countryCode: string }>();
  const [selectedCountry, setSelectedCountry] = useState<ICountry | null>(() => {
    if (countryCode) {
      const country = getCountryByCca2(countryCode);
      return country || null;
    }
    return null;
  });
  const [streetAddress, setStreetAddress] = useState('');
  const [apartment, setApartment] = useState('');
  const [hasSelectedFromList, setHasSelectedFromList] = useState(false);
  const [searchedPlaces, setSearchedPlaces] = useState<SearchedPlace[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState<SearchedPlace | null>(null);
  const [parsedAddress, setParsedAddress] = useState<ParsedAddress | null>(null);
  const router = useRouter();

  const { t: tAuth } = useTranslation(TRANSLATIONS_NAMESPACES.AUTH);
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const { mutateAsync: searchPlacesMutation, isPending: isSearching } = useSearchPlace();
  const { mutateAsync: updateSoftUser, isPending: isUpdating } = useUpdateSoftUser();
  const { mutateAsync: getCoordinatesFromAddress, isPending: isGettingCoordinates } =
    useGetCoordinatesFromAddress();

  const clearSearch = useCallback(() => {
    setSearchedPlaces([]);
    setShowSearchResults(false);
  }, []);

  const handleSelectCountry = useCallback(
    (country: ICountry) => {
      setSelectedCountry(country);
      setStreetAddress('');
      clearSearch();
      setHasSelectedFromList(false);
    },
    [clearSearch]
  );

  const handleSearch = useCallback(
    async (query: string) => {
      if (!selectedCountry || query.length < 3) {
        clearSearch();
        return;
      }

      try {
        const response = await searchPlacesMutation({
          query,
          region: selectedCountry.cca2
        });

        if (response.results && response.results.length > 0) {
          setSearchedPlaces(response.results);
          setShowSearchResults(true);
        } else {
          setSearchedPlaces([]);
          setShowSearchResults(true);
        }
      } catch (error) {
        console.error('Error searching places:', error);
        setSearchedPlaces([]);
        setShowSearchResults(false);
      }
    },
    [selectedCountry, searchPlacesMutation, clearSearch]
  );

  const parseAddressFromPlace = useCallback((place: SearchedPlace): ParsedAddress => {
    const street = place.mainText || '';

    const secondaryParts = (place.secondaryText || '')
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    let city = '';
    let region = '';
    let postalCode = '';
    let country = '';

    if (secondaryParts.length === 2) {
      city = secondaryParts[0];
      country = secondaryParts[1];

      region = secondaryParts[0];
    } else if (secondaryParts.length >= 3) {
      city = secondaryParts[0];

      const statePart = secondaryParts[1];
      const stateMatch = statePart.match(/^([A-Z]{2})\s+(\d{5})$/);
      if (stateMatch) {
        region = stateMatch[1];
        postalCode = stateMatch[2];
      } else {
        region = statePart;
      }

      country = secondaryParts[2];
    }

    const parsed = {
      street,
      city,
      region,
      postalCode,
      country
    };

    return parsed;
  }, []);

  const selectAddressFromList = useCallback(
    async (place: SearchedPlace) => {
      setStreetAddress(place.description);
      setSelectedPlace(place);
      clearSearch();
      setHasSelectedFromList(true);

      const parsed = parseAddressFromPlace(place);
      setParsedAddress(parsed);

      try {
        const coordinatesData = await getCoordinatesFromAddress({
          address: place.description
        });

        setParsedAddress({
          ...parsed,
          postalCode: coordinatesData.zipCode || parsed.postalCode
        });
      } catch (error) {
        console.error('Error getting coordinates:', error);
      }
    },
    [clearSearch, parseAddressFromPlace, getCoordinatesFromAddress]
  );

  const handleStreetAddressChange = useCallback(
    (text: string) => {
      setStreetAddress(text);
      setHasSelectedFromList(false);

      if (text.length === 0) {
        clearSearch();
      }
    },
    [clearSearch]
  );

  const handleClearAddress = useCallback(() => {
    setStreetAddress('');
    setSelectedPlace(null);
    setParsedAddress(null);
    clearSearch();
    setHasSelectedFromList(false);
  }, [clearSearch]);

  const handleContinue = useCallback(async () => {
    if (!selectedCountry || !streetAddress || !hasSelectedFromList || !parsedAddress) return;

    try {
      const { street, city, region, postalCode } = parsedAddress;

      authActions.setOperationAddress({
        country: selectedCountry.cca2,
        region: region,
        city: city,
        address: street,
        zipCode: postalCode || '',
        apartment: apartment || ''
      });

      await updateSoftUser({
        country_code: selectedCountry.cca2,
        region: region,
        city: city,
        street: street,
        postal_code: postalCode || undefined,
        apartment: apartment || undefined
      });

      router.push({
        pathname: Screens.AUTH_ONBOARDING_VERIFY_IDENTITY
      });
    } catch (error) {
      Toast.error(tAuth('errorSavingAddress'));
    }
  }, [
    selectedCountry,
    streetAddress,
    apartment,
    hasSelectedFromList,
    parsedAddress,
    router,
    updateSoftUser,
    tAuth
  ]);

  const isFormValid = selectedCountry && streetAddress && hasSelectedFromList;

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar buildDefaultLeading={false} title={tAuth('createAccount')} />

        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1">
            <ScrollView className="flex-1 bg-transparent px-5 pb-10 pt-4">
              <Text className="mb-2 text-2xl font-bold text-white">{tAuth('selectCountryAndAddress')}</Text>
              <Text className="mb-6 text-base text-gray-400">{tAuth('selectCountryAndAddressSubtitle')}</Text>

              <View className="gap-y-3">
                <View>
                  <Text className="mb-2 text-sm text-gray-400">{tAuth('country')}</Text>
                  <CountryPickerComponent
                    selectedCountry={selectedCountry}
                    onChangeSelectedCountry={handleSelectCountry}
                    disabled={!!countryCode}
                  />
                </View>

                <View>
                  <Text className="text-sm text-gray-400">{tAuth('streetAndNumber')}</Text>
                  <BaseInput
                    className="py-2"
                    hint={tAuth('streetAndNumber')}
                    value={streetAddress}
                    onChangeText={handleStreetAddressChange}
                    roundedSize="lg"
                    enabled={!!selectedCountry && !hasSelectedFromList}
                    debounceAction={handleSearch}
                    debounceDelay={500}
                    suffixIcon={
                      hasSelectedFromList && streetAddress ? (
                        <Pressable onPress={handleClearAddress}>
                          <Text className="text-lg text-white">✕</Text>
                        </Pressable>
                      ) : null
                    }
                  />

                  {showSearchResults && (
                    <View
                      style={{
                        backgroundColor: ComponentColors.tertiary[500],
                        borderRadius: 12,
                        marginTop: 8,
                        paddingTop: 12,
                        paddingHorizontal: 12
                      }}
                    >
                      {searchedPlaces.length > 0 ? (
                        <>
                          <Text className="mb-1 text-sm text-gray-400">{tAuth('selectYourAddress')}</Text>
                          <View
                            style={{
                              height: searchedPlaces.length > 3 ? 180 : searchedPlaces.length * 60
                            }}
                          >
                            <ScrollView>
                              {searchedPlaces.map(place => (
                                <Pressable
                                  key={place.id}
                                  onPress={() => selectAddressFromList(place)}
                                  style={{
                                    borderRadius: 12,
                                    borderWidth: 1,
                                    borderColor: ComponentColors.tertiary[500],
                                    marginBottom: 8,
                                    flexDirection: 'row',
                                    alignItems: 'center'
                                  }}
                                >
                                  <Text className="mr-2 text-base">📍</Text>
                                  <Text className="flex-1 text-base text-white" numberOfLines={2}>
                                    {place.description}
                                  </Text>
                                </Pressable>
                              ))}
                            </ScrollView>
                          </View>
                        </>
                      ) : (
                        <View className="pb-6">
                          <Text className="text-sm text-gray-400">{tAuth('zeroResultsAddress')}</Text>
                        </View>
                      )}
                    </View>
                  )}

                  {(isSearching || isGettingCoordinates) && (
                    <View className="mt-2">
                      <ActivityIndicator color={ComponentColors.white} />
                    </View>
                  )}

                  {!hasSelectedFromList && streetAddress.length > 0 && !isSearching && !showSearchResults && (
                    <Text className="mt-1 text-sm text-red-500">{tAuth('pleaseSelectFromList')}</Text>
                  )}
                </View>

                <View>
                  <Text className="text-sm text-gray-400">{tAuth('apartmentOptional')}</Text>
                  <BaseInput
                    className="py-2"
                    hint={tAuth('apartmentOptional')}
                    value={apartment}
                    onChangeText={setApartment}
                    roundedSize="lg"
                  />
                </View>
              </View>
            </ScrollView>

            <View className="px-5 pb-5">
              <Button
                className="py-3"
                onPress={handleContinue}
                title={isUpdating ? tCommon('loading') : tAuth('continue')}
                disabled={!isFormValid || isUpdating}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
