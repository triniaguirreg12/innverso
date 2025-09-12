import { PropertyDetails, RealEstateItemPropsData } from '@/lib/types/realEstate';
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
    translationKey: 'fullProyectPrice',
    getParams: data => (data.investingAmount ? { investingAmount: data.investingAmount } : null)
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
    getParams: data => (data.fractionValue ? { fractionValue: data.fractionValue } : null)
  }
];

export function getPropertyDetails(data: RealEstateItemPropsData, tMarket: TFunction): string[] {
  return PROPERTY_DETAILS.flatMap(({ translationKey, getParams }) => {
    const params = getParams(data);
    return params ? [tMarket(translationKey, params) as string] : [];
  });
}
