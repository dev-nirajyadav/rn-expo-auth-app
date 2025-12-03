import React, { useContext, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Keyboard } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import Button from "../../components/Button";
import { AuthContext } from "../../context/AuthContext";
import { RootStackParamList } from "../../navigation/AppNavigator";
import { styles } from "./style";

type Props = NativeStackScreenProps<RootStackParamList, "Signup">;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SignupScreen = ({ navigation }: Props) => {
  const { signup } = useContext(AuthContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const validateName = (val: string): boolean => {
    if (!val.trim()) {
      setNameError("Name is required.");
      return false;
    }
    if (val.trim().length < 2) {
      setNameError("Name must be at least 2 characters.");
      return false;
    }
    setNameError("");
    return true;
  };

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
    if (val.length < 6) {
      setPasswordError("Password must be at least 6 characters long.");
      return false;
    }
    setPasswordError("");
    return true;
  };

  const handleSignup = async () => {
    Keyboard.dismiss();
    setError("");

    if (!validateName(name) || !validateEmail(email) || !validatePassword(password)) {
      return;
    }

    const success = await signup(name.trim(), email.trim(), password);

    if (!success) {
      setError("Signup failed. Email may already be registered or check your inputs.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Signup</Text>

      {error ? (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={18} color="#d32f2f" />
          <Text style={styles.error}>{error}</Text>
        </View>
      ) : null}

      <View style={styles.inputGroup}>
        <TextInput
          autoFocus
          placeholder="Name"
          style={[styles.input, nameError ? styles.inputError : null]}
          autoCapitalize="words"
          autoComplete="name"
          value={name}
          onChangeText={(text) => {
            setName(text);
            setError("");
            if (nameError) validateName(text);
          }}
          onBlur={() => validateName(name)}
        />
        {nameError ? <Text style={styles.fieldError}>{nameError}</Text> : null}
      </View>

      <View style={styles.inputGroup}>
        <TextInput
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
            autoComplete="password-new"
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
        {password.length > 0 && password.length < 6 && !passwordError ? (
          <Text style={styles.passwordHint}>
            Password must be at least 6 characters ({password.length}/6)
          </Text>
        ) : null}
      </View>

      <Button title="Signup" onPress={handleSignup} />

      <TouchableOpacity onPress={() => navigation.replace("Login")}>
        <Text style={styles.linkText}>Go to Login</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SignupScreen;
