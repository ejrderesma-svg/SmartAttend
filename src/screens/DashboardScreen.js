import React from "react";
import { Text, TouchableOpacity, View, ScrollView } from "react-native";
import { dashboardStyles as styles } from "../appStyles";

export default function DashboardScreen({
  students = [],
  fees = [],
  attendance = [],
  payments = [],
  go = () => {},
}) {
  const safeStudents = Array.isArray(students) ? students : [];
  const safeFees = Array.isArray(fees) ? fees : [];
  const safeAttendance = Array.isArray(attendance) ? attendance : [];
  const safePayments = Array.isArray(payments) ? payments : [];

  const unpaidTotal = safeFees.reduce((sum, fee) => {
    const paidCount = (fee.paidBy || []).length;
    const unpaidCount = Math.max(safeStudents.length - paidCount, 0);
    return sum + Number(fee.amount || 0) * unpaidCount;
  }, 0);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>SmartAttend Dashboard</Text>
      <Text style={styles.subtitle}>Welcome! Here is today's overview.</Text>
      <Text style={styles.subtitle}>{new Date().toDateString()}</Text>

      <TouchableOpacity
        style={styles.studentCard}
        onPress={() => go("Students & QR")}
        activeOpacity={0.8}
      >
        <Text style={styles.cardLabel}>REGISTERED STUDENTS</Text>
        <Text style={styles.studentName}>{safeStudents.length}</Text>
        <Text style={styles.detail}>Tap to manage students and QR codes</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.summaryCard}
        onPress={() => go("Fees")}
        activeOpacity={0.8}
      >
        <Text style={styles.cardLabel}>TOTAL UNPAID FEES</Text>
        <Text style={styles.amount}>₱{unpaidTotal.toFixed(2)}</Text>
        <Text style={styles.detail}>{safeFees.length} fee(s) configured</Text>
      </TouchableOpacity>

      <View style={styles.statsRow}>
        <TouchableOpacity
          style={styles.statCard}
          onPress={() => go("Attendance Records")}
          activeOpacity={0.8}
        >
          <Text style={styles.statNumber}>{safeAttendance.length}</Text>
          <Text style={styles.statLabel}>Attendance Records</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.statCard}
          onPress={() => go("Payment Records")}
          activeOpacity={0.8}
        >
          <Text style={styles.statNumber}>{safePayments.length}</Text>
          <Text style={styles.statLabel}>Payment Records</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}