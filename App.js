import React from 'react';
import { StyleSheet, ScrollView, View, StatusBar, Platform, Text } from 'react-native';
import KartuMerchandise from './components/KartuMerchandise';

export default function App() {
  const daftarMerchandise = [
    {
      id: 1,
      nama: 'Kaos Polo Nusantara Pulse',
      harga: 85000,
      deskripsi: 'Bahan cotton combed adem dan nyaman dipakai untuk kegiatan harian organisasi.',
      gambar: require('./assets/kaos.jpg'),
      adaStok: true,
    },
    {
      id: 2,
      nama: 'Gantungan Kunci Akrilik',
      harga: 15000,
      deskripsi: 'Gantungan kunci berbahan akrilik berkualitas tinggi dengan cetakan logo dua sisi.',
      gambar: require('./assets/gantungan_kunci.jpg'),
      adaStok: true,
    },
    {
      id: 3,
      nama: 'Tote Bag Kanvas Logo',
      harga: 50000,
      deskripsi: 'Tas kanvas tebal ramah lingkungan dengan resleting utama untuk membawa laptop dan berkas.',
      gambar: require('./assets/totebag.jpg'),
      adaStok: false,
    },
    {
      id: 4,
      nama: 'Stiker Pack Nusantara Pulse',
      harga: 10000,
      deskripsi: 'Satu paket berisi 7 stiker vinyl laminasi doff anti air dan tahan lama.',
      gambar: require('./assets/stiker.jpg'),
      adaStok: true,
    },
    {
      id: 5,
      nama: 'Lanyard Nusantara Pulse',
      harga: 35000,
      deskripsi: 'Lanyard dengan cetakan logo resmi.',
      gambar: require('./assets/lanyard.jpg'),
      adaStok: false,
    },
    {
      id: 6,
      nama: 'Tumbler Nusantara Pulse',
      harga: 99000,
      deskripsi: 'Tumbler berkualitas tinggi dengan cetakan logo resmi.',
      gambar: require('./assets/tumbler.jpg'),
      adaStok: true,
    },
  ];

  return (
    <View style={styles.container}>
      {/* StatusBar dibuat transparan agar background biru naik ke paling atas */}
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent={true} />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header dengan padding atas otomatis agar tidak menempel ke jam HP */}
        <View style={styles.headerContainer}>
          <Text style={styles.judul}>Nusantara Pulse Merchandise</Text>
          <Text style={styles.subjudul}>Dukung kegiatan organisasi dengan membeli produk resmi</Text>
        </View>

        <View style={styles.listContainer}>
          {daftarMerchandise.map((item) => (
            <KartuMerchandise
              key={item.id}
              nama={item.nama}
              harga={item.harga}
              deskripsi={item.deskripsi}
              gambar={item.gambar}
              adaStok={item.adaStok}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  headerContainer: {
    backgroundColor: '#1e40af',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 16 : 48,
    paddingBottom: 24,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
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
  listContainer: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
});