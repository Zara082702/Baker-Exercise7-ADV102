import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Alert, Button, ImageBackground, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import useThemeStore from '../src/store/useThemeStore';


import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { GoogleAuthProvider, signInWithCredential, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig';


WebBrowser.maybeCompleteAuthSession();

const bgImage = require('../assets/images/bg.jpg');

export default function LoginScreen() {
  const router = useRouter();
  const { colors, mode, toggleTheme } = useThemeStore();

  
  const [request, response, promptAsync] = Google.useAuthRequest({
 
    iosClientId: 'YOUR_IOS_CLIENT_ID.apps.googleusercontent.com',
    androidClientId: 'YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com',
    webClientId: '155457376121-lemm8gc8vro14etefbbo1c06jqh6vidk.apps.googleusercontent.com',
    prompt: 'select_account',
  });

  useEffect(() => {
    if (response?.type === 'success') {
      const { id_token } = response.params;
      const credential = GoogleAuthProvider.credential(id_token);
      signInWithCredential(auth, credential)
        .then(() => {
          router.replace('/home');
        })
        .catch((error) => {
          Alert.alert("Google Sign-In Error", error.message);
        });
    }
  }, [response]);

  const { control, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { email: '', password: '' }
  });

 
  const onSubmit = async (data: any) => {
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      console.log('Login Success:', data.email);
      router.replace('/home'); 
    } catch (error: any) {
      Alert.alert("Login Failed", error.message);
    }
  };

  return (
    <ImageBackground source={bgImage} resizeMode="cover" style={styles.background}>
      <View style={[
        styles.overlay, 
        { backgroundColor: mode === 'light' ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.75)' }
      ]}>
        
        <Pressable 
          onPress={toggleTheme} 
          style={[styles.themeBtn, { backgroundColor: colors.primary }]}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            {mode === 'light' ? '🌙 Set Dark' : '☀️ Set Light'}
          </Text>
        </Pressable>

        <Text style={[styles.header, { color: colors.text }]}>Greetings!</Text>
        <Text style={[styles.subHeader, { color: colors.text }]}>
            Ready to get started? Log in to continue your journey.
        </Text>
        
        <Controller
          control={control}
          rules={{ required: 'Email is required' }}
          render={({ field: { onChange, value } }) => (
            <TextInput 
              style={[styles.input, { backgroundColor: mode === 'light' ? '#f584ff' : '#333', color: colors.text }]} 
              onChangeText={onChange} 
              value={value} 
              placeholder="Email Address"
              placeholderTextColor={mode === 'light' ? '#000' : '#ccc'}
              autoCapitalize="none"
            />
          )}
          name="email"
        />
        
        <Controller
          control={control}
          rules={{ required: 'Password is required' }}
          render={({ field: { onChange, value } }) => (
            <TextInput 
              style={[styles.input, { backgroundColor: mode === 'light' ? '#f584ff' : '#333', color: colors.text }]} 
              onChangeText={onChange} 
              value={value} 
              secureTextEntry 
              placeholder="Password" 
              placeholderTextColor={mode === 'light' ? '#000' : '#ccc'}
            />
          )}
          name="password"
        />

        <View style={styles.buttonContainer}>
          <Button title="Sign In" onPress={handleSubmit(onSubmit)} color={colors.primary} />
        </View>

        
        <View style={[styles.buttonContainer, { marginTop: 15 }]}>
          <Button 
            title="Sign In with Google" 
            onPress={() => promptAsync()} 
            color="#db4437" 
            disabled={!request}
          />
        </View>

        <Pressable onPress={() => router.push('/register')} style={styles.link}>
          <Text style={[styles.linkText, { color: colors.primary }]}>New here? Create an account</Text>
        </Pressable>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, width: '100%', height: '100%' },
  overlay: { 
    flex: 1, 
    padding: 30, 
    justifyContent: 'center' 
  },
  themeBtn: {
    alignSelf: 'flex-end',
    padding: 10,
    borderRadius: 20,
    marginBottom: 40,
  },
  header: { fontSize: 32, fontWeight: 'bold' },
  subHeader: { fontSize: 16, marginBottom: 30, fontWeight: '500' },
  input: { 
    borderWidth: 1, 
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 15, 
    fontSize: 16, 
  },
  buttonContainer: { marginTop: 10, borderRadius: 10, overflow: 'hidden' },
  link: { marginTop: 20, alignItems: 'center' },
  linkText: { fontWeight: '700' }
});