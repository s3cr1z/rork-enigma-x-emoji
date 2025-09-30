import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Plus, QrCode, ChevronRight } from "lucide-react-native";
import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";

export default function KeysScreen() {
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
              <Text style={styles.headerTitle}>My Keys</Text>
            </View>

            <View style={styles.keyItem}>
              <Text style={styles.keyName}>Default Key</Text>
              <View style={styles.keyBadge}>
                <Text style={styles.keyBadgeText}>Default</Text>
              </View>
              <ChevronRight color="rgba(255, 255, 255, 0.6)" size={24} />
            </View>

            <Text style={styles.infoText}>
              Tap the '+' button to add a new key.{"\n"}It's simple!
            </Text>

            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => router.push("/create-key")}
              >
                <Plus color="#FFFFFF" size={24} />
                <Text style={styles.actionButtonText}>Create Key</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton}>
                <QrCode color="#FFFFFF" size={24} />
                <Text style={styles.actionButtonText}>Scan QR</Text>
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
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  keyItem: {
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderRadius: 15,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  keyName: {
    fontSize: 18,
    color: "#FFFFFF",
    flex: 1,
    fontWeight: "500",
  },
  keyBadge: {
    backgroundColor: "rgba(91, 163, 200, 0.3)",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 10,
  },
  keyBadgeText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "500",
  },
  infoText: {
    fontSize: 18,
    color: "rgba(255, 255, 255, 0.7)",
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 26,
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 30,
  },
  actionButton: {
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    minWidth: 120,
  },
  actionButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    marginTop: 8,
  },
});