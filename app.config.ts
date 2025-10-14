import { ExpoConfig } from '@expo/config';
import 'dotenv/config';

const config: ExpoConfig = {
  name: 'innverso-expo',
  slug: 'innverso-expo',
  extra: {
    PRIVATE_BUILD_TIME_ONLY: process.env.PRIVATE_BUILD_TIME_ONLY ?? ''
  }
};

export default config;
