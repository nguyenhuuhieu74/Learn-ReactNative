import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

const Explore = () => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.text1}>Assignment Coffee Shop</Text>
        <Text style={styles.text2}>Opening Hour : Presumably never</Text>
      </View>

      <View style={styles.bottomSection}>
        <Text style={styles.text3}>Location : Somewhere in the universe</Text>
        <Text style={styles.text4}>Contact : 123-456-7890</Text>
      </View>
    </View>
  );
};

export default Explore;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#000',
  },
  text1: {
    color: 'white',
    fontSize: 42,
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    marginBottom: 10,
  },
  text2: {
    color: 'white',
    fontSize: 24,
    textAlign: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  text3: {
    color: 'white',
    fontSize: 24,
    textAlign: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    marginBottom: 5,
  },
  text4: {
    color: 'white',
    fontSize: 24,
    textAlign: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  bottomSection: {
    position: 'absolute',
    bottom: 10, 
    left: 0,
    right: 0,
    alignItems: 'center',
  },
});
