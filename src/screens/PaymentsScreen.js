import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import styles from '../appStyles';
import { students, fees, initialPayments } from '../data/mockData';
import { loadList, saveList, PAYMENTS_KEY } from '../utils/storage';
import { todayString, money } from '../utils/helpers';

export default function PaymentsScreen() {
  const [studentId, setStudentId] = useState(students[0].id);
  const [feeId, setFeeId] = useState(fees[0].id);
  const [payments, setPayments] = useState(initialPayments);
  useEffect(() => { loadList(PAYMENTS_KEY, initialPayments).then(setPayments); }, []);

  async function recordPayment() {
    const student = students.find(s => s.id === studentId.trim().toUpperCase());
    const fee = fees.find(f => f.id === feeId.trim().toUpperCase());
    if (!student || !fee) return Alert.alert('Invalid details', 'Please enter a valid student ID and fee ID.');

    const alreadyPaid = payments.some(p => p.studentId === student.id && p.feeName === fee.name);
    if (alreadyPaid) return Alert.alert('Already paid', `${student.name} already paid "${fee.name}".`);

    const payment = { id: 'PAY-' + Date.now(), studentId: student.id, studentName: student.name, feeName: fee.name, amount: fee.amount, date: todayString(), status: 'Paid' };
    const updated = [payment, ...payments];
    setPayments(updated);
    await saveList(PAYMENTS_KEY, updated);
    Alert.alert('Payment recorded', `${money(fee.amount)} recorded for ${student.name}.`);
  }

  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.heading}>Record Payment</Text>
      <Text style={styles.subtitle}>Demo payment recording only. No real money is collected.</Text>
      <Text style={styles.cardTitle}>Student ID</Text>
      <TextInput value={studentId} onChangeText={setStudentId} style={styles.input} placeholder="STU-1001" autoCapitalize="characters" />
      <Text style={styles.cardTitle}>Fee ID</Text>
      <TextInput value={feeId} onChangeText={setFeeId} style={styles.input} placeholder="FEE-001" autoCapitalize="characters" />
      {fees.map(f => <Text key={f.id} style={styles.text}>{f.id} — {f.name} — {money(f.amount)}</Text>)}
      <TouchableOpacity style={styles.button} onPress={recordPayment}><Text style={styles.buttonText}>SAVE PAYMENT</Text></TouchableOpacity>
    </ScrollView>
  );
}
