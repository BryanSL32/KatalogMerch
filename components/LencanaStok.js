import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function LencanaStok({ adaStok }) {
  return (
    <View style={[styles.lencana, adaStok ? styles.tersedia : styles.habis]}>
      <Text style={styles.teksLencana}>
        {adaStok ? 'Stok Tersedia' : 'Stok Habis'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  lencana: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  tersedia: {
    backgroundColor: '#d1fae5',
  },
  habis: {
    backgroundColor: '#fee2e2',
  },
  teksLencana: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#111827',
  },
});