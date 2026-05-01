import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { theme } from '../theme/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Package, Plus, ChevronRight, LayoutGrid } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  Main: undefined;
  Products: undefined;
  AddProduct: undefined;
};

export const DashboardScreen = () => {
  const { items } = useSelector((state: RootState) => state.products);
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const count = items.length;
  const limit = 5;
  const isAtLimit = count >= limit;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.headerTitleRow}>
            <Image 
              source={require('../../assets/app-logo.jpg')} 
              style={styles.logo} 
            />
            <Text style={styles.title}>Overview</Text>
          </View>
        </View>

        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <View style={styles.iconCircle}>
              <Package size={24} color={theme.colors.primary} />
            </View>
            <View>
              <Text style={styles.summaryTitle}>Inventory Usage</Text>
            </View>
          </View>

          <View style={styles.progressContainer}>
            <View style={styles.progressBarBackground}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${(count / limit) * 100}%` }
                ]}
              />
            </View>
            <Text style={styles.progressText}>{count} of {limit} slots used</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <TouchableOpacity
          style={styles.actionItem}
          onPress={() => navigation.navigate('AddProduct')}
          disabled={isAtLimit}
        >
          <View style={styles.actionIconContainer}>
            <Plus size={20} color={isAtLimit ? theme.colors.textSecondary : theme.colors.primary} />
          </View>
          <Text style={[styles.actionText, isAtLimit && { color: theme.colors.textSecondary }]}>
            {isAtLimit ? 'Limit Reached' : 'Add New Product'}
          </Text>
          <ChevronRight size={20} color={theme.colors.border} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionItem}
          onPress={() => navigation.navigate('Products' as any)}
        >
          <View style={[styles.actionIconContainer, { backgroundColor: 'rgba(255, 255, 255, 0.05)' }]}>
            <LayoutGrid size={20} color={theme.colors.textSecondary} />
          </View>
          <Text style={styles.actionText}>View Inventory</Text>
          <ChevronRight size={20} color={theme.colors.border} />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    marginTop: 20,
    marginBottom: 24,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 10,
  },
  title: {
    ...theme.typography.h1,
    color: theme.colors.text,
    fontSize: 28,
  },
  summaryCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(227, 30, 36, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryTitle: {
    ...theme.typography.h2,
    color: theme.colors.text,
    fontSize: 18,
  },
  progressContainer: {
    gap: 12,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
  },
  progressText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    fontSize: 14,
  },
  sectionTitle: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 16,
    fontWeight: '700',
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  actionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(227, 30, 36, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  actionText: {
    flex: 1,
    ...theme.typography.body,
    color: theme.colors.text,
    fontWeight: '600',
  },
  infoBox: {
    marginTop: 20,
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 12,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  infoText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});
