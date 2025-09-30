import { useEffect } from "react";
import { router } from "expo-router";
import { useAuth } from "@/providers/AuthProvider";

export default function TabIndex() {
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/(tabs)/keys");
    } else {
      router.replace("/(auth)/welcome");
    }
  }, [isAuthenticated]);

  return null;
}