import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";

const { width } = Dimensions.get("window");

const KEYBOARD_ROW_1 = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
const KEYBOARD_ROW_2 = ["A", "S", "D", "F", "G", "H", "J", "K", "L"];
const KEYBOARD_ROW_3 = ["Z", "X", "C", "V", "B", "N", "M"];

export default function KeyboardSetupScreen() {
  return (
    <>
      <StatusBar style="light" />
      <LinearGradient
        colors={["#5BA3C8", "#2C5F7C", "#1A3A52"]}
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.content}>
            <Text style={styles.title}>Set up the EnigmaX Keyboard</Text>

            <View style={styles.phoneContainer}>
              <View style={styles.phone}>
                <View style={styles.keyboard}>
                  <View style={styles.keyboardRow}>
                    {KEYBOARD_ROW_1.map((key) => (
                      <View key={key} style={styles.key}>
                        <Text style={styles.keyText}>{key}</Text>
                      </View>
                    ))}
                  </View>
                  <View style={styles.keyboardRow}>
                    {KEYBOARD_ROW_2.map((key) => (
                      <View key={key} style={styles.key}>
                        <Text style={styles.keyText}>{key}</Text>
                      </View>
                    ))}
                  </View>
                  <View style={styles.keyboardRow}>
                    <View style={styles.key}>
                      <Text style={styles.keyText}>⇧</Text>
                    </View>
                    {KEYBOARD_ROW_3.map((key) => (
                      <View key={key} style={styles.key}>
                        <Text style={styles.keyText}>{key}</Text>
                      </View>
                    ))}
                    <View style={styles.key}>
                      <Text style={styles.keyText}>⌫</Text>
                    </View>
                  </View>
                  <View style={styles.keyboardRow}>
                    <View style={styles.key}>
                      <Text style={styles.keyText}>123</Text>
                    </View>
                    <View style={styles.key}>
                      <Text style={styles.keyText}>😊</Text>
                    </View>
                    <View style={[styles.key, styles.spaceKey]}>
                      <Text style={styles.keyText}>space</Text>
                    </View>
                    <View style={styles.key}>
                      <Text style={styles.keyText}>return</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.fingerPointer}>
                  <Text style={styles.fingerEmoji}>👆</Text>
                </View>
              </View>
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                To continue, go to keyboard settings, add the EnigmaX keyboard and allow it full access
              </Text>
            </View>

            <TouchableOpacity onPress={() => router.push("/(auth)/keyboard-info")}>
              <Text style={styles.linkText}>What's Full Access?</Text>
            </TouchableOpacity>

            <View style={styles.bottomKeyboard}>
              {KEYBOARD_ROW_1.map((key) => (
                <View key={key} style={styles.bottomKey}>
                  <Text style={styles.bottomKeyText}>{key}</Text>
                </View>
              ))}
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
  content: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 40,
  },
  phoneContainer: {
    marginBottom: 30,
  },
  phone: {
    width: width * 0.7,
    height: width * 0.5,
    backgroundColor: "#000",
    borderRadius: 20,
    padding: 10,
    justifyContent: "flex-end",
  },
  keyboard: {
    backgroundColor: "#333",
    borderRadius: 10,
    padding: 8,
  },
  keyboardRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 6,
    gap: 4,
  },
  key: {
    backgroundColor: "#666",
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 10,
    minWidth: 26,
    alignItems: "center",
  },
  spaceKey: {
    flex: 1,
    maxWidth: 120,
  },
  keyText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "500",
  },
  fingerPointer: {
    position: "absolute",
    bottom: 20,
    left: 20,
  },
  fingerEmoji: {
    fontSize: 40,
    color: "#5BA3C8",
  },
  infoBox: {
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  infoText: {
    color: "#FFFFFF",
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
  },
  linkText: {
    color: "#FFFFFF",
    fontSize: 16,
    textDecorationLine: "underline",
    marginBottom: 40,
  },
  bottomKeyboard: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    paddingVertical: 10,
    paddingHorizontal: 5,
    gap: 3,
  },
  bottomKey: {
    flex: 1,
    backgroundColor: "#666",
    borderRadius: 5,
    paddingVertical: 12,
    alignItems: "center",
  },
  bottomKeyText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "500",
  },
});