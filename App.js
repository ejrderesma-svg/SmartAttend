import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  Platform,
  ActivityIndicator,
} from "react-native";

import DashboardScreen from "./src/screens/DashboardScreen";
import StudentQRScreen from "./src/screens/StudentQRScreen";
import ScannerScreen from "./src/screens/ScannerScreen";
import FeesScreen from "./src/screens/FeesScreen";
import AttendanceRecordsScreen from "./src/screens/AttendanceRecordsScreen";
import PaymentRecordsScreen from "./src/screens/PaymentRecordsScreen";
import AttendanceActionScreen from "./src/screens/AttendanceActionScreen";
import { appStyles as styles } from "./src/appStyles";
import useStorage from "./src/utils/useStorage";
import elisha from "./src/screens/elisha";

// Works on both web and mobile (Alert.alert does nothing on web)
const notify = (title, message) => {
  if (Platform.OS === "web") {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
};

export default function App() {
  const [page, setPage] = useState("Dashboard");
  const [scanMode, setScanMode] = useState("attendance");
  const [activeStudent, setActiveStudent] = useState(null);

  const [students, setStudents, studentsLoaded] = useStorage("smartattend:students", [
    { id: "1001", name: "Juan Dela Cruz", section: "BSIT 3C" },
    { id: "1002", name: "Maria Santos", section: "BSIT 3C" },
    { id: "1003", name: "Pedro Reyes", section: "BSIT 2A" },
  ]);

  const [fees, setFees, feesLoaded] = useStorage("smartattend:fees", [
    {
      id: "F001",
      title: "School Activity Fee",
      purpose: "Annual school activities",
      amount: 250,
      due: "2026-10-30",
      paidBy: [],
    },
    {
      id: "F002",
      title: "Sports Festival Fee",
      purpose: "Sports festival contribution",
      amount: 150,
      due: "2026-11-05",
      paidBy: [],
    },
    {
      id: "F003",
      title: "School Event Fee",
      purpose: "School event contribution",
      amount: 100,
      due: "2026-11-15",
      paidBy: [],
    },
  ]);

  const [attendance, setAttendance, attendanceLoaded] = useStorage(
    "smartattend:attendance",
    []
  );
  const [payments, setPayments, paymentsLoaded] = useStorage(
    "smartattend:payments",
    []
  );

  const dataLoaded =
    studentsLoaded && feesLoaded && attendanceLoaded && paymentsLoaded;

  // Open the QR scanner
  const openScanner = (mode) => {
    setScanMode(mode);
    setActiveStudent(null);
    setPage("Scanner");
  };

  // Called when a QR code is scanned
  const handleStudentScanned = (studentId) => {
    const student = students.find(
      (item) => String(item.id) === String(studentId)
    );

    if (!student) {
      notify(
        "Student Not Found",
        `No student found with Student ID: ${studentId}. Make sure the student ID is registered.`
      );
      return;
    }

    setActiveStudent(student);
    setPage(scanMode === "payment" ? "Payment Choices" : "Attendance Action");
  };

  // Record time-in
  const recordTimeIn = () => {
    if (!activeStudent) return;

    const now = new Date();
    const date = now.toLocaleDateString();

    const alreadyTimedIn = attendance.some(
      (item) =>
        String(item.studentId) === String(activeStudent.id) &&
        item.date === date &&
        item.timeIn
    );

    if (alreadyTimedIn) {
      notify(
        "Already Recorded",
        "This student already has a time-in record today."
      );
      return;
    }

    const record = {
      id: Date.now().toString(),
      studentId: activeStudent.id,
      name: activeStudent.name,
      studentName: activeStudent.name,
      section: activeStudent.section || "",
      date,
      timeIn: now.toLocaleTimeString(),
      timeOut: "",
    };

    setAttendance((previous) => [...previous, record]);

    notify("Success", "Time-in recorded!");
    setPage("Attendance Records");
  };

  // Record time-out
  const recordTimeOut = () => {
    if (!activeStudent) return;

    const now = new Date();
    const date = now.toLocaleDateString();

    const recordIndex = attendance.findIndex(
      (item) =>
        String(item.studentId) === String(activeStudent.id) &&
        item.date === date &&
        item.timeIn &&
        !item.timeOut
    );

    if (recordIndex === -1) {
      notify(
        "No Time-in Found",
        "There is no open time-in record for this student today."
      );
      return;
    }

    setAttendance((previous) =>
      previous.map((item, index) =>
        index === recordIndex
          ? { ...item, timeOut: now.toLocaleTimeString() }
          : item
      )
    );

    notify("Success", "Time-out recorded!");
    setPage("Attendance Records");
  };

  // Record a payment for the scanned student
  const recordPayment = (fee) => {
    if (!activeStudent) {
      notify("Error", "No Student selected.");
      return;
    }

    const alreadyPaid = (fee.paidBy || []).some(
      (id) => String(id) === String(activeStudent.id)
    );

    if (alreadyPaid) {
      notify("Already Paid", "This fee has already been paid.");
      return;
    }

    const savePayment = () => {
      const now = new Date();

      const payment = {
        id: Date.now().toString(),
        studentId: activeStudent.id,
        studentName: activeStudent.name,
        feeId: fee.id,
        feeTitle: fee.title,
        amount: Number(fee.amount),
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString(),
        status: "Paid",
      };

      setPayments((previous) => [...previous, payment]);

      setFees((previous) =>
        previous.map((item) =>
          String(item.id) === String(fee.id)
            ? {
                ...item,
                paidBy: [
                  ...(item.paidBy || []).filter(
                    (id) => String(id) !== String(activeStudent.id)
                  ),
                  activeStudent.id,
                ],
              }
            : item
        )
      );

      setPage("Payment Records");
      notify("Success", "Payment successfully recorded!");
    };

    const message =
      `Student: ${activeStudent.name}\n` +
      `Fee: ${fee.title}\n` +
      `Amount: ₱${fee.amount}\n\n` +
      "Confirm this payment?";

    if (Platform.OS === "web") {
      if (window.confirm(message)) {
        savePayment();
      }
    } else {
      Alert.alert("Confirm Payment", message, [
        { text: "Cancel", style: "cancel" },
        { text: "Confirm", onPress: savePayment },
      ]);
    }
  };

  // Show unpaid fees for the scanned student
  const renderPaymentChoices = () => {
    if (!activeStudent) {
      return <Text style={styles.emptyText}>No selected student.</Text>;
    }

    const unpaidFees = fees.filter(
      (fee) =>
        !(fee.paidBy || []).some(
          (id) => String(id) === String(activeStudent.id)
        )
    );

    return (
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Payment Choices</Text>
        <Text style={styles.studentInfo}>Student: {activeStudent.name}</Text>
        <Text style={styles.studentInfo}>Student ID: {activeStudent.id}</Text>

        {unpaidFees.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>All fees are paid!</Text>
            <Text style={styles.description}>
              there is no remaining unpaid fees for this student.
            </Text>
          </View>
        ) : (
          unpaidFees.map((fee) => (
            <View key={String(fee.id)} style={styles.card}>
              <Text style={styles.cardTitle}>{fee.title}</Text>
              <Text style={styles.amount}>
                ₱{Number(fee.amount).toLocaleString()}
              </Text>
              <Text style={styles.description}>
                Due date: {fee.due || "Not specified"}
              </Text>

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() => recordPayment(fee)}
              >
                <Text style={styles.primaryButtonText}>
                  Pay / Record Payment
                </Text>
              </TouchableOpacity>
            </View>
          ))
        )}

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => setPage("Payment Records")}
        >
          <Text style={styles.secondaryButtonText}>View Payment Records</Text>
        </TouchableOpacity>

         <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => setPage("elisha")}
        >
          <Text style={styles.secondaryButtonText}>View elisha </Text>
        </TouchableOpacity>       
      </ScrollView>
    );
  };

  const menuItems = [
    "Dashboard",
    "Students & QR",
    "Attendance Scan",
    "Payment Scan",
    "Fees",
    "Attendance Records",
    "Payment Records",
    "elisha",
  ];

  // Used by both the top menu and the Dashboard buttons
  const handleMenuPress = (item) => {
    if (item === "Attendance Scan") {
      openScanner("attendance");
    } else if (item === "Payment Scan") {
      openScanner("payment");
    } else {
      setPage(item);
    }
  };

  const renderDashboard = () => (
    <DashboardScreen
      students={students}
      fees={fees}
      attendance={attendance}
      payments={payments}
      go={handleMenuPress}
    />
  );

  const renderPage = () => {
    switch (page) {
      case "Dashboard":
        return renderDashboard();

      case "Students & QR":
        return <StudentQRScreen students={students} setStudents={setStudents} />;

      case "Scanner":
        return (
          <ScannerScreen
            mode={scanMode}
            onStudentScanned={handleStudentScanned}
            students={students}
          />
        );

      case "Attendance Action":
        return (
          <AttendanceActionScreen
            student={activeStudent}
            records={attendance}
            onTimeIn={recordTimeIn}
            onTimeOut={recordTimeOut}
          />
        );

      case "Payment Choices":
        return renderPaymentChoices();

      case "Fees":
        return (
          <FeesScreen
            fees={fees}
            setFees={setFees}
            student={activeStudent}
            onPay={recordPayment}
          />
        );

      case "Attendance Records":
        return <AttendanceRecordsScreen records={attendance} students={students} />;

      case "Payment Records":
        return <PaymentRecordsScreen
            payments={payments}
            records={payments}
            students={students}
          />;

      default:
        return renderDashboard();
        
    } 
  };

  // Wait until saved data is loaded so nothing gets overwritten
  if (!dataLoaded) {
    return (
      <SafeAreaView
        style={[styles.safeArea, { justifyContent: "center", alignItems: "center" }]}
      >
        <ActivityIndicator size="large" color="#8A5A00" />
        <Text style={styles.subtitle}>Loading saved data...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.appName}>SmartAttend</Text>
        <Text style={styles.subtitle}>
          Student Attendance and Payment System
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.menu}
        contentContainerStyle={styles.menuContent}
      >
        {menuItems.map((item) => {
          const selected =
            page === item ||
            (item === "Attendance Scan" &&
              (page === "Scanner" && scanMode === "attendance")) ||
            (item === "Attendance Scan" && page === "Attendance Action") ||
            (item === "Payment Scan" &&
              ((page === "Scanner" && scanMode === "payment") ||
                page === "Payment Choices"));

          return (
            <TouchableOpacity
              key={item}
              style={[styles.menuButton, selected && styles.menuButtonActive]}
              onPress={() => handleMenuPress(item)}
            >
              <Text
                style={[styles.menuText, selected && styles.menuTextActive]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.body}>{renderPage()}</View>
    </SafeAreaView>
  );
}