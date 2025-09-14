import React, { useRef, useEffect } from 'react'
import { View, Animated, StyleSheet } from 'react-native'

const DOT_COUNT = 12;
const RADIUS = 14; // smaller radius
const DOT_SIZE = 5; // smaller dot
const RING_SIZE = RADIUS * 2 + DOT_SIZE;
const BRAND_COLOR = '#0057ff';

const LoaderDesign = () => {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const rotateLoop = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: undefined,
      })
    );
    rotateLoop.start();
    return () => rotateLoop.stop();
  }, [rotateAnim]);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  // Generate dots positioned in a circle
  const dots = Array.from({ length: DOT_COUNT }).map((_, i) => {
    const angle = (2 * Math.PI * i) / DOT_COUNT;
    const x = RADIUS + RADIUS * Math.cos(angle) - DOT_SIZE / 2;
    const y = RADIUS + RADIUS * Math.sin(angle) - DOT_SIZE / 2;
    return (
      <View
        key={i}
        style={[
          styles.dot,
          {
            left: x,
            top: y,
            backgroundColor: BRAND_COLOR,
            opacity: 0.5 + 0.5 * (i / DOT_COUNT),
          },
        ]}
      />
    );
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.dottedRing, { transform: [{ rotate }] }]}> 
        {dots}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
    // No background color
  },
  dottedRing: {
    width: RING_SIZE,
    height: RING_SIZE,
    position: 'relative',
  },
  dot: {
    position: 'absolute',
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
  },
});

export default LoaderDesign
