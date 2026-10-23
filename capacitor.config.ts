import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'fr.mocera',
  appName: 'heracleion-pda',
  webDir: 'dist/heracleion-pda/browser',
  server: {
    url: 'http://192.168.1.14:4200',
    cleartext: true,
  },
  plugins: {
    LocalNotifications: {
      iconColor: '#111111',
      smallIcon: 'icon',
      sound: 'tut_tut.wav',
      presentationOptions: ['badge', 'sound', 'banner', 'list'],
    },
    App: {
      disableBackButtonHandler: true,
    },
  },
};

export default config;
