import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header({ judul, subjudul }) {
  return (
    <View style={styles.container}>
      <Text style={styles.judul}>{judul}</Text>
      <Text style={styles.subjudul}>{subjudul}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1e40af',
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    marginBottom: 16,
  },
  judul: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  subjudul: {
    fontSize: 14,
    color: '#93c5fd',
    textAlign: 'center',
    marginTop: 4,
  },
  
});