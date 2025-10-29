import { PaginationOptions } from '@/lib/types/pagination';
import { SvgProps } from 'react-native-svg';

export interface GetRealEstate {
  data: {
    id: string;
    name: string;
    builderName: string;
    builderYearsOfExperience: number;
    proyectSize: number;
    investingAmount: number;
    fractions: number;
    fractionValue: number;
    investedPercentage: number;
    expectedYearlyRate: number;
    images: string[];
    expectedTimeToFinish: number;
    bedrooms: number;
    parkingSpaces: number;
    bathrooms: number;
    collectedAmount: number;
    description: string;
  }[];
}

export interface GetPropertiesResponse {
  properties: PropertyInList[];
  pagination: PaginationOptions;
}

export interface GetPropertyByIdResponse {
  id: number;
  name: string;
  description: string;
  images: string[];
  builderName: string;
  builderYearsOfExperience: number;
  totalValueToFinance: number;
  squaredMeters: number;
  expectedTimeToFinish: number;
  totalFractions: number;
  pricePerFraction: number;
  financedPercentage: number;
  estimatedYield: number;
  bedrooms: number;
  bathrooms: number;
  parkingSpaces: number;
}

export interface PropertyInList {
  id: number;
  name: string;
  firstImage?: string;
  builderName: string;
  builderYearsOfExperience: number;
  totalValueToFinance: number;
  squaredMeters: number;
  totalFractions: number;
  pricePerFraction: number;
  financedPercentage: number;
  estimatedYield: number;
}
export interface PropertyById {
  id: number;
  name: string;
  images: string[];
  builderName: string;
  builderYearsOfExperience: number;
  totalValueToFinance: number;
  squaredMeters: number;
  totalFractions: number;
  expectedTimeToFinish: number;
  pricePerFraction: number;
  financedPercentage: number;
  estimatedYield: number;
  bedrooms: number;
  bathrooms: number;
  parkingSpaces: number;
}

export interface GetPropertiesRequestVariables {
  limit?: number;
  offset?: number;
  search?: string;
  orderBy?: string;
  sort?: string;
}

export interface GetPropertyByIdRequestVariables {
  id: number;
}

export interface RealEstateItemProps {
  data: PropertyInList;
  onPress?: () => void;
}

export interface RealEstateItemPropsData {
  id: number;
  name: string;
  builderName: string;
  builderYearsOfExperience: number;
  totalValueToFinance: number;
  squaredMeters: number;
  totalFractions: number;
  pricePerFraction: number;
  financedPercentage: number;
  estimatedYield: number;
}

export interface RealEstateProps {
  properties: RealEstateItemPropsData[];
}

export interface PropertyAmenitiesListProps {
  property: PropertyById;
}

export interface AmenityItemProps {
  Icon: React.FC<SvgProps>;
  value: string;
}

export type PropertyDetails = {
  key: string;
  translationKey: string;
  getParams: (data: RealEstateItemPropsData) => Record<string, any> | null;
};

export interface TokenInformationLineConfig {
  label: string;
  value: string;
  valueColor: string;
  getParams: (data: RealEstateItemPropsData & Partial<TokenTransactionProps>) => Record<string, any> | null;
}

export interface TokenTransactionProps extends RealEstateItemPropsData {
  quantity: number;
  totalValue: number;
  transactionFee: number;
  total: number;
}

export interface BuyRealEstateResponse {
  success: boolean;
}

export interface BuyRealEstateRequestVariables {
  realEstateId: number;
  fractionsQuantity: number;
}
