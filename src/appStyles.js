import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  screen: { flex: 1, padding: 18, backgroundColor: '#F4F6FB' },
  heading: { fontSize: 23, fontWeight: 'bold', color: '#243B67', marginBottom: 8 },
  subtitle: { color: '#64748B', marginBottom: 18, fontSize: 14 },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#243B67', marginBottom: 6 },
  text: { color: '#334155', fontSize: 14, marginVertical: 3 },
  button: { backgroundColor: '#315A9B', padding: 14, borderRadius: 10, alignItems: 'center', marginVertical: 6 },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold' },
  secondaryButton: { backgroundColor: '#E7EDF8', padding: 13, borderRadius: 10, alignItems: 'center', marginVertical: 6 },
  secondaryText: { color: '#243B67', fontWeight: 'bold' },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 9, padding: 12, marginVertical: 7, color: '#1E293B' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, backgroundColor: '#E0F2FE', color: '#075985', overflow: 'hidden', fontWeight: 'bold' },
});