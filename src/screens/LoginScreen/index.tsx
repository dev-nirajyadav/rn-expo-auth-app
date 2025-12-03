import React, { useContext, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Keyboard } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import Button from "../../components/Button";
import { AuthContext } from "../../context/AuthContext";
import { RootStackParamList } from "../../navigation/AppNavigator";
import { styles } from "./style";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LoginScreen = ({ navigation }: Props) => {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const validateEmail = (val: string): boolean => {
    if (!val.trim()) {
      setEmailError("Email is required.");
      return false;
    }
    if (!emailRegex.test(val.trim())) {
      setEmailError("Please enter a valid email address.");
      return false;
    }
    setEmailError("");
    return true;
  };

  const validatePassword = (val: string): boolean => {
    if (!val) {
      setPasswordError("Password is required.");
      return false;
    }
    setPasswordError("");
    return true;
  };

  const handleLogin = async () => {
    Keyboard.dismiss();
    setError("");

    if (!validateEmail(email) || !validatePassword(password)) {
      return;
    }

    const success = await login(email.trim(), password);

    if (!success) {
      setError("Invalid email or password. Please check your credentials.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      {error ? (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={18} color="#d32f2f" />
          <Text style={styles.error}>{error}</Text>
        </View>
      ) : null}

      <View style={styles.inputGroup}>
        <TextInput
          autoFocus
          placeholder="Email"
          style={[styles.input, emailError ? styles.inputError : null]}
          autoCapitalize="none"
          keyboardType="email-address"
          autoComplete="email"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setError("");
            if (emailError) validateEmail(text);
          }}
          onBlur={() => validateEmail(email)}
        />
        {emailError ? <Text style={styles.fieldError}>{emailError}</Text> : null}
      </View>

      <View style={styles.inputGroup}>
        <View style={[styles.passwordContainer, passwordError ? styles.inputError : null]}>
          <TextInput
            placeholder="Password"
            style={styles.passwordInput}
            secureTextEntry={!showPassword}
            autoComplete="password"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setError("");
              if (passwordError) validatePassword(text);
            }}
            onBlur={() => validatePassword(password)}
          />

          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={24}
              color="#555"
            />
          </TouchableOpacity>
        </View>
        {passwordError ? <Text style={styles.fieldError}>{passwordError}</Text> : null}
      </View>

      <Button title="Login" onPress={handleLogin} />

      <TouchableOpacity onPress={() => navigation.replace("Signup")}>
        <Text style={styles.linkText}>Go to Signup</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;
