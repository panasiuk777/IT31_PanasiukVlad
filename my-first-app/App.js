
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  Alert,
  Platform,
} from 'react-native';

export default function App() {

  const showMessage = (title, message) => {
    if (Platform.OS === 'web') {
      window.alert(title + '\n\n' + message);
    } else {
      Alert.alert(title, message);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Мій перший мобільний застосунок
      </Text>

      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600',
        }}
        style={styles.image}
      />

      <Text style={styles.name}>
        Влад Панасюк
      </Text>

      <Text style={styles.group}>
        Група: IT31
      </Text>

      <Text style={styles.description}>
        Це мій перший мобільний застосунок,
        створений за допомогою React Native та Expo.
        Він демонструє основні можливості
        мобільної розробки.
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => showMessage(
          'Вітаю!',
          'Ви створили свій перший застосунок!'
        )}
      >
        <Text style={styles.buttonText}>
          Привітатися
        </Text>
      </Pressable>

      <Pressable
        style={styles.secondButton}
        onPress={() => showMessage(
          'Про застосунок',
          'Цей проєкт створений у межах практичної роботи №1 з React Native та Expo.'
        )}
      >
        <Text style={styles.buttonText}>
          Про застосунок
        </Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#172554',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 25,
  },

  image: {
    width: 180,
    height: 140,
    borderRadius: 18,
    marginBottom: 22,
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#38bdf8',
    marginBottom: 8,
  },

  group: {
    fontSize: 19,
    color: '#facc15',
    marginBottom: 15,
  },

  description: {
    fontSize: 16,
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 24,
  },

  button: {
    backgroundColor: '#0284c7',
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 12,
    marginBottom: 12,
    width: 220,
    alignItems: 'center',
  },

  secondButton: {
    backgroundColor: '#7c3aed',
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 12,
    width: 220,
    alignItems: 'center',
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
