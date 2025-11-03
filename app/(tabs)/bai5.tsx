import React, { useState } from "react";
import {
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function AverageGradeScreen() {
  const [mathGrade, setMathGrade] = useState("");
  const [physicsGrade, setPhysicsGrade] = useState("");
  const [chemistryGrade, setChemistryGrade] = useState("");
  const [average, setAverage] = useState<number | null>(null);

  const calculateAverage = () => {
    const math = parseFloat(mathGrade);
    const physics = parseFloat(physicsGrade);
    const chemistry = parseFloat(chemistryGrade);

    if (isNaN(math) || isNaN(physics) || isNaN(chemistry)) {
      Alert.alert("Lỗi", "Vui lòng nhập điểm hợp lệ cho tất cả các môn");
      return;
    }

    if (
      math < 0 ||
      math > 10 ||
      physics < 0 ||
      physics > 10 ||
      chemistry < 0 ||
      chemistry > 10
    ) {
      Alert.alert("Lỗi", "Điểm phải từ 0 đến 10");
      return;
    }

    const avg = (math + physics + chemistry) / 3;
    setAverage(avg);
  };

  const resetForm = () => {
    setMathGrade("");
    setPhysicsGrade("");
    setChemistryGrade("");
    setAverage(null);
  };

  const getGradeStatus = (avg: number) => {
    if (avg >= 8.5) return { text: "Giỏi", color: "#4caf50" };
    if (avg >= 6.5) return { text: "Khá", color: "#2196f3" };
    if (avg >= 5.0) return { text: "Trung bình", color: "#ff9800" };
    return { text: "Yếu", color: "#f44336" };
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={<ThemedText style={styles.headerTitle}>📊</ThemedText>}
    >
      <ThemedView style={styles.container}>
        <ThemedText type="title" style={styles.title}>
          Tính Điểm Trung Bình
        </ThemedText>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Điểm Toán:</ThemedText>
            <TextInput
              style={styles.input}
              value={mathGrade}
              onChangeText={setMathGrade}
              placeholder="Nhập điểm Toán (0-10)"
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Điểm Lý:</ThemedText>
            <TextInput
              style={styles.input}
              value={physicsGrade}
              onChangeText={setPhysicsGrade}
              placeholder="Nhập điểm Lý (0-10)"
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Điểm Hóa:</ThemedText>
            <TextInput
              style={styles.input}
              value={chemistryGrade}
              onChangeText={setChemistryGrade}
              placeholder="Nhập điểm Hóa (0-10)"
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.calculateButton}
              onPress={calculateAverage}
            >
              <ThemedText style={styles.buttonText}>Tính Điểm</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity style={styles.resetButton} onPress={resetForm}>
              <ThemedText style={styles.resetButtonText}>Làm Mới</ThemedText>
            </TouchableOpacity>
          </View>

          {average !== null && (
            <View style={styles.resultContainer}>
              <ThemedText style={styles.resultTitle}>Kết Quả:</ThemedText>
              <ThemedText style={styles.averageScore}>
                Điểm trung bình: {average.toFixed(2)}
              </ThemedText>
              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: getGradeStatus(average).color },
                ]}
              >
                <ThemedText style={styles.statusText}>
                  {getGradeStatus(average).text}
                </ThemedText>
              </View>
            </View>
          )}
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
  form: {
    backgroundColor: "#ffffff",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
  },
  input: {
    borderWidth: 2,
    borderColor: "#e0e0e0",
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: "#fafafa",
    color: "#333",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
  },
  calculateButton: {
    flex: 1,
    backgroundColor: "#2196f3",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  resetButton: {
    flex: 1,
    backgroundColor: "transparent",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#2196f3",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  resetButtonText: {
    color: "#2196f3",
    fontSize: 16,
    fontWeight: "600",
  },
  resultContainer: {
    marginTop: 25,
    padding: 20,
    backgroundColor: "#f8f9fa",
    borderRadius: 10,
    alignItems: "center",
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#333",
  },
  averageScore: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1565c0",
    marginBottom: 15,
  },
  statusBadge: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
});
