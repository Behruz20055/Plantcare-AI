import Colors from '@/constants/colors';
import { useAuthStore } from '@/store/authStore';
import { usePlantStore } from '@/store/plantStore';
import { Feather } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SettingsScreen() {
  const router = useRouter();
  const { scans, clearScans } = usePlantStore();
  const { signOut, user } = useAuthStore();
  
  const clearHistory = () => {
    Alert.alert(
      "Clear History",
      "Are you sure you want to delete all your plant scans? This action cannot be undone.",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        { 
          text: "Clear", 
          onPress: async () => {
            await clearScans();
            Alert.alert("History Cleared", "All plant scans have been deleted.");
          },
          style: "destructive"
        }
      ]
    );
  };

  const handleSignOut = () => {
    Alert.alert(
      "Sign Out",
      "Are you sure you want to sign out?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        { 
          text: "Sign Out", 
          onPress: async () => {
            await signOut();
            router.replace({ pathname: '/(auth)/login' });
          },
          style: "destructive"
        }
      ]
    );
  };
  
  const handlePrivacyPolicy = () => {
    Linking.openURL('https://plantcare-ai-app.vercel.app/');
  };

  const handleHelpFAQ = () => {
    Linking.openURL('https://plantcare-ai-app.vercel.app/');
  };

  const handleShareApp = async () => {
    try {
      await Share.share({
        message: 'Check out PlantCare AI! https://your-app-link.com',
      });
    } catch (error) {
      console.error('Error sharing app:', error);
    }
  };

  const handleRateApp = () => {
    // Use your actual app store link
    Linking.openURL('https://play.google.com/store/apps/details?id=your.app.id');
  };
  
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.userSection}>
        <Text style={styles.userEmail}>{user?.email}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App Settings</Text>
        
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Support</Text>
        
        <TouchableOpacity style={styles.settingItem} onPress={handleHelpFAQ}>
          <View style={styles.settingInfo}>
            <Feather name="help-circle" size={20} color={Colors.text} />
            <Text style={styles.settingText}>Help & FAQ</Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.settingItem} onPress={handleShareApp}>
          <View style={styles.settingInfo}>
            <Feather name="share-2" size={20} color={Colors.text} />
            <Text style={styles.settingText}>Share App</Text>
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.settingItem} onPress={handleRateApp}>
          <View style={styles.settingInfo}>
            <Feather name="star" size={20} color={Colors.text} />
            <Text style={styles.settingText}>Rate App</Text>
          </View>
        </TouchableOpacity>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data</Text>
        
        <TouchableOpacity 
          style={[styles.settingItem, styles.dangerItem]} 
          onPress={clearHistory}
          disabled={scans.length === 0}
        >
          <View style={styles.settingInfo}>
            <Feather name="trash-2" size={20} color={scans.length === 0 ? Colors.disabled : Colors.error} />
            <Text 
              style={[
                styles.settingText, 
                { color: scans.length === 0 ? Colors.disabled : Colors.error }
              ]}
            >
              Clear Scan History
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <TouchableOpacity 
          style={[styles.settingItem, styles.dangerItem]} 
          onPress={handleSignOut}
        >
          <View style={styles.settingInfo}>
            <Feather name="log-out" size={20} color={Colors.error} />
            <Text style={[styles.settingText, { color: Colors.error }]}>
              Sign Out
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.version}>PlantCare AI v1.0.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  userSection: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  userEmail: {
    fontSize: 16,
    color: Colors.text,
    fontWeight: '500',
  },
  section: {
    marginBottom: 24,
    backgroundColor: Colors.card,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    padding: 16,
    paddingBottom: 8,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingText: {
    fontSize: 16,
    color: Colors.text,
  },
  dangerItem: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  footer: {
    alignItems: 'center',
    marginTop: 24,
  },
  version: {
    fontSize: 14,
    color: Colors.textLight,
  },
});