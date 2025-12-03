import React, { useContext } from "react";
import { View, Text, Alert } from "react-native";

import Button from "../../components/Button";
import { AuthContext } from "../../context/AuthContext";
import { styles } from "./style";

const HomeScreen = () => {
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: logout,
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Welcome!</Text>

      <Text style={styles.info}>Name: {user?.name}</Text>
      <Text style={styles.info}>Email: {user?.email}</Text>

      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
};

export default HomeScreen;
