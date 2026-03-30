import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  return (
    <Pressable style={styles.container} onPress={() => router.push('/opcoes' as never)}>
      <View style={styles.centerContent}>
        <Image
          source={require('@/assets/images/lixeira.png')}
          style={styles.image}
          contentFit="contain"
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 220,
    height: 220,
  },
});