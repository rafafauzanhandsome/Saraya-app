import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function Sign() {
  const router = useRouter();

  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const topics = [
    { title: "Kelola Keuangan", img: require("../assets/images/img1.png") },
    { title: "Akses Modal", img: require("../assets/images/img2.png") },
    { title: "Investasi", img: require("../assets/images/img3.png") },
    { title: "Tabungan", img: require("../assets/images/img4.png") },
    { title: "Kelola Arus Kas", img: require("../assets/images/img5.png") },
    { title: "Perencanaan Pajak", img: require("../assets/images/img6.png") },
    { title: "Asuransi Bisnis", img: require("../assets/images/img7.png") },
    { title: "Menyusun Anggaran", img: require("../assets/images/img8.png") },
    {
      title: "Perencanaan Ekspansi",
      img: require("../assets/images/img9.png"),
    },
    { title: "Pemasaran Konten", img: require("../assets/images/img10.png") },
    { title: "Strategi KOL", img: require("../assets/images/img11.png") },
    { title: "Pemasaran Digital", img: require("../assets/images/img12.png") },
  ];

  const toggleSelect = (title: string) => {
    if (selectedItems.includes(title)) {
      setSelectedItems(selectedItems.filter((item) => item !== title));
    } else {
      setSelectedItems([...selectedItems, title]);
    }
  };

  const isValid = selectedItems.length >= 3;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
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
          Apa jenis topik edukasi yang paling Anda butuhkan?
        </Text>
        <Text style={styles.subtitle}>Pilih minimal 3</Text>

        {/* GRID CARD */}
        <View style={styles.grid}>
          {topics.map((item, index) => {
            const isSelected = selectedItems.includes(item.title);

            return (
              <TouchableOpacity
                key={index}
                style={[styles.card, isSelected && styles.cardSelected]}
                onPress={() => toggleSelect(item.title)}
              >
                <Image source={item.img} style={styles.cardImage} />
                <Text
                  style={[
                    styles.cardText,
                    isSelected && styles.cardTextSelected,
                  ]}
                >
                  {item.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* BUTTON */}
        <TouchableOpacity
          style={[styles.button, !isValid && styles.buttonDisabled]}
          disabled={!isValid}
          onPress={() => router.replace("/survey5")}
        >
          <Text style={styles.buttonText}>Lanjut</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 20,
  },

  logoWrapper: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 20,
  },

  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#C5161D",
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },

  logo: {
    width: 45,
    height: 45,
  },

  title: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 5,
  },

  subtitle: {
    textAlign: "center",
    color: "#888",
    marginBottom: 20,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    alignItems: "center",
    elevation: 4,
  },

  cardSelected: {
    backgroundColor: "#C5161D",
  },

  cardImage: {
    width: 50,
    height: 50,
    marginBottom: 10,
    resizeMode: "contain",
  },

  cardText: {
    fontSize: 12,
    textAlign: "center",
    color: "#333",
  },

  cardTextSelected: {
    color: "#fff",
    fontWeight: "bold",
  },

  button: {
    backgroundColor: "#C5161D",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 40,
  },

  buttonDisabled: {
    backgroundColor: "#ccc",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
