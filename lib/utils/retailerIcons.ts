/**
 * Maps retailer identifiers to their icon image paths
 * Based on locationId prefix (e.g., "CVS9752" -> "cvs")
 * Only includes icons that exist in assets/images
 */
export const RETAILER_ICONS: Record<string, any> = {
  'dollar-general': require('@/assets/images/retailers/dollar_general.png'),
  walgreens: require('@/assets/images/retailers/walgreens.png'),
  cvs: require('@/assets/images/retailers/cvs.png'),
  'office-max': require('@/assets/images/retailers/office_max.png'),
  'winn-dixie': require('@/assets/images/retailers/winn_dixie.png'),
  'weis-markets': require('@/assets/images/retailers/weis.png'),
  'tops-gas-station': require('@/assets/images/retailers/tops_gas_stations.png'),
  '7-eleven': require('@/assets/images/retailers/seven_eleven.png'),
  'office-depot': require('@/assets/images/retailers/office_depot.png'),
  kroger: require('@/assets/images/retailers/kroger.png'),
  ralphs: require('@/assets/images/retailers/ralphs.png'),
  'bakers-plus-supermarkets': require('@/assets/images/retailers/bakers_plus_supermarkets.png'),
  'city-market': require('@/assets/images/retailers/city_market.png'),
  'dillons-supermarkets': require('@/assets/images/retailers/dillons_supermarkets.png'),
  'food-4-less': require('@/assets/images/retailers/food_for_less.png'),
  'fred-meyer': require('@/assets/images/retailers/fred_meyer.png'),
  'jay-c': require('@/assets/images/retailers/jayc.png'),
  'king-soopers': require('@/assets/images/retailers/king_soopers.png'),
  marianos: require('@/assets/images/retailers/marianos.png'),
  'metro-market': require('@/assets/images/retailers/metro_market.png'),
  'qfc-quality-food-centers': require('@/assets/images/retailers/qfc.png'),
  'smiths-food-drug-store': require('@/assets/images/retailers/smiths_food_drugstore.png'),
  loves: require('@/assets/images/retailers/loves.png'),
  'fresco-y-mas': require('@/assets/images/retailers/fresco.png'),
  'frys-food-drug-store': require('@/assets/images/retailers/frys_food_drugstore.png'),
  'gerbes-super-markets': require('@/assets/images/retailers/gerbes.png'),
  'pay-less-super-markets': require('@/assets/images/retailers/pay_less_supermarkets.png'),
  'pick-n-save': require('@/assets/images/retailers/pick_save.png'),
  oxxo: require('@/assets/images/retailers/oxxo.png'),
  'harveys-supermarket': require('@/assets/images/retailers/harveys_supermarket.png'),
  'food-CO': require('@/assets/images/retailers/food_CO.png')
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
    food4less: 'food-4-less',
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
    'family-dollar': 'family-dollar',
    oxxo: 'oxxo',
    harveys: 'harveys-supermarket',
    'harveys-supermarket': 'harveys-supermarket'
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
