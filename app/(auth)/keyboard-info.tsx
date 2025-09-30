import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function KeyboardInfoScreen() {
  return (
    <>
      <StatusBar style="light" />
      <LinearGradient
        colors={["#5BA3C8", "#2C5F7C", "#1A3A52"]}
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea}>
          <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
            <Text style={styles.title}>What's Full Access?</Text>

            <Text style={styles.text}>
              Granting Full Access means allowing the keyboard{" "}
              <Text style={styles.bold}>connection with the main app</Text>.
            </Text>

            <Text style={styles.text}>
              Without Full Access you can use the keyboard to type, but you won't be able to use private mode 
              because the keyboard has no access to your keys.
            </Text>

            <Text style={styles.subtitle}>
              Can Enigma see my passwords or credit card numbers?
            </Text>

            <Text style={styles.text}>
              <Text style={styles.bold}>No. EnigmaX cannot access any of your input data.</Text>{" "}
              Apple displays the same warning message for all third-party keyboards, whether they've 
              taken these precautions or not.
            </Text>

            <Text style={styles.text}>
              You can also always use the standard keyboard to enter sensitive data.
            </Text>

            <TouchableOpacity 
              style={styles.okButton}
              onPress={() => router.push("/(auth)/success")}
            >
              <Text style={styles.okButtonText}>Ok</Text>
            </TouchableOpacity>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 30,
  },
  subtitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 30,
    marginBottom: 20,
  },
  text: {
    fontSize: 18,
    color: "rgba(255, 255, 255, 0.9)",
    lineHeight: 28,
    marginBottom: 20,
  },
  bold: {
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  okButton: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.5)",
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 40,
  },
  okButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
});