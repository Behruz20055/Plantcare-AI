import Colors from '@/constants/colors';
import { usePlantStore } from '@/store/plantStore';
import { Feather } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function UploadScreen() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { addScan, setCurrentScan } = usePlantStore();

  const pickImage = async () => {
    try {
      setIsLoading(true);
      
      // Request permissions first
      if (Platform.OS !== 'web') {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          alert('Sorry, we need camera roll permissions to make this work!');
          setIsLoading(false);
          return;
        }
      }
      
      // Launch image picker
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images, // reverted for compatibility
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });
      
      if (!result.canceled && result.assets && result.assets.length > 0) {
        const selectedImage = result.assets[0];
        
        // Create a new scan
        const newScan = {
          id: Date.now().toString(),
          imageUri: selectedImage.uri,
          timestamp: Date.now(),
          isProcessing: true,
        };
        
        addScan(newScan);
        setCurrentScan(newScan);
        
        // Navigate to results
        router.push({ pathname: '/results', params: { id: newScan.id } });
      }
    } catch (error) {
      console.error('Error picking image:', error);
      alert('Failed to upload image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.uploadArea}>
        <View style={styles.iconContainer}>
          <Feather name="image" size={48} color={Colors.primary} />
        </View>
        <Text style={styles.title}>Upload Plant Image</Text>
        <Text style={styles.subtitle}>
          Select a clear photo of your plant to identify issues and get care advice
        </Text>
        
        <TouchableOpacity 
          style={styles.uploadButton} 
          onPress={pickImage}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Feather name="upload" size={20} color="#fff" />
              <Text style={styles.uploadButtonText}>Choose from Gallery</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
      
      <View style={styles.tipsContainer}>
        <Text style={styles.tipsTitle}>Tips for best results:</Text>
        <Text style={styles.tipText}>• Take a clear, well-lit photo</Text>
        <Text style={styles.tipText}>• Focus on the affected area</Text>
        <Text style={styles.tipText}>• Include leaves, stems, or flowers showing symptoms</Text>
        <Text style={styles.tipText}>• Avoid shadows and glare</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.background,
  },
  uploadArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textLight,
    textAlign: 'center',
    marginBottom: 32,
    maxWidth: 300,
    lineHeight: 22,
  },
  uploadButton: {
    flexDirection: 'row',
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  uploadButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  tipsContainer: {
    backgroundColor: Colors.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: Colors.textLight,
    marginBottom: 6,
    lineHeight: 20,
  },
});