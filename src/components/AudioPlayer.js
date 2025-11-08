import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import Sound from 'react-native-sound';
import { useResponsive } from '../hooks/ReactNativeResponsive';
import {
  BannerAd,
  BannerAdSize,
  TestIds,
} from 'react-native-google-mobile-ads';

Sound.setCategory('Playback');

const AudioPlayer = ({ url }) => {
  const { RF } = useResponsive();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const soundRef = useRef(null);

  useEffect(() => {
    return () => stopAndRelease();
  }, []);

  const stopAndRelease = () => {
    if (soundRef.current) {
      try {
        soundRef.current.stop();
        soundRef.current.release();
      } catch (e) {
        console.warn('Sound release error:', e);
      }
      soundRef.current = null;
    }
  };

  const onPlay = () => {
    if (isLoading || isPlaying) return;
    setIsLoading(true);
    stopAndRelease();

    const s = new Sound(url, null, (error) => {
      if (error) {
        console.warn('Sound load error:', error);
        setIsLoading(false);
        return;
      }

      soundRef.current = s;
      setIsLoading(false);
      setIsPlaying(true);

      s.play((success) => {
        if (success) {
          console.log('Playback finished successfully');
        } else {
          console.warn('Playback failed');
        }
        setIsPlaying(false);
        stopAndRelease();
      });
    });
  };

  const onStop = () => {
    stopAndRelease();
    setIsPlaying(false);
  };

  return (
    <View style={styles.container}>
      {/* Play / Stop Button */}
      <TouchableOpacity
        style={[
          styles.button,
          { padding: RF(10), opacity: isLoading ? 0.6 : 1 },
        ]}
        disabled={isLoading}
        onPress={isPlaying ? onStop : onPlay}
      >
        {isLoading ? (
          <ActivityIndicator color="#fff" size="small" />
        ) : (
          <Text style={[styles.text, { fontSize: RF(16) }]}>
            {isPlaying ? '⏹ Stop' : '▶ Play Aarti'}
          </Text>
        )}
      </TouchableOpacity>

      {/* Google Ad Banner */}
      <View style={styles.adContainer}>
         
        <BannerAd
          unitId={__DEV__ ? TestIds.BANNER : 'ca-app-pub-1622467380115156/1726582034'}
          size={BannerAdSize.MEDIUM_RECTANGLE} 
          requestOptions={{
            requestNonPersonalizedAdsOnly: true,
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 10,
  },
  button: {
    backgroundColor: '#FF9800',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 160,
    marginBottom: 15,
  },
  adContainer: {
    marginTop: 10,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#f7f7f7',
    padding: 5,
    elevation: 4, // shadow for Android
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  text: { color: '#fff', fontWeight: '600' },
});

export default AudioPlayer;
