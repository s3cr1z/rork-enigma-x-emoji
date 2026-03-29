import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from "react-native";
import * as Clipboard from "expo-clipboard";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, Eye, EyeOff, Copy } from "lucide-react-native";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useAuth } from "@/providers/AuthProvider";

const BLURRED_WORDS = Array.from({ length: 12 });

export default function RecoveryPhraseScreen() {
  const [revealed, setRevealed] = useState(false);
  const { generateRecoveryPhrase, recoveryPhrase } = useAuth();

  useEffect(() => {
    generateRecoveryPhrase();
  }, [generateRecoveryPhrase]);

  const handleCopy = async () => {
    await Clipboard.setStringAsync(recoveryPhrase.join(" "));
    Alert.alert("Copied", "Recovery phrase copied to clipboard");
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
              <View style={[styles.dot, styles.activeDot]} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
            <View style={{ width: 28 }} />
          </View>

          <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
            <View style={styles.card}>
              <Text style={styles.title}>Your Secret Recovery Phrase</Text>
              <Text style={styles.subtitle}>
                Save your phrase and keep it secure. The phrase is the only way to recover your account.
              </Text>

              <View style={styles.phraseContainer}>
                {revealed ? (
                  <View style={styles.phraseGrid}>
                    {recoveryPhrase.map((word, index) => (
                      <View key={index} style={styles.wordItem}>
                        <Text style={styles.wordNumber}>{index + 1}.</Text>
                        <Text style={styles.wordText}>{word}</Text>
                      </View>
                    ))}
                  </View>
                ) : (
                  <View style={styles.blurredContainer}>
                    {BLURRED_WORDS.map((_, index) => (
                      <View key={index} style={styles.blurredWord} />
                    ))}
                  </View>
                )}
              </View>

              {revealed ? (
                <>
                  <TouchableOpacity style={styles.actionButton} onPress={handleCopy}>
                    <Copy color="#FFFFFF" size={20} />
                    <Text style={styles.actionButtonText}>Copy</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={styles.actionButton} 
                    onPress={() => setRevealed(false)}
                  >
                    <EyeOff color="#FFFFFF" size={20} />
                    <Text style={styles.actionButtonText}>Hide</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <TouchableOpacity 
                  style={styles.actionButton} 
                  onPress={() => setRevealed(true)}
                >
                  <Eye color="#FFFFFF" size={20} />
                  <Text style={styles.actionButtonText}>Reveal</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity 
                style={styles.continueButton}
                onPress={() => router.push("/(auth)/confirm-phrase")}
                disabled={!revealed}
              >
                <Text style={styles.continueButtonText}>I&#39;ve written it down</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.8)",
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 22,
  },
  phraseContainer: {
    width: "100%",
    marginBottom: 30,
  },
  phraseGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  wordItem: {
    flexDirection: "row",
    alignItems: "center",
    width: "48%",
    marginBottom: 16,
    gap: 8,
  },
  wordNumber: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.6)",
    width: 24,
  },
  wordText: {
    fontSize: 16,
    color: "#FFFFFF",
    fontWeight: "500",
  },
  blurredContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  blurredWord: {
    width: "48%",
    height: 30,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 8,
    marginBottom: 16,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  actionButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
  },
  continueButton: {
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 20,
  },
  continueButtonText: {
    color: "#2C5F7C",
    fontSize: 18,
    fontWeight: "600",
  },
});