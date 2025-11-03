import React, { useState } from "react";
import { StyleSheet, View, TouchableOpacity } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

type Screen = "Home" | "Profile";

function HomeScreen({ onNavigate }: { onNavigate: (screen: Screen) => void }) {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.content}>
        <ThemedText style={styles.emoji}>🏠</ThemedText>
        <ThemedText type="title" style={styles.title}>
          Màn Hình Chính
        </ThemedText>
        <ThemedText style={styles.description}>
          Đây là màn hình Home của ứng dụng
        </ThemedText>

        <TouchableOpacity
          style={styles.button}
          onPress={() => onNavigate("Profile")}
        >
          <ThemedText style={styles.buttonText}>👤 Xem Hồ Sơ</ThemedText>
        </TouchableOpacity>

        <View style={styles.infoCard}>
          <ThemedText style={styles.infoTitle}>ℹ️ Thông tin:</ThemedText>
          <ThemedText style={styles.infoText}>
            • Sử dụng State để điều hướng
          </ThemedText>
          <ThemedText style={styles.infoText}>
            • Điều hướng giữa 2 màn hình
          </ThemedText>
          <ThemedText style={styles.infoText}>
            • Màn hình Profile có nút quay lại
          </ThemedText>
          <ThemedText style={styles.infoText}>
            • Demo React Navigation Stack concept
          </ThemedText>
        </View>
      </View>
    </ThemedView>
  );
}

function ProfileScreen({
  onNavigate,
}: {
  onNavigate: (screen: Screen) => void;
}) {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.content}>
        <ThemedText style={styles.emoji}>👤</ThemedText>
        <ThemedText type="title" style={styles.title}>
          Thông Tin Cá Nhân
        </ThemedText>

        <View style={styles.profileCard}>
          <View style={styles.profileItem}>
            <ThemedText style={styles.profileLabel}>Họ tên:</ThemedText>
            <ThemedText style={styles.profileValue}>Nguyễn Văn A</ThemedText>
          </View>

          <View style={styles.profileItem}>
            <ThemedText style={styles.profileLabel}>Nghề nghiệp:</ThemedText>
            <ThemedText style={styles.profileValue}>
              Mobile Developer
            </ThemedText>
          </View>

          <View style={styles.profileItem}>
            <ThemedText style={styles.profileLabel}>Email:</ThemedText>
            <ThemedText style={styles.profileValue}>
              nguyenvana@email.com
            </ThemedText>
          </View>

          <View style={styles.profileItem}>
            <ThemedText style={styles.profileLabel}>Điện thoại:</ThemedText>
            <ThemedText style={styles.profileValue}>+84 123 456 789</ThemedText>
          </View>
        </View>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => onNavigate("Home")}
        >
          <ThemedText style={styles.backButtonText}>← Quay Lại</ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

export default function StackNavigationDemoScreen() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("Home");

  const renderScreen = () => {
    switch (currentScreen) {
      case "Home":
        return <HomeScreen onNavigate={setCurrentScreen} />;
      case "Profile":
        return <ProfileScreen onNavigate={setCurrentScreen} />;
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <View style={styles.screenContainer}>
      <View style={styles.header}>
        <ThemedText style={styles.headerTitle}>
          {currentScreen === "Home" ? "Trang Chủ" : "Hồ Sơ Cá Nhân"}
        </ThemedText>
      </View>
      {renderScreen()}
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "#2196f3",
    paddingTop: 20,
    paddingBottom: 15,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  headerTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emoji: {
    fontSize: 80,
    marginBottom: 20,
  },
  title: {
    textAlign: "center",
    marginBottom: 15,
    color: "#2e7d32",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    color: "#666",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#2196f3",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  backButton: {
    backgroundColor: "#4caf50",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  backButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  infoCard: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    width: "100%",
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    color: "#333",
  },
  infoText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  profileCard: {
    backgroundColor: "#ffffff",
    padding: 25,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    width: "100%",
    marginBottom: 20,
  },
  profileItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  profileLabel: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
  },
  profileValue: {
    fontSize: 16,
    color: "#333",
    fontWeight: "600",
    flex: 1,
    textAlign: "right",
  },
});
