import React, { useState } from "react";
import { StyleSheet, View, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

type TabName = "Home" | "Search" | "Settings";

function HomeTabScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <ThemedText style={styles.emoji}>🏠</ThemedText>
          <ThemedText type="title" style={styles.title}>
            Home Tab
          </ThemedText>
          <ThemedText style={styles.description}>
            Đây là nội dung của tab Home
          </ThemedText>

          <View style={styles.featureCard}>
            <ThemedText style={styles.cardTitle}>🎯 Tính năng chính</ThemedText>
            <ThemedText style={styles.cardText}>
              • Màn hình chính của ứng dụng
            </ThemedText>
            <ThemedText style={styles.cardText}>
              • Hiển thị thông tin tổng quan
            </ThemedText>
            <ThemedText style={styles.cardText}>
              • Điều hướng nhanh đến các chức năng
            </ThemedText>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <ThemedText style={styles.statNumber}>150</ThemedText>
              <ThemedText style={styles.statLabel}>Người dùng</ThemedText>
            </View>
            <View style={styles.statItem}>
              <ThemedText style={styles.statNumber}>45</ThemedText>
              <ThemedText style={styles.statLabel}>Bài viết</ThemedText>
            </View>
            <View style={styles.statItem}>
              <ThemedText style={styles.statNumber}>8</ThemedText>
              <ThemedText style={styles.statLabel}>Danh mục</ThemedText>
            </View>
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

function SearchTabScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <ThemedText style={styles.emoji}>🔍</ThemedText>
          <ThemedText type="title" style={styles.title}>
            Search Tab
          </ThemedText>
          <ThemedText style={styles.description}>
            Đây là nội dung của tab Search
          </ThemedText>

          <View style={styles.featureCard}>
            <ThemedText style={styles.cardTitle}>
              🔎 Tính năng tìm kiếm
            </ThemedText>
            <ThemedText style={styles.cardText}>
              • Tìm kiếm nội dung theo từ khóa
            </ThemedText>
            <ThemedText style={styles.cardText}>
              • Lọc kết quả theo danh mục
            </ThemedText>
            <ThemedText style={styles.cardText}>
              • Lưu lịch sử tìm kiếm
            </ThemedText>
          </View>

          <View style={styles.searchCategories}>
            <ThemedText style={styles.categoriesTitle}>
              Danh mục phổ biến:
            </ThemedText>
            {["Công nghệ", "Giải trí", "Thể thao", "Du lịch", "Ẩm thực"].map(
              (category, index) => (
                <View key={index} style={styles.categoryTag}>
                  <ThemedText style={styles.categoryText}>
                    {category}
                  </ThemedText>
                </View>
              )
            )}
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

function SettingsTabScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <ThemedText style={styles.emoji}>⚙️</ThemedText>
          <ThemedText type="title" style={styles.title}>
            Settings Tab
          </ThemedText>
          <ThemedText style={styles.description}>
            Đây là nội dung của tab Settings
          </ThemedText>

          <View style={styles.featureCard}>
            <ThemedText style={styles.cardTitle}>
              ⚙️ Cài đặt ứng dụng
            </ThemedText>
            <ThemedText style={styles.cardText}>
              • Thay đổi giao diện sáng/tối
            </ThemedText>
            <ThemedText style={styles.cardText}>• Cài đặt thông báo</ThemedText>
            <ThemedText style={styles.cardText}>• Quản lý tài khoản</ThemedText>
          </View>

          <View style={styles.settingsGroup}>
            <ThemedText style={styles.groupTitle}>Cài đặt chung</ThemedText>
            {[
              { title: "Ngôn ngữ", value: "Tiếng Việt" },
              { title: "Múi giờ", value: "GMT+7" },
              { title: "Thông báo", value: "Bật" },
              { title: "Đồng bộ", value: "Tự động" },
            ].map((setting, index) => (
              <View key={index} style={styles.settingItem}>
                <ThemedText style={styles.settingTitle}>
                  {setting.title}
                </ThemedText>
                <ThemedText style={styles.settingValue}>
                  {setting.value}
                </ThemedText>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

export default function TabNavigationScreen() {
  const [activeTab, setActiveTab] = useState<TabName>("Home");

  const renderContent = () => {
    switch (activeTab) {
      case "Home":
        return <HomeTabScreen />;
      case "Search":
        return <SearchTabScreen />;
      case "Settings":
        return <SettingsTabScreen />;
      default:
        return <HomeTabScreen />;
    }
  };

  const getTabTitle = () => {
    switch (activeTab) {
      case "Home":
        return "Trang Chủ";
      case "Search":
        return "Tìm Kiếm";
      case "Settings":
        return "Cài Đặt";
      default:
        return "Trang Chủ";
    }
  };

  return (
    <View style={styles.screenContainer}>
      {/* Header */}
      <View style={styles.header}>
        <ThemedText style={styles.headerTitle}>{getTabTitle()}</ThemedText>
      </View>

      {/* Content */}
      <View style={styles.contentContainer}>{renderContent()}</View>

      {/* Custom Tab Bar */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tabItem, activeTab === "Home" && styles.activeTabItem]}
          onPress={() => setActiveTab("Home")}
        >
          <Ionicons
            name={activeTab === "Home" ? "home" : "home-outline"}
            size={24}
            color={activeTab === "Home" ? "#2196f3" : "gray"}
          />
          <ThemedText
            style={[
              styles.tabLabel,
              activeTab === "Home" && styles.activeTabLabel,
            ]}
          >
            Home
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabItem,
            activeTab === "Search" && styles.activeTabItem,
          ]}
          onPress={() => setActiveTab("Search")}
        >
          <Ionicons
            name={activeTab === "Search" ? "search" : "search-outline"}
            size={24}
            color={activeTab === "Search" ? "#2196f3" : "gray"}
          />
          <ThemedText
            style={[
              styles.tabLabel,
              activeTab === "Search" && styles.activeTabLabel,
            ]}
          >
            Search
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabItem,
            activeTab === "Settings" && styles.activeTabItem,
          ]}
          onPress={() => setActiveTab("Settings")}
        >
          <Ionicons
            name={activeTab === "Settings" ? "settings" : "settings-outline"}
            size={24}
            color={activeTab === "Settings" ? "#2196f3" : "gray"}
          />
          <ThemedText
            style={[
              styles.tabLabel,
              activeTab === "Settings" && styles.activeTabLabel,
            ]}
          >
            Settings
          </ThemedText>
        </TouchableOpacity>
      </View>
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
  contentContainer: {
    flex: 1,
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    paddingBottom: 20,
    paddingTop: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
  },
  activeTabItem: {
    backgroundColor: "rgba(33, 150, 243, 0.1)",
    borderRadius: 8,
    marginHorizontal: 5,
  },
  tabLabel: {
    fontSize: 12,
    color: "gray",
    marginTop: 4,
  },
  activeTabLabel: {
    color: "#2196f3",
    fontWeight: "500",
  },
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    padding: 20,
    alignItems: "center",
  },
  emoji: {
    fontSize: 60,
    marginBottom: 20,
    marginTop: 20,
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
  featureCard: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    width: "100%",
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    color: "#333",
  },
  cardText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  statsContainer: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    width: "100%",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2196f3",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  searchCategories: {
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
  categoriesTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 15,
    color: "#333",
  },
  categoryTag: {
    backgroundColor: "#e3f2fd",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 10,
    alignSelf: "flex-start",
  },
  categoryText: {
    color: "#1976d2",
    fontSize: 14,
    fontWeight: "500",
  },
  settingsGroup: {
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
  groupTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 15,
    color: "#333",
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  settingTitle: {
    fontSize: 14,
    color: "#333",
  },
  settingValue: {
    fontSize: 14,
    color: "#2196f3",
    fontWeight: "500",
  },
});
