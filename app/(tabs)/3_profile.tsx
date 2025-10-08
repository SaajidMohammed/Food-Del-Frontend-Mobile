import { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  Linking,
  ActivityIndicator
} from 'react-native';
import axios from 'axios';
import colors from '@/constants/colors';
import { useTheme } from '@/hooks/useTheme';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { theme, toggle } = useTheme();
  const [darkMode, setDarkMode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const fetchProfile = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        Alert.alert('Unauthorized', 'Please login again.');
        router.replace('/login');
        return;
      }

      const res = await axios.get(
        'https://food-del-mobile-backend.onrender.com/api/user/profile',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      console.log('Profile data:', res.data);
      setUser(res.data);
    } catch (err: any) {
      console.error('Profile fetch error:', err);
      if (err.response?.status === 401) {
        Alert.alert('Unauthorized', 'Session expired. Please login again.');
        router.replace('/login');
      } else if (err.response?.status === 404) {
        Alert.alert('Not Found', 'User profile not found.');
      } else {
        Alert.alert('Error', 'Failed to load profile.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            const token = await AsyncStorage.getItem('token');
            await axios.post(
              'https://food-del-mobile-backend.onrender.com/api/auth/logout',
              {},
              {
                headers: { Authorization: `Bearer ${token}` }
              }
            );
            await AsyncStorage.removeItem('token');
            router.replace('/login');
          } catch (err) {
            console.error('Logout error:', err);
            Alert.alert('Error', 'Failed to logout');
          }
        }
      }
    ]);
  };

  const handleDeleteAccount = async () => {
    Alert.alert('Delete Account', 'This action is irreversible. Proceed?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            const token = await AsyncStorage.getItem('token');
            await axios.delete(
              'https://food-del-mobile-backend.onrender.com/api/user/delete',
              {
                headers: { Authorization: `Bearer ${token}` }
              }
            );
            await AsyncStorage.removeItem('token');
            Alert.alert('Account Deleted', 'Your account has been removed.');
            router.replace('/login');
          } catch (err) {
            console.error('Delete account error:', err);
            Alert.alert('Error', 'Failed to delete account');
          }
        }
      }
    ]);
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  useEffect(() => {
    setDarkMode(theme.scheme === 'dark');
  }, [theme.scheme]);

  if (loading) {
    return <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 40 }} />;
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={styles.title}>👤 Profile</Text>

      <View style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.label, { color: theme.colors.muted }]}>Name</Text>
        <Text style={[styles.value, { color: theme.colors.primary }]}>{user?.name || '—'}</Text>

        <Text style={[styles.label, { color: theme.colors.muted }]}>Email</Text>
        <Text style={[styles.value, { color: theme.colors.primary }]}>{user?.email}</Text>

        <Text style={[styles.label, { color: theme.colors.muted }]}>Role</Text>
        <Text style={[styles.value, { color: theme.colors.primary }]}>{user?.role}</Text>
      </View>

      <View style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.muted }]}>⚙️ Settings</Text>

        <View style={styles.settingRow}>
          <Text style={[styles.settingLabel, { color: theme.colors.muted }]}>Dark Mode</Text>
          <Switch
            value={darkMode}
            onValueChange={toggle}
            thumbColor={darkMode ? colors.primary : '#ccc'}
          />
        </View>

        <View style={styles.settingRow}>
          <Text style={[styles.settingLabel, { color: theme.colors.muted }]}>Notifications</Text>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            thumbColor={notificationsEnabled ? colors.primary : '#ccc'}
          />
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.muted }]}>🔐 Privacy</Text>
        <TouchableOpacity onPress={() => Linking.openURL('https://privacy.microsoft.com')}>
          <Text style={styles.link}>View Privacy Policy</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={handleLogout} style={[styles.logoutButton, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
        <Text style={styles.logoutText}>🚪 Logout</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={handleDeleteAccount} style={[styles.deleteButton, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
        <Text style={styles.deleteText}>🗑️ Delete Account</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#f9f9f9' },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 16, color: colors.primary },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.muted,
    marginTop: 8,
  },
  value: {
    fontSize: 16,
    color: colors.primary,
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: colors.muted,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  settingLabel: {
    fontSize: 16,
    color: colors.muted,
  },
  link: {
    fontSize: 16,
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  logoutButton: {
    backgroundColor: '#fff0f0',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.error,
    marginBottom: 12,
  },
  logoutText: {
    color: colors.error,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  deleteButton: {
    backgroundColor: '#ffecec',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ff4d4d',
    marginBottom: 40,
  },
  deleteText: {
    color: '#ff4d4d',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
