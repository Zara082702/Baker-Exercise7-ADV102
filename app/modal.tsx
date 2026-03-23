import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import { auth } from '../firebaseConfig';
import useThemeStore from '../src/store/useThemeStore';

export default function ModalScreen() {
  const router = useRouter();
  const { colors, mode } = useThemeStore();
  const user = auth.currentUser;

  return (
    <ThemedView style={[styles.container, { backgroundColor: mode === 'light' ? '#fff' : '#121212' }]}>
      <ThemedText type="title" style={{ color: colors.text }}>
        Account Info
      </ThemedText>
      
      <ThemedText style={[styles.infoText, { color: colors.text }]}>
        {user ? `Logged in as: ${user.email}` : "No user logged in"}
      </ThemedText>

      <Link href="/" dismissTo style={styles.link}>
        <Text style={{ color: colors.primary, fontWeight: 'bold', fontSize: 16 }}>
          Go to home screen
        </Text>
      </Link>
      
      {/* Optional: Add a button to close the modal specifically */}
      <Pressable 
        onPress={() => router.back()} 
        style={[styles.closeBtn, { backgroundColor: colors.primary }]}
      >
        <Text style={styles.closeBtnText}>Close Modal</Text>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  infoText: {
    marginTop: 10,
    fontSize: 16,
    textAlign: 'center',
  },
  link: {
    marginTop: 20,
    paddingVertical: 15,
  },
  closeBtn: {
    marginTop: 20,
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 10,
  },
  closeBtnText: {
    color: '#fff',
    fontWeight: 'bold',
  }
});