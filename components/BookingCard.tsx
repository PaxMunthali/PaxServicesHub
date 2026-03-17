import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface Props {
  provider: string;
  date: string;
  status: string;
  onPress?: () => void;
}

const BookingCard: React.FC<Props> = ({ provider, date, status, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.name}>{provider}</Text>
      <Text>Date: {date}</Text>
      <Text>Status: {status}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 12,
    margin: 8,
    borderRadius: 8,
    backgroundColor: '#fff',
    elevation: 2,
  },
  name: { fontSize: 16, fontWeight: 'bold' },
});

export default BookingCard;