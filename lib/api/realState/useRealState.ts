import { GetRealEstateRequestVariables, GetRealEstateResponse } from '@/lib/types/realEstate';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

const MOCK_REAL_STATE: GetRealEstateResponse = {
  data: [
    {
      id: '1',
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&w=600&h=400',
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?crop=entropy&cs=tinysrgb&w=600&h=400',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&w=600&h=400',
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?crop=entropy&cs=tinysrgb&w=600&h=400'
      ],
      name: 'Ridgeview Residences',
      builderName: 'Horizon Builders',
      builderYearsOfExperience: 12,
      proyectSize: 850,
      investingAmount: 250000,
      fractions: 25,
      fractionValue: 10000,
      investedPercentage: 0.45,
      expectedYearlyRate: 8.5,
      expectedTimeToFinish: 12,
      bedrooms: 6,
      parkingSpaces: 10,
      bathrooms: 3,
      collectedAmount: 125000,
      description:
        'Ridgeview Residences es un proyecto de viviendas ubicado en la ciudad de Medellín, Colombia. Este proyecto ofrece una excelente ubicación, diseño moderno y una excelente calidad de vida.'
    },
    {
      id: '2',
      images: [
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?crop=entropy&cs=tinysrgb&w=600&h=400',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&w=600&h=400'
      ],
      name: 'Seaside Villas',
      builderName: 'BlueWave Constructions',
      builderYearsOfExperience: 20,
      proyectSize: 1200,
      investingAmount: 500000,
      fractions: 50,
      fractionValue: 20000,
      investedPercentage: 0.3,
      expectedYearlyRate: 9.2,
      expectedTimeToFinish: 12,
      bedrooms: 6,
      parkingSpaces: 10,
      bathrooms: 3,
      collectedAmount: 150000,
      description:
        'Urban Heights Apartments es un proyecto de viviendas ubicado en la ciudad de Medellín, Colombia. Este proyecto ofrece una excelente ubicación, diseño moderno y una excelente calidad de vida.'
    },
    {
      id: '3',
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&w=600&h=400',
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?crop=entropy&cs=tinysrgb&w=600&h=400'
      ],
      name: 'Urban Heights Apartments',
      builderName: 'MetroBuild Inc.',
      builderYearsOfExperience: 8,
      proyectSize: 600,
      investingAmount: 150000,
      fractions: 15,
      fractionValue: 30000,
      investedPercentage: 0.65,
      expectedYearlyRate: 10,
      expectedTimeToFinish: 12,
      bedrooms: 6,
      parkingSpaces: 10,
      bathrooms: 3,
      collectedAmount: 75000,
      description:
        'GreenField Estates es un proyecto de viviendas ubicado en la ciudad de Medellín, Colombia. Este proyecto ofrece una excelente ubicación, diseño moderno y una excelente calidad de vida.'
    },
    {
      id: '4',
      images: [
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?crop=entropy&cs=tinysrgb&w=600&h=400',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&w=600&h=400'
      ],
      name: 'GreenField Estates',
      builderName: 'EcoHome Developers',
      builderYearsOfExperience: 15,
      proyectSize: 1000,
      investingAmount: 300000,
      fractions: 30,
      fractionValue: 40000,
      investedPercentage: 0.5,
      expectedYearlyRate: 8,
      expectedTimeToFinish: 12,
      bedrooms: 6,
      parkingSpaces: 10,
      bathrooms: 3,
      collectedAmount: 150000,
      description:
        'Lakeside Meadows es un proyecto de viviendas ubicado en la ciudad de Medellín, Colombia. Este proyecto ofrece una excelente ubicación, diseño moderno y una excelente calidad de vida.'
    },
    {
      id: '5',
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&w=600&h=400',
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?crop=entropy&cs=tinysrgb&w=600&h=400'
      ],
      name: 'Lakeside Meadows',
      builderName: 'Tranquil Living Co.',
      builderYearsOfExperience: 5,
      proyectSize: 700,
      investingAmount: 180000,
      fractions: 18,
      fractionValue: 50000,
      investedPercentage: 0.25,
      expectedYearlyRate: 9.5,
      expectedTimeToFinish: 12,
      bedrooms: 6,
      parkingSpaces: 10,
      bathrooms: 3,
      collectedAmount: 90000,
      description:
        'Lakeside Meadows es un proyecto de viviendas ubicado en la ciudad de Medellín, Colombia. Este proyecto ofrece una excelente ubicación, diseño moderno y una excelente calidad de vida.'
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

export const useRealEstate = createQuery<
  GetRealEstateResponse | undefined,
  GetRealEstateRequestVariables,
  ApiErrorResponse<GetRealEstateResponse>
>({
  queryKey: ['/realestate'],
  fetcher: async () => MOCK_REAL_STATE
});
