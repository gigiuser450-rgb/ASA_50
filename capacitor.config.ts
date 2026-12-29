import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.citygame.mobile',
  appName: 'مدينة الأساطير',
  webDir: 'www',
  server: {
    url: 'https://city-game-mobile-3d-test.onrender.com/',
    cleartext: false
  }
};

export default config;
