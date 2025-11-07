import React, { useReducer } from "react";
import { SafeAreaView, StyleSheet, StatusBar, ScrollView } from "react-native";
import { Card, Title, Paragraph } from "react-native-paper";
import listPokemonsData from "./data/pokemon";
import AjoutPokemon from "./Ajout-pokemon.composant";

// Import du reducer et des actions
import { dataReducer, AJOUTER_POKEMON } from "./reducers/dataReducers";

export default function App() {
  const [pokemons, dispatch] = useReducer(dataReducer, listPokemonsData);
  const handleAddPokemon = (nouveauPokemon) => {
    dispatch({ type: AJOUTER_POKEMON, payload: nouveauPokemon });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <AjoutPokemon onAdd={handleAddPokemon} />
        {pokemons.map((pokemon) => (
          <InfoPokemon key={pokemon.id} pokemon={pokemon} />
        ))}
      </ScrollView>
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
  },
  card: {
    width: 300,
    margin: 20,
    alignSelf: "center",
  },
});
