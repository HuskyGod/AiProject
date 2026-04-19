
import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
  Platform,
} from 'react-native';
import RNIap, {
  purchaseUpdatedListener,
  purchaseErrorListener,
  type Product,
  type Purchase,
  type Subscription,
} from 'react-native-iap';

const App = () => {
  const [products, setProducts] = useState<(Product | Subscription)[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [subscribed, setSubscribed] = useState<boolean>(false);

  // 订阅产品ID (根据实际情况修改)
  const subscriptionIds = Platform.select({
    ios: ['com.example.subscription.monthly', 'com.example.subscription.yearly'],
    android: ['f1_subscribe_week'],
  });

  useEffect(() => {
    initializeIAPConnection();
    
    // 监听购买更新
    const purchaseUpdateSubscription = purchaseUpdatedListener(
      async (purchase: Purchase) => {
        console.log('Purchase Successful', purchase);
        const receipt = purchase.transactionReceipt;
        if (receipt) {
          try {
            // 确认购买
            if (Platform.OS === 'ios') {
              await RNIap.finishTransaction(purchase, true);
            } else if (Platform.OS === 'android') {
              await RNIap.finishTransaction(purchase, true);
            }
            
            // 激活订阅
            setSubscribed(true);
            Alert.alert('订阅成功', '您已成功订阅我们的服务');
          } catch (error) {
            console.log('Error finishing transaction', error);
          }
        }
      }
    );

    // 监听购买错误
    const purchaseErrorSubscription = purchaseErrorListener(
      (error) => {
        console.log('Purchase Error', error);
        Alert.alert('订阅失败', error.message);
      }
    );

    return () => {
      purchaseUpdateSubscription.remove();
      purchaseErrorSubscription.remove();
    };
  }, []);

  const initializeIAPConnection = async () => {
    try {
      await RNIap.initConnection();
      if (Platform.OS === 'android') {
        await RNIap.flushFailedPurchasesCachedAsPendingAndroid();
      } else {
        await RNIap.clearTransactionIOS();
      }
      await getProducts();
    } catch (error) {
      console.log('Error initializing IAP', error);
    }
  };

  const getProducts = async () => {
    try {
      const products = await RNIap.getSubscriptions(subscriptionIds);
      console.log('Products:', products)
      setProducts(products);
    } catch (error) {
      console.log('Error fetching products', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async (sku: string) => {
    try {
      setLoading(true);
      await RNIap.requestSubscription(sku);
    } catch (error) {
      console.log('Error purchasing', error);
    } finally {
      setLoading(false);
    }
  };

  const restorePurchases = async () => {
    try {
      setLoading(true);
      await RNIap.getAvailablePurchases();
      Alert.alert('恢复成功', '已恢复您的订阅');
    } catch (error) {
      console.log('Error restoring purchases', error);
      Alert.alert('恢复失败', '无法恢复订阅');
    } finally {
      setLoading(false);
    }
  };

  const renderProduct = (product: Product | Subscription) => (
    // // <View key={product.productId} style={styles.productContainer}>
    //   <View style={styles.productInfo}>
    //     {/* <Text style={styles.productTitle}>{product.title}</Text> */}
    //     <Text style={styles.productDescription}>{product.description}</Text>
    //     <Text style={styles.productPrice}>
    //       {/* {product.localizedPrice || product.price} */}
    //     </Text>
    //   </View>
    //   <TouchableOpacity
    //     style={styles.purchaseButton}
    //     onPress={() => handlePurchase(product.productId)}
    //     disabled={loading}
    //   >
    //     <Text style={styles.purchaseButtonText}>
    //       {loading ? '处理中...' : '订阅'}
    //     </Text>
    //   </TouchableOpacity>
    // </View>
    <View />
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.header}>高级订阅服务</Text>
        
        {subscribed && (
          <View style={styles.statusContainer}>
            <Text style={styles.statusText}>您已订阅高级服务</Text>
          </View>
        )}
        
        {loading ? (
          <Text style={styles.loadingText}>加载中...</Text>
        ) : (
          <View style={styles.productsContainer}>
            {products.map(renderProduct)}
          </View>
        )}
        
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={restorePurchases}
          >
            <Text style={styles.actionButtonText}>恢复购买</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  statusContainer: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  statusText: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  loadingText: {
    textAlign: 'center',
    fontSize: 18,
    marginTop: 50,
    color: '#666',
  },
  productsContainer: {
    marginBottom: 30,
  },
  productContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  productInfo: {
    marginBottom: 15,
  },
  productTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  productDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  productPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  purchaseButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  purchaseButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  actionButton: {
    backgroundColor: '#FF9800',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default App;
