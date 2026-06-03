import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

import { useAuth } from "../../hooks/useAuth";
import LogoutConfirmModal from "./logout_confirmation";

export default function LogoutButton() {
  const [showModal, setShowModal] = useState(false);

  const { logout, loading } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    const success = await logout();

    if (success) {
      setShowModal(false);

      router.replace("/");
      // Replace with your login route if different
    }
  };

  return (
    <>
      <TouchableOpacity
        style={styles.button}
        onPress={() => setShowModal(true)}
      >
        <Text style={styles.text}>Logout</Text>
      </TouchableOpacity>

      <LogoutConfirmModal
        visible={showModal}
        loading={loading}
        onCancel={() => setShowModal(false)}
        onConfirm={handleLogout}
      />
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#DC2626",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 8,
  },
  text: {
    color: "#fff",
    fontWeight: "600",
  },
});
