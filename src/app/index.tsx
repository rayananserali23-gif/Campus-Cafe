
import { useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import MenuCard from '../components/MenuCard';

type MenuItem = {
  id: string;
  name: string;
  price: number;
  details?: string;
};

const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Chicken Burger',
    price: 250,
    details: 'Fresh chicken burger with cheese',
  },
  {
    id: '2',
    name: 'Pizza',
    price: 350,
    details: 'Delicious cheese pizza',
  },
  {
    id: '3',
    name: 'Club Sandwich',
    price: 200,
    details: 'Fresh and tasty sandwich',
  },
  {
    id: '4',
    name: 'French Fries',
    price: 120,
    details: 'Crispy golden fries',
  },
  {
    id: '5',
    name: 'Cold Coffee',
    price: 150,
    details: 'Chilled coffee',
  },
];

export default function HomeScreen() {
  const [itemCount, setItemCount] = useState<number>(0);
  const [total, setTotal] = useState<number>(0);

  const handleAddToOrder = (item: MenuItem) => {
    setItemCount(previous => previous + 1);
    setTotal(previous => previous + item.price);
  };

  const handleClear = () => {
    setItemCount(0);
    setTotal(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Cafe</Text>

      <Text style={styles.subtitle}>
        Fresh Food, Fresh Mood!
      </Text>

      <Text style={styles.menuCount}>
        {menuItems.length} items on the menu
      </Text>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddToOrder(item)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No items found
          </Text>
        }
        contentContainerStyle={styles.list}
      />

      <View style={styles.orderBox}>
        <Text style={styles.orderTitle}>Your Order</Text>

        <Text style={styles.orderText}>
          Items: {itemCount}
        </Text>

        <Text style={styles.orderText}>
          Total: Rs. {total}
        </Text>

        <Pressable
          style={styles.clearButton}
          onPress={handleClear}
        >
          <Text style={styles.buttonText}>
            Clear Order
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    padding: 20,
    paddingTop: 55,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e3a8a',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    color: '#64748b',
    marginTop: 5,
  },
  menuCount: {
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 15,
    color: '#555555',
  },
  list: {
    paddingBottom: 10,
  },
  empty: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 40,
    color: 'gray',
  },
  orderBox: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 12,
    marginTop: 10,
    marginBottom: 10,
    elevation: 3,
  },
  orderTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1e3a8a',
  },
  orderText: {
    fontSize: 17,
    marginBottom: 8,
    color: '#333333',
  },
  clearButton: {
    backgroundColor: '#dc2626',
    padding: 13,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
