import axios from "axios";

const API_KEY = "AIzaSyDZfK_S46Qi85Dl8GZM1C4hSZaK3ArkgZI";

export async function createUser(email, password) {
  const response = await axios.post(
    "https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + API_KEY,
    {
      email,
      password,
      returnSecureToken: true,
    }
  );
}
