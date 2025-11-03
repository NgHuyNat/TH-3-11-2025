import React, { useState } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

interface Student {
  id: string;
  name: string;
  age: number;
  major: string;
  gpa: number;
  email: string;
  phone: string;
}

// Sample data
const initialStudents: Student[] = [
  {
    id: "1",
    name: "Nguyễn Văn An",
    age: 20,
    major: "Công nghệ thông tin",
    gpa: 8.5,
    email: "an.nguyen@email.com",
    phone: "0123456789",
  },
  {
    id: "2",
    name: "Trần Thị Bình",
    age: 19,
    major: "Kinh tế",
    gpa: 7.8,
    email: "binh.tran@email.com",
    phone: "0987654321",
  },
  {
    id: "3",
    name: "Lê Hoài Chí",
    age: 21,
    major: "Kỹ thuật phần mềm",
    gpa: 9.1,
    email: "chi.le@email.com",
    phone: "0112233445",
  },
];

function getGPAColor(gpa: number) {
  if (gpa >= 8.5) return "#4caf50";
  if (gpa >= 7.0) return "#2196f3";
  if (gpa >= 5.5) return "#ff9800";
  return "#f44336";
}

export default function StudentManagementScreen() {
  const [currentScreen, setCurrentScreen] = useState<"list" | "detail">("list");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const handleStudentSelect = (student: Student) => {
    setSelectedStudent(student);
    setCurrentScreen("detail");
  };

  const handleBackToList = () => {
    setCurrentScreen("list");
    setSelectedStudent(null);
  };

  const renderScreen = () => {
    if (currentScreen === "detail" && selectedStudent) {
      return (
        <StudentDetailScreenDemo
          student={selectedStudent}
          onBack={handleBackToList}
        />
      );
    }
    return <StudentListScreenDemo onStudentSelect={handleStudentSelect} />;
  };

  return (
    <View style={styles.screenContainer}>
      <View style={styles.header}>
        <ThemedText style={styles.headerTitle}>
          {currentScreen === "list"
            ? "Quản Lý Sinh Viên"
            : "Chi Tiết Sinh Viên"}
        </ThemedText>
      </View>
      {renderScreen()}
    </View>
  );
}

