import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronRight, Coins, Users } from "lucide-react-native";
import { StatusBar } from "expo-status-bar";

export default function QuestsScreen() {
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
              <Text style={styles.headerTitle}>Quests x Rewards</Text>
            </View>

            <TouchableOpacity style={styles.questItem}>
              <View style={styles.questContent}>
                <Text style={styles.questTitle}>Invite friends</Text>
                <Text style={styles.questSubtitle}>Rewards:</Text>
                <View style={styles.rewardRow}>
                  <Text style={styles.rewardText}>+20 Tokens per friend</Text>
                  <Coins color="#FFD700" size={20} />
                </View>
                <View style={styles.rewardRow}>
                  <Text style={styles.rewardText}>+1x Referral Multiplier per friend</Text>
                  <Users color="#4CAF50" size={20} />
                </View>
              </View>
              <ChevronRight color="rgba(255, 255, 255, 0.6)" size={24} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.questItem}>
              <View style={styles.questContent}>
                <Text style={styles.questTitle}>Quiz: Privacy Importance 2025</Text>
                <Text style={styles.questSubtitle}>Rewards:</Text>
                <View style={styles.rewardRow}>
                  <Text style={styles.rewardText}>+10 Tokens</Text>
                  <Coins color="#FFD700" size={20} />
                </View>
              </View>
              <ChevronRight color="rgba(255, 255, 255, 0.6)" size={24} />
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
  questItem: {
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderRadius: 15,
    padding: 20,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  questContent: {
    flex: 1,
  },
  questTitle: {
    fontSize: 18,
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 12,
  },
  questSubtitle: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.7)",
    marginBottom: 8,
  },
  rewardRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
  },
  rewardText: {
    fontSize: 14,
    color: "#FFFFFF",
  },
});