import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  StatusBar,
  FlatList,
  Dimensions,
  Platform,
  SafeAreaView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NavigationProp } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialIcons";
import Ionicons from "react-native-vector-icons/Ionicons";
import { ComponentType } from "react";

const IconComponent = Ionicons as ComponentType<any>;
const MaterialIconComponent = Icon as ComponentType<any>;

const { width } = Dimensions.get("window");

interface Category {
  id: number;
  name: string;
  icon: string;
  color: string;
}

interface Deal {
  id: number;
  title: string;
  description: string;
  price: string;
  originalPrice: string;
  discount: string;
  rating: number;
  purchases: string;
  image: string;
  liked: boolean;
}

const HomeScreen = () => {
  const navigation = useNavigation<NavigationProp<any>>();
  const [likedDeals, setLikedDeals] = useState<Set<number>>(new Set());
  const [activeFilterIndex, setActiveFilterIndex] = useState(0);

  // Sample data for categories
  const categories: Category[] = [
    { id: 1, name: "Groceries", icon: "🛒", color: "#FF6B35" },
    { id: 2, name: "Fashion", icon: "👗", color: "#F7931E" },
    { id: 3, name: "Spa", icon: "💆‍♀️", color: "#FFB84D" },
    { id: 4, name: "Food", icon: "🍔", color: "#FF6B35" },
    { id: 5, name: "Beauty", icon: "💄", color: "#E74C3C" },
    { id: 6, name: "Sports", icon: "⚽", color: "#3498DB" },
  ];

  // Updated deals with realistic images matching Figma design
  const [deals, setDeals] = useState<Deal[]>([
    {
      id: 1,
      title: "Festive Home Cleaning",
      description: "Includes kitchen, rooms & more...",
      price: "$249.00",
      originalPrice: "$499.00",
      discount: "50% OFF",
      rating: 4.3,
      purchases: "10 Purchased",
      image:
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop&crop=center",
      liked: false,
    },
    {
      id: 2,
      title: "Live Music Concert Night",
      description: "Experience an electrifying event...",
      price: "$149.00",
      originalPrice: "$299.00",
      discount: "50% OFF",
      rating: 4.3,
      purchases: "120 Purchased",
      image:
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop&crop=center",
      liked: false,
    },
    {
      id: 3,
      title: "Chef's Special Meal Box",
      description: "Freshly prepared 3-course gourmet...",
      price: "$89.00",
      originalPrice: "$179.00",
      discount: "50% OFF",
      rating: 4.5,
      purchases: "45 Purchased",
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&crop=center",
      liked: false,
    },
    {
      id: 4,
      title: "Buy 1 Get 1 on Sneakers",
      description: "Trendy men's & women's sneakers...",
      price: "$129.00",
      originalPrice: "$259.00",
      discount: "Buy 1 Get 1",
      rating: 4.2,
      purchases: "89 Purchased",
      image:
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop&crop=center",
      liked: false,
    },
    {
      id: 5,
      title: "Luxury Spa Treatment",
      description: "Relaxing full body massage & facial...",
      price: "$199.00",
      originalPrice: "$399.00",
      discount: "50% OFF",
      rating: 4.7,
      purchases: "67 Purchased",
      image:
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=300&fit=crop&crop=center",
      liked: false,
    },
    {
      id: 6,
      title: "Gourmet Pizza Combo",
      description: "2 Large pizzas with sides & drinks...",
      price: "$45.00",
      originalPrice: "$90.00",
      discount: "50% OFF",
      rating: 4.4,
      purchases: "203 Purchased",
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&crop=center",
      liked: false,
    },
  ]);

  const filterTabs = ["All", "Popular", "Newest", "Trend"];

  const toggleLike = (dealId: number) => {
    const newLikedDeals = new Set(likedDeals);
    if (newLikedDeals.has(dealId)) {
      newLikedDeals.delete(dealId);
    } else {
      newLikedDeals.add(dealId);
    }
    setLikedDeals(newLikedDeals);
  };

  const renderCategoryItem = ({ item }: { item: Category }) => (
    <TouchableOpacity style={styles.categoryItem} activeOpacity={0.7}>
      <View style={[styles.categoryIcon, { backgroundColor: item.color }]}>
        <Text style={styles.categoryEmoji}>{item.icon}</Text>
      </View>
      <Text style={styles.categoryText}>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderDealCard = ({ item }: { item: Deal }) => (
    <TouchableOpacity
      style={styles.dealCardWrapper}
      activeOpacity={0.9}
      onPress={() => navigation.navigate("DealDetail", { deal: item })}
    >
      <View style={styles.dealCard}>
        <View style={styles.dealImageContainer}>
          <Image source={{ uri: item.image }} style={styles.dealImage} />
          <TouchableOpacity
            style={styles.likeButton}
            onPress={() => toggleLike(item.id)}
            activeOpacity={0.7}
          >
            <IconComponent
              name={likedDeals.has(item.id) ? "heart" : "heart-outline"}
              size={20}
              color={likedDeals.has(item.id) ? "#FF6B35" : "#666"}
            />
          </TouchableOpacity>
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{item.discount}</Text>
          </View>
        </View>

        <View style={styles.dealContent}>
          <Text style={styles.dealTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.dealDescription} numberOfLines={2}>
            {item.description}
          </Text>

          <View style={styles.priceContainer}>
            <Text style={styles.currentPrice}>{item.price}</Text>
            <Text style={styles.originalPrice}>{item.originalPrice}</Text>
            <View style={styles.ratingContainer}>
              <IconComponent name="star" size={14} color="#4CAF50" />
              <Text style={styles.ratingText}>{item.rating}</Text>
            </View>
          </View>

          <Text style={styles.purchasedText}>{item.purchases}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFB84D" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity activeOpacity={0.7}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
              }}
              style={styles.profileImage}
            />
          </TouchableOpacity>
          <View style={styles.locationContainer}>
            <IconComponent name="location-outline" size={16} color="#333" />
            <Text style={styles.locationText}>Austin, TX</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <IconComponent name="pencil-outline" size={14} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.appTitle}>Wah!</Text>

        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerIcon} activeOpacity={0.7}>
            <IconComponent name="bag-outline" size={24} color="#333" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>2</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon} activeOpacity={0.7}>
            <IconComponent
              name="notifications-outline"
              size={24}
              color="#333"
            />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>5</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <IconComponent name="search-outline" size={20} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search deals/communities"
            placeholderTextColor="#999"
          />
          <TouchableOpacity activeOpacity={0.7}>
            <IconComponent name="mic-outline" size={20} color="#999" />
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={styles.categoriesWrapper}>
          <FlatList
            data={categories}
            renderItem={renderCategoryItem}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
            bounces={false}
          />
        </View>

        {/* Promotional Banners */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.bannersContainer}
          bounces={false}
          pagingEnabled={false}
          decelerationRate="fast"
        >
          <TouchableOpacity activeOpacity={0.9}>
            <View style={[styles.promoBanner, styles.promoBanner1]}>
              <View style={styles.bannerContent}>
                <Text style={styles.bannerTitle}>Buy 1 and Get 1</Text>
                <Text style={styles.bannerSubtitle}>limited Sale</Text>
                <TouchableOpacity
                  style={styles.viewNowButton}
                  activeOpacity={0.8}
                >
                  <Text style={styles.viewNowText}>View Now</Text>
                </TouchableOpacity>
              </View>
              <Image
                source={{
                  uri: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=200&h=240&fit=crop&crop=center",
                }}
                style={styles.bannerImage}
              />
            </View>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.9}>
            <View style={[styles.promoBanner, styles.promoBanner3]}>
              <View style={styles.bannerContent}>
                <Text style={styles.bannerTitle}>Flash Sale</Text>
                <Text style={styles.bannerSubtitle}>Up to 70% Off</Text>
                <TouchableOpacity
                  style={styles.viewNowButton}
                  activeOpacity={0.8}
                >
                  <Text style={styles.viewNowText}>View Now</Text>
                </TouchableOpacity>
              </View>
              <Image
                source={{
                  uri: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=240&fit=crop&crop=center",
                }}
                style={styles.bannerImage}
              />
            </View>
          </TouchableOpacity>
        </ScrollView>

        {/* Filter Tabs */}
        <View style={styles.filterContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterScrollView}
            bounces={false}
          >
            {filterTabs.map((tab, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.filterTab,
                  activeFilterIndex === index && styles.activeFilterTab,
                ]}
                onPress={() => setActiveFilterIndex(index)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.filterTabText,
                    activeFilterIndex === index && styles.activeFilterTabText,
                  ]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <TouchableOpacity style={styles.filterButton} activeOpacity={0.7}>
            <IconComponent name="filter-outline" size={20} color="#FF6B35" />
          </TouchableOpacity>
        </View>

        {/* Deals Grid */}
        <View style={styles.dealsContainer}>
          <FlatList
            data={deals}
            renderItem={renderDealCard}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            scrollEnabled={false}
            contentContainerStyle={styles.dealsGrid}
            columnWrapperStyle={styles.dealsRow}
          />
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab} activeOpacity={0.8}>
        <Text style={styles.fabText}>1</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

