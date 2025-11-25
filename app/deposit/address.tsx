import background from '@/assets/images/background-2.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { BaseInput } from '@/components/common/Input/BaseInput';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useSearchPlace } from '@/lib/api/geolocation';
import { useGetCoordinatesFromAddress } from '@/lib/api/geolocation/useSearchPlace';
import type { ParsedAddress, SearchedPlace } from '@/lib/types/geolocation';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  Keyboard,
  Pressable,
  Text,
  TouchableWithoutFeedback,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Toast } from 'toastify-react-native';

// US Zip code regex: 5 digits or 5+4 format
const US_ZIP_CODE_REGEX = /^\d{5}(-\d{4})?$/;

export default function DepositAddressScreen() {
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const [streetAddress, setStreetAddress] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [hasSelectedFromList, setHasSelectedFromList] = useState(false);
  const [searchedPlaces, setSearchedPlaces] = useState<SearchedPlace[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState<SearchedPlace | null>(null);
  const [parsedAddress, setParsedAddress] = useState<ParsedAddress | null>(null);
  const [zipCodeError, setZipCodeError] = useState('');
  const [addressError, setAddressError] = useState('');

  const { mutateAsync: searchPlacesMutation, isPending: isSearching } = useSearchPlace();
  const { mutateAsync: getCoordinatesFromAddress, isPending: isGettingCoordinates } =
    useGetCoordinatesFromAddress();

  const clearSearch = useCallback(() => {
    setSearchedPlaces([]);
    setShowSearchResults(false);
  }, []);

  const handleSearch = useCallback(
    async (query: string) => {
      if (query.length < 3) {
        clearSearch();
        return;
      }

      try {
        const response = await searchPlacesMutation({
          query,
          region: 'US'
        });

        if (response.results && response.results.length > 0) {
          setSearchedPlaces(response.results);
          setShowSearchResults(true);
          setAddressError('');
        } else {
          setSearchedPlaces([]);
          setShowSearchResults(true);
          setAddressError(tDeposit('zeroResultsError'));
        }
      } catch (error) {
        console.error('Error searching places:', error);
        setSearchedPlaces([]);
        setShowSearchResults(false);
        setAddressError(tDeposit('zeroResultsError'));
      }
    },
    [searchPlacesMutation, clearSearch, tDeposit]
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
    let country = 'US';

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

      country = secondaryParts[2] || 'US';
    }

    return {
      street,
      city,
      region,
      postalCode,
      country
    };
  }, []);

  const selectAddressFromList = useCallback(
    async (place: SearchedPlace) => {
      setStreetAddress(place.description);
      setSelectedPlace(place);
      clearSearch();
      setHasSelectedFromList(true);
      setAddressError('');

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

        // Auto-fill zip code if available
        if (coordinatesData.zipCode) {
          setZipCode(coordinatesData.zipCode);
          setZipCodeError('');
        }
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
      setAddressError('');

      if (text.length === 0) {
        clearSearch();
      }
    },
    [clearSearch]
  );

  const handleZipCodeChange = useCallback((text: string) => {
    setZipCode(text);
    setZipCodeError('');

    if (text.length > 0 && !hasSelectedFromList) {
      setZipCodeError(tDeposit('zipCodeWithoutAddress'));
      return;
    }

    if (text.length > 0 && !US_ZIP_CODE_REGEX.test(text)) {
      setZipCodeError(tDeposit('zipCodeError'));
    }
  }, [hasSelectedFromList, tDeposit]);

  const handleClearAddress = useCallback(() => {
    setStreetAddress('');
    setZipCode('');
    setSelectedPlace(null);
    setParsedAddress(null);
    clearSearch();
    setHasSelectedFromList(false);
    setAddressError('');
    setZipCodeError('');
  }, [clearSearch]);

  const handleContinue = useCallback(() => {
    if (!streetAddress || !hasSelectedFromList || !parsedAddress) {
      if (!hasSelectedFromList && streetAddress.length > 0) {
        setAddressError(tDeposit('addressLengthError'));
      } else if (!hasSelectedFromList) {
        setAddressError(tDeposit('addressLengthError'));
      }
      return;
    }

    if (zipCode && !US_ZIP_CODE_REGEX.test(zipCode)) {
      setZipCodeError(tDeposit('zipCodeError'));
      return;
    }

    if (zipCode && !hasSelectedFromList) {
      setZipCodeError(tDeposit('zipCodeWithoutAddress'));
      return;
    }

    // Navigate to retailer screen with address data
    router.push({
      pathname: Screens.DEPOSIT_RETAILER,
      params: {
        address: JSON.stringify({
          street: parsedAddress.street,
          city: parsedAddress.city,
          region: parsedAddress.region,
          postalCode: zipCode || parsedAddress.postalCode,
          country: parsedAddress.country,
          fullAddress: streetAddress,
          placeId: selectedPlace?.placeId
        })
      }
    });
  }, [
    streetAddress,
    hasSelectedFromList,
    parsedAddress,
    zipCode,
    selectedPlace,
    router,
    tDeposit
  ]);

  const isFormValid =
    streetAddress &&
    hasSelectedFromList &&
    parsedAddress &&
    (!zipCode || US_ZIP_CODE_REGEX.test(zipCode));

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tDeposit('address')} />
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1">
            <SafeAreaScrollView className="flex-1 bg-transparent px-5 pt-4">
              <Text className="mb-2 text-base font-normal text-primary-50/70">
                {tDeposit('addressSubtitle')}
              </Text>

              <View className="mt-6 gap-y-4">
                <View>
                  <Text className="mb-2 text-sm text-primary-50/70">{tDeposit('searchAddress')}</Text>
                  <BaseInput
                    className="py-2"
                    hint={tDeposit('searchAddress')}
                    value={streetAddress}
                    onChangeText={handleStreetAddressChange}
                    roundedSize="lg"
                    enabled={!hasSelectedFromList}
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
                          <Text className="mb-1 text-sm text-gray-400">
                            {tDeposit('selectYourAddress') || 'Selecciona tu dirección'}
                          </Text>
                          <View
                            style={{
                              height: searchedPlaces.length > 3 ? 180 : searchedPlaces.length * 60
                            }}
                          >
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
                                  alignItems: 'center',
                                  padding: 12
                                }}
                              >
                                <Text className="mr-2 text-base">📍</Text>
                                <Text className="flex-1 text-base text-white" numberOfLines={2}>
                                  {place.description}
                                </Text>
                              </Pressable>
                            ))}
                          </View>
                        </>
                      ) : (
                        <View className="pb-6">
                          <Text className="text-sm text-gray-400">{tDeposit('zeroResultsError')}</Text>
                        </View>
                      )}
                    </View>
                  )}

                  {(isSearching || isGettingCoordinates) && (
                    <View className="mt-2">
                      <ActivityIndicator color={ComponentColors.white} />
                    </View>
                  )}

                  {addressError && (
                    <Text className="mt-1 text-sm text-red-500">{addressError}</Text>
                  )}

                  {!hasSelectedFromList && streetAddress.length > 0 && !isSearching && !showSearchResults && (
                    <Text className="mt-1 text-sm text-red-500">{tDeposit('addressLengthError')}</Text>
                  )}
                </View>

                <View>
                  <Text className="mb-2 text-sm text-primary-50/70">{tDeposit('zipCode')}</Text>
                  <BaseInput
                    className="py-2"
                    hint={tDeposit('zipCode')}
                    value={zipCode}
                    onChangeText={handleZipCodeChange}
                    roundedSize="lg"
                    keyboardType="numeric"
                  />
                  {zipCodeError && <Text className="mt-1 text-sm text-red-500">{zipCodeError}</Text>}
                </View>
              </View>
            </SafeAreaScrollView>

            <View className="px-5 pb-5">
              <Button
                className="py-3"
                onPress={handleContinue}
                title={tDeposit('tutorialNext') || 'Siguiente'}
                disabled={!isFormValid}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

