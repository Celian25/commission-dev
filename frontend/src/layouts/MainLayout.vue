<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />
        <q-toolbar-title>Информационная система приемной комиссии</q-toolbar-title>
        <q-badge color="secondary" :label="currentRole" />
        <q-btn flat dense icon="logout" label="Выйти" @click="onLogout" />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list padding>
        <q-item-label header>Навигация</q-item-label>
        <q-item
          v-for="item in navItems"
          :key="item.to"
          clickable
          :to="item.to"
          exact
          active-class="bg-blue-1 text-primary"
        >
          <q-item-section avatar>
            <q-icon :name="item.icon" />
          </q-item-section>
          <q-item-section>{{ item.label }}</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from 'src/composables/useAuth';
import { useUserStore } from 'src/stores/user';

const leftDrawerOpen = ref(true);
const router = useRouter();
const { logout } = useAuth();
const userStore = useUserStore();

const currentRole = computed(() => userStore.currentRole);
const navItems = computed(() => [
  { to: '/applicants/new', label: 'Регистрация', icon: 'person_add' },
  { to: '/applicants', label: 'Абитуриенты', icon: 'groups' },
  { to: '/enrolled', label: 'Зачисленные', icon: 'school' },
  ...(userStore.hasReportsAccess ? [{ to: '/reports', label: 'Отчеты', icon: 'bar_chart' }] : []),
]);

const toggleLeftDrawer = () => {
  leftDrawerOpen.value = !leftDrawerOpen.value;
};

const onLogout = async () => {
  logout();
  await router.replace('/login');
};
</script>
