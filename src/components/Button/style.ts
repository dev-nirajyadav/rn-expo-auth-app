import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  button: {
    backgroundColor: "#1a73e8",
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 50,
    opacity: 1,
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
    opacity: 0.6,
  },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "bold", fontSize: 16 },
});