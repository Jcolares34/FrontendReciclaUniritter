import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function OpcoesScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Escolha uma opção</Text>

      <Pressable style={styles.button} onPress={() => router.replace('/mapa')}>
        <Text style={styles.buttonText}>Estudante</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={() => router.replace('/mapa')}>
        <Text style={styles.buttonText}>Corporação</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={() => router.replace('/mapa')}>
        <Text style={styles.buttonText}>Funcionários</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 16,
  },
  title: {
    color: '#F5F5F5',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  button: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: '#1A1A1A',
    borderColor: '#333333',
    borderWidth: 1,
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
  },
});