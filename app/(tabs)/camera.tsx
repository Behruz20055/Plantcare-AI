import CameraView from '@/components/CameraView';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function CameraScreen() {
  return (
    <View style={styles.container}>
      <CameraView />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});