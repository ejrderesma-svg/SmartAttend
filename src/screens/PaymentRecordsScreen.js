import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import styles from '../appStyles';
import { initialPayments } from '../data/mockData';
import { loadList, PAYMENTS_KEY } from '../utils/storage';
import { money } from '../utils/helpers';

export default function PaymentRecordsScreen() {
  const [payments, setPayments] = useState(initialPayments);
  useEffect(() => { loadList(PAYMENTS_KEY, initialPayments).then(setPayments); }, []);
  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.heading}>Payment Records</Text>
      <Text style={styles.subtitle}>{payments.length} payment(s) recorded.</Text>
      {payments.map(p => (
        <View key={p.id} style={styles.card}>
          <View style={styles.row}><Text style={styles.cardTitle}>{p.studentName}</Text><Text style={styles.badge}>{p.status}</Text></View>
          <Text style={styles.text}>Payment ID: {p.id}</Text>
          <Text style={styles.text}>Fee: {p.feeName}</Text>
          <Text style={styles.text}>Amount: {money(p.amount)}</Text>
          <Text style={styles.text}>Date: {p.date}</Text>
        </View>
      ))}
      {!payments.length && <Text style={styles.text}>No payments recorded yet.</Text>}
    </ScrollView>
  );
}
