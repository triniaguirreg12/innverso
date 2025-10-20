import { InformationLineProps } from '@/lib/types/common';
import {
  GetPropertiesResponse,
  PropertyDetails,
  PropertyInList,
  RealEstateItemPropsData,
  TokenInformationLineConfig,
  TokenTransactionProps
} from '@/lib/types/realEstate';
import { TFunction } from 'i18next';

const PROPERTY_DETAILS: PropertyDetails[] = [
  {
    key: 'builderName',
    translationKey: 'proyectFrom',
    getParams: data => (data.builderName ? { builderName: data.builderName } : null)
  },
  {
    key: 'builderYearsOfExperience',
    translationKey: 'builderYearsOfExperience',
    getParams: data =>
      data.builderYearsOfExperience ? { yearsOfExperience: data.builderYearsOfExperience } : null
  },
  {
    key: 'investingAmount',
    translationKey: 'amountUsd',
    getParams: data =>
      data.totalValueToFinance ? { amount: data.totalValueToFinance.toLocaleString() } : null
  },
  {
    key: 'proyectSize',
    translationKey: 'proyectSize',
    getParams: data => (data.squaredMeters ? { proyectSize: data.squaredMeters } : null)
  },
  {
    key: 'fractions',
    translationKey: 'fractions',
    getParams: data => (data.totalFractions ? { fractions: data.totalFractions } : null)
  },
  {
    key: 'fractionValue',
    translationKey: 'investFrom',
    getParams: data =>
      data.pricePerFraction ? { fractionValue: data.pricePerFraction.toLocaleString() } : null
  }
];

export function getPropertyDetails(
  data: RealEstateItemPropsData,
  tMarket: TFunction
): Record<string, string> {
  const details: Record<string, string> = {};

  PROPERTY_DETAILS.forEach(({ key, translationKey, getParams }) => {
    const params = getParams(data);
    if (params) {
      details[key] = tMarket(translationKey, params) as string;
    }
  });

  return details;
}

export function getTokenInformationLines(
  data: TokenTransactionProps,
  tMarket: TFunction,
  informationLines: TokenInformationLineConfig[],
  totalValue?: number,
  quantity?: number,
  transactionFee?: number,
  total?: number
): InformationLineProps[] {
  return informationLines.map(({ label, value, valueColor, getParams }) => {
    const fullData = {
      ...data,
      totalValue,
      quantity,
      transactionFee,
      total
    } as TokenTransactionProps;

    const params = getParams(fullData);
    return {
      label: tMarket(label) as string,
      value: tMarket(value, params || {}) as string,
      valueColor
    };
  });
}

export function transformBackendPropertiesResponse(response: GetPropertiesResponse) {
  return response.properties.map(transformPropertiesToItem);
}

function transformPropertiesToItem(property: PropertyInList) {
  return {
    id: property.id,
    name: property.name,
    builderName: property.builderName,
    builderYearsOfExperience: property.builderYearsOfExperience,
    totalValueToFinance: property.totalValueToFinance,
    squaredMeters: property.squaredMeters,
    totalFractions: property.totalFractions,
    pricePerFraction: property.pricePerFraction,
    financedPercentage: property.financedPercentage,
    estimatedYield: property.estimatedYield
  };
}
