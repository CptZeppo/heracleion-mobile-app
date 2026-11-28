import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'fr.mocera',
  appName: 'heracleion-pda',
  webDir: 'dist/heracleion-pda/browser',
  server: {
    androidScheme: "http",
    cleartext: true
  },
  plugins: {
    LocalNotifications: {
      iconColor: '#111111',
      smallIcon: 'icon',
      sound: 'tut_tut.wav',
      presentationOptions: ['badge', 'sound', 'banner', 'list'],
    },
    App: {
      disableBackButtonHandler: false,
    },
  },
};

export default config;
