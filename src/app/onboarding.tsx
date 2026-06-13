import { View, Text, Pressable } from "@/tw";
import { Image } from "@/tw/image";
import { images } from "@/constants/images";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <View className="flex-1 px-6">
        {/* ── Logo Row ── */}
        <View className="flex-row items-center justify-center mt-4 gap-2">
          <Image
            source={images.mascotLogo}
            className="w-10 h-10"
            contentFit="contain"
          />
          <Text className="text-h2 text-text-primary">lingua</Text>
        </View>

        {/* ── Heading ── */}
        <View className="mt-8">
          <Text className="text-h1">
            Your AI language{"\n"}
            <Text className="text-h1 text-lingua-purple">teacher</Text>.
          </Text>
        </View>

        {/* ── Subtitle ── */}
        <View className="mt-3">
          <Text className="text-body-lg text-text-secondary">
            Real conversations, personalized{"\n"}lessons, anytime, anywhere.
          </Text>
        </View>

        {/* ── Mascot with Speech Bubbles ── */}
        <View className="flex-1 items-center justify-center">
          <View className="w-full items-center relative">
            {/* Hello bubble — top left */}
            <View className="absolute top-0 left-4 z-10 bg-white rounded-2xl px-4 py-2 shadow-card">
              <Text className="text-body-md font-poppins-semibold text-text-primary">
                Hello!
              </Text>
            </View>

            {/* ¡Hola! bubble — top right */}
            <View className="absolute top-[-8px] right-8 z-10 bg-white rounded-2xl px-4 py-2 shadow-card">
              <Text className="text-body-md font-poppins-bold text-lingua-purple">
                ¡Hola!
              </Text>
            </View>

            {/* 你好! bubble — middle right */}
            <View className="absolute top-24 right-2 z-10 bg-white rounded-2xl px-3 py-1.5 shadow-card">
              <Text className="text-body-sm font-poppins-semibold text-error">
                你好!
              </Text>
            </View>

            {/* Mascot image */}
            <Image
              source={images.mascotWelcome}
              className="w-64 h-64 mt-6"
              contentFit="contain"
            />
          </View>
        </View>

        {/* ── Get Started Button ── */}
        <View className="pb-6">
          <Pressable
            className="btn--primary flex-row items-center justify-center py-4"
            onPress={() => {
              // Navigate forward — for now, go back to home
              router.back();
            }}
          >
            <Text className="btn__label--primary flex-1 text-center">
              Get Started
            </Text>
            <Text className="btn__label--primary text-lg">›</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
