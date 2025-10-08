import { View, Text, Image, StyleSheet, TouchableOpacity, ImageSourcePropType } from 'react-native';
import colors from '@/constants/colors';
import { useTheme } from '@/hooks/useTheme';

type Props = {
  id: number;
  name: string;
  image: string;
  rating: string;
  deliveryTime: string;
  onPress: () => void;
  imageSource?: ImageSourcePropType; // optional local image override
};

export default function RestaurantCard({ name, image, rating, deliveryTime, onPress, imageSource }: Props) {
  const { theme } = useTheme();
  return (
    <TouchableOpacity onPress={onPress} style={[styles.card, { backgroundColor: theme.colors.surface }]}>
      <Image source={imageSource ?? { uri: image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={[styles.name, { color: theme.colors.text }]}>{name}</Text>
        <Text style={[styles.meta, { color: theme.colors.muted }]}>⭐ {rating} · {deliveryTime}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.surface,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 160,
  },
  info: {
    padding: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
    color: colors.text,
  },
  meta: {
    fontSize: 14,
    color: colors.muted,
  },
});
