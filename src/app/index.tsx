import { Pressable, Text } from "@/tw";
import { View } from "react-native";

import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const router = useRouter();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <View className="flex-1 justify-center items-center bg-background">
        <Text className="text-h1 text-lingua-purple">Amaza</Text>
        <Pressable
          className="btn--primary mt-4"
          onPress={() => router.push("/onboarding")}
        >
          <Text className="btn__label--primary">Open Onboarding</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
