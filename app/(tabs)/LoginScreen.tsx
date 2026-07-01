import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import React, { useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const LIGHT_GREEN = '#1B4D3E';
const GOLD = '#B68D40';
const BACKGROUND = '#FDFBF7';

export default function LoginScreen() {
  const [screen, setScreen] = useState('login'); // 'login', 'register', 'forgot'
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Login states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register states
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');

  // Forgot states
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetPassword, setResetPassword] = useState('');
  const [resetConfirmPassword, setResetConfirmPassword] = useState('');
  const [forgotStep, setForgotStep] = useState(1);

  const handleLogin = async () => {
    if (!loginEmail || !loginPassword) {
      alert('Please fill all fields');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Login Successful!');
      setLoginEmail('');
      setLoginPassword('');
    }, 1500);
  };

  const handleRegister = async () => {
    if (!registerName || !registerEmail || !registerPassword || !registerConfirmPassword) {
      alert('Please fill all fields');
      return;
    }
    if (registerPassword !== registerConfirmPassword) {
      alert('Passwords do not match');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Registration Successful! Please login.');
      setScreen('login');
      setRegisterName('');
      setRegisterEmail('');
      setRegisterPassword('');
      setRegisterConfirmPassword('');
    }, 1500);
  };

  const handleForgotEmail = async () => {
    if (!forgotEmail) {
      alert('Please enter your email');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Reset link sent to your email');
      setForgotStep(2);
    }, 1500);
  };

  const handleResetPassword = async () => {
    if (!resetPassword || !resetConfirmPassword) {
      alert('Please fill all fields');
      return;
    }
    if (resetPassword !== resetConfirmPassword) {
      alert('Passwords do not match');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Password Reset Successful! Please login.');
      setScreen('login');
      setForgotEmail('');
      setResetPassword('');
      setResetConfirmPassword('');
      setForgotStep(1);
    }, 1500);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        <MaterialCommunityIcons size={60} color={LIGHT_GREEN} name="book-open-variant" />
        <Text style={styles.logoText}>Noor-e-Quran</Text>
      </View>

      {/* LOGIN SCREEN */}
      {screen === 'login' && (
        <View style={styles.formContainer}>
          <Text style={styles.welcomeText}>Welcome Back</Text>
          <Text style={styles.subText}>Sign in to continue</Text>

          <View style={styles.inputGroup}>
            <MaterialCommunityIcons size={20} color={LIGHT_GREEN} name="email" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Email" 
              placeholderTextColor="#888"
              value={loginEmail}
              onChangeText={setLoginEmail}
              keyboardType="email-address"
            />
          </View>

          <View style={styles.inputGroup}>
            <MaterialCommunityIcons size={20} color={LIGHT_GREEN} name="lock" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Password" 
              placeholderTextColor="#888"
              secureTextEntry={!showPassword}
              value={loginPassword}
              onChangeText={setLoginPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <MaterialCommunityIcons size={20} color={LIGHT_GREEN} name={showPassword ? 'eye-off' : 'eye'} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={[styles.button, { backgroundColor: LIGHT_GREEN }]} onPress={handleLogin} disabled={loading}>
            {loading ? <ActivityIndicator color="white" /> : <Text style={styles.buttonText}>Login</Text>}
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => setScreen('register')}>
              <Text style={[styles.footerLink, { color: LIGHT_GREEN }]}>Register</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={() => { setScreen('forgot'); setForgotStep(1); }}>
            <Text style={[styles.forgotLink, { color: GOLD }]}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* REGISTER SCREEN */}
      {screen === 'register' && (
        <View style={styles.formContainer}>
          <Text style={styles.welcomeText}>Create Account</Text>
          <Text style={styles.subText}>Join Noor-e-Quran</Text>

          <View style={styles.inputGroup}>
            <MaterialCommunityIcons size={20} color={LIGHT_GREEN} name="account" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Full Name" 
              placeholderTextColor="#888"
              value={registerName}
              onChangeText={setRegisterName}
            />
          </View>

          <View style={styles.inputGroup}>
            <MaterialCommunityIcons size={20} color={LIGHT_GREEN} name="email" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Email" 
              placeholderTextColor="#888"
              value={registerEmail}
              onChangeText={setRegisterEmail}
              keyboardType="email-address"
            />
          </View>

          <View style={styles.inputGroup}>
            <MaterialCommunityIcons size={20} color={LIGHT_GREEN} name="lock" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Password" 
              placeholderTextColor="#888"
              secureTextEntry={!showPassword}
              value={registerPassword}
              onChangeText={setRegisterPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <MaterialCommunityIcons size={20} color={LIGHT_GREEN} name={showPassword ? 'eye-off' : 'eye'} />
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <MaterialCommunityIcons size={20} color={LIGHT_GREEN} name="lock-check" style={styles.inputIcon} />
            <TextInput 
              style={styles.input} 
              placeholder="Confirm Password" 
              placeholderTextColor="#888"
              secureTextEntry={!showConfirmPassword}
              value={registerConfirmPassword}
              onChangeText={setRegisterConfirmPassword}
            />
            <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
              <MaterialCommunityIcons size={20} color={LIGHT_GREEN} name={showConfirmPassword ? 'eye-off' : 'eye'} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={[styles.button, { backgroundColor: LIGHT_GREEN }]} onPress={handleRegister} disabled={loading}>
            {loading ? <ActivityIndicator color="white" /> : <Text style={styles.buttonText}>Register</Text>}
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => setScreen('login')}>
              <Text style={[styles.footerLink, { color: LIGHT_GREEN }]}>Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* FORGOT PASSWORD SCREEN */}
      {screen === 'forgot' && (
        <View style={styles.formContainer}>
          {forgotStep === 1 ? (
            <>
              <Text style={styles.welcomeText}>Reset Password</Text>
              <Text style={styles.subText}>Enter your email to reset</Text>

              <View style={styles.inputGroup}>
                <MaterialCommunityIcons size={20} color={LIGHT_GREEN} name="email" style={styles.inputIcon} />
                <TextInput 
                  style={styles.input} 
                  placeholder="Email" 
                  placeholderTextColor="#888"
                  value={forgotEmail}
                  onChangeText={setForgotEmail}
                  keyboardType="email-address"
                />
              </View>

              <TouchableOpacity style={[styles.button, { backgroundColor: LIGHT_GREEN }]} onPress={handleForgotEmail} disabled={loading}>
                {loading ? <ActivityIndicator color="white" /> : <Text style={styles.buttonText}>Send Reset Link</Text>}
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.welcomeText}>Create New Password</Text>
              <Text style={styles.subText}>Set a new password for {forgotEmail}</Text>

              <View style={styles.inputGroup}>
                <MaterialCommunityIcons size={20} color={LIGHT_GREEN} name="lock" style={styles.inputIcon} />
                <TextInput 
                  style={styles.input} 
                  placeholder="New Password" 
                  placeholderTextColor="#888"
                  secureTextEntry={!showPassword}
                  value={resetPassword}
                  onChangeText={setResetPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <MaterialCommunityIcons size={20} color={LIGHT_GREEN} name={showPassword ? 'eye-off' : 'eye'} />
                </TouchableOpacity>
              </View>

              <View style={styles.inputGroup}>
                <MaterialCommunityIcons size={20} color={LIGHT_GREEN} name="lock-check" style={styles.inputIcon} />
                <TextInput 
                  style={styles.input} 
                  placeholder="Confirm Password" 
                  placeholderTextColor="#888"
                  secureTextEntry={!showConfirmPassword}
                  value={resetConfirmPassword}
                  onChangeText={setResetConfirmPassword}
                />
                <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <MaterialCommunityIcons size={20} color={LIGHT_GREEN} name={showConfirmPassword ? 'eye-off' : 'eye'} />
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={[styles.button, { backgroundColor: LIGHT_GREEN }]} onPress={handleResetPassword} disabled={loading}>
                {loading ? <ActivityIndicator color="white" /> : <Text style={styles.buttonText}>Reset Password</Text>}
              </TouchableOpacity>
            </>
          )}

          <TouchableOpacity 
            style={[styles.backButton, { borderColor: LIGHT_GREEN }]} 
            onPress={() => { setScreen('login'); setForgotStep(1); }}
          >
            <MaterialCommunityIcons size={18} color={LIGHT_GREEN} name="arrow-left" />
            <Text style={[styles.backButtonText, { color: LIGHT_GREEN }]}>Back to Login</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND,
  },
  contentContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: LIGHT_GREEN,
    marginTop: 10,
  },
  formContainer: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: LIGHT_GREEN,
    marginBottom: 8,
    textAlign: 'center',
  },
  subText: {
    fontSize: 14,
    color: '#888',
    marginBottom: 24,
    textAlign: 'center',
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    marginBottom: 16,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    padding: 15,
    fontSize: 16,
    color: '#333',
  },
  button: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  footerText: {
    color: '#666',
    fontSize: 14,
  },
  footerLink: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  forgotLink: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 16,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: 12,
    padding: 14,
    marginTop: 24,
    backgroundColor: 'transparent',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});