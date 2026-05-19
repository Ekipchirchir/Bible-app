import { useFonts } from "expo-font";

export default function useAppFonts() {
    return useFonts({
        Inter: require("../assets/fonts/Inter-Regula.ttf"),

        "Inter-Bold": require("../assets/fonts/Inter-Bold.ttf"),

        Merriweather: require("../assets/fonts/Merriweather-Regular.ttf")
    });
}