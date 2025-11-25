import Colors from '@/constants/colors';
import { usePlantStore } from '@/store/plantStore';
import { Feather } from '@expo/vector-icons';
import { CameraType, CameraView as ExpoCamera, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CameraView() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [isTakingPicture, setIsTakingPicture] = useState(false);
  const cameraRef = useRef(null);
  const router = useRouter();
  const { addScan, setCurrentScan } = usePlantStore();

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>We need camera permission to scan plants</Text>
        <TouchableOpacity 
          style={styles.permissionButton} 
          onPress={requestPermission}
        >
          <Text style={styles.permissionButtonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const toggleCameraFacing = () => {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  };

  const takePicture = async () => {
    if (isTakingPicture || !cameraRef.current) return;
    
    try {
      setIsTakingPicture(true);
      
      // @ts-ignore - The type definitions don't include takePictureAsync but it exists
      const photo = await cameraRef.current.takePictureAsync();
      
      const newScan = {
        id: Date.now().toString(),
        imageUri: photo.uri,
        timestamp: Date.now(),
        isProcessing: true,
      };
      
      addScan(newScan);
      setCurrentScan(newScan);
      
      router.push({ pathname: '/results', params: { id: newScan.id } });
    } catch (error) {
      console.error('Error taking picture:', error);
    } finally {
      setIsTakingPicture(false);
    }
  };

  const closeCamera = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      <ExpoCamera 
        style={styles.camera} 
        facing={facing}
        ref={cameraRef}
      >
        <View style={styles.topControls}>
          <TouchableOpacity style={styles.closeButton} onPress={closeCamera}>
            <Feather name="x" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.bottomControls}>
          <TouchableOpacity style={styles.flipButton} onPress={toggleCameraFacing}>
            <Feather name="refresh-cw" size={24} color="#fff" />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.captureButton} 
            onPress={takePicture}
            disabled={isTakingPicture}
          >
            {isTakingPicture ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Feather name="camera" size={28} color="#fff" />
            )}
          </TouchableOpacity>
          
          <View style={styles.placeholder} />
        </View>
      </ExpoCamera>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
    justifyContent: 'space-between',
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  permissionText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: Colors.text,
  },
  permissionButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  permissionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 16,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingBottom: Platform.OS === 'ios' ? 40 : 20,
  },
  flipButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.8)',
  },
  placeholder: {
    width: 50,
  },
});