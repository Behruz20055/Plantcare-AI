import React, { useEffect, useRef } from 'react';
import { ActivityIndicator, Animated, StyleSheet, Text, View } from 'react-native';

const AnimatedSplashScreen = () => {
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('../assets/images/icon.png')}
        style={[
          styles.icon,
          {
            transform: [{ scale: scaleAnim }],
            opacity: opacityAnim,
          },
        ]}
      />
      <ActivityIndicator size="large" color="#fff" style={styles.loader} />
      <Text style={styles.text}>AI-powered care for every plant</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
  },
  icon: {
    width: 200,
    height: 200,
    marginBottom: 32,
  },
  loader: {
    marginTop: 4,
  },
  text: {
    marginTop: 10,
    color: '#a8eb34',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export default AnimatedSplashScreen; 