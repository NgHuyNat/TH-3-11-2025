import { Image } from "expo-image";
import { StyleSheet, View, ScrollView } from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function ProfileScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/icon.png")}
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.container}>
        <ThemedText type="title" style={styles.screenTitle}>
          Danh Thiếp Cá Nhân
        </ThemedText>

        {/* Business Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Image
              source={require("@/assets/images/icon.png")}
              style={styles.avatar}
            />
          </View>

          <View style={styles.cardContent}>
            <ThemedText type="title" style={styles.name}>
              Nguyễn Huy Tân
            </ThemedText>

            <ThemedText type="subtitle" style={styles.job}>
              Mobile Developer
            </ThemedText>

            <View style={styles.contactInfo}>
              <View style={styles.contactItem}>
                <ThemedText style={styles.contactLabel}>📧 Email:</ThemedText>
                <ThemedText style={styles.contactValue}>
                  nguyenhuytan@email.com
                </ThemedText>
              </View>

              <View style={styles.contactItem}>
                <ThemedText style={styles.contactLabel}>📱 Phone:</ThemedText>
                <ThemedText style={styles.contactValue}>
                  +84 12312412
                </ThemedText>
              </View>
            </View>
          </View>
        </View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  headerImage: {
    height: 100,
    width: 100,
    borderRadius: 50,
    alignSelf: "center",
    position: "absolute",
    bottom: 20,
  },
  screenTitle: {
    textAlign: "center",
    marginBottom: 30,
    color: "#2e7d32",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 25,
    marginHorizontal: 10,
    // Shadow for iOS
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    // Shadow for Android
    elevation: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  cardHeader: {
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#e3f2fd",
  },
  cardContent: {
    alignItems: "center",
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1565c0",
    marginBottom: 8,
    textAlign: "center",
  },
  job: {
    fontSize: 18,
    color: "#666",
    marginBottom: 25,
    fontStyle: "italic",
    textAlign: "center",
  },
  contactInfo: {
    width: "100%",
    gap: 15,
  },
  contactItem: {
    backgroundColor: "#f8f9fa",
    padding: 15,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#2196f3",
  },
  contactLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 5,
  },
  contactValue: {
    fontSize: 16,
    color: "#1565c0",
    fontWeight: "500",
  },
});
