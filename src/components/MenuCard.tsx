
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type MenuCardProps = {
  name: string;
  price: number;
  details?: string;
  onPress: () => void;
};

export default function MenuCard({
  name,
  price,
  details,
  onPress,
}: MenuCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.card}
    >
      <View>
        <Text style={styles.name}>
          {name}
        </Text>

        <Text style={styles.price}>
          Rs. {price}
        </Text>

        <Text style={styles.details}>
          {details || 'No details yet'}
        </Text>

        <Text style={styles.tapText}>
          Tap to add to order
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  name: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  price: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#16a34a',
    marginTop: 6,
  },
  details: {
    fontSize: 14,
    color: '#666666',
    marginTop: 6,
  },
  tapText: {
    fontSize: 12,
    color: '#2563eb',
    marginTop: 8,
  },
});
