import AnimatedSplashScreen from "@/components/AnimatedSplashScreen";
import Colors from "@/constants/colors";
import { useAuthStore } from '@/store/authStore';
import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  const { user, initialize, loading } = useAuthStore();
  const router = useRouter();
  const segments = useSegments();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    initialize();
    // Show splash screen for minimum 2 seconds
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading && !showSplash) {
      const currentRoute = '/' + segments.join('/');
      if (!user) {
        // User not logged in - show onboarding
        if (currentRoute !== '/onboarding' && currentRoute !== '/(auth)/login') {
          router.replace('/onboarding');
        }
      } else {
        // User is logged in - if on onboarding or login, go to home
        if (currentRoute === '/onboarding' || currentRoute === '/(auth)/login') {
          router.replace('/(tabs)');
        }
      }
    }
  }, [user, loading, showSplash, segments]);

  if (showSplash) {
    return <AnimatedSplashScreen />;
  }

  return (
    <Stack 
      screenOptions={{ 
        headerBackTitle: "Back",
        headerStyle: {
          backgroundColor: Colors.background,
        },
        headerTintColor: Colors.primary,
        headerShadowVisible: false,
        contentStyle: {
          backgroundColor: Colors.background,
        }
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="onboarding" options={{ headerShown: false }} />
      <Stack.Screen 
        name="modal" 
        options={{ 
          presentation: 'modal',
          title: 'About PlantCare AI'
        }} 
      />
    </Stack>
  );
}

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="dark" />
      <RootLayoutNav />
    </GestureHandlerRootView>
  );
}