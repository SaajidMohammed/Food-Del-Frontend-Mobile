import { View, Text, Image, StyleSheet, TouchableOpacity, ImageSourcePropType } from 'react-native';
import colors from '@/constants/colors';
import { useTheme } from '@/hooks/useTheme';
import { formatCurrency } from '@/utils/formatcurrency';


type Props = {
  id: number;
  name: string;
  image: string;
  price: number;
  quantity?: number;
  onAdd: () => void;
  onRemove?: () => void;
  imageSource?: ImageSourcePropType;
};

export default function DishCard({ name, image, price, quantity, onAdd, onRemove, imageSource }: Props) {
  const { theme } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface }]}>
      <Image source={imageSource ?? { uri: image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={[styles.name, { color: theme.colors.text }]}>{name}</Text>
        <Text style={[styles.price, { color: theme.colors.muted }]}>{formatCurrency(price)}</Text>
        {quantity !== undefined && (
          <Text style={[styles.quantity, { color: theme.colors.muted }]}>Qty: {quantity}</Text>
        )}
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
          <TouchableOpacity onPress={onAdd} style={styles.button}>
            <Text style={styles.buttonText}>Add</Text>
          </TouchableOpacity>
          {onRemove && (
            <TouchableOpacity onPress={onRemove} style={[styles.button, { backgroundColor: colors.error }]}>
              <Text style={styles.buttonText}>Remove</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    marginBottom: 16,
    backgroundColor: colors.surface,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
  },
  image: {
    width: 100,
    height: 100,
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    color: colors.text,
  },
  price: {
    fontSize: 14,
    color: colors.muted,
  },
  quantity: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 4,
  },
  button: {
    marginTop: 8,
    backgroundColor: colors.primary,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
