import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import colors from '@/constants/colors';
import { useTheme } from '@/hooks/useTheme';

type TabItemProps = {
  label: string;
  icon: React.ReactNode;
  index: number;
  activeIndex: number;
  onPress: () => void;
};

export default function AnimatedTabItem({
  label,
  icon,
  index,
  activeIndex,
  onPress,
}: TabItemProps) {
  const { theme } = useTheme();
  const isActive = index === activeIndex;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: withTiming(isActive ? 1.1 : 1, { duration: 200 }) }],
    opacity: withTiming(isActive ? 1 : 0.6, { duration: 200 }),
    backgroundColor: withTiming(isActive ? colors.primary : 'transparent', {
      duration: 200,
    }),
  }));

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.wrapper}>
      <Animated.View style={[styles.tab, { backgroundColor: theme.colors.surface }, animatedStyle]}>
        <View style={styles.icon}>{icon}</View>
        {isActive && <Text style={styles.label}>{label}</Text>}
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    elevation: 4,
  },
  icon: {
    marginRight: 6,
  },
  label: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});
