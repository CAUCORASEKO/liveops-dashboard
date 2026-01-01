<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth.store';
import { useRouter } from 'vue-router';

const username = ref('');
const password = ref('');
const error = ref('');

const auth = useAuthStore();
const router = useRouter();

async function submit() {
  error.value = '';

  try {
    await auth.login(username.value, password.value);
    router.push('/');
  } catch (err) {
    error.value = 'Invalid credentials';
  }
}
</script>

<template>
  <div>
    <h1>LiveOps Login</h1>

    <form @submit.prevent="submit">
      <input v-model="username" placeholder="Username" />
      <input v-model="password" type="password" placeholder="Password" />

      <button type="submit">Login</button>
    </form>

    <p v-if="error" style="color: red">{{ error }}</p>
  </div>
</template>