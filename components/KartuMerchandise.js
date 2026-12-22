import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import LencanaStok from './LencanaStok';

export default function KartuMerchandise({ nama, harga, gambar, adaStok, deskripsi }) {
  const formatRupiah = `Rp ${harga.toLocaleString('id-ID')}`;

  // Fungsi aksi saat kartu ditekan
  const handlePress = () => {
    Alert.alert('Detail Produk', `Kamu memilih: ${nama}`);
  };

  return (
    // Ganti View terluar dengan TouchableOpacity
    <TouchableOpacity 
      style={styles.kartu} 
      onPress={handlePress} 
      activeOpacity={0.7}
    >
      <Image source={gambar} style={styles.gambar} />
      <View style={styles.info}>
        <Text style={styles.nama}>{nama}</Text>
        
        <Text style={styles.hargaLabel}>
          Harga: <Text style={styles.hargaVal}>{formatRupiah}</Text>
        </Text>

        <Text style={styles.deskripsi} numberOfLines={2}>
          {deskripsi}
        </Text>

        <LencanaStok adaStok={adaStok} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  kartu: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
    elevation: 3,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  gambar: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  nama: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  hargaLabel: {
    fontSize: 14,
    color: '#4b5563',
    marginTop: 2,
  },
  hargaVal: {
    fontWeight: 'bold',
    color: '#059669',
  },
  deskripsi: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
});