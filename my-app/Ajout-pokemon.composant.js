import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

export default function AjoutPokemon({ onAdd }) {
  // états locaux pour chaque champ du formulaire
  const [nom, setNom] = useState("");
  const [type, setType] = useState("");
  const [pouvoir, setPouvoir] = useState("");
  const [description, setDescription] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");

  const handleAdd = () => {
    if (!nom || !type || !pouvoir) return; // champs obligatoires

    const nouveauPokemon = {
      id: Date.now(), // simple id unique
      nom,
      type,
      pouvoir,
      description,
      avatarUrl,
    };

    onAdd(nouveauPokemon); // on envoie le nouveau Pokémon à App.js

    // réinitialiser le formulaire
    setNom("");
    setType("");
    setPouvoir("");
    setDescription("");
    setAvatarUrl("");
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Nom"
        value={nom}
        onChangeText={setNom}
        style={styles.input}
      />
      <TextInput
        placeholder="Type"
        value={type}
        onChangeText={setType}
        style={styles.input}
      />
      <TextInput
        placeholder="Pouvoir"
        value={pouvoir}
        onChangeText={setPouvoir}
        style={styles.input}
      />
      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
      />
      <TextInput
        placeholder="URL de l'avatar"
        value={avatarUrl}
        onChangeText={setAvatarUrl}
        style={styles.input}
      />
      <Button title="Ajouter Pokémon" onPress={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    marginBottom: 10,
    padding: 10,
  },
});
