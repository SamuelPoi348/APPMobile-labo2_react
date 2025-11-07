import React from "react";
import { SafeAreaView, StyleSheet, StatusBar } from "react-native";
import InfoPokemon from "../App"; // le composant InfoPokemon est dans App.js
import listPokemons from "../data/pokemon";

export default function PokemonVue() {
  const pokemon = listPokemons[0]; // 👈 on prend le premier Pokémon

  return (
    <SafeAreaView style={styles.container}>
      <InfoPokemon pokemon={pokemon} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: StatusBar.currentHeight || 0,
    backgroundColor: "#f4f4f4",
  },
});
