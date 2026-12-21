# HeracleionPda

Avec IntelliJ, installer le plugin android et les sdk android suivantes :

# demo
https://cptzeppo.github.io/heracleion-mobile-app/

## Development server

To start a local development server, run:

```bash
ng serve
```

## Building

To build the project run:

```bash
ng build
```

## Sync your web code to your native project
**BUILD first**

Once you've created your native projects, you can sync your web application to your native project by running the following command.
```bash
npx cap sync
npx capacitor-assets generate
```
npx cap sync will copy your built web bundle expected to be found in webDir of the Capacitor Config file to your native project and install the native project's dependencies.


## Testing your Capacitor app

### Sur un telephone et pouvoir le débrancher
```bash
npm run run_android_detach
```
puis dans un autre terminal
```bash
npm run run_front_detach
```

## Build APK

### debug

```bash
cd android/app/build/outputs/apk/debug
```

### prod
After sync, you are encouraged to open your target platform's IDE: Xcode for iOS or Android Studio for Android, for compiling your native app.

Alternatively, to compile your app in a terminal or in CI environments, you can use the cap build command to build the native project, outputting a signed AAB, APK or IPA file ready for distribution to a device or end users.
```bash
npx cap build android
```
We also suggest using tools such as Fastlane or a cloud build tool like Appflow to automate these processes for you. While every application is different, we have an example of a general release process for Capacitor projects. Go and read our publishing guides for iOS and Android for more info on how to deploy to the Apple App Store or the Google Play Store.



# ICON :
https://fonts.google.com/icons?icon.size=24&icon.color=%23e3e3e3



