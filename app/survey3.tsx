import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Sign() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    "Manajemen keuangan",
    "Pemasaran",
    "Operasional",
    "Modal usaha",
    "Lainya",
  ];

  return (
    <View style={styles.container}>
      {/* LOGO */}
      <View style={styles.logoWrapper}>
        <View style={styles.logoCircle}>
          <Image
            source={require("../assets/images/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
      </View>

      <Text style={styles.title}>
        Apa tantangan terbesar yang anda hadapi saat ini dalam membangun bisnis?
      </Text>

      <View style={{ width: "100%", marginTop: 10 }}>
        {categories.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.card,
              selectedCategory === item && styles.cardSelected,
            ]}
            onPress={() => setSelectedCategory(item)}
          >
            <Text
              style={[
                styles.cardText,
                selectedCategory === item && styles.cardTextSelected,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* BUTTON MASUK */}
      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => router.replace("/survey4")}
      >
        <Text style={styles.loginText}>Lanjut</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 25,
    alignItems: "center",
  },

  logoWrapper: {
    marginTop: 50,
    marginBottom: 20,
  },

  logoCircle: {
    width: 90,
    height: 90,
    borderRadius: 50,
    backgroundColor: "#C5161D",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },

  card: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    alignItems: "center",
    elevation: 3,
  },

  cardSelected: {
    backgroundColor: "#C5161D",
  },

  cardText: {
    fontSize: 14,
    color: "#555",
  },

  cardTextSelected: {
    color: "#fff",
    fontWeight: "bold",
  },

  title: {
    fontSize: 18,
    marginBottom: 120,
    marginTop: 30,
    textAlign: "center",
  },

  logo: {
    width: 50,
    height: 50,
  },

  subtitle: {
    color: "#666",
    marginBottom: 25,
    // marginRight: 230,
    // marginTop: 30,
    // fontSize: 14,
  },

  row: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  loginButton: {
    width: "100%",
    backgroundColor: "#C5161D",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 60,
    marginBottom: 20,
    elevation: 5,
  },

  loginText: {
    color: "#fff",
    fontWeight: "bold",
  },

  socialIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },

  socialText: {
    fontWeight: "500",
  },
});
