import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import PokemonVue from "./vues/pokemon.vue";

export default function App() {
  return <PokemonVue />;
}

// 👇 composant InfoPokemon défini dans le même fichier
export function InfoPokemon({ pokemon }) {
  if (!pokemon) return null;

  return (
    <View style={styles.card}>
      <Image source={{ uri: pokemon.avatarUrl }} style={styles.avatar} />
      <Text style={styles.nom}>{pokemon.nom}</Text>
      <Text style={styles.type}>Type : {pokemon.type}</Text>
      <Text style={styles.pouvoir}>Pouvoir : {pokemon.pouvoir}</Text>
      <Text style={styles.description}>{pokemon.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 20,
    padding: 20,
    backgroundColor: "white",
    borderRadius: 10,
    alignItems: "center",
    elevation: 3,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 10,
  },
  nom: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 5,
  },
  type: {
    fontSize: 16,
    color: "gray",
  },
  pouvoir: {
    fontSize: 16,
    color: "#555",
  },
  description: {
    marginTop: 10,
    textAlign: "center",
  },
});
