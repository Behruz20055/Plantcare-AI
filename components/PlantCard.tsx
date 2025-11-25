import Colors from '@/constants/colors';
import { PlantScan } from '@/types/plant';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface PlantCardProps {
  scan: PlantScan;
}

export default function PlantCard({ scan }: PlantCardProps) {
  const router = useRouter();
  
  const handlePress = () => {
    router.push({ pathname: '/results', params: { id: scan.id } });
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <Image 
        source={{ uri: scan.imageUri }} 
        style={styles.image}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.content}>
        <Text style={styles.plantName} numberOfLines={1}>
          {scan.plantName || 'Unknown Plant'}
        </Text>
        <Text style={styles.condition} numberOfLines={1}>
          {scan.condition || 'Analysis in progress...'}
        </Text>
        <Text style={styles.date}>
          {formatDate(scan.timestamp)}
        </Text>
      </View>
      <Feather name="chevron-right" size={20} color={Colors.textLight} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 12,
    marginBottom: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
    backgroundColor: Colors.border,
  },
  content: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  plantName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  condition: {
    fontSize: 14,
    color: Colors.textLight,
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    color: Colors.textLight,
  },
});