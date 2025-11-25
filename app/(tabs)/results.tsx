import EmptyState from '@/components/EmptyState';
import Colors from '@/constants/colors';
import { usePlantStore } from '@/store/plantStore';
import { analyzePlantImage } from '@/utils/plantAnalyzer';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ResultsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { scans, updateScan } = usePlantStore();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // Find the scan by ID
  const scan = scans.find(s => String(s.id) === String(id));
  
  useEffect(() => {
    // If scan exists and is in processing state, analyze it
    if (scan && scan.isProcessing && !scan.plantName) {
      analyzePlant();
    }
  }, [scan]);
  
  const analyzePlant = async () => {
    if (!scan) return;
    
    try {
      setIsAnalyzing(true);
      
      // Analyze the plant image
      const result = await analyzePlantImage(scan.imageUri);
      
      // Update the scan with the analysis results
      updateScan(scan.id, result);
    } catch (error) {
      console.error('Error analyzing plant:', error);
      updateScan(scan.id, { 
        isProcessing: false,
        error: 'Failed to analyze plant. Please try again.'
      });
    } finally {
      setIsAnalyzing(false);
    }
  };
  
  const handleRetry = () => {
    if (!scan) return;
    updateScan(scan.id, { isProcessing: true, error: undefined });
    analyzePlant();
  };
  
  const handleShare = async () => {
    if (!scan) return;
    
    if (Platform.OS === 'web') {
      alert('Sharing is not available on web');
      return;
    }
    
    try {
      // In a real app, we would implement sharing functionality here
      alert('Sharing functionality would be implemented here');
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleBackToHome = () => {
    // Navigate to the home tab
    router.push({ pathname: '/' });
  };
  
  // If no scan is found, show empty state
  if (!scan) {
    return (
      <EmptyState 
        title="Plant Not Found"
        message="The plant scan you're looking for doesn't exist."
      />
    );
  }
  
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image 
        source={{ uri: scan.imageUri }} 
        style={styles.image}
        contentFit="cover"
      />
      
      {isAnalyzing || scan.isProcessing ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Analyzing your plant...</Text>
          <Text style={styles.loadingSubtext}>This may take a moment</Text>
        </View>
      ) : scan.error ? (
        <View style={styles.errorContainer}>
          <View style={styles.iconContainer}>
            <Feather name="alert-circle" size={32} color={Colors.error} />
          </View>
          <Text style={styles.errorTitle}>Analysis Failed</Text>
          <Text style={styles.errorMessage}>{scan.error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.resultContainer}>
          <View style={styles.resultHeader}>
            <View style={styles.iconContainer}>
              <Feather name="check-circle" size={32} color={Colors.success} />
            </View>
            <View style={styles.plantInfo}>
              <Text style={styles.plantName}>{scan.plantName}</Text>
              <Text style={styles.condition}>{scan.condition}</Text>
            </View>
          </View>
          
          <View style={styles.adviceContainer}>
            <Text style={styles.adviceTitle}>Care Advice</Text>
            <Text style={styles.adviceText}>{scan.advice}</Text>
          </View>
          
          <View style={styles.actions}>
            <TouchableOpacity 
              style={[styles.actionButton, styles.primaryButton]} 
              onPress={handleBackToHome}
            >
              <Feather name="arrow-left" size={20} color="#fff" />
              <Text style={styles.primaryButtonText}>Back to Home</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.actionButton, styles.secondaryButton]} 
              onPress={handleShare}
            >
              <Feather name="share-2" size={20} color={Colors.primary} />
              <Text style={styles.secondaryButtonText}>Share Results</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingBottom: 40,
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: Colors.border,
  },
  loadingContainer: {
    padding: 24,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 16,
    marginBottom: 4,
  },
  loadingSubtext: {
    fontSize: 14,
    color: Colors.textLight,
  },
  errorContainer: {
    padding: 24,
    alignItems: 'center',
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.error,
    marginTop: 16,
    marginBottom: 8,
  },
  errorMessage: {
    fontSize: 16,
    color: Colors.textLight,
    textAlign: 'center',
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultContainer: {
    padding: 16,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  plantInfo: {
    flex: 1,
  },
  plantName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  condition: {
    fontSize: 16,
    color: Colors.textLight,
  },
  adviceContainer: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  adviceTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 12,
  },
  adviceText: {
    fontSize: 16,
    color: Colors.text,
    lineHeight: 24,
  },
  actions: {
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    gap: 8,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  secondaryButtonText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
});