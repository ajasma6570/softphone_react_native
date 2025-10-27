import { Colors, FontSizes, FontWeights, Spacing } from "@/styles";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

// Sample data for recent calls
const recentCalls = [
  {
    id: "1",
    name: "12",
    phone: null,
    missed: false,
    timestamp: "11:29 AM",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    phone: "+1 555-1234",
    missed: false,
    timestamp: "9:29 AM",
  },
  {
    id: "3",
    name: "Mike Chen",
    phone: "+1 555-5678",
    missed: false,
    timestamp: "Yesterday",
  },
  {
    id: "4",
    name: null,
    phone: "+1 555-0000",
    missed: true,
    timestamp: "Yesterday",
  },
  {
    id: "5",
    name: "Emily Rodriguez",
    phone: "+1 555-4321",
    missed: false,
    timestamp: "Oct 25",
  },
  {
    id: "6",
    name: "John Davis",
    phone: "+1 555-8765",
    missed: false,
    timestamp: "Oct 24",
  },
  {
    id: "7",
    name: "Ajex Thompson",
    phone: "+1 555-2345",
    missed: false,
    timestamp: "Oct 24",
  },
  {
    id: "8",
    name: "Ajex Thompson",
    phone: "+1 555-2345",
    missed: false,
    timestamp: "Oct 24",
  },
  {
    id: "9",
    name: "Ajex Thompson",
    phone: "+1 555-2345",
    missed: false,
    timestamp: "Oct 24",
  },
  {
    id: "10",
    name: "Ajex Thompson",
    phone: "+1 555-2345",
    missed: false,
    timestamp: "Oct 24",
  },
];

export default function RecentsScreen() {
  const router = useRouter();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.white,
      paddingTop: Spacing.lg,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: Spacing.md,
      paddingTop: Spacing.md,
      paddingBottom: Spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: Colors.borderGray,
      backgroundColor: Colors.white,
    },
    backBtn: {
      marginRight: 16,
      padding: 4,
    },
    headerTitle: {
      fontSize: FontSizes.title,
      fontWeight: FontWeights.bold,
      color: Colors.navy,
    },
    list: {
      flex: 1,
    },
    itemContainer: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: Colors.borderGray,
      backgroundColor: Colors.white,
    },
    avatar: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: Colors.borderGray,
      justifyContent: "center",
      alignItems: "center",
      marginRight: Spacing.md,
    },
    avatarText: {
      fontSize: FontSizes.label,
      fontWeight: FontWeights.bold,
      color: Colors.navy,
    },
    infoContainer: {
      flex: 1,
      justifyContent: "center",
    },
    name: {
      fontSize: FontSizes.label,
      fontWeight: FontWeights.bold,
      color: Colors.navy,
    },
    missed: {
      color: Colors.red,
    },
    phone: {
      fontSize: FontSizes.small,
      color: Colors.textGray,
    },
    phoneMissed: {
      fontSize: FontSizes.small,
      color: Colors.red,
    },
    timestamp: {
      fontSize: FontSizes.small,
      color: Colors.textGray,
      marginTop: 2,
    },
    callBtn: {
      marginLeft: Spacing.md,
      backgroundColor: "#43A047",
      borderRadius: 20,
      width: 40,
      height: 40,
      justifyContent: "center",
      alignItems: "center",
    },
  });

  const renderItem = ({ item }: { item: (typeof recentCalls)[0] }) => (
    <View style={styles.itemContainer}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {item.name
            ? item.name.charAt(0)
            : item.phone
            ? item.phone.charAt(0)
            : "?"}
        </Text>
      </View>

      <View style={styles.infoContainer}>
        <Text
          style={[
            styles.name,
            item.missed || !item.name ? styles.missed : undefined,
          ]}
        >
          {item.name ? item.name : item.phone}
        </Text>
        {item.phone && item.name && (
          <Text style={styles.phone}>{item.phone}</Text>
        )}
        {item.phone && !item.name && (
          <Text style={styles.phoneMissed}>{item.phone}</Text>
        )}
      </View>

      <View>
        <Text style={styles.timestamp}>{item.timestamp}</Text>
      </View>
      <TouchableOpacity style={styles.callBtn}>
        <Ionicons name="call" size={22} color={Colors.white} />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaProvider style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={Colors.navy} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Recents</Text>
      </View>
      <FlatList
        style={styles.list}
        data={recentCalls}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </SafeAreaProvider>
  );
}