function StudentListScreenDemo({
  onStudentSelect,
}: {
  onStudentSelect: (student: Student) => void;
}) {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [modalVisible, setModalVisible] = useState(false);
  const [newStudent, setNewStudent] = useState({
    name: "",
    age: "",
    major: "",
    gpa: "",
    email: "",
    phone: "",
  });

  const addStudent = () => {
    if (
      !newStudent.name ||
      !newStudent.age ||
      !newStudent.major ||
      !newStudent.gpa
    ) {
      Alert.alert("Lỗi", "Vui lòng điền đầy đủ thông tin bắt buộc");
      return;
    }

    const age = parseInt(newStudent.age);
    const gpa = parseFloat(newStudent.gpa);

    if (isNaN(age) || age < 16 || age > 50) {
      Alert.alert("Lỗi", "Tuổi phải là số từ 16 đến 50");
      return;
    }

    if (isNaN(gpa) || gpa < 0 || gpa > 10) {
      Alert.alert("Lỗi", "GPA phải là số từ 0 đến 10");
      return;
    }

    const student: Student = {
      id: Date.now().toString(),
      name: newStudent.name,
      age: age,
      major: newStudent.major,
      gpa: gpa,
      email:
        newStudent.email ||
        `${newStudent.name.toLowerCase().replace(/\s+/g, ".")}@email.com`,
      phone: newStudent.phone || "Chưa cập nhật",
    };

    setStudents([student, ...students]);
    setNewStudent({
      name: "",
      age: "",
      major: "",
      gpa: "",
      email: "",
      phone: "",
    });
    setModalVisible(false);
    Alert.alert("Thành công", "Đã thêm sinh viên mới");
  };

  const renderStudent = ({ item }: { item: Student }) => (
    <TouchableOpacity
      style={styles.studentCard}
      onPress={() => onStudentSelect(item)}
    >
      <View style={styles.studentHeader}>
        <ThemedText style={styles.studentName}>{item.name}</ThemedText>
        <View
          style={[styles.gpaBadge, { backgroundColor: getGPAColor(item.gpa) }]}
        >
          <ThemedText style={styles.gpaText}>{item.gpa}</ThemedText>
        </View>
      </View>
      <ThemedText style={styles.studentInfo}>📚 {item.major}</ThemedText>
      <ThemedText style={styles.studentInfo}>🎂 {item.age} tuổi</ThemedText>
      <ThemedText style={styles.viewDetail}>👆 Nhấn để xem chi tiết</ThemedText>
    </TouchableOpacity>
  );

  const completedCount = students.filter((s) => s.gpa >= 8.0).length;
  const averageGPA =
    students.reduce((sum, s) => sum + s.gpa, 0) / students.length || 0;

  return (
    <ThemedView style={styles.container}>
      <View style={styles.listHeader}>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setModalVisible(true)}
        >
          <ThemedText style={styles.addButtonText}>+ Thêm SV</ThemedText>
        </TouchableOpacity>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <ThemedText style={styles.statNumber}>{students.length}</ThemedText>
          <ThemedText style={styles.statLabel}>Tổng số</ThemedText>
        </View>
        <View style={styles.statBox}>
          <ThemedText style={styles.statNumber}>{completedCount}</ThemedText>
          <ThemedText style={styles.statLabel}>Giỏi</ThemedText>
        </View>
        <View style={styles.statBox}>
          <ThemedText style={styles.statNumber}>
            {averageGPA.toFixed(1)}
          </ThemedText>
          <ThemedText style={styles.statLabel}>GPA TB</ThemedText>
        </View>
      </View>

      <FlatList
        data={students}
        renderItem={renderStudent}
        keyExtractor={(item) => item.id}
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />

      {/* Add Student Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ThemedText style={styles.modalTitle}>
              Thêm Sinh Viên Mới
            </ThemedText>

            <TextInput
              style={styles.input}
              placeholder="Họ tên *"
              value={newStudent.name}
              onChangeText={(text) =>
                setNewStudent({ ...newStudent, name: text })
              }
              placeholderTextColor="#999"
            />

            <TextInput
              style={styles.input}
              placeholder="Tuổi *"
              value={newStudent.age}
              onChangeText={(text) =>
                setNewStudent({ ...newStudent, age: text })
              }
              keyboardType="numeric"
              placeholderTextColor="#999"
            />

            <TextInput
              style={styles.input}
              placeholder="Chuyên ngành *"
              value={newStudent.major}
              onChangeText={(text) =>
                setNewStudent({ ...newStudent, major: text })
              }
              placeholderTextColor="#999"
            />

            <TextInput
              style={styles.input}
              placeholder="GPA (0-10) *"
              value={newStudent.gpa}
              onChangeText={(text) =>
                setNewStudent({ ...newStudent, gpa: text })
              }
              keyboardType="numeric"
              placeholderTextColor="#999"
            />

            <TextInput
              style={styles.input}
              placeholder="Email (tùy chọn)"
              value={newStudent.email}
              onChangeText={(text) =>
                setNewStudent({ ...newStudent, email: text })
              }
              keyboardType="email-address"
              placeholderTextColor="#999"
            />

            <TextInput
              style={styles.input}
              placeholder="Số điện thoại (tùy chọn)"
              value={newStudent.phone}
              onChangeText={(text) =>
                setNewStudent({ ...newStudent, phone: text })
              }
              keyboardType="phone-pad"
              placeholderTextColor="#999"
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <ThemedText style={styles.cancelButtonText}>Hủy</ThemedText>
              </TouchableOpacity>

              <TouchableOpacity style={styles.saveButton} onPress={addStudent}>
                <ThemedText style={styles.saveButtonText}>Lưu</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ThemedView>
  );
}

function StudentDetailScreenDemo({
  student,
  onBack,
}: {
  student: Student;
  onBack: () => void;
}) {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.detailContent}>
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <ThemedText style={styles.avatarText}>
              {student.name
                .split(" ")
                .map((n: string) => n[0])
                .join("")}
            </ThemedText>
          </View>
          <ThemedText style={styles.detailName}>{student.name}</ThemedText>
          <View
            style={[
              styles.gpaBadge,
              { backgroundColor: getGPAColor(student.gpa) },
            ]}
          >
            <ThemedText style={styles.gpaText}>GPA: {student.gpa}</ThemedText>
          </View>
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <ThemedText style={styles.infoLabel}>🎂 Tuổi:</ThemedText>
              <ThemedText style={styles.infoValue}>
                {student.age} tuổi
              </ThemedText>
            </View>

            <View style={styles.infoRow}>
              <ThemedText style={styles.infoLabel}>📚 Chuyên ngành:</ThemedText>
              <ThemedText style={styles.infoValue}>{student.major}</ThemedText>
            </View>

            <View style={styles.infoRow}>
              <ThemedText style={styles.infoLabel}>📧 Email:</ThemedText>
              <ThemedText style={styles.infoValue}>{student.email}</ThemedText>
            </View>

            <View style={styles.infoRow}>
              <ThemedText style={styles.infoLabel}>📱 Điện thoại:</ThemedText>
              <ThemedText style={styles.infoValue}>{student.phone}</ThemedText>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.backToListButton} onPress={onBack}>
          <ThemedText style={styles.backToListText}>
            ← Quay lại danh sách
          </ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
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
  listHeader: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  title: {
    color: "#2e7d32",
  },
  addButton: {
    backgroundColor: "#4caf50",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
  statsRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 15,
    gap: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2196f3",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  list: {
    flex: 1,
    paddingHorizontal: 20,
  },
  studentCard: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  studentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  studentName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    flex: 1,
  },
  gpaBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  gpaText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "bold",
  },
  studentInfo: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  viewDetail: {
    fontSize: 12,
    color: "#2196f3",
    fontStyle: "italic",
    marginTop: 8,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 15,
    width: "90%",
    maxHeight: "80%",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
    color: "#333",
  },
  modalButtons: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "transparent",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
  },
  cancelButtonText: {
    color: "#666",
    fontSize: 16,
    fontWeight: "600",
  },
  saveButton: {
    flex: 1,
    backgroundColor: "#4caf50",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  // Detail screen styles
  detailContent: {
    flex: 1,
    padding: 20,
  },
  avatarSection: {
    alignItems: "center",
    marginBottom: 30,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#2196f3",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  avatarText: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "bold",
  },
  detailName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  infoSection: {
    flex: 1,
  },
  infoCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  infoLabel: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
  },
  infoValue: {
    fontSize: 16,
    color: "#333",
    fontWeight: "600",
    flex: 1,
    textAlign: "right",
  },
  backToListButton: {
    backgroundColor: "#4caf50",
    padding: 15,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 20,
  },
  backToListText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
});
