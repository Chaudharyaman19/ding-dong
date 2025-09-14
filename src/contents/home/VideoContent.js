import React from 'react';
import { StyleSheet, View } from 'react-native';
import { responsiveSize } from '../../constants/responsive';
import VideoPlayer from 'react-native-media-console';

const VideoContent = () => {
  return (
    <View style={{ height: responsiveSize(174) }}>
      <VideoPlayer
        source={require('../../assets/videos/pricesvideo.mp4')}
        style={styles.video}
        autoplay={true}
        loop={true}
        repeat={true}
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
        muted={true}
        playInBackground={false}
        playWhenInactive={false}
        ignoreSilentSwitch="ignore"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  video: {
    flex: 1,
    width: '100%',
    height: responsiveSize(174),
  },
});

export default VideoContent;