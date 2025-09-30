import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useAuth } from "@/providers/AuthProvider";

export default function ConfirmPhraseScreen() {
  const [word, setWord] = useState("");
  const { recoveryPhrase } = useAuth();
  const wordIndex = 2;

  const handleVerify = () => {
    if (word.toLowerCase() === recoveryPhrase[wordIndex].toLowerCase()) {
      router.push("/(auth)/create-password");
    } else {
      Alert.alert("Incorrect", "Please enter the correct word from your recovery phrase.");
    }
  };

  return (
    <>
      <StatusBar style="light" />
      <LinearGradient
        colors={["#5BA3C8", "#2C5F7C", "#1A3A52"]}
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()}>
              <ChevronLeft color="#FFFFFF" size={28} />
            </TouchableOpacity>
            <View style={styles.progressDots}>
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={[styles.dot, styles.activeDot]} />
              <View style={styles.dot} />
            </View>
            <View style={{ width: 28 }} />
          </View>

          <View style={styles.content}>
            <View style={styles.card}>
              <Text style={styles.title}>Confirm Your{"\n"}Recovery Phrase</Text>
              
              <Text style={styles.subtitle}>
                Please enter word #{wordIndex + 1} from your{"\n"}recovery phrase
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Enter word"
                placeholderTextColor="rgba(255, 255, 255, 0.4)"
                value={word}
                onChangeText={setWord}
                autoCapitalize="none"
                autoCorrect={false}
              />

              <TouchableOpacity 
                style={styles.verifyButton}
                onPress={handleVerify}
              >
                <Text style={styles.verifyButtonText}>Verify</Text>
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  progressDots: {
    flexDirection: "row",
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
  activeDot: {
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 36,
  },
  subtitle: {
    fontSize: 18,
    color: "rgba(255, 255, 255, 0.8)",
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 26,
  },
  input: {
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    fontSize: 16,
    color: "#FFFFFF",
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  verifyButton: {
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: "center",
  },
  verifyButtonText: {
    color: "#2C5F7C",
    fontSize: 18,
    fontWeight: "600",
  },
});