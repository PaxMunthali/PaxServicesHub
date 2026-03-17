import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Service } from '../data/mockServices';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  service: Service;
  onPress: () => void;
}

const ServiceCard: React.FC<Props> = ({ service, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.name}>{service.name}</Text>
      <Text>{service.category}</Text>
      <Text>{service.distance} away</Text>
      <View style={styles.rating}>
        <Ionicons name="star" size={16} color="gold" />
        <Text>{service.rating}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 12,
    margin: 8,
    borderRadius: 8,
    backgroundColor: '#fff',
    elevation: 3,
  },
  name: { fontSize: 16, fontWeight: 'bold' },
  rating: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
});

export default ServiceCard;