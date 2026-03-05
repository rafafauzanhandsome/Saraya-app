import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { height, width } = Dimensions.get("window");

export default function GetStarted() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* RED TOP WITH BIG CURVE */}
      <LinearGradient
        colors={["#8B0000", "#E10600"]}
        style={styles.topSection}
      />

      {/* FLOATING LOGO */}
      <View style={styles.logoWrapper}>
        <LinearGradient
          colors={["#8B0000", "#E10600"]}
          style={styles.logoCircle}
        >
          <Image
            source={require("../assets/images/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </LinearGradient>
      </View>

      {/* CONTENT */}
      <View style={styles.bottomSection}>
        <Text style={styles.title}>Saraya</Text>

        <Text style={styles.subtitle}>
          Master Finance, Earn Rewards, {"\n"}Grow Faster!
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.replace("/sign")}
        >
          <Text style={styles.buttonText}>Mulai Sekarang!</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },

  topSection: {
    height: height * 0.41,
    borderBottomLeftRadius: 200,
    borderBottomRightRadius: 0,
  },

  logoWrapper: {
    position: "absolute",
    top: height * 0.35,
    alignSelf: "center",
    shadowColor: "#000",
  },

  logoCircle: {
    width: 110,
    height: 110,
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    width: 60,
    height: 60,
  },

  bottomSection: {
    flex: 1,
    marginTop: height * 0.15,
    alignItems: "center",
    paddingHorizontal: 30,
  },

  title: {
    fontSize: 28,
    fontWeight: "500",
    marginBottom: 15,
    fontFamily: "serif",
  },

  subtitle: {
    fontSize: 14,
    color: "#444",
    textAlign: "center",
    marginBottom: 40,
  },

  button: {
    backgroundColor: "#C5161D",
    paddingVertical: 14,
    paddingHorizontal: 70,
    borderRadius: 30,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 5,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
