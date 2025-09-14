import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { Text as TextTheme } from './Theme';

const FilteredProductsDisplay = () => {
  const { products, filteredProducts, loading, error } = useSelector((state) => state.product);

  if (loading) {
    return (
      <View style={styles.container}>
        <TextTheme fontFamily="regular" fontSize="md">Loading products...</TextTheme>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <TextTheme fontFamily="regular" fontSize="md" style={styles.errorText}>Error: {error || 'Unknown error'}</TextTheme>
      </View>
    );
  }

  if (!filteredProducts || filteredProducts.length === 0) {
    return (
      <View style={styles.container}>
        <TextTheme fontFamily="regular" fontSize="md">No products found</TextTheme>
      </View>
    );
  }

  const renderProduct = ({ item, index }) => (
    <View style={styles.productItem}>
      <TextTheme fontFamily="semiBold" fontSize="sm">{`${index + 1}. ${item.title || item.productTitle || 'Product'}`}</TextTheme>
      <TextTheme fontFamily="regular" fontSize="xs">{`Price: ₹${item.price || item.costPerItem || '0.00'}`}</TextTheme>
      <TextTheme fontFamily="regular" fontSize="xs">{`Type: ${item.productSoldIndividually === '0' ? 'Rental' : 'Buying'}`}</TextTheme>
    </View>
  );

  return (
    <View style={styles.container}>
      <TextTheme fontFamily="semiBold" fontSize="md" style={styles.header}>
        {`Filtered Products (${filteredProducts.length})`}
      </TextTheme>
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item, index) => item._id || item.id || index.toString()}
        style={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  header: {
    marginBottom: 16,
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
  productItem: {
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  errorText: {
    color: '#ff0000',
    textAlign: 'center',
  },
});

export default FilteredProductsDisplay; 