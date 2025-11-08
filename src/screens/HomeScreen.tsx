import React, { useEffect, useRef, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Platform } from 'react-native';
import InsetView from '../components/InsetView';
import { useResponsive } from '../hooks/ReactNativeResponsive.js';
import { fetchAartis } from '../services/gasService.js';
import { BannerAd, BannerAdSize, TestIds, useForeground } from 'react-native-google-mobile-ads';


const adUnitId = __DEV__ ? TestIds.ADAPTIVE_BANNER : 'ca-app-pub-1622467380115156/6397837675';

interface HomeScreenProps {
  navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [aartis, setAartis] = useState([]);
  const [loading, setLoading] = useState(true);
  const { RF } = useResponsive();
  const bannerRef = useRef<BannerAd>(null);
  useForeground(() => {
    Platform.OS === 'ios' && bannerRef.current?.load();
  });
  useEffect(() => {
    (async () => {
      const data = await fetchAartis();
      setAartis(data);
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <InsetView style={{ justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#FF9800" />
      </InsetView>
    );
  }

  return (
    <InsetView>
      <Text style={[styles.title, { fontSize: RF(20) }]}>🙏 Temple Aarti & Chalisa</Text>
      <FlatList
        data={aartis}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate('AartiDetail', { aarti: item })}
            style={styles.card}
          >
            <Text style={[styles.name, { fontSize: RF(18) }]}>{item.name}</Text>
            <Text style={[styles.desc, { fontSize: RF(13) }]} numberOfLines={2}>{item.description}</Text>
          </TouchableOpacity>
        )}
      />
      {/* __DEV__ ? TestIds.BANNER :  */}
      {/* <BannerAd
        unitId={'ca-app-pub-1622467380115156/6397837675'}
        size={BannerAdSize.FULL_BANNER}
       /> */}
        <BannerAd ref={bannerRef} unitId={adUnitId} size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER} />
    </InsetView>
  );
}

const styles = StyleSheet.create({
  title: { textAlign: 'center', fontWeight: '700', marginVertical: 15, color: '#E65100' },
  card: {
    backgroundColor: '#FFF3E0',
    marginVertical: 6,
    marginHorizontal: 10,
    padding: 14,
    borderRadius: 10,
    elevation: 3,
  },
  name: { color: '#E65100', fontWeight: 'bold' },
  desc: { color: '#555' },
});

export default HomeScreen