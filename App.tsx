import { StyleSheet, Text, View, ScrollView } from "react-native";
import React from "react";


const App = () => {
  const products = [
    { id: 1, name: "Absolut", price: 2350 },
    { id: 2, name: "Smirnoff", price: 2350 },
    { id: 3, name: "Grey Goos", price: 2430 },
    { id: 4, name: "Belvedere", price: 22340 },
    { id: 5, name: "Bombay Sapphire", price: 2530 },
    { id: 6, name: "Tanquerayา", price: 2320 },
    { id: 7, name: "Beefeater", price: 2560 },
    { id: 8, name: "Hendrick’s", price: 2430 },
    { id: 9, name: "Jack Daniel’s", price: 2750 },
    { id: 10, name: "Jameson", price: 2980 },
    { id: 11, name: "Johnnie Walker", price: 2900 },
    { id: 12, name: "Chivas Regal", price: 2780 },
    { id: 13, name: "Bacardi", price: 2780 },
    { id: 14, name: "Captain Morgan", price: 2660 },
    { id: 15, name: "Havana Club", price: 240 },
    { id: 16, name: "Mount Gay", price: 290 },
    { id: 17, name: "Patrón", price: 280 },
    { id: 18, name: "José Cuervo", price: 260 },
    { id: 19, name: "Don Julio", price: 350 },
    { id: 20, name: "Hennessy", price: 2040 },
  ];














  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.topic}>20 เครื่องดื่มยอดนิยม</Text>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        {products.map((p) => (
          <View style={styles.card} key={p.id}>
            <Text style={styles.index}>[{p.id}]</Text>
            <Text style={styles.title}>{p.name}</Text>
            <Text style={styles.price}>{p.price}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );



};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,

  },
  header: {
    backgroundColor: '#fff',




  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    elevation: 8,
    width: "100%",
    maxWidth: 450,
  },
  body: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    backgroundColor: "black",
    gap: 15,
    minHeight: "100%",
  },
  topic: {
    fontSize: 30,
    fontWeight: '700',
    color: '#ffffffff',
    textAlign: "center",
    backgroundColor: "black",


  },

  index: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1d1d1f',
    marginBottom: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1d1d1f',
    marginBottom: 4,
  },
  price: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1d1d1f',
    marginBottom: 4,
  },

})