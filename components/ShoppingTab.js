import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Image,
  Alert,
  Modal,
} from 'react-native';
import { Feather } from '@expo/vector-icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const PRODUCTS = [
  {
    id: 1,
    name: 'Used Agility Cone Set',
    category: 'Equipment',
    price: 120,
    rating: 4.5,
    image: require('../assets/used_cones.jpg'),
    desc: 'Set of 15 used training cones. Minor scuffs on bottom but fully functional.',
  },
  {
    id: 2,
    name: 'Pre-owned Nike Soccer Ball',
    category: 'Equipment',
    price: 180,
    rating: 4.6,
    image: require('../assets/used_soccer_ball.jpg'),
    desc: 'Size 5 Nike training ball. Weathered surface but holds air perfectly.',
  },
  {
    id: 3,
    name: 'Second-hand Speed Jump Rope',
    category: 'Fitness Gear',
    price: 80,
    rating: 4.4,
    image: require('../assets/used_jump_rope.jpg'),
    desc: 'Adjustable steel wire speed rope. Handle grip has minor signs of wear.',
  },
  {
    id: 4,
    name: 'Pre-loved Resistance Band Set',
    category: 'Fitness Gear',
    price: 90,
    rating: 4.3,
    image: require('../assets/used_resistance_bands.jpg'),
    desc: 'Set of 4 heavy-duty loop resistance bands. Sanitized and safety-checked.',
  },
  {
    id: 5,
    name: 'Pre-owned Wilson Tennis Racket',
    category: 'Rackets',
    price: 320,
    rating: 4.8,
    image: require('../assets/used_tennis_racket.jpg'),
    desc: 'Wilson junior tennis racket. Fresh grip tape added. Frame has cosmetic scratches.',
  },
  {
    id: 6,
    name: 'Gently Used Boxing Gloves (12oz)',
    category: 'Fitness Gear',
    price: 260,
    rating: 4.7,
    image: require('../assets/used_boxing_gloves.jpg'),
    desc: 'Everlast boxing gloves (12oz). Cleaned, deodorized, and sanitized. Normal wrist fold marks.',
  },
];

export default function ShoppingTab({ theme, isDarkMode }) {
  const [coins, setCoins] = useState(1250);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [redeemedProduct, setRedeemedProduct] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleRedeem = (product) => {
    if (coins >= product.price) {
      setCoins(coins - product.price);
      setRedeemedProduct(product);
      setModalVisible(true);
    } else {
      Alert.alert('Insufficient Balance', `You need ${product.price - coins} more MQ Coins to redeem this item.`);
    }
  };

  const filteredProducts = selectedCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <View style={styles.shopTabContent}>
      
      {/* Header Info */}
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <Text style={[styles.tabTitle, { color: theme.textPrimary }]}>MQ Second-Hand Bazaar</Text>
          <Text style={[styles.tabDesc, { color: theme.textSecondary }]}>
            Redeem pre-loved, gently used sports equipment and fitness gear using your MQ Coins.
          </Text>
        </View>
        <View style={[styles.coinCard, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}>
          <Text style={styles.coinLabel}>Coins Balance</Text>
          <Text style={styles.coinValue}>🪙 {coins}</Text>
        </View>
      </View>

      {/* Category Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryScrollContent}
      >
        {['All', 'Equipment', 'Rackets', 'Fitness Gear'].map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryChip,
              selectedCategory === cat ? styles.categoryChipActive : { backgroundColor: theme.cardBackground, borderColor: theme.borderColor },
            ]}
            onPress={() => setSelectedCategory(cat)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.categoryChipLabel,
                selectedCategory === cat ? styles.categoryChipLabelActive : { color: theme.textSecondary },
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Products Grid */}
      <View style={styles.productsGrid}>
        {filteredProducts.map((product) => (
          <View
            key={product.id}
            style={[styles.productCard, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}
          >
            <Image source={product.image} style={styles.productImg} resizeMode="cover" />
            <View style={styles.productInfo}>
              <Text style={[styles.productName, { color: theme.textPrimary }]} numberOfLines={1}>
                {product.name}
              </Text>
              <Text style={[styles.productDesc, { color: theme.textSecondary }]} numberOfLines={2}>
                {product.desc}
              </Text>
              
              <View style={styles.productPriceRow}>
                <Text style={styles.productPrice}>🪙 {product.price}</Text>
                <TouchableOpacity
                  style={[
                    styles.redeemBtn,
                    { backgroundColor: coins >= product.price ? '#FFCC00' : 'rgba(156,163,175,0.2)' }
                  ]}
                  onPress={() => handleRedeem(product)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.redeemBtnText, { color: coins >= product.price ? '#121316' : '#9CA3AF' }]}>
                    Redeem
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </View>

      {/* Success Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalCenteredView}>
          <View style={[styles.modalView, { backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF' }]}>
            <View style={styles.successIconWrapper}>
              <Feather name="check-circle" size={40} color="#22C55E" />
            </View>
            <Text style={[styles.modalTitle, { color: theme.textPrimary }]}>Redeemed Successfully!</Text>
            <Text style={[styles.modalText, { color: theme.textSecondary }]}>
              You have successfully redeemed the <Text style={{ fontWeight: '800' }}>{redeemedProduct?.name}</Text> for <Text style={{ fontWeight: '800' }}>🪙 {redeemedProduct?.price} MQ Coins</Text>.
            </Text>
            <TouchableOpacity
              style={styles.modalCloseBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.modalCloseText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  shopTabContent: {
    width: '100%',
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 24,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerLeft: {
    flex: 1,
    paddingRight: 10,
  },
  tabTitle: {
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 6,
  },
  tabDesc: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
  },
  coinCard: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
  },
  coinLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  coinValue: {
    fontSize: 14,
    fontWeight: '900',
    color: '#FFCC00',
  },
  categoryScroll: {
    marginHorizontal: -24,
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  categoryScrollContent: {
    flexDirection: 'row',
    paddingRight: 40,
  },
  categoryChip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
  },
  categoryChipActive: {
    backgroundColor: '#FFCC00',
    borderColor: '#FFCC00',
  },
  categoryChipLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
  categoryChipLabelActive: {
    color: '#121316',
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  productCard: {
    width: '48%',
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 16,
    overflow: 'hidden',
  },
  productImg: {
    width: '100%',
    height: 100,
  },
  productInfo: {
    padding: 10,
  },
  productName: {
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 2,
  },
  productDesc: {
    fontSize: 9.5,
    lineHeight: 13,
    fontWeight: '500',
    marginBottom: 8,
    height: 26,
  },
  productPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productPrice: {
    fontSize: 12,
    fontWeight: '900',
    color: '#FFCC00',
  },
  redeemBtn: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  redeemBtnText: {
    fontSize: 9.5,
    fontWeight: '900',
  },
  modalCenteredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    width: '80%',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  successIconWrapper: {
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 10,
  },
  modalText: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 20,
  },
  modalCloseBtn: {
    width: '100%',
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFCC00',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCloseText: {
    color: '#121316',
    fontSize: 13,
    fontWeight: '800',
  },
});
