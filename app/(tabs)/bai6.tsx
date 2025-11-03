import React, { useState } from "react";
import { StyleSheet, View, TouchableOpacity, Animated } from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function ColorChangerScreen() {
  const [currentColor, setCurrentColor] = useState("#3f51b5");
  const [fadeAnim] = useState(new Animated.Value(1));

  const colors = [
    "#f44336",
    "#e91e63",
    "#9c27b0",
    "#673ab7",
    "#3f51b5",
    "#2196f3",
    "#03a9f4",
    "#00bcd4",
    "#009688",
    "#4caf50",
    "#8bc34a",
    "#cddc39",
    "#ffeb3b",
    "#ffc107",
    "#ff9800",
    "#ff5722",
    "#795548",
    "#9e9e9e",
    "#607d8b",
    "#000000",
  ];

  const getRandomColor = () => {
    let newColor;
    do {
      newColor = colors[Math.floor(Math.random() * colors.length)];
    } while (newColor === currentColor);
    return newColor;
  };

  const changeColor = () => {
    // Fade out animation
    Animated.timing(fadeAnim, {
      toValue: 0.7,
      duration: 150,
      useNativeDriver: false,
    }).start(() => {
      // Change color
      const newColor = getRandomColor();
      setCurrentColor(newColor);

      // Fade in animation
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: false,
      }).start();
    });
  };

  const resetColor = () => {
    setCurrentColor("#3f51b5");
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={<ThemedText style={styles.headerTitle}>🎨</ThemedText>}
    >
      <ThemedView style={styles.container}>
        <ThemedText type="title" style={styles.title}>
          Đổi Màu Nền
        </ThemedText>

        <View style={styles.colorSection}>
          <Animated.View
            style={[
              styles.colorBlock,
              {
                backgroundColor: currentColor,
                opacity: fadeAnim,
              },
            ]}
          >
            <ThemedText style={styles.colorText}>Màu hiện tại</ThemedText>
            <ThemedText style={styles.colorCode}>
              {currentColor.toUpperCase()}
            </ThemedText>
          </Animated.View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.changeButton} onPress={changeColor}>
              <ThemedText style={styles.buttonText}>🎲 Đổi Màu</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity style={styles.resetButton} onPress={resetColor}>
              <ThemedText style={styles.resetButtonText}>
                🔄 Về Màu Gốc
              </ThemedText>
            </TouchableOpacity>
          </View>

          <View style={styles.infoCard}>
            <ThemedText style={styles.infoTitle}>ℹ️ Thông tin:</ThemedText>
            <ThemedText style={styles.infoText}>
              • Nhấn "Đổi Màu" để thay đổi màu nền ngẫu nhiên
            </ThemedText>
            <ThemedText style={styles.infoText}>
              • Màu sẽ không bị trùng lặp với màu hiện tại
            </ThemedText>
            <ThemedText style={styles.infoText}>
              • Sử dụng React State để lưu màu hiện tại
            </ThemedText>
          </View>

          <View style={styles.colorPalette}>
            <ThemedText style={styles.paletteTitle}>
              Bảng màu có sẵn:
            </ThemedText>
            <View style={styles.colorGrid}>
              {colors.map((color, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.colorSample,
                    { backgroundColor: color },
                    currentColor === color && styles.selectedColor,
                  ]}
                  onPress={() => setCurrentColor(color)}
                />
              ))}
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
  headerTitle: {
    fontSize: 60,
    textAlign: "center",
    position: "absolute",
    bottom: 20,
    width: "100%",
  },
  title: {
    textAlign: "center",
    marginBottom: 30,
    color: "#2e7d32",
  },
  colorSection: {
    alignItems: "center",
  },
  colorBlock: {
    width: 200,
    height: 200,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  colorText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  colorCode: {
    color: "#ffffff",
    fontSize: 14,
    marginTop: 5,
    fontFamily: "monospace",
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 15,
    marginBottom: 30,
  },
  changeButton: {
    backgroundColor: "#4caf50",
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  resetButton: {
    backgroundColor: "transparent",
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: "#4caf50",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  resetButtonText: {
    color: "#4caf50",
    fontSize: 16,
    fontWeight: "600",
  },
  infoCard: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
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
  colorPalette: {
    width: "100%",
  },
  paletteTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 15,
    textAlign: "center",
    color: "#333",
  },
  colorGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
  },
  colorSample: {
    width: 30,
    height: 30,
    borderRadius: 15,
    margin: 2,
  },
  selectedColor: {
    borderWidth: 3,
    borderColor: "#ffffff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
});
