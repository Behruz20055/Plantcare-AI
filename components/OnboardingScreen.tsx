import Colors from '@/constants/colors';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Animated, Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

interface OnboardingStep {
  id: number;
  image: any;
  title: string;
  description: string;
  icon?: string;
}

const onboardingSteps: OnboardingStep[] = [
  {
    id: 1,
    image: require('../assets/images/onboarding-1.webp'), // Using your app icon as placeholder
    title: "Scan Any Plant",
    description: "Point your camera at any plant and instantly discover what it is. Our AI recognizes thousands of plants with incredible accuracy.",
    icon: "camera"
  },
  {
    id: 2,
    image: require('../assets/images/onboarding-2.jpeg'),
    title: "Get Care Advice",
    description: "Receive personalized care instructions, watering schedules, and tips to keep your plants healthy and thriving.",
    icon: "heart"
  },
  {
    id: 3,
    image: require('../assets/images/onboarding-3.jpg'),
    title: "Track Your Garden",
    description: "Keep a history of all your plant scans and monitor their health progress over time.",
    icon: "bar-chart"
  }
];

export default function OnboardingScreen() {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();
  const slideAnim = useRef(new Animated.Value(0)).current;

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      // Animate slide to next step
      Animated.timing(slideAnim, {
        toValue: -width,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setCurrentStep(currentStep + 1);
        slideAnim.setValue(0);
      });
    } else {
      // Navigate to login
      router.replace('/(auth)/login');
    }
  };

  const handleSkip = () => {
    // Navigate to login
    router.replace('/(auth)/login');
  };

  const currentStepData = onboardingSteps[currentStep];

  return (
    <View style={styles.container}>
      {/* Skip Button */}
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Central Image Card */}
      <Animated.View 
        style={[
          styles.imageContainer,
          {
            transform: [{ translateX: slideAnim }]
          }
        ]}
      >
        <Image source={currentStepData.image} style={styles.image} resizeMode="cover" />
        {currentStepData.icon && (
          <View style={styles.iconOverlay}>
            <Feather name={currentStepData.icon as any} size={20} color="#fff" />
          </View>
        )}
      </Animated.View>

      {/* Content */}
      <Animated.View 
        style={[
          styles.content,
          {
            transform: [{ translateX: slideAnim }]
          }
        ]}
      >
        <Text style={styles.title}>{currentStepData.title}</Text>
        <Text style={styles.description}>{currentStepData.description}</Text>
      </Animated.View>

      {/* Pagination Dots */}
      <View style={styles.pagination}>
        {onboardingSteps.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === currentStep ? styles.activeDot : styles.inactiveDot
            ]}
          />
        ))}
      </View>

      {/* Next Button */}
      <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
        <Text style={styles.nextButtonText}>
          {currentStep === onboardingSteps.length - 1 ? 'Get Started' : 'Next'}
        </Text>
        <Feather name="arrow-right" size={20} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  skipButton: {
    alignSelf: 'flex-end',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  skipText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '500',
  },
  imageContainer: {
    marginTop: 40,
    marginBottom: 40,
    alignItems: 'center',
  },
  image: {
    width: width - 80,
    height: width - 80,
    borderRadius: 20,
    backgroundColor: Colors.card,
  },
  iconOverlay: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    textAlign: 'left',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: Colors.primary,
    width: 24,
    borderRadius: 4,
  },
  inactiveDot: {
    backgroundColor: '#E0E0E0',
  },
  nextButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});