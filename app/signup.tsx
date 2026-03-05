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

      <Text style={styles.title}>Sign Up</Text>
      <Text style={styles.subtitle}>Daftar akun anda</Text>

      {/* Name */}
      <TextInput
        placeholder="Nama"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      {/* User Name */}
      <TextInput
        placeholder="Username"
        style={styles.input}
        value={username}
        onChangeText={setUsername}
      />

      {/* EMAIL */}
      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      {/* PASSWORD */}
      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      {/* LUPA PASSWORD */}
      <View style={styles.row}>
        <Text style={styles.remember}>Ingat saya</Text>
        <TouchableOpacity>
          <Text style={styles.forgot}>Lupa password?</Text>
        </TouchableOpacity>
      </View>

      {/* BUTTON MASUK */}
      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => router.replace("/welcome")}
      >
        <Text style={styles.loginText}>Masuk</Text>
      </TouchableOpacity>

      <Text style={styles.or}>atau</Text>

      <TouchableOpacity style={styles.socialButton}>
        <Image
          source={require("../assets/images/google.png")}
          style={styles.socialIcon}
        />
        <Text style={styles.socialText}>Masuk dengan Google</Text>
      </TouchableOpacity>

      <View style={styles.signupRow}>
        <Text>Belum punya akun? </Text>
        <TouchableOpacity>
          <Text style={styles.signup}>Daftar</Text>
        </TouchableOpacity>
      </View>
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

  logo: {
    width: 50,
    height: 50,
  },

  title: {
    fontSize: 28,
    fontWeight: "500",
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
