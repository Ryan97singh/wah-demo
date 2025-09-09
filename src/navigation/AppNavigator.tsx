// navigation/AppNavigator.tsx
import React, { useState } from "react";
import {
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Platform,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { useTheme } from "@shopify/restyle";
import { Theme } from "../utils/theme";
import Ionicons from "react-native-vector-icons/Ionicons";
import { ComponentType } from "react";

const IconComponent = Ionicons as ComponentType<any>;
import HomeScreen from "../screens/HomeScreen";
import DealDetailScreen from "../screens/DealDetailScreen";

function PlaceholderScreen({ title, icon }: { title: string; icon: string }) {
  const theme = useTheme<Theme>();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: theme.colors.background,
      }}
    >
      <Text style={{ fontSize: 64, marginBottom: 16 }}>{icon}</Text>
      <Text style={{ fontSize: 20, color: theme.colors.text }}>{title}</Text>
    </View>
  );
}

const WalletScreen = () => <PlaceholderScreen title="Wallet" icon="💰" />;
const MyStuffScreen = () => <PlaceholderScreen title="My Stuff" icon="📚" />;
const ChatScreen = () => <PlaceholderScreen title="Chat" icon="💬" />;
const CommunityScreen = () => <PlaceholderScreen title="Community" icon="👥" />;

const Stack = createStackNavigator();

type TabKey = "Home" | "Wallet" | "MyStuff" | "Chat" | "Community";

const MainTabsScreen = () => {
  const [activeTab, setActiveTab] = useState<TabKey>("Home");

  const renderScreen = () => {
    switch (activeTab) {
      case "Home":
        return <HomeScreen />;
      case "Wallet":
        return <WalletScreen />;
      case "MyStuff":
        return <MyStuffScreen />;
      case "Chat":
        return <ChatScreen />;
      case "Community":
        return <CommunityScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>{renderScreen()}</View>

      {/* Custom Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.bottomNavItem}
          activeOpacity={0.7}
          onPress={() => setActiveTab("Home")}
        >
          <IconComponent
            name="home"
            size={24}
            color={activeTab === "Home" ? "#FF6B35" : "#999"}
          />
          <Text
            style={[
              styles.bottomNavText,
              activeTab === "Home" && styles.activeBottomNavText,
            ]}
          >
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.bottomNavItem}
          activeOpacity={0.7}
          onPress={() => setActiveTab("Wallet")}
        >
          <IconComponent
            name="wallet-outline"
            size={24}
            color={activeTab === "Wallet" ? "#FF6B35" : "#999"}
          />
          <Text
            style={[
              styles.bottomNavText,
              activeTab === "Wallet" && styles.activeBottomNavText,
            ]}
          >
            Wallet
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.bottomNavItem}
          activeOpacity={0.7}
          onPress={() => setActiveTab("MyStuff")}
        >
          <IconComponent
            name="bookmark-outline"
            size={24}
            color={activeTab === "MyStuff" ? "#FF6B35" : "#999"}
          />
          <Text
            style={[
              styles.bottomNavText,
              activeTab === "MyStuff" && styles.activeBottomNavText,
            ]}
          >
            My Stuff
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.bottomNavItem}
          activeOpacity={0.7}
          onPress={() => setActiveTab("Chat")}
        >
          <IconComponent
            name="chatbubble-outline"
            size={24}
            color={activeTab === "Chat" ? "#FF6B35" : "#999"}
          />
          <Text
            style={[
              styles.bottomNavText,
              activeTab === "Chat" && styles.activeBottomNavText,
            ]}
          >
            Chat
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.bottomNavItem}
          activeOpacity={0.7}
          onPress={() => setActiveTab("Community")}
        >
          <IconComponent
            name="people-outline"
            size={24}
            color={activeTab === "Community" ? "#FF6B35" : "#999"}
          />
          <Text
            style={[
              styles.bottomNavText,
              activeTab === "Community" && styles.activeBottomNavText,
            ]}
          >
            Community
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export const AppNavigator = () => {
  const theme = useTheme<Theme>();

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: theme.colors.primary },
          headerTintColor: theme.colors.textInverse,
          headerTitleStyle: { fontWeight: "600" },
        }}
      >
        <Stack.Screen
          name="MainTabs"
          component={MainTabsScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="DealDetail"
          // @ts-expect-error: DealDetailScreen expects navigation and route props, which are provided by React Navigation at runtime
          component={DealDetailScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  content: {
    flex: 1,
  },
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    paddingVertical: 10,
    paddingHorizontal: 10,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    paddingBottom: Platform.OS === "ios" ? 20 : 50,
  },
  bottomNavItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 5,
  },
  bottomNavText: {
    fontSize: 10,
    color: "#999",
    marginTop: 4,
    fontWeight: "500",
  },
  activeBottomNavText: {
    color: "#FF6B35",
  },
});
