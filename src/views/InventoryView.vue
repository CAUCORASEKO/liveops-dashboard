<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { fetchInventory, type InventoryItem } from '../api/inventory';

const items = ref<InventoryItem[]>([]);
const loading = ref(true);
const error = ref<string | null>(null);

onMounted(async () => {
  try {
    items.value = await fetchInventory();
  } catch (e) {
    error.value = 'Failed to load inventory';
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div>
    <h2>Player Inventory</h2>

    <p v-if="loading">Loading inventory...</p>

    <p v-else-if="error" style="color: red">
      {{ error }}
    </p>

    <table v-else-if="items.length">
      <thead>
        <tr>
          <th>Item</th>
          <th>Rarity</th>
          <th>Quantity</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in items" :key="item.id">
          <td>{{ item.type }}</td>
          <td>{{ item.rarity }}</td>
          <td>{{ item.quantity }}</td>
        </tr>
      </tbody>
    </table>

    <p v-else>No items found.</p>
  </div>
</template>