const TOKEN_KEY = "auth_token";

// Simuler un backend
const fakeUser = {
  email: "test@example.com",
  password: "password123",
};

const authService = {
  login(email, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === fakeUser.email && password === fakeUser.password) {
          localStorage.setItem(TOKEN_KEY, "fake-jwt-token");
          resolve();
        } else {
          reject(new Error("Email ou mot de passe invalide"));
        }
      }, 1000);
    });
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY);
  },

  isAuthenticated() {
    return !!localStorage.getItem(TOKEN_KEY);
  },

  register(formData) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (formData.email && formData.password) {
          localStorage.setItem(TOKEN_KEY, "fake-jwt-token");
          resolve();
        } else {
          reject(new Error("Données d'inscription invalides"));
        }
      }, 1000);
    });
  },
};

export default authService;
