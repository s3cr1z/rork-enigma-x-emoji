import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useAuth } from "@/providers/AuthProvider";

export default function SuccessScreen() {
  const { completeOnboarding } = useAuth();

  const handleContinue = () => {
    completeOnboarding();
    router.replace("/(tabs)");
  };

  return (
    <>
      <StatusBar style="light" />
      <LinearGradient
        colors={["#5BA3C8", "#2C5F7C", "#1A3A52"]}
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.content}>
            <Text style={styles.title}>You are all set!</Text>

            <Text style={styles.subtitle}>
              View the basic demos in the Info tab to understand the principles of EnigmaX and learn how to use the keyboard
            </Text>

            <View style={styles.tabPreview}>
              <View style={styles.tabBar}>
                <View style={styles.tabItem}>
                  <Text style={styles.tabIcon}>👥</Text>
                  <Text style={styles.tabLabel}>My Keys</Text>
                </View>
                <View style={[styles.tabItem, styles.activeTab]}>
                  <Text style={styles.tabIcon}>ℹ️</Text>
                  <Text style={styles.tabLabel}>Info</Text>
                </View>
                <View style={styles.tabItem}>
                  <Text style={styles.tabIcon}>⭐</Text>
                  <Text style={styles.tabLabel}>Quests</Text>
                </View>
                <View style={styles.tabItem}>
                  <Text style={styles.tabIcon}>⚙️</Text>
                  <Text style={styles.tabLabel}>Account</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.continueButton}
              onPress={handleContinue}
            >
              <Text style={styles.continueButtonText}>Let's go</Text>
            </TouchableOpacity>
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
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 40,
  },
  subtitle: {
    fontSize: 18,
    color: "rgba(255, 255, 255, 0.8)",
    textAlign: "center",
    marginBottom: 60,
    lineHeight: 26,
    paddingHorizontal: 20,
  },
  tabPreview: {
    width: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 20,
    padding: 20,
    marginBottom: 60,
  },
  tabBar: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  tabItem: {
    alignItems: "center",
    opacity: 0.6,
  },
  activeTab: {
    opacity: 1,
    borderWidth: 2,
    borderColor: "#FFD700",
    borderRadius: 10,
    padding: 8,
  },
  tabIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  tabLabel: {
    color: "#FFFFFF",
    fontSize: 12,
  },
  continueButton: {
    width: "100%",
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.5)",
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: "center",
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
});