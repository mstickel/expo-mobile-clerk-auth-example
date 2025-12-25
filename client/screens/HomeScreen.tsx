import React, { useCallback, useEffect } from "react";
import {
  View,
  StyleSheet,
  ActivityIndicator,
  Pressable,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useUser, useAuth } from "@clerk/clerk-expo";
import { useQuery } from "@tanstack/react-query";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, Typography } from "@/constants/theme";
import { getApiUrl } from "@/lib/query-client";

interface DateResponse {
  date: string;
  formattedDate: string;
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme } = useTheme();
  const { user, isLoaded: userLoaded } = useUser();
  const { signOut, getToken, isLoaded: authLoaded } = useAuth();

  const fetchDate = useCallback(async (): Promise<DateResponse> => {
    const token = await getToken();
    
    if (!token) {
      throw new Error("No authentication token available");
    }
    
    const baseUrl = getApiUrl();
    const url = new URL("/api/date", baseUrl);

    const response = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.status === 401) {
      throw new Error("Authentication failed. Please sign in again.");
    }

    if (!response.ok) {
      throw new Error(`Failed to fetch date: ${response.status}`);
    }

    return response.json();
  }, [getToken]);

  const {
    data: dateData,
    isLoading: isDateLoading,
    error: dateError,
    refetch,
  } = useQuery({
    queryKey: ["/api/date"],
    queryFn: fetchDate,
    staleTime: 60000,
    enabled: authLoaded && userLoaded,
    retry: 1,
  });

  const handleSignOut = () => {
    Alert.alert(
      "Sign Out",
      "Are you sure you want to sign out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Sign Out",
          style: "destructive",
          onPress: () => signOut(),
        },
      ],
      { cancelable: true }
    );
  };

  const userName = user?.firstName || user?.emailAddresses?.[0]?.emailAddress?.split("@")[0] || "User";

  if (!authLoaded || !userLoaded) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.loadingFull}>
          <ActivityIndicator size="large" color={theme.link} />
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <View
        style={[
          styles.content,
          {
            paddingTop: headerHeight + Spacing.xl,
            paddingBottom: insets.bottom + Spacing.xl,
          },
        ]}
      >
        <View style={styles.greetingContainer}>
          <ThemedText style={styles.greeting}>
            Hello, {userName}.
          </ThemedText>

          {isDateLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color={theme.link} />
            </View>
          ) : dateError ? (
            <View style={styles.errorContainer}>
              <ThemedText style={styles.errorText}>
                Unable to load today's date
              </ThemedText>
              <Pressable
                style={({ pressed }) => [
                  styles.retryButton,
                  { backgroundColor: theme.link },
                  pressed && { opacity: 0.8 },
                ]}
                onPress={() => refetch()}
              >
                <ThemedText style={[styles.retryText, { color: theme.buttonText }]}>
                  Retry
                </ThemedText>
              </Pressable>
            </View>
          ) : (
            <ThemedText style={styles.dateText}>
              Today is {dateData?.formattedDate}
            </ThemedText>
          )}
        </View>

        <View style={[styles.signOutContainer, { bottom: insets.bottom + Spacing.xl }]}>
          <Pressable
            style={({ pressed }) => [
              styles.signOutButton,
              { backgroundColor: theme.backgroundSecondary },
              pressed && { opacity: 0.7 },
            ]}
            onPress={handleSignOut}
          >
            <Feather name="log-out" size={20} color={theme.text} />
            <ThemedText style={styles.signOutText}>Sign Out</ThemedText>
          </Pressable>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingFull: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    justifyContent: "center",
    alignItems: "center",
  },
  greetingContainer: {
    alignItems: "center",
    gap: Spacing.lg,
  },
  greeting: {
    ...Typography.h1,
    textAlign: "center",
  },
  dateText: {
    ...Typography.h4,
    opacity: 0.8,
    textAlign: "center",
  },
  loadingContainer: {
    height: 28,
    justifyContent: "center",
  },
  errorContainer: {
    alignItems: "center",
    gap: Spacing.md,
  },
  errorText: {
    ...Typography.body,
    opacity: 0.7,
    textAlign: "center",
  },
  retryButton: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: 8,
  },
  retryText: {
    ...Typography.body,
    fontWeight: "500",
  },
  signOutContainer: {
    position: "absolute",
    left: Spacing.xl,
    right: Spacing.xl,
  },
  signOutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.lg,
    borderRadius: 8,
  },
  signOutText: {
    ...Typography.body,
    fontWeight: "500",
  },
});
