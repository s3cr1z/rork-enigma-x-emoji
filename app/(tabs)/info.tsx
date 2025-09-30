import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { MessageCircle } from "lucide-react-native";
import { StatusBar } from "expo-status-bar";

export default function InfoScreen() {
  const infoItems = [
    { title: "Why EnigmaX 100% secure?", important: false },
    { title: "How the keys and key exchange work?", important: false },
    { title: "How to use EnigmaX Keyboard?", important: false },
    { title: "Tokens and Usage", important: false },
    { title: "Why Enigma X keep asking for paste permission?", important: true },
    { title: "Personal Privacy Importance in 2025", important: true },
  ];

  return (
    <>
      <StatusBar style="light" />
      <LinearGradient
        colors={["#5BA3C8", "#2C5F7C", "#1A3A52"]}
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea} edges={["top"]}>
          <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Information Center</Text>
            </View>

            {infoItems.map((item, index) => (
              <TouchableOpacity key={index} style={styles.infoItem}>
                {item.important && (
                  <View style={styles.importantBadge}>
                    <Text style={styles.importantText}>Important</Text>
                  </View>
                )}
                <Text style={styles.infoItemText}>{item.title}</Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity style={styles.privacyLink}>
              <Text style={styles.privacyText}>Privacy Policy</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.chatButton}>
              <MessageCircle color="#FFFFFF" size={24} />
              <Text style={styles.chatButtonText}>Chat with Support</Text>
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
    paddingBottom: 100,
  },
  header: {
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  infoItem: {
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderRadius: 15,
    padding: 20,
    marginBottom: 16,
  },
  infoItemText: {
    fontSize: 16,
    color: "#FFFFFF",
    fontWeight: "500",
    lineHeight: 22,
  },
  importantBadge: {
    backgroundColor: "#FF8C00",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: "flex-start",
    marginBottom: 10,
  },
  importantText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  privacyLink: {
    alignItems: "center",
    marginVertical: 20,
  },
  privacyText: {
    color: "#FFFFFF",
    fontSize: 16,
    textDecorationLine: "underline",
  },
  chatButton: {
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginTop: 20,
  },
  chatButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
});