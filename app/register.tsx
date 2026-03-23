import { useRouter } from 'expo-router';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Alert, Button, ImageBackground, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import useThemeStore from '../src/store/useThemeStore';


import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig';

const bgImage = require('../assets/images/bg.jpg');

export default function RegisterScreen() {
  const router = useRouter();
  const { colors, mode } = useThemeStore();

  const { control, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: { email: '', password: '', confirmPassword: '' }
  });

  const pwd = watch('password');

 
  const onSubmit = async (data: any) => {
    try {
      
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      
      
      console.log('User created:', userCredential.user.uid);
      
      
      router.replace('/setup'); 
    } catch (error: any) {
      console.error("Firebase Error Code:", error.code);
      
      
      let errorMessage = "An error occurred during registration.";
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = "That email address is already in use!";
      } else if (error.code === 'auth/weak-password') {
        errorMessage = "The password is too weak (min 6 characters).";
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = "Please enter a valid email address.";
      }
      
      
      Alert.alert("Registration Failed", errorMessage);
    }
  };

  return (
    <ImageBackground source={bgImage} resizeMode="cover" style={styles.background}>
      <View style={[
        styles.container, 
        { backgroundColor: mode === 'light' ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.75)' }
      ]}>
        <Text style={[styles.header, { color: colors.text }]}>Sign Up</Text>
        <Text style={[styles.subHeader, { color: colors.text }]}>Create an account to get started</Text>
        
        <Controller
          control={control}
          rules={{ 
            required: 'Email is required',
            pattern: {
                value: /\S+@\S+\.\S+/,
                message: "Entered value does not match email format"
            }
          }}
          render={({ field: { onChange, value } }) => (
            <TextInput 
              style={[styles.input, { backgroundColor: mode === 'light' ? '#c96fd1' : '#333', color: mode === 'light' ? '#000' : '#fff' }]} 
              onChangeText={onChange} 
              value={value} 
              placeholder="Email" 
              placeholderTextColor={mode === 'light' ? '#000000' : '#ccc'}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          )}
          name="email"
        />

        <Controller
          control={control}
          rules={{ 
            required: 'Password is required',
            minLength: { value: 6, message: 'Password must be at least 6 characters' }
          }}
          render={({ field: { onChange, value } }) => (
            <TextInput 
              style={[styles.input, { backgroundColor: mode === 'light' ? '#c96fd1' : '#333', color: mode === 'light' ? '#000' : '#fff' }]} 
              onChangeText={onChange} 
              value={value} 
              secureTextEntry 
              placeholder="Password" 
              placeholderTextColor={mode === 'light' ? '#000000' : '#ccc'}
            />
          )}
          name="password"
        />

        <Controller
          control={control}
          rules={{ validate: (val) => val === pwd || "No match" }}
          render={({ field: { onChange, value } }) => (
            <TextInput 
              style={[styles.input, { backgroundColor: mode === 'light' ? '#c96fd1' : '#333', color: mode === 'light' ? '#000' : '#fff' }]} 
              onChangeText={onChange} 
              value={value} 
              secureTextEntry 
              placeholder="Confirm Password" 
              placeholderTextColor={mode === 'light' ? '#000000' : '#ccc'}
            />
          )}
          name="confirmPassword"
        />
        {errors.confirmPassword && (
          <Text style={styles.errorText}>Passwords must match</Text>
        )}

        <View style={styles.buttonWrapper}>
          <Button title="Register" onPress={handleSubmit(onSubmit)} color={colors.primary} />
        </View>

        <Pressable onPress={() => router.back()} style={{ marginTop: 20, alignItems: 'center' }}>
          <Text style={{ color: colors.text, fontWeight: 'bold', fontFamily: 'MyCustomFont' }}>
            Already have an account? Log In
          </Text>
        </Pressable>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, width: '100%', height: '100%' },
  container: { flex: 1, padding: 30, justifyContent: 'center' },
  header: { fontFamily: 'MyCustomFont', fontSize: 36, fontWeight: 'bold', marginBottom: 5 },
  subHeader: { fontFamily: 'MyCustomFont', fontSize: 16, marginBottom: 30 },
  input: { fontFamily: 'MyCustomFont', borderWidth: 1, padding: 15, borderRadius: 12, marginBottom: 15, fontSize: 16 },
  buttonWrapper: { marginTop: 10, borderRadius: 12, overflow: 'hidden' },
  errorText: { color: '#ff4d4d', fontFamily: 'MyCustomFont', marginBottom: 10, fontWeight: 'bold' },
});