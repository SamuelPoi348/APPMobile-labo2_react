// /reducers/dataReducers.js

export const AJOUTER_POKEMON = "AJOUTER_POKEMON";

// Reducer pour gérer la liste des pokémons
export function dataReducer(state, action) {
  switch (action.type) {
    case AJOUTER_POKEMON:
      return [action.payload, ...state]; // ajoute en début de liste
    default:
      return state;
  }
}
