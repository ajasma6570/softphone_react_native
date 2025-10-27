import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { Colors, FontSizes, FontWeights, Spacing } from "@/styles";
import { SafeAreaProvider } from "react-native-safe-area-context";

const KEYPAD = [
  { num: "1", letters: "" },
  { num: "2", letters: "ABC" },
  { num: "3", letters: "DEF" },
  { num: "4", letters: "GHI" },
  { num: "5", letters: "JKL" },
  { num: "6", letters: "MNO" },
  { num: "7", letters: "PQRS" },
  { num: "8", letters: "TUV" },
  { num: "9", letters: "WXYZ" },
  { num: "*", letters: "" },
  { num: "0", letters: "+" },
  { num: "#", letters: "" },
];

export default function DialerScreen() {
  const [input, setInput] = useState("");

  const handlePress = (val: string) => setInput((prev) => prev + val);
  const handleBackspace = () => setInput((prev) => prev.slice(0, -1));

  // Navigation handlers for call screens
  const handleTestIncoming = () => {
    router.push("/call/incoming");
  };

  const handleTestOutgoing = () => {
    router.push("/call/active-outgoing");
  };

  const handleCall = () => {
    if (input === "12") {
      router.push("/call/active-direct");
    } else if (input.length > 0) {
      router.push("/call/active-outgoing");
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.white,
    },
    content: {
      flex: 1,
      padding: Spacing.lg,
      justifyContent: "flex-start",
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: Spacing.md,
      paddingTop: Spacing.md,
    },
    statusRow: {
      flexDirection: "row",
      alignItems: "center",
    },
    statusDot: {
      width: 12,
      height: 12,
      borderRadius: 6,
      backgroundColor: Colors.difuse,
      marginRight: 6,
    },
    statusText: {
      fontSize: FontSizes.input,
      color: Colors.difuse,
      fontWeight: FontWeights.bold,
    },
    extText: {
      fontSize: FontSizes.input,
      color: Colors.navy,
      fontWeight: FontWeights.bold,
    },
    actionRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: Spacing.lg,
    },
    incomingBtn: {
      backgroundColor: "#E3F2FD",
      paddingVertical: 10,
      paddingHorizontal: 18,
      borderRadius: 24,
    },
    outgoingBtn: {
      backgroundColor: "#E8F5E9",
      paddingVertical: 10,
      paddingHorizontal: 18,
      borderRadius: 24,
    },
    actionText: {
      fontSize: 15,
      color: Colors.navy,
      fontWeight: FontWeights.semibold,
    },
    centeredTextRow: {
      alignItems: "center",
      marginBottom: Spacing.sm,
      marginTop: Spacing.md,
    },
    enterText: {
      fontSize: 22,
      color: Colors.navy,
      fontWeight: FontWeights.bold,
    },
    inputText: {
      fontSize: 28,
      color: Colors.navy,
      textAlign: "center",
      marginBottom: Spacing.md,
      fontWeight: FontWeights.bold,
      minHeight: 40,
    },
    keypad: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "center",
      marginBottom: Spacing.lg,
    },
    keyBtn: {
      width: 72,
      height: 72,
      borderRadius: 36,
      backgroundColor: Colors.lightGray,
      margin: 10,
      alignItems: "center",
      justifyContent: "center",
    },
    keyNum: {
      fontSize: 28,
      color: Colors.navy,
      fontWeight: FontWeights.bold,
    },
    keyLetters: {
      fontSize: 12,
      color: Colors.textGray,
    },
    callRow: {
      flexDirection: "row",
      justifyContent: "flex-end",
      alignItems: "center",
      marginBottom: Spacing.md,
      width: "82%",
    },
    callBtn: {
      width: 72,
      height: 72,
      borderRadius: 36,
      backgroundColor: Colors.difuse,
      alignItems: "center",
      justifyContent: "center",
    },
    backspaceBtn: {
      width: 72,
      height: 72,
      borderRadius: 36,
      alignItems: "center",
      justifyContent: "center",
      paddingStart: 30,
    },
  });

  return (
    <SafeAreaProvider style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.statusRow}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>Registered</Text>
          </View>
          <Text style={styles.extText}>Ext. 1001</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.incomingBtn}
            onPress={handleTestIncoming}
          >
            <Text style={styles.actionText}>Test Incoming</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.outgoingBtn}
            onPress={handleTestOutgoing}
          >
            <Text style={styles.actionText}>Test Outgoing</Text>
          </TouchableOpacity>
        </View>

        {/* Enter Number */}
        <View style={styles.centeredTextRow}>
          <Text style={styles.inputText}>
            {input.length > 0 ? (
              input
            ) : (
              <Text style={{ color: Colors.textGray }}>Enter number</Text>
            )}
          </Text>
        </View>

        {/* Input Display */}

        {/* Keypad */}
        <View style={styles.keypad}>
          {KEYPAD.map((key, idx) => (
            <TouchableOpacity
              key={key.num + idx}
              style={styles.keyBtn}
              onPress={() => handlePress(key.num)}
            >
              {key.letters ? (
                <>
                  <Text style={styles.keyNum}>{key.num}</Text>
                  <Text style={styles.keyLetters}>{key.letters}</Text>
                </>
              ) : (
                <View
                  style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text style={styles.keyNum}>{key.num}</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Call & Backspace */}
        <View style={styles.callRow}>
          <TouchableOpacity style={styles.callBtn} onPress={handleCall}>
            <Ionicons name="call" size={36} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.backspaceBtn}
            onPress={handleBackspace}
            disabled={input.length === 0}
          >
            <MaterialIcons
              name="backspace"
              size={32}
              color={input.length > 0 ? Colors.navy : Colors.textGray}
            />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaProvider>
  );
}
