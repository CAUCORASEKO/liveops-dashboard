// src/router/index.ts


import { createRouter, createWebHistory } from 'vue-router';
import LoginView from '../views/LoginView.vue';
import DashboardView from '../views/DashboardView.vue';
import InventoryView from '../views/InventoryView.vue';
import { requireAuth } from './guards';
import EconomyView from '../views/EconomyView.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    {
      path: '/',
      name: 'dashboard',
      component: DashboardView,
      beforeEnter: requireAuth
    },
    {
      path: '/inventory',
      name: 'inventory',
      component: InventoryView,
      beforeEnter: requireAuth
    },
    
    {
  path: '/economy',
  name: 'economy',
  component: EconomyView,
  beforeEnter: requireAuth
}
  ]
});

export default router;