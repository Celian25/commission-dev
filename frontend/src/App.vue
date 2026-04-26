<template>
  <router-view />
</template>

<script setup lang="ts">
import { useAuth } from 'src/composables/useAuth';

const { restore } = useAuth();
restore();
</script>
