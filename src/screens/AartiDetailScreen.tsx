import React from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import InsetView from '../components/InsetView';
import AudioPlayer from '../components/AudioPlayer.js';
import { useResponsive } from '../hooks/ReactNativeResponsive.js';

export default function AartiDetailScreen({ route }) {
  const { aarti } = route.params;
  const { RF } = useResponsive();

  // the data from GAS should use field audio_url
  const audioUrl = aarti.audio_url || aarti.audio; // fallback

  return (
    <InsetView>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={[styles.title, { fontSize: RF(22) }]}>{aarti.name}</Text>
        <AudioPlayer url={audioUrl} />
        <Text style={[styles.lyrics, { fontSize: RF(15), lineHeight: RF(22) }]}>{aarti.lyrics}</Text>
      </ScrollView>
    </InsetView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { textAlign: 'center', color: '#E65100', fontWeight: 'bold', marginBottom: 10 },
  lyrics: { color: '#333', textAlign: 'left' },
});
