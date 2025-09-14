// SplashScreen.js
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import VideoPlayer from 'react-native-media-console';

const SplashScreen = ({ onFinish }) => {
  const [shouldShowVideo, setShouldShowVideo] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (onFinish) {
        onFinish();
      }
    }, 4000);

    return () => {
      clearTimeout(timer);
    };
  }, [onFinish]);

  if (!shouldShowVideo) {
    return null;
  }

  return (
    <View style={styles.container}>
      <VideoPlayer
        source={require('../../assets/videos/splash.mp4')}
        style={styles.backgroundVideo}
        autoplay={true}
        loop={false}
        repeat={false}
        resizeMode="cover"
        onBack={() => null}
        paused={false}
        controls={false}
        disableFocus={true}
        disableBack={true}
        disableVolume={true}
        disableFullscreen={true}
        disableTimer={true}
        disableSeekbar={true}
        muted={false}
        playInBackground={false}
        playWhenInactive={false}
        ignoreSilentSwitch="ignore"
        onError={(error) => {
          console.log('Video Error:', error);
          if (onFinish) {
            onFinish();
          }
        }}
      />
    </View>
  );
};

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  backgroundVideo: {
    width,
    height,
  },
});

export default SplashScreen;
