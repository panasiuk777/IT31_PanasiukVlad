
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
  Image,
  ScrollView,
  useWindowDimensions,
  useColorScheme,
} from 'react-native';

// Лічильник
function Counter({ isDark }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Значення лічильника:', count);
  }, [count]);

  return (
    <View style={[
      styles.counterContainer,
      isDark && styles.darkCard,
    ]}>
      <Text style={[
        styles.counter,
        count === 0 && styles.zero,
        count > 0 && count <= 10 && styles.positive,
        count > 10 && styles.warning,
      ]}>
        {count}
      </Text>

      <View style={styles.buttons}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => setCount(prev => prev + 1)}
        >
          <Text style={styles.buttonText}>+</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => setCount(prev => Math.max(0, prev - 1))}
        >
          <Text style={styles.buttonText}>−</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.resetButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => setCount(0)}
        >
          <Text style={styles.buttonText}>Скинути</Text>
        </Pressable>
      </View>
    </View>
  );
}

// Картка товару
function ProductCard({ title, price, image, isDark, isWide }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <Pressable
      style={[
        styles.productCard,
        isDark && styles.darkCard,
        { width: isWide ? '48%' : '100%' },
      ]}
      onLongPress={() =>
        Alert.alert(
          title,
          `Назва товару: ${title}\nЦіна: ${price} грн`
        )
      }
    >
      <Image
        source={{ uri: image }}
        style={styles.productImage}
      />

      <Text style={[
        styles.productTitle,
        isDark && styles.darkText,
      ]}>
        {title}
      </Text>

      <Text style={styles.productPrice}>
        {price} грн
      </Text>

      <Pressable
        style={({ pressed }) => [
          styles.favoriteButton,
          isFavorite && styles.favoriteActive,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => setIsFavorite(prev => !prev)}
      >
        <Text style={styles.buttonText}>
          {isFavorite ? '♥ В обраному' : '♡ В обране'}
        </Text>
      </Pressable>
    </Pressable>
  );
}

// Таймер
function Timer({ isDark }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <View style={[
      styles.timerContainer,
      isDark && styles.darkCard,
    ]}>
      <Text style={[
        styles.timerTitle,
        isDark && styles.darkText,
      ]}>
        Таймер
      </Text>

      <Text style={styles.timerValue}>
        {seconds} секунд
      </Text>

      <Pressable
        style={({ pressed }) => [
          styles.resetButton,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => setSeconds(0)}
      >
        <Text style={styles.buttonText}>
          Скинути таймер
        </Text>
      </Pressable>
    </View>
  );
}

// Головний компонент
export default function App() {
  const { width } = useWindowDimensions();
  const scheme = useColorScheme();

  const isDark = scheme === 'dark';
  const isWideScreen = width >= 600;

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        isDark && styles.darkBackground,
      ]}
    >
      <Text style={[
        styles.title,
        isDark && styles.darkText,
      ]}>
        Мій застосунок
      </Text>

      <Text style={[
        styles.sectionTitle,
        isDark && styles.darkText,
      ]}>
        Лічильник
      </Text>

      <Counter isDark={isDark} />

      <Timer isDark={isDark} />

      <Text style={[
        styles.sectionTitle,
        isDark && styles.darkText,
      ]}>
        Наші товари
      </Text>

      <View style={styles.products}>
        <ProductCard
          title="Навушники"
          price={1500}
          image="https://images.unsplash.com/photo-1505740420928-5e560c06d30a?w=400"
          isDark={isDark}
          isWide={isWideScreen}
        />

        <ProductCard
          title="Смартгодинник"
          price={2300}
          image="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
          isDark={isDark}
          isWide={isWideScreen}
        />

        <ProductCard
          title="Колонка"
          price={950}
          image="https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400"
          isDark={isDark}
          isWide={isWideScreen}
        />
      </View>
    </ScrollView>
  );
}

// Стилі
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f2f4f8',
    alignItems: 'center',
    padding: 20,
    gap: 15,
  },
  darkBackground: {
    backgroundColor: '#171923',
  },
  darkCard: {
    backgroundColor: '#292e3b',
    borderColor: '#454b5b',
  },
  darkText: {
    color: '#ffffff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 35,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10,
  },
  counterContainer: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    width: '100%',
  },
  counter: {
    fontSize: 60,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  zero: {
    color: 'gray',
  },
  positive: {
    color: 'green',
  },
  warning: {
    color: 'red',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  button: {
    backgroundColor: '#2878d0',
    padding: 15,
    borderRadius: 10,
    minWidth: 50,
    alignItems: 'center',
  },
  resetButton: {
    backgroundColor: '#555',
    padding: 15,
    borderRadius: 10,
  },
  buttonPressed: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  timerContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    width: '100%',
    alignItems: 'center',
  },
  timerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  timerValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2878d0',
    margin: 15,
  },
  products: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'stretch',
    gap: 12,
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  productImage: {
    width: '100%',
    height: 140,
    borderRadius: 10,
    marginBottom: 10,
  },
  productTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#222',
  },
  productPrice: {
    fontSize: 17,
    color: '#2878d0',
    margin: 8,
  },
  favoriteButton: {
    backgroundColor: '#777',
    padding: 12,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  favoriteActive: {
    backgroundColor: '#e53935',
  },
});
