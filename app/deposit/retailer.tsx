import background from '@/assets/images/background-2.png';
import DownArrowIcon from '@/assets/svg/down-arrow.svg';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors, cardShadow, translucentShadowColor } from '@/constants/Colors';
import { dSizeX1_25 } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useGetRetailersByLocation } from '@/lib/api/deposit/useRetailers';
import { useGetCoordinatesFromAddress } from '@/lib/api/geolocation/useSearchPlace';
import type { RetailerGroup } from '@/lib/types/deposit';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface AddressData {
  street: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  fullAddress: string;
  placeId?: string;
}

export default function DepositRetailerScreen() {
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const { address } = useLocalSearchParams<{ address?: string }>();
  const [retailerGroups, setRetailerGroups] = useState<RetailerGroup[]>([]);
  const [selectedRetailerGroup, setSelectedRetailerGroup] = useState<RetailerGroup | null>(null);
  const [showRetailerPicker, setShowRetailerPicker] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const getRetailers = useGetRetailersByLocation();
  const getCoordinates = useGetCoordinatesFromAddress();

  useEffect(() => {
    const loadRetailers = async () => {
      if (!address) {
        Alert.alert('Error', 'Address information is missing');
        router.back();
        return;
      }

      try {
        const addressData: AddressData = JSON.parse(address);

        // Get coordinates from address
        let latitude = 0;
        let longitude = 0;

        try {
          const coordinatesData = await getCoordinates.mutateAsync({
            address: addressData.fullAddress
          });
          latitude = coordinatesData.latitude || 0;
          longitude = coordinatesData.longitude || 0;
        } catch (error) {
          console.error('Error getting coordinates:', error);
          // Continue with default coordinates if geocoding fails
        }

        // Get retailers - use state/region code (e.g., "CA") instead of country code
        const requestParams: {
          region_code: string;
          zipcode?: string;
          latitude?: string;
          longitude?: string;
        } = {
          region_code: addressData.region || 'US' // Use state code like "CA", "NY", etc.
        };

        // Add zipcode if available
        if (addressData.postalCode) {
          requestParams.zipcode = addressData.postalCode;
        }

        // Add coordinates if available
        if (latitude && longitude) {
          requestParams.latitude = latitude.toString();
          requestParams.longitude = longitude.toString();
        }

        const response = await getRetailers.mutateAsync(requestParams);

        if (response.retailerGroups && response.retailerGroups.length > 0) {
          setRetailerGroups(response.retailerGroups);
        } else {
          Alert.alert(
            'No Retailers Found',
            'No retailers found near your location. Please try a different address.'
          );
          router.back();
        }
      } catch (error: any) {
        console.error('Error loading retailers:', error);
        Alert.alert('Error', error.message || 'Failed to load retailers. Please try again.');
        router.back();
      } finally {
        setIsLoading(false);
      }
    };

    loadRetailers();
  }, [address]);

  const handleRetailerSelect = useCallback((retailerGroup: RetailerGroup) => {
    setSelectedRetailerGroup(retailerGroup);
    setShowRetailerPicker(false);
  }, []);

  const handleContinue = useCallback(() => {
    if (!selectedRetailerGroup) {
      return;
    }

    // Create retailer object with retailer group info
    const retailer = {
      retailerId: selectedRetailerGroup.retailerId,
      retailerName: selectedRetailerGroup.retailerName,
      retailerSlug: selectedRetailerGroup.retailerSlug,
      name: selectedRetailerGroup.retailerName,
      icon: selectedRetailerGroup.icon,
      locations: selectedRetailerGroup.locations // Include all locations for this retailer
    };

    router.push({
      pathname: Screens.DEPOSIT_TUTORIAL,
      params: {
        retailer: JSON.stringify(retailer),
        address: address || ''
      }
    });
  }, [selectedRetailerGroup, address, router]);

  if (isLoading || getRetailers.isPending || getCoordinates.isPending) {
    return (
      <BackgroundWrapper background={background}>
        <SafeAreaView className="flex-1 bg-transparent">
          <PrimaryAppBar title={tDeposit('retailerSelector')} />
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color={ComponentColors.primary[50]} />
            <Text className="mt-4 text-base text-primary-50/70">
              {tDeposit('loading') || 'Cargando comercios...'}
            </Text>
          </View>
        </SafeAreaView>
      </BackgroundWrapper>
    );
  }

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tDeposit('retailerSelector')} />
        <View className="flex-1 px-5 pt-4">
          <View className="mb-6">
            <Text className="text-xl font-medium text-primary-50">{tDeposit('retailerSelector')}</Text>
            <Text className="mt-2 text-sm font-normal text-primary-50/70">
              {tDeposit('retailerSubtitle')}
            </Text>
          </View>

          <SafeAreaScrollView className="flex-1">
            <View className="gap-y-4">
              {/* Retailer Dropdown */}
              <View>
                <Text className="mb-2 text-base font-medium text-primary-50">
                  {tDeposit('selectRetailer') || 'Seleccionar comercio'}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setShowRetailerPicker(!showRetailerPicker)}
                  className="flex-row items-center justify-between rounded-full bg-secondary-gray px-4 py-4"
                >
                  <View className="flex-row items-center gap-x-3">
                    {selectedRetailerGroup?.icon && (
                      <Image
                        source={selectedRetailerGroup.icon}
                        style={{ width: 24, height: 24 }}
                        contentFit="contain"
                      />
                    )}
                    <Text className="text-base font-normal text-primary-50">
                      {selectedRetailerGroup?.retailerName ||
                        tDeposit('selectRetailer') ||
                        'Seleccionar comercio'}
                    </Text>
                  </View>
                  <DownArrowIcon width={dSizeX1_25} height={dSizeX1_25} color={ComponentColors.primary[50]} />
                </Pressable>

                {showRetailerPicker && (
                  <View className="mt-2 space-y-2 rounded-2xl bg-secondary-gray p-2">
                    {retailerGroups.map(retailerGroup => (
                      <Pressable
                        key={retailerGroup.retailerId}
                        accessibilityRole="button"
                        onPress={() => handleRetailerSelect(retailerGroup)}
                        className="flex-row items-center gap-x-3 rounded-xl px-4 py-3"
                        style={{
                          backgroundColor:
                            selectedRetailerGroup?.retailerId === retailerGroup.retailerId
                              ? ComponentColors.primary[50] + '20'
                              : 'transparent'
                        }}
                      >
                        {retailerGroup.icon && (
                          <Image
                            source={retailerGroup.icon}
                            style={{ width: 24, height: 24 }}
                            contentFit="contain"
                          />
                        )}
                        <Text
                          className="flex-1 text-base font-normal"
                          style={{
                            color:
                              selectedRetailerGroup?.retailerId === retailerGroup.retailerId
                                ? ComponentColors.primary[50]
                                : ComponentColors.primary[50] + 'CC'
                          }}
                        >
                          {retailerGroup.retailerName}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                )}
              </View>
            </View>
          </SafeAreaScrollView>

          {/* Continue Button */}
          <View className="px-0 pb-5">
            <Button
              className="py-3"
              title={tDeposit('tutorialNext') || 'Siguiente'}
              onPress={handleContinue}
              intent="primary"
              disabled={!selectedRetailerGroup}
            />
          </View>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
