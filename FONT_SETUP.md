# Inter Font Setup

To use the Inter font family in this app, you need to:

1. Download Inter font files from [Google Fonts](https://fonts.google.com/specimen/Inter)
2. Create the following directory structure:
   ```
   assets/
     fonts/
       Inter-Regular.ttf
       Inter-Medium.ttf
       Inter-SemiBold.ttf
       Inter-Bold.ttf
   ```

3. Uncomment and update the font loading code in `app/_layout.tsx`:
   ```typescript
   import { useFonts } from "expo-font";
   import * as SplashScreen from "expo-splash-screen";
   
   const [fontsLoaded] = useFonts({
     Inter: require("../assets/fonts/Inter-Regular.ttf"),
     "Inter-Medium": require("../assets/fonts/Inter-Medium.ttf"),
     "Inter-SemiBold": require("../assets/fonts/Inter-SemiBold.ttf"),
     "Inter-Bold": require("../assets/fonts/Inter-Bold.ttf"),
   });
   ```

Currently, the app uses system fonts as fallbacks. Once you add the Inter font files, the app will automatically use them.

