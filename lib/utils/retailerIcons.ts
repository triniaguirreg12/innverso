/**
 * Maps retailer identifiers to their icon image paths
 * Based on locationId prefix (e.g., "CVS9752" -> "cvs")
 * Only includes icons that exist in assets/images
 */
export const RETAILER_ICONS: Record<string, any> = {
  'dollar-general': require('@/assets/images/dollar_general.png'),
  'walgreens': require('@/assets/images/walgreens.png'),
  'cvs': require('@/assets/images/cvs.png'),
  'office-max': require('@/assets/images/office_max.png'),
  'winn-dixie': require('@/assets/images/winn_dixie.png'),
  'weis-markets': require('@/assets/images/weis.png'),
  'tops-gas-station': require('@/assets/images/tops_gas_stations.png'),
  '7-eleven': require('@/assets/images/seven_eleven.png'),
  'office-depot': require('@/assets/images/office_depot.png'),
  'kroger': require('@/assets/images/kroger.png'),
  'ralphs': require('@/assets/images/ralphs.png'),
  'bakers-plus-supermarkets': require('@/assets/images/bakers_plus_supermarkets.png'),
  'city-market': require('@/assets/images/city_market.png'),
  'dillons-supermarkets': require('@/assets/images/dillons_supermarkets.png'),
  'food-4-less': require('@/assets/images/food_for_less.png'),
  'fred-meyer': require('@/assets/images/fred_meyer.png'),
  'jay-c': require('@/assets/images/jayc.png'),
  'king-soopers': require('@/assets/images/king_soopers.png'),
  'marianos': require('@/assets/images/marianos.png'),
  'metro-market': require('@/assets/images/metro_market.png'),
  'qfc-quality-food-centers': require('@/assets/images/qfc.png'),
  'smiths-food-drug-store': require('@/assets/images/smiths_food_drugstore.png'),
  'TODO': require('@/assets/images/food_CO.png')
};

/**
 * Extracts retailer type from locationId
 * Examples: "CVS9752" -> "cvs", "WALGREENS123" -> "walgreens"
 */
export function getRetailerTypeFromLocationId(locationId: string): string {
  // Extract the prefix (letters before numbers)
  const match = locationId.match(/^([A-Z]+)/i);
  if (!match) return '';

  const prefix = match[1].toLowerCase();

  // Map common prefixes to retailer types
  const prefixMap: Record<string, string> = {
    cvs: 'cvs',
    walgreens: 'walgreens',
    walmart: 'walmart',
    dg: 'dollar-general',
    '7-eleven': '7-eleven',
    '7eleven': '7-eleven',
    '711': '7-eleven',
    kroger: 'kroger',
    ralphs: 'ralphs',
    'office-max': 'office-max',
    'office-maxx': 'office-max',
    'office-depot': 'office-depot',
    'winn-dixie': 'winn-dixie',
    weis: 'weis-markets',
    tops: 'tops-gas-station',
    'rite-aid': 'rite-aid',
    loves: 'loves',
    fresco: 'fresco-y-mas',
    'bakers-plus': 'bakers-plus-supermarkets',
    'city-market': 'city-market',
    dillons: 'dillons-supermarkets',
    'food-4-less': 'food-4-less',
    'food4less': 'food-4-less',
    'fred-meyer': 'fred-meyer',
    frys: 'frys-food-drug-store',
    gerbes: 'gerbes-super-markets',
    jayc: 'jay-c',
    'king-soopers': 'king-soopers',
    marianos: 'marianos',
    'metro-market': 'metro-market',
    'pay-less': 'pay-less-super-markets',
    'pick-n-save': 'pick-n-save',
    qfc: 'qfc-quality-food-centers',
    'ruler-foods': 'ruler-foods',
    smiths: 'smiths-food-drug-store',
    'family-dollar': 'family-dollar'
  };

  return prefixMap[prefix] || prefix;
}

/**
 * Gets the icon for a retailer based on locationId or retailerSlug
 * Returns the icon path or null if not found
 */
export function getRetailerIcon(identifier: string): any {
  // If it's already a retailer slug (e.g., "cvs", "7-eleven"), use it directly
  if (RETAILER_ICONS[identifier]) {
    return RETAILER_ICONS[identifier];
  }
  
  // Otherwise, try to extract from locationId
  const retailerType = getRetailerTypeFromLocationId(identifier);
  return RETAILER_ICONS[retailerType] || null;
}

