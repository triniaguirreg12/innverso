import { InformationLineProps } from '@/lib/types/common';
import {
  PropertyDetails,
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
    getParams: data => (data.investingAmount ? { amount: data.investingAmount.toLocaleString() } : null)
  },
  {
    key: 'proyectSize',
    translationKey: 'proyectSize',
    getParams: data => (data.proyectSize ? { proyectSize: data.proyectSize } : null)
  },
  {
    key: 'fractions',
    translationKey: 'fractions',
    getParams: data => (data.fractions ? { fractions: data.fractions } : null)
  },
  {
    key: 'fractionValue',
    translationKey: 'investFrom',
    getParams: data => (data.fractionValue ? { fractionValue: data.fractionValue.toLocaleString() } : null)
  }
];

export function getPropertyDetails(data: RealEstateItemPropsData, tMarket: TFunction): string[] {
  return PROPERTY_DETAILS.flatMap(({ translationKey, getParams }) => {
    const params = getParams(data);
    return params ? [tMarket(translationKey, params) as string] : [];
  });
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
