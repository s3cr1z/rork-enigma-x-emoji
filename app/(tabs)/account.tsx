import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import * as Clipboard from "expo-clipboard";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Copy, Star, Users, Coins, Lock, X } from "lucide-react-native";
import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";
import { useAuth } from "@/providers/AuthProvider";
export default function AccountScreen() {
  const [selectedLanguage, setSelectedLanguage] = useState("EN");
  const { logout } = useAuth();
  const handleCopyAddress = async () => {
    await Clipboard.setStringAsync("0xe6d5f78234324234234234234234234d221078");
    Alert.alert("Copied", "Account address copied to clipboard");
  };
  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout and clear all data?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: () => {
            logout();
            router.replace("/(auth)/welcome");
          },
        },
      ],
    );
  };
  return (
    <>
      <StatusBar style="light" />
      <LinearGradient
        colors={["#5BA3C8", "#2C5F7C", "#1A3A52"]}
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea} edges={["top"]}>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
          >
            <View style={styles.addressCard}>
              <View style={styles.addressHeader}>
                <Text style={styles.addressTitle}>Account Address</Text>
              </View>
              <View style={styles.addressRow}>
                <Text style={styles.addressText}>0xe6d5f...d221078</Text>
                <TouchableOpacity onPress={handleCopyAddress}>
                  <Copy color="#FFFFFF" size={20} />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <Text style={styles.statTitle}>Bonuses</Text>
                <View style={styles.bonusRow}>
                  <Star color="#FFD700" size={20} />
                  <Text style={styles.statLabel}>Main</Text>
                  <Text style={styles.statValue}>x2.0</Text>
                </View>
                <View style={styles.bonusRow}>
                  <Users color="#4CAF50" size={20} />
                  <Text style={styles.statLabel}>Referral</Text>
                  <Text style={styles.statValue}>x1.0</Text>
                </View>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statTitle}>Tokens</Text>
                <View style={styles.tokenRow}>
                  <Coins color="#FFD700" size={24} />
                  <Text style={styles.tokenValue}>10.000</Text>
                </View>
                <Text style={styles.tokenSubtext}>Your click reward:</Text>
                <Text style={styles.tokenReward}>0.002</Text>
              </View>
            </View>
            <View style={styles.planCard}>
              <Text style={styles.planTitle}>Active Plan</Text>
              <View style={styles.planBadge}>
                <Text style={styles.planBadgeText}>Pro</Text>
              </View>
              <TouchableOpacity style={styles.upgradeButton}>
                <Text style={styles.upgradeButtonText}>Upgrade</Text>
              </TouchableOpacity>
              <Text style={styles.planReset}>Reset on N/A</Text>
            </View>
            <View style={styles.limitsCard}>
              <Text style={styles.limitsTitle}>Limits</Text>
              <View style={styles.limitRow}>
                <Text style={styles.limitLabel}>Encryption cost</Text>
                <Text style={styles.limitValue}>Free</Text>
              </View>
              <View style={styles.limitRow}>
                <Text style={styles.limitLabel}>Keys Added</Text>
                <Text style={styles.limitValue}>1/15</Text>
              </View>
              <View style={styles.limitRow}>
                <Text style={styles.limitLabel}>Group Limit</Text>
                <Text style={styles.limitValue}>10</Text>
              </View>
            </View>
            <View style={styles.cipherCard}>
              <Text style={styles.cipherTitle}>Cipher Style</Text>
              <View style={styles.cipherRow}>
                <Text style={styles.cipherText}>x1x2y3z4x</Text>
                <Text style={styles.cipherEmojis}>✨🔥🎯⭐🌸</Text>
              </View>
            </View>
            <View style={styles.languageCard}>
              <Text style={styles.languageTitle}>Language</Text>
              <View style={styles.languageButtons}>
                {["EN", "RU", "FI"].map((lang) => (
                  <TouchableOpacity
                    key={lang}
                    style={[
                      styles.languageButton,
                      selectedLanguage === lang && styles.languageButtonActive,
                    ]}
                    onPress={() => setSelectedLanguage(lang)}
                  >
                    <Text
                      style={[
                        styles.languageButtonText,
                        selectedLanguage === lang &&
                          styles.languageButtonTextActive,
                      ]}
                    >
                      {lang}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.lockButton}>
                <Text style={styles.lockButtonText}>Lock Account</Text>
                <Lock color="#FFD700" size={20} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.logoutButton}
                onPress={handleLogout}
              >
                <Text style={styles.logoutButtonText}>Logout and clear</Text>
                <X color="#FF4444" size={20} />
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
  addressCard: {
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },
  addressHeader: {
    marginBottom: 12,
  },
  addressTitle: {
    fontSize: 18,
    color: "#FFFFFF",
    fontWeight: "600",
  },
  addressRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  addressText: {
    fontSize: 16,
    color: "#FFFFFF",
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderRadius: 15,
    padding: 16,
  },
  statTitle: {
    fontSize: 16,
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 12,
  },
  bonusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.7)",
    flex: 1,
  },
  statValue: {
    fontSize: 16,
    color: "#FFFFFF",
    fontWeight: "600",
  },
  tokenRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  tokenValue: {
    fontSize: 24,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  tokenSubtext: {
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.7)",
  },
  tokenReward: {
    fontSize: 16,
    color: "#FFD700",
    fontWeight: "600",
  },
  planCard: {
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderRadius: 15,
    padding: 16,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  planTitle: {
    fontSize: 16,
    color: "#FFFFFF",
    fontWeight: "600",
  },
  planBadge: {
    backgroundColor: "#FFD700",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  planBadgeText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
  },
  upgradeButton: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  upgradeButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
  },
  planReset: {
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.5)",
  },
  limitsCard: {
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderRadius: 15,
    padding: 16,
    marginBottom: 20,
  },
  limitsTitle: {
    fontSize: 16,
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 12,
  },
  limitRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  limitLabel: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.7)",
  },
  limitValue: {
    fontSize: 14,
    color: "#FFD700",
    fontWeight: "600",
  },
  cipherCard: {
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderRadius: 15,
    padding: 16,
    marginBottom: 20,
  },
  cipherTitle: {
    fontSize: 16,
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 12,
  },
  cipherRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cipherText: {
    fontSize: 16,
    color: "#FFFFFF",
  },
  cipherEmojis: {
    fontSize: 20,
  },
  languageCard: {
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderRadius: 15,
    padding: 16,
    marginBottom: 20,
  },
  languageTitle: {
    fontSize: 16,
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 12,
  },
  languageButtons: {
    flexDirection: "row",
    gap: 12,
  },
  languageButton: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  languageButtonActive: {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderWidth: 1,
    borderColor: "#FFFFFF",
  },
  languageButtonText: {
    color: "rgba(255, 255, 255, 0.6)",
    fontSize: 16,
    fontWeight: "500",
  },
  languageButtonTextActive: {
    color: "#FFFFFF",
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
  },
  lockButton: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 15,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  lockButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
  },
  logoutButton: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 15,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  logoutButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
  },
});
