import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function CreateKeyScreen() {
  const [step, setStep] = useState(1);
  const [word1, setWord1] = useState("");
  const [word2, setWord2] = useState("");
  const [word3, setWord3] = useState("");
  const [contactName, setContactName] = useState("");

  const isValid = step === 1 ? (word1 && word2 && word3) : contactName;

  const handleNext = () => {
    if (step === 1 && word1 && word2 && word3) {
      setStep(2);
    } else if (step === 2 && contactName) {
      router.back();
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
          <KeyboardAvoidingView 
            style={styles.keyboardView}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
          >
            <View style={styles.header}>
              <TouchableOpacity
                onPress={() => router.back()}
                accessibilityRole="button"
                accessibilityLabel="Go back"
              >
                <ChevronLeft color="#FFFFFF" size={28} />
              </TouchableOpacity>
              <View style={styles.progressDots}>
                <View style={[styles.dot, step >= 1 && styles.activeDot]} />
                <View style={[styles.dot, step >= 2 && styles.activeDot]} />
              </View>
              <View style={{ width: 28 }} />
            </View>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
              {step === 1 ? (
                <View style={styles.card}>
                  <Text style={styles.title}>
                    Enter any words or symbols in these three fields. A unique hash of what you enter will be your encryption key
                  </Text>

                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.input}
                      placeholder="Word 1"
                      placeholderTextColor="rgba(255, 255, 255, 0.4)"
                      value={word1}
                      onChangeText={setWord1}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Word 2"
                      placeholderTextColor="rgba(255, 255, 255, 0.4)"
                      value={word2}
                      onChangeText={setWord2}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Word 3"
                      placeholderTextColor="rgba(255, 255, 255, 0.4)"
                      value={word3}
                      onChangeText={setWord3}
                    />
                  </View>

                  <Text style={styles.keyLabel}>Your encryption key:</Text>
                  <View style={styles.keyDisplay}>
                    <Text style={styles.keyText}>
                      {word1 && word2 && word3 ? "••••••••••••••••" : ""}
                    </Text>
                  </View>

                  <View style={styles.hintBox}>
                    <Text style={styles.hintTitle}>Hint:</Text>
                    <Text style={styles.hintText}>
                      You can generate keys simultaneously with your friends by entering the same mnemonic words.
                      Also, you can send keys by using Share Securely feature later.
                    </Text>
                  </View>
                </View>
              ) : (
                <View style={styles.card}>
                  <Text style={styles.title}>Enter the name</Text>

                  <TextInput
                    style={styles.nameInput}
                    placeholder="Hi-ley"
                    placeholderTextColor="rgba(255, 255, 255, 0.4)"
                    value={contactName}
                    onChangeText={setContactName}
                  />

                  <View style={styles.hintBox}>
                    <Text style={styles.hintTitle}>Hint:</Text>
                    <Text style={styles.hintText}>
                      if you&apos;re creating this key to use with your friend, write here a name of the friend.
                      If you&apos;re creating a key for a group - write a name of the group.
                      This name will be used to show in your contact list and it&apos;s only for your own eyes 😉
                    </Text>
                  </View>
                </View>
              )}

              <TouchableOpacity 
                style={[styles.nextButton, !isValid && styles.disabledButton]}
                onPress={handleNext}
                disabled={!isValid}
              >
                <Text style={styles.nextButtonText}>
                  {step === 1 ? "Next" : "Add Contact"}
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </KeyboardAvoidingView>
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
  keyboardView: {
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
    padding: 20,
  },
  title: {
    fontSize: 18,
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 24,
  },
  inputContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 12,
    fontSize: 14,
    color: "#FFFFFF",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  nameInput: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    fontSize: 16,
    color: "#FFFFFF",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
    marginBottom: 30,
  },
  keyLabel: {
    fontSize: 16,
    color: "#FFFFFF",
    marginBottom: 10,
  },
  keyDisplay: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginBottom: 30,
    minHeight: 50,
    justifyContent: "center",
  },
  keyText: {
    fontSize: 16,
    color: "#FFFFFF",
  },
  hintBox: {
    backgroundColor: "rgba(255, 215, 0, 0.1)",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  hintTitle: {
    fontSize: 14,
    color: "#FFD700",
    fontWeight: "600",
    marginBottom: 8,
  },
  hintText: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.8)",
    lineHeight: 20,
  },
  nextButton: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 20,
  },
  disabledButton: {
    opacity: 0.5,
  },
  nextButtonText: {
    color: "#2C5F7C",
    fontSize: 18,
    fontWeight: "600",
  },
});