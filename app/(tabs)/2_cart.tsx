import { useEffect, useState } from 'react';
import {
  ScrollView,
  Text,
  View,
  ActivityIndicator,
  Alert,
  StyleSheet,
  TouchableOpacity,
  Image
} from 'react-native';
import axios from '@/utils/api';
import DishCard from '@/components/DishCard';
import colors from '@/constants/colors';
import { useTheme } from '@/hooks/useTheme';
import { formatCurrency } from '@/utils/formatcurrency';
import { router } from 'expo-router';

export default function CartScreen() {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { theme } = useTheme();

  // Map dish names to local images for cart items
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
    if (keyNoExt === 'pasta carbonara' || nospace === 'pastacarbonara' || keyNoExt === 'spaghetti carbonara' || nospace === 'spaghetticarbonara') {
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

  const fetchCart = () => {
    setLoading(true);
    axios.get('/cart')
      .then(res => setCartItems(res.data))
      .catch(err => {
        console.error('Cart fetch error:', err);
        Alert.alert('Error', 'Failed to load cart');
      })
      .finally(() => setLoading(false));
  };

  const handleAdd = (dishId: number) => {
    axios.post('/cart', { dishId, quantity: 1 })
      .then(() => fetchCart())
      .catch(err => {
        console.error('Add to cart error:', err);
        Alert.alert('Error', 'Could not add item');
      });
  };

  const handleRemove = (dishId: number) => {
    axios.delete(`/cart/${dishId}`)
      .then(() => fetchCart())
      .catch(err => {
        console.error('Remove from cart error:', err);
        Alert.alert('Error', 'Could not remove item');
      });
  };

  const handleClearCart = () => {
    Alert.alert('Clear Cart', 'Are you sure you want to remove all items?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear All',
        style: 'destructive',
        onPress: () => {
          // Backend doesn't expose DELETE /cart for clearing all; remove each item
          Promise.all(
            cartItems.map((item) => axios.delete(`/cart/${item.id}`))
          )
          .then(() => fetchCart())
          .catch(err => {
            console.error('Clear cart error:', err);
            Alert.alert('Error', 'Could not clear cart');
          });
        }
      }
    ]);
  };

  const handleCheckout = () => {
    router.push('/checkout');
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (loading) {
    return <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 40 }} />;
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>🛒 Your Cart</Text>

      {cartItems.length > 0 ? (
        <>
          <View style={styles.cardList}>
            {cartItems.map((item) => (
              <DishCard
                key={item.id}
                id={item.id}
                name={item.name}
                image={item.image}
                imageSource={getDishImage(item.name)}
                price={item.price}
                quantity={item.quantity}
                onAdd={() => handleAdd(item.id)}
                onRemove={() => handleRemove(item.id)}
              />
            ))}
          </View>

          <View style={[styles.summary, { backgroundColor: theme.colors.surface }]}>
            <View style={styles.totalRow}>
              <Text style={[styles.totalLabel, { color: theme.colors.muted }]}>Total Amount</Text>
              <Text style={[styles.totalValue, { color: theme.colors.primary }]}>{formatCurrency(total)}</Text>
            </View>

            <TouchableOpacity onPress={handleCheckout} style={styles.checkoutButton}>
              <Text style={styles.checkoutText}>Proceed to Checkout</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleClearCart} style={[styles.clearButton, { backgroundColor: theme.colors.surface, borderColor: colors.error }]}>
              <Text style={[styles.clearText, { color: colors.error }]}>🗑️ Remove All Items</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: theme.colors.muted }]}>Your cart is empty</Text>
          <Text style={[styles.emptySub, { color: theme.colors.muted }]}>Start adding delicious dishes 🍽️</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#f9f9f9' },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 16, color: colors.primary },
  cardList: { gap: 12 },
  summary: {
    marginTop: 24,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.muted,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
  },
  checkoutButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  checkoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  clearButton: {
    backgroundColor: '#fff0f0',
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.error,
  },
  clearText: {
    color: colors.error,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  emptyContainer: {
    marginTop: 60,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.muted,
    marginBottom: 8,
  },
  emptySub: {
    fontSize: 16,
    color: colors.muted,
  },
});
