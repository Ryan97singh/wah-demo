import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Platform,
  StatusBar,
  Dimensions,
  SafeAreaView,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { ComponentType } from "react";

const IconComponent = Ionicons as ComponentType<any>;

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
}

interface DealDetailScreenProps {
  route: { params: { deal: Deal } };
  navigation: any;
}

const customerImages = [
  {
    id: 1,
    uri: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=150&h=100&fit=crop",
  },
  {
    id: 2,
    uri: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=150&h=100&fit=crop",
  },
  {
    id: 3,
    uri: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=150&h=100&fit=crop",
  },
  {
    id: 4,
    uri: "https://images.unsplash.com/photo-1565103384814-9ecb36b85693?w=150&h=100&fit=crop",
  },
];

const reviews = [
  {
    id: 1,
    user: "Cody Fisher",
    stars: 5,
    date: "2 days ago",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore Ut enim ad minim veniam, quis nostrud exercitation",
  },
];

const { width } = Dimensions.get("window");

const DealDetailScreen: React.FC<DealDetailScreenProps> = ({
  route,
  navigation,
}) => {
  const { deal } = route.params;

  // Sample deals for "You May Like" section
  const relatedDeals: Deal[] = [
    {
      id: 7,
      title: "Premium Spa Package",
      description: "Full body massage with aromatherapy...",
      price: "$179.00",
      originalPrice: "$299.00",
      discount: "40% OFF",
      rating: 4.6,
      purchases: "34 Purchased",
      image:
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=300&fit=crop&crop=center",
    },
    {
      id: 8,
      title: "Gourmet Dinner Set",
      description: "3-course meal for two with wine...",
      price: "$89.00",
      originalPrice: "$149.00",
      discount: "40% OFF",
      rating: 4.4,
      purchases: "67 Purchased",
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&crop=center",
    },
    {
      id: 9,
      title: "Fitness Class Bundle",
      description: "10 sessions of yoga or pilates...",
      price: "$99.00",
      originalPrice: "$199.00",
      discount: "50% OFF",
      rating: 4.7,
      purchases: "23 Purchased",
      image:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&crop=center",
    },
  ];

  const renderRelatedDealCard = ({ item }: { item: Deal }) => (
    <TouchableOpacity
      style={styles.relatedDealCard}
      activeOpacity={0.9}
      onPress={() => navigation.navigate("DealDetail", { deal: item })}
    >
      <View style={styles.relatedDealImageContainer}>
        <Image source={{ uri: item.image }} style={styles.relatedDealImage} />
        <View style={styles.relatedDiscountBadge}>
          <Text style={styles.relatedDiscountText}>{item.discount}</Text>
        </View>
      </View>
      <View style={styles.relatedDealContent}>
        <Text style={styles.relatedDealTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.relatedDealDescription} numberOfLines={2}>
          {item.description}
        </Text>
        <View style={styles.relatedPriceContainer}>
          <Text style={styles.relatedCurrentPrice}>{item.price}</Text>
          <Text style={styles.relatedOriginalPrice}>{item.originalPrice}</Text>
          <View style={styles.relatedRatingContainer}>
            <IconComponent name="star" size={12} color="#4CAF50" />
            <Text style={styles.relatedRatingText}>{item.rating}</Text>
          </View>
        </View>
        <Text style={styles.relatedPurchasedText}>{item.purchases}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Custom Header */}
      <View style={styles.headerBar}>
        <View style={styles.headerLeftBox}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.headerIconBtn}
          >
            <IconComponent name="arrow-back" size={26} color="#222" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Wah!</Text>
        </View>
        <View style={{ flexDirection: "row" }}>
          <TouchableOpacity style={styles.headerIconBtn}>
            <IconComponent name="share-social-outline" size={24} color="#222" />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.headerIconBtn, { marginLeft: 11 }]}>
            <IconComponent name="heart-outline" size={24} color="#222" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <Image source={{ uri: deal.image }} style={styles.topImage} />

        <View style={styles.padContent}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 6,
            }}
          >
            <Text style={styles.dealId}>DEAL-8239</Text>
            <View style={styles.ratingBox}>
              <IconComponent name="star" color="#4CAF50" size={16} />
              <Text style={styles.ratingText}>4.3 (41)</Text>
            </View>
          </View>
          <Text style={styles.dealTitle}>{deal.title}</Text>
          <Text style={styles.dealDesc}>
            {deal.description} Perfect for prepping your home before the festive
            season.
          </Text>
          <View style={styles.rowMeta}>
            <IconComponent name="calendar-outline" color="#FFB84D" size={18} />
            <Text style={styles.metaText}>Valid up to 25/07/2025</Text>
          </View>
          <View style={styles.rowMeta}>
            <IconComponent name="pricetag-outline" color="#FFB84D" size={18} />
            <Text style={styles.metaText}>10 Coupon Available</Text>
          </View>
          <TouchableOpacity style={styles.chatBtn}>
            <IconComponent
              name="chatbox-ellipses-outline"
              size={20}
              color="#FF6B35"
            />
            <Text style={styles.chatLabel}>Chat</Text>
          </TouchableOpacity>
        </View>

        {/* Select Base Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Base Items</Text>
          <View style={styles.baseItemCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.baseItemTitle}>3BHK Home cleaning</Text>
              <Text style={styles.itemBadgeGreen}>Buy 1 Get 1</Text>
            </View>
            <Text style={styles.priceRow}>
              $249.00 <Text style={styles.orig}>$499.00</Text>
            </Text>
            <Text style={styles.baseItemDesc}>
              Complete deep cleaning of a 3BHK apartment including bathrooms,
              kitchen d...
            </Text>
          </View>
          <View style={styles.baseItemCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.baseItemTitle}>4BHK Home cleaning</Text>
              <Text style={styles.itemBadge}>50% OFF</Text>
            </View>
            <Text style={styles.priceRow}>
              $370.00 <Text style={styles.orig}>$550.00</Text>
            </Text>
            <Text style={styles.baseItemDesc}>
              Complete deep cleaning of a 4BHK apartment including bathrooms,
              kitchen d...
            </Text>
          </View>
        </View>

        {/* Why hire this Vendor */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why hire this Vendor</Text>
          <Text style={styles.whyGreen}>✔️ Insured</Text>
          <Text style={styles.whyGreen}>✔️ Certified</Text>
          <Text style={styles.whyGreen}>✔️ Wah Verified</Text>
        </View>

        {/* Reviews */}
        <View style={styles.section}>
          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Rating & Reviews</Text>
            <TouchableOpacity style={styles.giveReviewBtn}>
              <Text style={styles.giveReviewText}>Give Review</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.ratingBox}>
            <IconComponent name="star" color="#4CAF50" size={18} />
            <Text style={[styles.ratingText, { fontSize: 17, marginLeft: 3 }]}>
              4.3
            </Text>
            <Text style={{ color: "#666", marginLeft: 2 }}>(41)</Text>
          </View>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={customerImages}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <Image source={{ uri: item.uri }} style={styles.customerImage} />
            )}
            style={{ marginVertical: 8 }}
          />
          {reviews.map((review) => (
            <View key={review.id} style={styles.reviewBlock}>
              <View style={styles.rowBetween}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Image
                    source={{ uri: review.avatar }}
                    style={styles.reviewAvatar}
                  />
                  <Text style={styles.reviewName}>{review.user}</Text>
                  <IconComponent
                    name="star"
                    color="#4CAF50"
                    size={16}
                    style={{ marginLeft: 8 }}
                  />
                  <Text style={styles.reviewStar}>5</Text>
                </View>
                <Text style={styles.reviewDate}>{review.date}</Text>
              </View>
              <Text style={styles.reviewText}>{review.text}</Text>
              <TouchableOpacity style={styles.editReviewBtn}>
                <Text style={styles.editReviewText}>Edit Review</Text>
              </TouchableOpacity>
            </View>
          ))}
          <TouchableOpacity>
            <Text style={styles.viewAllReviews}>View All Reviews &gt;</Text>
          </TouchableOpacity>
        </View>

        {/* You May Like */}
        <View style={styles.section}>
          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>You May Like</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={relatedDeals}
            renderItem={renderRelatedDealCard}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.relatedDealsContainer}
            bounces={false}
          />
        </View>
      </ScrollView>

      {/* Fixed Add To Cart Button on white background */}
      <View style={styles.footerCartBtnWrap}>
        <View style={styles.footerCartBg}>
          <TouchableOpacity style={styles.cartBtn}>
            <Text style={styles.cartBtnText}>Add To Cart</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const HEADER_BAR_HEIGHT =
  50 + (Platform.OS === "ios" ? 10 : StatusBar.currentHeight || 0);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFF" },
  headerBar: {
    flexDirection: "row",
    alignItems: "center",
    height: HEADER_BAR_HEIGHT,
    paddingTop: Platform.OS === "ios" ? 10 : StatusBar.currentHeight || 0,
    paddingHorizontal: 14,
    backgroundColor: "#fff",
    justifyContent: "space-between",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#EEE",
    zIndex: 10,
  },
  headerLeftBox: { flexDirection: "row", alignItems: "center" },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    letterSpacing: 0.5,
    marginLeft: 8,
  },
  headerIconBtn: {
    padding: 6,
  },
  scrollView: { flex: 1, backgroundColor: "#FFF" },
  topImage: {
    width: "100%",
    height: 185,
    resizeMode: "cover",
    backgroundColor: "#EEE",
  },
  padContent: { padding: 16 },
  dealId: {
    color: "#888",
    fontWeight: "600",
    letterSpacing: 1,
    marginRight: 8,
  },
  ratingBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F6FFF9",
    borderRadius: 7,
    paddingHorizontal: 7,
    paddingVertical: 2,
    marginLeft: 6,
  },
  ratingText: {
    color: "#4CAF50",
    fontWeight: "600",
    fontSize: 15,
    marginLeft: 2,
  },
  dealTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222",
    marginTop: 2,
    marginBottom: 4,
  },
  dealDesc: { color: "#444", fontSize: 15, marginBottom: 12 },
  rowMeta: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    marginBottom: 2,
  },
  metaText: { marginLeft: 7, color: "#888", fontSize: 13 },
  chatBtn: {
    marginTop: 13,
    borderColor: "#FF6B35",
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 22,
    paddingVertical: 7,
  },
  chatLabel: {
    color: "#FF6B35",
    fontSize: 15,
    marginLeft: 7,
    fontWeight: "600",
  },
  section: {
    backgroundColor: "#FFF",
    marginTop: 12,
    marginBottom: 7,
    paddingHorizontal: 16,
    paddingTop: 19,
    paddingBottom: 10,
  },
  sectionTitle: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#333",
    marginBottom: 10,
  },
  baseItemCard: {
    borderWidth: 1,
    borderColor: "#F0F0F0",
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    backgroundColor: "#fafafb",
  },
  rowBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  baseItemTitle: { fontWeight: "600", fontSize: 15 },
  itemBadgeGreen: {
    backgroundColor: "#0cc26a",
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
    paddingHorizontal: 11,
    paddingVertical: 2,
    borderRadius: 8,
  },
  itemBadge: {
    backgroundColor: "#4caf50",
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
    paddingHorizontal: 11,
    paddingVertical: 2,
    borderRadius: 8,
  },
  priceRow: {
    marginTop: 5,
    fontSize: 16,
    fontWeight: "bold",
    color: "#ee483c",
  },
  orig: {
    textDecorationLine: "line-through",
    fontWeight: "400",
    color: "#888",
    fontSize: 13,
  },
  baseItemDesc: { fontSize: 13, color: "#666", marginTop: 2 },
  whyGreen: {
    color: "#38b13a",
    fontSize: 14,
    marginVertical: 3,
    fontWeight: "600",
  },
  giveReviewBtn: {
    borderColor: "#FF6B35",
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 3,
  },
  giveReviewText: { color: "#FF6B35", fontWeight: "bold", fontSize: 13 },
  customerImage: { width: 65, height: 55, borderRadius: 8, marginRight: 8 },
  reviewBlock: {
    backgroundColor: "#f8f8f8",
    borderRadius: 10,
    marginVertical: 9,
    padding: 10,
  },
  reviewAvatar: { width: 38, height: 38, borderRadius: 19, marginRight: 7 },
  reviewName: {
    fontWeight: "bold",
    fontSize: 14,
    color: "#444",
    marginRight: 7,
  },
  reviewStar: {
    color: "#4CAF50",
    marginLeft: 1,
    fontSize: 13,
    fontWeight: "bold",
  },
  reviewDate: { color: "#999", fontSize: 12, fontWeight: "500" },
  reviewText: { marginTop: 2, marginBottom: 7, color: "#444", fontSize: 13 },
  editReviewBtn: {
    alignSelf: "flex-end",
    borderColor: "#FF6B35",
    borderWidth: 1,
    borderRadius: 7,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 3,
  },
  editReviewText: { color: "#FF6B35", fontWeight: "600", fontSize: 11 },
  viewAllReviews: {
    marginTop: 9,
    marginBottom: 6,
    color: "#ee483c",
    fontSize: 14,
    fontWeight: "bold",
  },
  seeAll: { color: "#FF6B35", fontSize: 13, fontWeight: "bold" },
  relatedDealsContainer: {
    paddingRight: 24,
    paddingBottom: 20,
  },
  relatedDealCard: {
    width: 200,
    backgroundColor: "#FFF",
    borderRadius: 12,
    marginRight: 12,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  relatedDealImageContainer: {
    position: "relative",
  },
  relatedDealImage: {
    width: "100%",
    height: 100,
    resizeMode: "cover",
  },
  relatedDiscountBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "#4CAF50",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  relatedDiscountText: {
    color: "#FFF",
    fontSize: 9,
    fontWeight: "bold",
  },
  relatedDealContent: {
    padding: 10,
  },
  relatedDealTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 3,
  },
  relatedDealDescription: {
    fontSize: 11,
    color: "#666",
    marginBottom: 6,
    lineHeight: 14,
  },
  relatedPriceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  relatedCurrentPrice: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginRight: 6,
  },
  relatedOriginalPrice: {
    fontSize: 10,
    color: "#999",
    textDecorationLine: "line-through",
    marginRight: 6,
  },
  relatedRatingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: "auto",
  },
  relatedRatingText: {
    fontSize: 10,
    color: "#4CAF50",
    marginLeft: 2,
    fontWeight: "500",
  },
  relatedPurchasedText: {
    fontSize: 9,
    color: "#999",
  },
  footerCartBtnWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#fff",
    zIndex: 20,
    paddingBottom: Platform.OS === "ios" ? 24 : 50,
    paddingTop: 7,
    alignItems: "center",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#ECECEC",
  },
  footerCartBg: {
    width: width,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  cartBtn: {
    backgroundColor: "#FFB84D",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    width: width - 32,
    height: 50,
    elevation: 2,
    shadowColor: "#160000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  cartBtnText: { fontWeight: "700", color: "#222", fontSize: 19 },
});

export default DealDetailScreen;
