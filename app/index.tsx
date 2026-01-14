import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useRef } from "react";
import {
    Animated,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import CosmicDust from "../components/CosmicDust";
import { splashQuotes } from "../constants/splashQuotes";

export default function SplashScreen() {
  const router = useRouter();

  const fade = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.96)).current;

  const quote = useMemo(() => {
    return splashQuotes[Math.floor(Math.random() * splashQuotes.length)];
  }, []);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#050505", "#0b0b0b", "#000000"]}
        style={StyleSheet.absoluteFill}
      />

      <CosmicDust />

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fade,
            transform: [{ scale }],
          },
        ]}
      >
        {/* LOGO */}
        <Text style={styles.moon}>◐</Text>
        <Text style={styles.title}>Human</Text>

        {/* FRASE */}
        <Text style={styles.quote}>{quote}</Text>

        {/* BOTÃO */}
        <Pressable
          style={styles.button}
          onPress={() => router.replace("/(tabs)")}
        >
          <Text style={styles.buttonText}>ASCENDER</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const GOLD = "#d6b24c";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    alignItems: "center",
  },
  moon: {
    fontSize: 42,
    color: GOLD,
    marginBottom: 6,
    textShadowColor: GOLD,
    textShadowRadius: 12,
  },
  title: {
    fontSize: 42,
    fontWeight: "600",
    color: GOLD,
    letterSpacing: 1,
    textShadowColor: GOLD,
    textShadowRadius: 20,
  },
  quote: {
    marginTop: 24,
    marginBottom: 36,
    fontSize: 16,
    color: "#f0e6c8",
    opacity: 0.9,
  },
  button: {
    paddingHorizontal: 48,
    paddingVertical: 14,
    borderRadius: 30,
    backgroundColor: GOLD,
    shadowColor: GOLD,
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 10,
  },
  buttonText: {
    color: "#1a1400",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 1,
  },
});
