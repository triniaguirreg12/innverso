import { getProperties } from '@/lib/services/realState';
import { GetPropertiesRequestVariables, GetPropertiesResponse } from '@/lib/types/realEstate';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

const MOCK_PROPERTIES: GetPropertiesResponse = {
  properties: [
    {
      id: 1,
      firstImage:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&w=600&h=400',
      name: 'Ridgeview Residences',
      builderName: 'Horizon Builders',
      builderYearsOfExperience: 12,
      totalValueToFinance: 250000,
      squaredMeters: 850,
      totalFractions: 25,
      pricePerFraction: 10000,
      financedPercentage: 0.45,
      estimatedYield: 8.5
    },
    {
      id: 2,
      firstImage:
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?crop=entropy&cs=tinysrgb&w=600&h=400',
      name: 'Seaside Villas',
      builderName: 'BlueWave Constructions',
      builderYearsOfExperience: 20,
      totalValueToFinance: 500000,
      squaredMeters: 1200,
      totalFractions: 50,
      pricePerFraction: 20000,
      financedPercentage: 0.3,
      estimatedYield: 9.2
    },
    {
      id: 3,
      name: 'Urban Heights Apartments',
      builderName: 'MetroBuild Inc.',
      builderYearsOfExperience: 8,
      totalValueToFinance: 150000,
      squaredMeters: 600,
      totalFractions: 15,
      pricePerFraction: 30000,
      financedPercentage: 0.65,
      estimatedYield: 10
    },
    {
      id: 4,
      name: 'GreenField Estates',
      builderName: 'EcoHome Developers',
      builderYearsOfExperience: 15,
      totalValueToFinance: 300000,
      squaredMeters: 1000,
      totalFractions: 30,
      pricePerFraction: 40000,
      financedPercentage: 0.5,
      estimatedYield: 8
    },
    {
      id: 5,
      name: 'Lakeside Meadows',
      builderName: 'Tranquil Living Co.',
      builderYearsOfExperience: 5,
      totalValueToFinance: 180000,
      squaredMeters: 700,
      totalFractions: 18,
      pricePerFraction: 50000,
      financedPercentage: 0.25,
      estimatedYield: 9.5
    }
  ],
  pagination: {
    limit: 10,
    offset: 0,
    total: 5,
    previousOffset: null,
    nextOffset: null,
    totalPages: 1
  }
};

export const useProperties = createQuery<
  GetPropertiesResponse | undefined,
  GetPropertiesRequestVariables,
  ApiErrorResponse<GetPropertiesResponse>
>({
  queryKey: ['/real-estate/properties'],
  fetcher: variables => getProperties(variables)
});
