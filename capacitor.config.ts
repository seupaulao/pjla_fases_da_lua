import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.pjla.fasesdalua',
  appName: 'Fases da Lua',
  webDir: 'dist',
  plugins: {
    GoogleMobileAds: {
      // Substitua pelos seus IDs reais do Google AdMob
      appId: '', // Seu App ID do AdMob
    }
  }
};

export default config;
