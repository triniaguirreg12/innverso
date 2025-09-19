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

export interface GetRealEstateResponse {
  data: GetRealEstate['data'];
  pagination: PaginationOptions;
}

export interface GetRealEstateRequestVariables {
  limit?: number;
  offset?: number;
  search?: string;
  orderBy?: string;
  sort?: string;
}

export interface RealEstateItemProps {
  data: RealEstateItemPropsData;
  onPress?: () => void;
}

export interface RealEstateItemPropsData {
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
}

export interface RealEstateProps {
  properties: RealEstateItemPropsData[];
}

export interface PropertyAmenitiesListProps {
  property: RealEstateItemPropsData;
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
