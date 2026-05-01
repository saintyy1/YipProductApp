import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { removeProduct, resetLimitAlert } from '../store/productSlice';
import { theme } from '../theme/theme';
import { ProductCard } from '../components/ProductCard';
import { CustomButton } from '../components/CustomButton';
import { Plus, Package } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';

type RootStackParamList = {
  Home: undefined;
  AddProduct: undefined;
};

type NavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

export const HomeScreen = () => {
  const { items, limitReached } = useSelector((state: RootState) => state.products);
  const dispatch = useDispatch();
  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    if (limitReached) {
      Alert.alert(
        'Limit Reached',
        'You have uploaded the maximum of 5 products.',
        [{ text: 'OK', onPress: () => dispatch(resetLimitAlert()) }]
      );
    }
  }, [limitReached]);

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Package size={64} color={theme.colors.border} />
      <Text style={styles.emptyText}>No products uploaded yet</Text>
      <CustomButton
        title="Start Adding"
        onPress={() => navigation.navigate('AddProduct')}
        variant="outline"
        style={styles.emptyButton}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome back,</Text>
          <Text style={styles.title}>Your Inventory</Text>
        </View>
        <Text style={styles.count}>{items.length}/5</Text>
      </View>

      <FlatList
        data={items}
        renderItem={({ item }) => (
          <ProductCard product={item} onDelete={(id) => dispatch(removeProduct(id))} />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={renderEmpty}
      />

      {items.length > 0 && items.length < 5 && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => navigation.navigate('AddProduct')}
        >
          <Plus size={24} color={theme.colors.secondary} />
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
  },
  greeting: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontSize: 14,
  },
  title: {
    ...theme.typography.h1,
    color: theme.colors.text,
    marginTop: 4,
  },
  count: {
    ...theme.typography.h2,
    color: theme.colors.primary,
    backgroundColor: theme.colors.glass,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    overflow: 'hidden',
  },
  list: {
    padding: theme.spacing.lg,
    paddingBottom: 100,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
    gap: theme.spacing.md,
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  emptyButton: {
    marginTop: theme.spacing.md,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
});
