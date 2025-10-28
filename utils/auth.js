import axios from "axios";

const API_KEY = "AIzaSyDZfK_S46Qi85Dl8GZM1C4hSZaK3ArkgZI";

async function authenticte(mode, email, password) {
  const url = `https://identitytoolkit.googleapis.com/v1/accounts:${mode}?key=${API_KEY}
`;

  const response = await axios.post(url, {
    email,
    password,
    returnSecureToken: true,
  });

  const token = response.data.idToken;

  return token;
}

export function createUser(email, password) {
  return authenticte("signUp", email, password);
}

export function logIn(email, password) {
  return authenticte("signInWithPassword", email, password);
}
