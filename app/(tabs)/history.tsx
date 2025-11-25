import EmptyState from '@/components/EmptyState';
import PlantCard from '@/components/PlantCard';
import Colors from '@/constants/colors';
import { usePlantStore } from '@/store/plantStore';
import React, { useEffect } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';

export default function HistoryScreen() {
  const { scans, loading, loadScans } = usePlantStore();

  useEffect(() => {
    loadScans();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (scans.length === 0) {
    return (
      <EmptyState 
        title="No Plant Scans Yet"
        message="Take a photo or upload an image of a plant to get started."
      />
    );
  }

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      data={scans}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <PlantCard scan={item} />}
      ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
    />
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
});