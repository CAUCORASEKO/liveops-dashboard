<script setup lang="ts">
import { useAuthStore } from '../stores/auth.store';

const auth = useAuthStore();
</script>

<template>
  <div>
    <h1>LiveOps Dashboard</h1>

    <div v-if="auth.user">
      <p><strong>Player ID:</strong> {{ auth.user.id }}</p>
      <p><strong>Role:</strong> {{ auth.user.role }}</p>
    </div>

    <p v-else>Not authenticated</p>
  </div>
</template>