// Styles remain the same
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFB84D",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight || 10 : 0,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#FFB84D",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 2,
    borderColor: "#FFF",
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  locationText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
    marginHorizontal: 4,
  },
  appTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },
  headerRight: {
    flexDirection: "row",
    flex: 1,
    justifyContent: "flex-end",
  },
  headerIcon: {
    marginLeft: 15,
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#FF4444",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: "#FFF",
    fontSize: 10,
    fontWeight: "bold",
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    margin: 20,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 25,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    marginLeft: 10,
  },
  categoriesWrapper: {
    marginBottom: 20,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
  },
  categoryItem: {
    alignItems: "center",
    marginRight: 25,
  },
  categoryIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  categoryEmoji: {
    fontSize: 24,
  },
  categoryText: {
    fontSize: 12,
    color: "#333",
    fontWeight: "500",
  },
  bannersContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  promoBanner: {
    width: 280,
    height: 120,
    borderRadius: 15,
    marginRight: 15,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  promoBanner1: {
    backgroundColor: "#2C3E50",
  },
  promoBanner2: {
    backgroundColor: "#34495E",
  },
  promoBanner3: {
    backgroundColor: "#8E44AD",
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFF",
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: "#FFF",
    marginBottom: 12,
  },
  viewNowButton: {
    backgroundColor: "#FF6B35",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 15,
    alignSelf: "flex-start",
  },
  viewNowText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "600",
  },
  bannerImage: {
    width: 80,
    height: 100,
    borderRadius: 10,
  },
  filterContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  filterScrollView: {
    flex: 1,
  },
  filterTab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: "#FFF",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  activeFilterTab: {
    backgroundColor: "#FF6B35",
    elevation: 2,
  },
  filterTabText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  activeFilterTabText: {
    color: "#FFF",
  },
  filterButton: {
    marginLeft: 10,
    padding: 8,
    backgroundColor: "#FFF",
    borderRadius: 20,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  dealsContainer: {
    paddingHorizontal: 10,
  },
  dealsGrid: {
    paddingBottom: 20,
  },
  dealsRow: {
    justifyContent: "space-between",
  },
  dealCardWrapper: {
    width: (width - 30) / 2,
    marginBottom: 20,
  },
  dealCard: {
    backgroundColor: "#FFF",
    borderRadius: 15,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  dealImageContainer: {
    position: "relative",
  },
  dealImage: {
    width: "100%",
    height: 120,
    resizeMode: "cover",
  },
  likeButton: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#FFF",
    borderRadius: 15,
    padding: 6,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  discountBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#4CAF50",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  discountText: {
    color: "#FFF",
    fontSize: 10,
    fontWeight: "bold",
  },
  dealContent: {
    padding: 12,
  },
  dealTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  dealDescription: {
    fontSize: 12,
    color: "#666",
    marginBottom: 8,
    lineHeight: 16,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  currentPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 12,
    color: "#999",
    textDecorationLine: "line-through",
    marginRight: 8,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: "auto",
  },
  ratingText: {
    fontSize: 12,
    color: "#4CAF50",
    marginLeft: 2,
    fontWeight: "500",
  },
  purchasedText: {
    fontSize: 11,
    color: "#999",
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 90,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#FF6B35",
    alignItems: "center",
    justifyContent: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  fabText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default HomeScreen;
