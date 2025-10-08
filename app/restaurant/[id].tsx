import { useLocalSearchParams, router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ScrollView,
  Text,
  View,
  Image,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import colors from '@/constants/colors';
import DishCard from '@/components/DishCard';
import { useTheme } from '@/hooks/useTheme';

const BASE_URL = 'https://food-del-mobile-backend.onrender.com/api';

export default function RestaurantDetailScreen() {
  const { id } = useLocalSearchParams();
  const restaurantId = typeof id === 'string' && id.trim() !== '' ? id : null;
  const { theme } = useTheme();

  console.log('Resolved restaurantId:', restaurantId);

  const [restaurant, setRestaurant] = useState<any>(null);
  const [dishes, setDishes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Helper to map known restaurant names to local images (robust to spacing/case and file extensions)
  const getLocalImage = (name?: string) => {
    const raw = (name || '').toLowerCase();
    const key = raw.replace(/\s+/g, ' ').trim();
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

  useEffect(() => {
    if (!restaurantId) {
      console.warn('Invalid restaurant ID:', id);
      setLoading(false);
      return;
    }

    const restaurantURL = `${BASE_URL}/restaurants/${restaurantId}`;
    const dishesURL = `${BASE_URL}/restaurants/${restaurantId}/dishes`;

    console.log('Calling:', restaurantURL);
    console.log('Calling:', dishesURL);

    Promise.all([
      axios.get(restaurantURL),
      axios.get(dishesURL)
    ])
      .then(([restaurantRes, dishesRes]) => {
        console.log('Restaurant response:', restaurantRes.data);
        console.log('Dishes response:', dishesRes.data);
        setRestaurant(restaurantRes.data);
        setDishes(dishesRes.data);
      })
      .catch(err => {
        console.error('Restaurant fetch error:', err);
        setRestaurant(null);
      })
      .finally(() => setLoading(false));
  }, [restaurantId]);

  const handleAddToCart = async (dishId: number) => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        console.warn('No token found. User might not be logged in.');
        return;
      }

      await axios.post(`${BASE_URL}/cart`, {
        dishId,
        quantity: 1,
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      console.log(`Dish ${dishId} added to cart`);
    } catch (err) {
      console.error('Add to cart error:', err);
    }
  };

  // Map dish names to local images
  const getDishImage = (name?: string) => {
    const raw = (name || '').toLowerCase();
    const key = raw.replace(/\s+/g, ' ').trim();
    const keyNoExt = key.replace(/\.(png|jpg|jpeg|webp)$/i, '');
    const nospace = keyNoExt.replace(/\s+/g, '');
    if (keyNoExt === 'quinoa salad' || nospace === 'quinoasalad') {
      return require('../../assets/images/Quinoa Salad.png');
    }
    if (keyNoExt === 'vegan burrito' || nospace === 'veganburrito') {
      return require('../../assets/images/Vegan Burrito.png');
    }
    if (keyNoExt === 'paneer tikka masala' || nospace === 'paneertikkamasala') {
      return require('../../assets/images/Paneer Tikka Masala.png');
    }
    if (keyNoExt === 'butter naan' || nospace === 'butternaan') {
      return require('../../assets/images/Butter Naan.png');
    }
    if (keyNoExt === 'pasta carbonara' || nospace === 'pastacarbonara') {
      return require('../../assets/images/Pasta Carbonara.png');
    }
    if (keyNoExt === 'spaghetti carbonara' || nospace === 'spaghetticarbonara') {
      return require('../../assets/images/Pasta Carbonara.png');
    }
    if (keyNoExt === 'garlic bread' || nospace === 'garlicbread') {
      return require('../../assets/images/Garlic Bread.png');
    }
    if (keyNoExt === 'vault classic burger' || nospace === 'vaultclassicburger') {
      return require('../../assets/images/Vault Classic Burger.png');
    }
    if (keyNoExt === 'loaded fries' || nospace === 'loadedfries') {
      return require('../../assets/images/Loaded Fries.png');
    }
    if (keyNoExt === 'salmon nigiri' || nospace === 'salmonnigiri') {
      return require('../../assets/images/Salmon Nigiri.png');
    }
    if (keyNoExt === 'miso soup' || nospace === 'misosoup') {
      return require('../../assets/images/Miso Soup.png');
    }
    return undefined;
  };

  if (loading) {
    return <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 40 }} />;
  }

  if (!restaurant) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
        <Text style={styles.errorText}>Restaurant not found or unavailable</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: theme.colors.background }}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
        <Text style={[styles.backText, { color: theme.colors.text }]}>Back to Home</Text>
      </TouchableOpacity>

      <Image source={getLocalImage(restaurant.name) ?? { uri: restaurant.banner || restaurant.image }} style={styles.banner} />
      <View style={styles.info}>
        <Text style={[styles.name, { color: theme.colors.text }]}>{restaurant.name}</Text>
        <Text style={[styles.meta, { color: theme.colors.muted }]}>
          ⭐ {typeof restaurant.rating === 'number' ? restaurant.rating.toFixed(1) : 'N/A'} · {restaurant.delivery_time || '—'} min
        </Text>
        <Text style={[styles.description, { color: theme.colors.text }]}>{restaurant.description || 'No description available.'}</Text>
      </View>

      <View style={styles.menu}>
        <Text style={[styles.menuTitle, { color: theme.colors.text }]}>Menu</Text>
        {dishes.length > 0 ? (
          dishes.map((dish) => (
            <DishCard
              key={dish.id}
              id={dish.id}
              name={dish.name}
              image={dish.image}
              imageSource={getDishImage(dish.name)}
              price={dish.price}
              onAdd={() => handleAddToCart(dish.id)}
            />
          ))
        ) : (
          <Text style={[styles.emptyMenu, { color: theme.colors.muted }]}>No dishes available for this restaurant 🍽️</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  banner: { width: '100%', height: 200 },
  info: { padding: 16 },
  name: { fontSize: 24, fontWeight: '700', marginBottom: 4 },
  meta: { fontSize: 14, color: colors.muted, marginBottom: 8 },
  description: { fontSize: 15 },
  menu: { padding: 16 },
  menuTitle: { fontSize: 20, fontWeight: '600', marginBottom: 12 },
  emptyMenu: { fontSize: 16, color: colors.muted, textAlign: 'center', marginTop: 12 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  errorText: { fontSize: 16, color: colors.error, textAlign: 'center' },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  backText: {
    fontSize: 16,
    color: colors.primary,
    marginLeft: 8,
    fontWeight: '500',
  },
});
