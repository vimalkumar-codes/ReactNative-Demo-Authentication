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

  console.log(response);
}

export async function createUser(email, password) {
  await authenticte("signUp", email, password);
}

export async function logIn(email, password) {
  await authenticte("signInWithPassword", email, password);
}
