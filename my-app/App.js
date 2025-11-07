import React, { useState } from "react";
import { StyleSheet, SafeAreaView, StatusBar } from "react-native";
import { Card, Title, Paragraph } from "react-native-paper";
import listPokemonsData from "./data/pokemon"; // tableau initial

export default function App() {
  // ✅ On crée un state pour la liste des pokémons
  const [pokemons, setPokemons] = useState(listPokemonsData);

  const pokemon = pokemons[0]; // on affiche le premier Pokémon pour l'exercice

  return (
    <SafeAreaView style={styles.container}>
      <InfoPokemon pokemon={pokemon} />
    </SafeAreaView>
  );
}

// Composant InfoPokemon
export function InfoPokemon({ pokemon }) {
  if (!pokemon) return null;

  return (
    <Card style={styles.card}>
      <Card.Cover source={{ uri: pokemon.avatarUrl }} />
      <Card.Content>
        <Title>{pokemon.nom}</Title>
        <Paragraph>Type : {pokemon.type}</Paragraph>
        <Paragraph>Pouvoir : {pokemon.pouvoir}</Paragraph>
        <Paragraph>{pokemon.description}</Paragraph>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: StatusBar.currentHeight || 0,
    backgroundColor: "#f4f4f4",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: 300,
    margin: 20,
  },
});
