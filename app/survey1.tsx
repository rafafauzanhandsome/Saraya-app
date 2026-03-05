import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Sign() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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

      <Text style={styles.title}>Nama bisnis kamu apa?</Text>

      {/* Name */}
      <TextInput
        placeholder="Nama Bisnis"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      {/* BUTTON MASUK */}
      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => router.replace("/survey2")}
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
    marginTop: 100,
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

  title: {
    fontSize: 18,
    marginBottom: 20,
    marginRight: 139,
    marginTop: 30,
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

  input: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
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
    marginTop: 400,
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
