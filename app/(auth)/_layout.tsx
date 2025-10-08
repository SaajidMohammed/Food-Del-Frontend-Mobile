import { Stack } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import colors from '@/constants/colors';

export default function AuthLayout() {
  return (
    <View style={styles.container}>
      {/* Auth screens */}
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: 80,
    paddingBottom: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.primary,
  },
  subtitle: {
    fontSize: 16,
    color: colors.muted,
    marginTop: 4,
  },
});
