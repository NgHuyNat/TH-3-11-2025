import React, { useState } from "react";
import {
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export default function TodoListScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") {
      Alert.alert("Lỗi", "Vui lòng nhập tên công việc");
      return;
    }

    const task: Task = {
      id: Date.now().toString(),
      text: newTask.trim(),
      completed: false,
      createdAt: new Date(),
    };

    setTasks([task, ...tasks]);
    setNewTask("");
  };

  const deleteTask = (taskId: string) => {
    Alert.alert("Xác nhận", "Bạn có chắc chắn muốn xóa công việc này?", [
      { text: "Hủy", style: "cancel" },
      {
        text: "Xóa",
        style: "destructive",
        onPress: () => {
          setTasks(tasks.filter((task) => task.id !== taskId));
        },
      },
    ]);
  };

  const toggleTask = (taskId: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const clearAllTasks = () => {
    Alert.alert("Xóa tất cả", "Bạn có chắc chắn muốn xóa tất cả công việc?", [
      { text: "Hủy", style: "cancel" },
      {
        text: "Xóa tất cả",
        style: "destructive",
        onPress: () => setTasks([]),
      },
    ]);
  };

  const renderTask = ({ item }: { item: Task }) => (
    <View style={styles.taskItem}>
      <TouchableOpacity
        style={styles.taskContent}
        onPress={() => toggleTask(item.id)}
        onLongPress={() => deleteTask(item.id)}
      >
        <View style={styles.taskLeft}>
          <View
            style={[
              styles.checkbox,
              item.completed && styles.checkboxCompleted,
            ]}
          >
            {item.completed && (
              <ThemedText style={styles.checkmark}>✓</ThemedText>
            )}
          </View>
          <ThemedText
            style={[
              styles.taskText,
              item.completed && styles.taskTextCompleted,
            ]}
          >
            {item.text}
          </ThemedText>
        </View>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => deleteTask(item.id)}
        >
          <ThemedText style={styles.deleteButtonText}>✕</ThemedText>
        </TouchableOpacity>
      </TouchableOpacity>
      <ThemedText style={styles.taskTime}>
        {item.createdAt.toLocaleTimeString("vi-VN", {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </ThemedText>
    </View>
  );

  const completedCount = tasks.filter((task) => task.completed).length;
  const totalCount = tasks.length;

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={<ThemedText style={styles.headerTitle}>📝</ThemedText>}
    >
      <ThemedView style={styles.container}>
        <ThemedText type="title" style={styles.title}>
          Danh Sách Công Việc
        </ThemedText>

        {/* Add Task Section */}
        <View style={styles.addTaskSection}>
          <TextInput
            style={styles.input}
            value={newTask}
            onChangeText={setNewTask}
            placeholder="Nhập công việc mới..."
            placeholderTextColor="#999"
            onSubmitEditing={addTask}
            returnKeyType="done"
          />
          <TouchableOpacity style={styles.addButton} onPress={addTask}>
            <ThemedText style={styles.addButtonText}>Thêm</ThemedText>
          </TouchableOpacity>
        </View>

        {/* Statistics */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <ThemedText style={styles.statNumber}>{totalCount}</ThemedText>
            <ThemedText style={styles.statLabel}>Tổng số</ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText style={styles.statNumber}>{completedCount}</ThemedText>
            <ThemedText style={styles.statLabel}>Hoàn thành</ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText style={styles.statNumber}>
              {totalCount - completedCount}
            </ThemedText>
            <ThemedText style={styles.statLabel}>Còn lại</ThemedText>
          </View>
        </View>

        {/* Task List */}
        <View style={styles.listContainer}>
          <View style={styles.listHeader}>
            <ThemedText style={styles.listTitle}>
              Danh sách công việc
            </ThemedText>
            {tasks.length > 0 && (
              <TouchableOpacity onPress={clearAllTasks}>
                <ThemedText style={styles.clearAllText}>Xóa tất cả</ThemedText>
              </TouchableOpacity>
            )}
          </View>

          {tasks.length === 0 ? (
            <View style={styles.emptyContainer}>
              <ThemedText style={styles.emptyText}>📋</ThemedText>
              <ThemedText style={styles.emptyMessage}>
                Chưa có công việc nào
              </ThemedText>
              <ThemedText style={styles.emptySubMessage}>
                Thêm công việc đầu tiên của bạn!
              </ThemedText>
            </View>
          ) : (
            <FlatList
              data={tasks}
              renderItem={renderTask}
              keyExtractor={(item) => item.id}
              style={styles.flatList}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>

        {/* Instructions */}
        <View style={styles.instructionsContainer}>
          <ThemedText style={styles.instructionsTitle}>
            💡 Hướng dẫn:
          </ThemedText>
          <ThemedText style={styles.instructionText}>
            • Nhấn vào công việc để đánh dấu hoàn thành
          </ThemedText>
          <ThemedText style={styles.instructionText}>
            • Nhấn giữ hoặc nhấn "✕" để xóa công việc
          </ThemedText>
          <ThemedText style={styles.instructionText}>
            • Sử dụng FlatList để hiển thị danh sách
          </ThemedText>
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
    marginBottom: 20,
    color: "#2e7d32",
  },
  addTaskSection: {
    flexDirection: "row",
    marginBottom: 20,
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 2,
    borderColor: "#e0e0e0",
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: "#ffffff",
    color: "#333",
  },
  addButton: {
    backgroundColor: "#4caf50",
    paddingHorizontal: 20,
    borderRadius: 10,
    justifyContent: "center",
  },
  addButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  statsContainer: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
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
  listContainer: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#f8f9fa",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  listTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  clearAllText: {
    color: "#f44336",
    fontSize: 14,
    fontWeight: "500",
  },
  flatList: {
    flex: 1,
  },
  taskItem: {
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  taskContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
  },
  taskLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#ddd",
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxCompleted: {
    backgroundColor: "#4caf50",
    borderColor: "#4caf50",
  },
  checkmark: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  taskText: {
    fontSize: 16,
    color: "#333",
    flex: 1,
  },
  taskTextCompleted: {
    textDecorationLine: "line-through",
    color: "#999",
  },
  deleteButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#ffebee",
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButtonText: {
    color: "#f44336",
    fontSize: 18,
    fontWeight: "bold",
  },
  taskTime: {
    fontSize: 12,
    color: "#999",
    paddingHorizontal: 15,
    paddingBottom: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  emptyText: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyMessage: {
    fontSize: 18,
    color: "#666",
    textAlign: "center",
    marginBottom: 8,
  },
  emptySubMessage: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
  },
  instructionsContainer: {
    backgroundColor: "#e3f2fd",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  instructionsTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1565c0",
    marginBottom: 8,
  },
  instructionText: {
    fontSize: 12,
    color: "#1976d2",
    marginBottom: 2,
  },
});
