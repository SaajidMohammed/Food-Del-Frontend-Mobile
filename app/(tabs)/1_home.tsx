import { useEffect, useState } from 'react';
import { ScrollView, Text, ActivityIndicator, View, StyleSheet } from 'react-native';
import axios from '@/utils/api';
import RestaurantCard from '@/components/RestaurantCard';
import colors from '@/constants/colors';
import { useTheme } from '@/hooks/useTheme';
import { useRouter } from 'expo-router';
// Helper to map known restaurant names to local images (robust to spacing/case)
const getLocalImage = (name?: string) => {
  const raw = (name || '').toLowerCase();
  const key = raw.replace(/\s+/g, ' ').trim();
  // Drop common image file extensions if they accidentally appear in the name
  const keyNoExt = key.replace(/\.(png|jpg|jpeg|webp)$/i, '');
  const nospace = keyNoExt.replace(/\s+/g, '');
  if (keyNoExt === 'burger vault' || nospace === 'burgervault') {
    return require('../../assets/images/Burger Vault.png');
  }
  if (keyNoExt === 'green bowl' || nospace === 'greenbowl') {
    return require('../../assets/images/Green Bowl.png');
  }
  if (keyNoExt === 'la pasta bella' || nospace === 'lapastabella') {
    return require('../../assets/images/La Pasta Bella.png');
  }
  if (
    keyNoExt === 'spice heaven' ||
    nospace === 'spiceheaven' ||
    keyNoExt === 'spice haven' ||
    nospace === 'spicehaven' ||
    (keyNoExt.includes('spice') && (keyNoExt.includes('heaven') || keyNoExt.includes('haven')))
  ) {
    return require('../../assets/images/Spice Heaven.png');
  }
  if (keyNoExt === 'sushi zen' || nospace === 'sushizen') {
    return require('../../assets/images/Sushi Zen.png');
  }
  return undefined;
};

type Restaurant = {
  id: number;
  name: string;
  image: string;
  rating: number | null;
  delivery_time: number;
};

export default function HomeScreen() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { theme } = useTheme();

  useEffect(() => {
    axios.get('/restaurants')
      .then(res => setRestaurants(res.data))
      .catch(err => console.error('Failed to fetch restaurants:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (restaurants.length === 0) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
        <Text style={[styles.emptyText, { color: theme.colors.muted }]}>No restaurants available right now 🍽️</Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.heading, { color: theme.colors.text }]}>Nearby Restaurants</Text>
      {restaurants.map((r) => {
        const safeRating = typeof r.rating === 'number' ? r.rating.toFixed(1) : 'N/A';
        const localImage = getLocalImage(r.name);
        return (
          <RestaurantCard
            key={r.id}
            id={r.id}
            name={r.name}
            image={r.image}
            imageSource={localImage}
            rating={safeRating}
            deliveryTime={`${r.delivery_time} min`}
            onPress={() => router.push(`/restaurant/${r.id}`)}
          />
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 16,
    color: colors.text,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 16,
    color: colors.muted,
    textAlign: 'center',
  },
});
