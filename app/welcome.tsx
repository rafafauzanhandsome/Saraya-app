import { useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Sign() {
  const router = useRouter();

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

      <Text style={styles.title}>Saraya</Text>

      <Text style={styles.tittle}>Selamat datang di Saraya, Gloria </Text>

      <Text style={styles.prett}>
        Mari kita mulai untuk mempersiapkan konten pilihan sesuai dengan
        kebutuhan kamu!
      </Text>

      {/* BUTTON MASUK */}
      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => router.replace("/survey1")}
      >
        <Text style={styles.loginText}>Masuk</Text>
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

  tittle: {
    fontSize: 24,
    fontWeight: "500",
    marginBottom: 15,
    textAlign: "center",
    width: "100%",
    marginTop: 100,
  },

  subtitle: {
    color: "#666",
    marginBottom: 25,
    textAlign: "center",
    width: "100%",
  },

  logo: {
    width: 50,
    height: 50,
  },

  title: {
    fontSize: 30,
    fontWeight: "400",
    marginBottom: 15,
    fontFamily: "serif",
    letterSpacing: 1,
    textAlign: "center",
  },

  prett: {
    color: "#666",
    marginTop: 30,
    textAlign: "center",
    marginBottom: 25,
    fontSize: 14,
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

  remember: {
    color: "#555",
  },

  forgot: {
    color: "#1f5bb5",
    fontWeight: "500",
  },

  loginButton: {
    width: "100%",
    backgroundColor: "#C5161D",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 20,
    elevation: 5,
  },

  loginText: {
    color: "#fff",
    fontWeight: "bold",
  },

  or: {
    marginBottom: 15,
    color: "#666",
  },

  socialIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },

  socialText: {
    fontWeight: "500",
  },

  socialButton: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 15,
    flexDirection: "row",
    justifyContent: "center",
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
    elevation: 2,
  },

  signupRow: {
    flexDirection: "row",
    marginTop: 15,
  },

  signup: {
    color: "#1f5bb5",
    fontWeight: "bold",
  },
});
