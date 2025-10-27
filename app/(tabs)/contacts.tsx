import { Colors, FontSizes, FontWeights, Spacing } from "@/styles";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

const CONTACTS = [
  {
    initials: "AT",
    name: "Alex Thompson",
    company: "Tech Corp",
    color: "#43A047", // green
    letter: "A",
  },
  {
    initials: "AT",
    name: "Ajex Thompson",
    company: "Tech Corp",
    color: "#43A047", // green
    letter: "A",
  },
  {
    initials: "AT",
    name: "Alex Thompson",
    company: "Tech Corp",
    color: "#43A047", // green
    letter: "A",
  },
  {
    initials: "AT",
    name: "Abex Thompson",
    company: "Tech Corp",
    color: "#43A047", // green
    letter: "A",
  },
  {
    initials: "BC",
    name: "Benjamin Carter",
    company: "Design Studio",
    color: "#FBC02D", // yellow
    letter: "B",
  },
  {
    initials: "CL",
    name: "Catherine Liu",
    company: "",
    color: "#E53935", // red
    letter: "C",
  },
  {
    initials: "DM",
    name: "David Martinez",
    company: "Marketing Inc",
    color: "#8E24AA", // purple
    letter: "D",
  },
];

// Helper to group contacts by first letter
function groupContacts(contacts: typeof CONTACTS) {
  const groups: { [letter: string]: typeof CONTACTS } = {};
  contacts.forEach((contact) => {
    const letter = contact.letter || contact.name.charAt(0).toUpperCase();
    if (!groups[letter]) groups[letter] = [];
    groups[letter].push(contact);
  });
  // Sort letters
  return Object.keys(groups)
    .sort()
    .map((letter) => ({
      letter,
      contacts: groups[letter],
    }));
}

export default function ContactsScreen() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  // Filter contacts by search text
  const filteredContacts = CONTACTS.filter(
    (contact) =>
      contact.name.toLowerCase().includes(search.toLowerCase()) ||
      contact.company.toLowerCase().includes(search.toLowerCase())
  );

  const groupedContacts = groupContacts(filteredContacts);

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
    searchBar: {
      marginHorizontal: Spacing.lg,
      marginVertical: Spacing.sm,
      backgroundColor: Colors.lightGray,
      borderRadius: 24,
      paddingHorizontal: 18,
      paddingVertical: 10,
      fontSize: FontSizes.input,
      color: Colors.navy,
    },
    section: {
      marginTop: Spacing.md,
      marginBottom: Spacing.sm,
      marginLeft: Spacing.lg,
    },
    sectionLetter: {
      fontSize: 16,
      fontWeight: FontWeights.bold,
      color: Colors.textGray,
      marginBottom: 2,
    },
    contactRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 12,
      paddingHorizontal: Spacing.lg,
      borderBottomWidth: 1,
      borderBottomColor: Colors.borderGray,
      backgroundColor: Colors.white,
    },
    avatar: {
      width: 44,
      height: 44,
      borderRadius: 22,
      alignItems: "center",
      justifyContent: "center",
      marginRight: 16,
    },
    avatarText: {
      color: "#fff",
      fontWeight: FontWeights.bold,
      fontSize: 18,
    },
    contactInfo: {
      flex: 1,
      justifyContent: "center",
    },
    contactName: {
      fontSize: 16,
      fontWeight: FontWeights.bold,
      color: Colors.navy,
    },
    contactCompany: {
      fontSize: 13,
      color: Colors.textGray,
      marginTop: 2,
    },
    callBtn: {
      backgroundColor: "#43A047",
      borderRadius: 20,
      padding: 8,
      alignItems: "center",
      justifyContent: "center",
      marginLeft: 12,
    },
  });

  return (
    <SafeAreaProvider style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={Colors.navy} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Contacts</Text>
      </View>
      {/* Search Bar */}
      <TextInput
        style={styles.searchBar}
        placeholder="Search contacts"
        placeholderTextColor={Colors.textGray}
        value={search}
        onChangeText={setSearch}
      />
      {/* Contact List */}
      {groupedContacts.length === 0 ? (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text
            className="text-red-500"
            style={{
              // color: Colors.textGray,
              fontSize: 16,
            }}
          >
            No contacts found
          </Text>
        </View>
      ) : (
        <FlatList
          data={groupedContacts}
          keyExtractor={(item) => item.letter}
          renderItem={({ item }) => (
            <View>
              <View style={styles.section}>
                <Text style={styles.sectionLetter}>{item.letter}</Text>
              </View>
              {item.contacts.map((contact, idx) => (
                <View style={styles.contactRow} key={contact.name + idx}>
                  <View
                    style={[styles.avatar, { backgroundColor: contact.color }]}
                  >
                    <Text style={styles.avatarText}>{contact.initials}</Text>
                  </View>
                  <View style={styles.contactInfo}>
                    <Text style={styles.contactName}>{contact.name}</Text>
                    {contact.company ? (
                      <Text style={styles.contactCompany}>
                        {contact.company}
                      </Text>
                    ) : null}
                  </View>
                  <TouchableOpacity style={styles.callBtn}>
                    <Ionicons name="call" size={22} color="#fff" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaProvider>
  );
}
