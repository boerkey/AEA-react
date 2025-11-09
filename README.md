# AEA React Native App

A React Native mobile application built with React Native 0.81.1.

## Prerequisites

- Node.js >= 20
- React Native development environment
- Android Studio (for Android) / Xcode (for iOS)
- Yarn or npm

## Installation

1. **Install dependencies:**
```bash
yarn install
```

2. **For iOS, install pods:**
```bash
cd ios && pod install && cd ..
```

3. **Run the app:**
```bash
# Android
yarn android

# iOS
yarn ios
```

## Configuration

### Environment Variables

This project uses `react-native-config` for environment variables.

1. **Install react-native-config** (if not already installed):
```bash
yarn add react-native-config
cd ios && pod install && cd ..
```

2. **Create a `.env` file** in the root directory:
```bash
# OneSignal Configuration
ONESIGNAL_APP_ID=your_onesignal_app_id

# API Configuration
API_URL=https://your-api-domain.com/api
LOCAL_API_URL=http://127.0.0.1:8000/api

# Firebase Configuration
FIREBASE_STORAGE_UPDATE_URL=https://firebasestorage.googleapis.com/v0/b/YOUR_PROJECT_ID.appspot.com/o/Updates%2Fupdate.json?alt=media
```

3. **Usage in code:**
```javascript
import Config from "react-native-config";
const apiUrl = Config.API_URL;
```

### Firebase Setup

#### Android
1. Copy `android/app/google-services.json.example` to `android/app/google-services.json`
2. Replace placeholders with your Firebase credentials (download from Firebase Console)

#### iOS
1. Copy `ios/GoogleService-Info.plist.example` to `ios/GoogleService-Info.plist`
2. Replace placeholders with your Firebase credentials (download from Firebase Console)

### Facebook Configuration

#### Android
Update `android/app/src/main/res/values/strings.xml`:
```xml
<string name="facebook_app_id">YOUR_FACEBOOK_APP_ID</string>
<string name="facebook_client_token">YOUR_FACEBOOK_CLIENT_TOKEN</string>
```

#### iOS
Update `ios/aea_online/Info.plist`:
- Replace `YOUR_FACEBOOK_APP_ID` in `FacebookAppID` and `CFBundleURLSchemes`
- Replace `YOUR_FACEBOOK_CLIENT_TOKEN` in `FacebookClientToken`

### Other Services

- **App Center (iOS):** Copy `ios/AppCenter-Config.plist.example` to `ios/AppCenter-Config.plist` and replace `YOUR_APP_CENTER_SECRET`
- **AdMob (iOS):** Update `GADApplicationIdentifier` in `ios/aea_online/Info.plist` with your AdMob App ID
- **OneSignal:** Configured via `ONESIGNAL_APP_ID` environment variable

### Android Release Signing

If building release versions, update `android/gradle.properties`:
```properties
MYAPP_RELEASE_STORE_FILE=path/to/your/keystore.jks
MYAPP_RELEASE_KEY_ALIAS=your_key_alias
MYAPP_RELEASE_STORE_PASSWORD=your_store_password
MYAPP_RELEASE_KEY_PASSWORD=your_key_password
```

**⚠️ Never commit keystore files or passwords to the repository!**

## Security

### Files Excluded from Repository

The following sensitive files are excluded via `.gitignore`:
- `*.jks` and `*.keystore` files
- `google-services.json` and `GoogleService-Info.plist`
- `AppCenter-Config.plist`
- `.env` files

### Before Open Source Release

All sensitive information has been replaced with placeholders:
- ✅ OneSignal App ID → Environment variable
- ✅ Facebook credentials → Placeholders
- ✅ Firebase configs → Example files created
- ✅ App Center secret → Placeholder
- ✅ AdMob App ID → Placeholder
- ✅ API URLs → Environment variables

**Important:** Never commit actual credentials, API keys, or keystore files. Use environment variables or secure configuration management.

## Troubleshooting

### Environment Variables Not Working
1. Ensure `react-native-config` is installed
2. Stop Metro bundler and clear cache: `yarn start --reset-cache`
3. Rebuild the app completely

### Firebase Not Working
- Verify `google-services.json` (Android) and `GoogleService-Info.plist` (iOS) are properly configured
- Ensure Firebase project has correct package name/bundle ID
- Check that required Firebase services are enabled

### OneSignal Not Working
- Verify OneSignal App ID is correct in `.env`
- Check push notification permissions are configured
- Ensure native SDK is properly linked

## Project Structure

```
src/
├── Apis/          # API service files
├── Assets/        # Images, fonts, languages
├── Components/    # Reusable UI components
├── Helpers/       # Utility functions
├── Redux/         # State management
└── Screens/       # Screen components
```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Make your changes
4. Ensure all sensitive data uses placeholders or environment variables
5. Submit a pull request

