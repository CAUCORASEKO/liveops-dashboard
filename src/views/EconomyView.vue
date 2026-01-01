
<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { fetchBalance, grantCurrency } from '../api/economy';

const loading = ref(true);
const error = ref<string | null>(null);

const balance = ref({
  gold: 0,
  gems: 0
});

const grantAmount = ref(100);
const grantReason = ref('quest_reward');

async function loadBalance() {
  loading.value = true;
  error.value = null;

  try {
    const data = await fetchBalance();
    balance.value.gold = data.gold;
    balance.value.gems = data.gems;
  } catch (e) {
    error.value = 'Failed to load economy balance';
  } finally {
    loading.value = false;
  }
}

async function grantGold() {
  try {
    await grantCurrency({
      currency: 'gold',
      amount: grantAmount.value,
      reason: grantReason.value
    });

    await loadBalance();
  } catch (e) {
    error.value = 'Failed to grant currency';
  }
}

onMounted(loadBalance);
</script>

<template>
  <div>
    <h2>Player Economy</h2>

    <p v-if="loading">Loading economy...</p>
    <p v-if="error" style="color: red">{{ error }}</p>

    <div v-if="!loading">
      <p><strong>Gold:</strong> {{ balance.gold }}</p>
      <p><strong>Gems:</strong> {{ balance.gems }}</p>

      <hr />

      <h3>Grant Gold</h3>

      <input
        type="number"
        v-model.number="grantAmount"
        min="1"
      />

      <input
        type="text"
        v-model="grantReason"
        placeholder="Reason"
      />

      <button @click="grantGold">Grant</button>
    </div>
  </div>
</template>