import { defineStore } from 'pinia';

interface User {
  id: string;
  role: string;
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: null as string | null,
    user: null as User | null
  }),

  getters: {
    isAuthenticated: (state) => !!state.token
  },

  actions: {
    async login(username: string, password: string) {
      const res = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      });

      if (!res.ok) {
        throw new Error('Invalid credentials');
      }

      const data = await res.json();
      this.token = data.token;

      // decode minimal JWT payload (no lib needed)
      const payload = JSON.parse(atob(data.token.split('.')[1]));
      this.user = {
        id: payload.id,
        role: payload.role
      };
    },

    logout() {
      this.token = null;
      this.user = null;
    }
  }
});