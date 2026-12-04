import type { CapacitorConfig } from '@capacitor/cli';

// webstudio Baddyy — iOS / Android shell. Same web bundle as Windows (Tauri) and the PWA.
const config: CapacitorConfig = {
  appId: 'com.webstudiobaddyy.app',
  appName: 'webstudio Baddyy',
  webDir: 'dist-mobile',
  backgroundColor: '#0B0B1A',
  server: {
    androidScheme: 'https',
    // Local AI on a PC in the same Wi-Fi network is plain http (e.g. http://192.168.1.10:11434).
    cleartext: true,
  },
  android: { allowMixedContent: false },
  ios: { contentInset: 'automatic', limitsNavigationsToAppBoundDomains: false },
  plugins: {
    // Native HTTP: requests to Ollama / LM Studio / DNS-over-HTTPS bypass WebView CORS.
    CapacitorHttp: { enabled: true },
    SplashScreen: {
      launchShowDuration: 1200,
      launchAutoHide: true,
      backgroundColor: '#0B0B1A',
      showSpinner: false,
      androidScaleType: 'CENTER_CROP',
    },
  },
};

export default config;
