import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  Alert,
  Platform,
} from "react-native";
import { feesStyles as styles } from "../appStyles";

// Formats a number as pesos with commas, e.g. 1500 -> ₱1,500.00
function formatPeso(value) {
  const [whole, decimals] = Number(value || 0).toFixed(2).split(".");
  return `₱${whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}.${decimals}`;
}

export default function FeesScreen({ fees = [], setFees, student, onPay }) {
  const [title, setTitle] = useState("");
  const [purpose, setPurpose] = useState("");
  const [amount, setAmount] = useState("");
  const [due, setDue] = useState("");
  const [editing, setEditing] = useState(null);

  function resetForm() {
    setTitle("");
    setPurpose("");
    setAmount("");
    setDue("");
    setEditing(null);
  }

  function save() {
    if (
      !title.trim() ||
      !purpose.trim() ||
      !due.trim() ||
      amount.trim() === "" ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0
    ) {
      alert("Enter a fee name, purpose, valid amount, and due date.");
      return;
    }

    if (editing !== null) {
      setFees((old) =>
        old.map((f) =>
          f.id === editing
            ? { ...f, title, purpose, amount: Number(amount), due }
            : f
        )
      );
    } else {
      setFees((old) => [
        ...old,
        {
          id: String(Date.now()),
          title,
          purpose,
          amount: Number(amount),
          due,
          paidBy: [],
        },
      ]);
    }

    resetForm();
  }

  function deleteFee(fee) {
    const removeFee = () => {
      setFees((old) => old.filter((f) => f.id !== fee.id));

      if (editing === fee.id) {
        resetForm();
      }
    };

    const message = `Delete "${fee.title}" (${formatPeso(fee.amount)})? It will not come backsss.`;

    if (Platform.OS === "web") {
      if (window.confirm(message)) removeFee();
    } else {
      Alert.alert("Delete Fee", message, [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: removeFee },
      ]);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Manage Fees</Text>

      <View style={styles.form}>
        <TextInput style={styles.input} placeholder="Fee name" value={title} onChangeText={setTitle} />
        <TextInput style={styles.input} placeholder="Purpose" value={purpose} onChangeText={setPurpose} />
        <TextInput style={styles.input} placeholder="Amount (₱)" keyboardType="decimal-pad" value={amount} onChangeText={setAmount} />
        <TextInput style={styles.input} placeholder="Due date (YYYY-MM-DD)" value={due} onChangeText={setDue} />
        <Button title={editing ? "Update Fee" : "Add Fee"} onPress={save} />
        {editing !== null && (
          <Button title="Cancel Edit" color="#81704E" onPress={resetForm} />
        )}
      </View>

      {student && <Text style={styles.title}>Fees for {student.name}</Text>}

      <View style={styles.feeList}>
        {fees.map((f) => {
          const paid = student && (f.paidBy || []).includes(student.id);
          return (
            <View style={styles.card} key={f.id}>
              <Text style={styles.item}>
                {f.title} — {formatPeso(f.amount)}
              </Text>
              <Text>{f.purpose}</Text>
              <Text>Due: {f.due}</Text>

              {student && (
                <>
                  <Text>{paid ? "Paid" : "Unpaid"}</Text>
                  {!paid && <Button title="Record Payment" onPress={() => onPay(f)} />}
                </>
              )}

              <Button
                title="Edit Fee"
                onPress={() => {
                  setEditing(f.id);
                  setTitle(f.title);
                  setPurpose(f.purpose);
                  setAmount(String(f.amount));
                  setDue(f.due);
                }}
              />

              <Button
                title="Delete Fee"
                color="#C0392B"
                onPress={() => deleteFee(f)}
              />
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}