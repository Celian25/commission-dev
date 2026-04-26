<template>
  <q-page class="q-pa-md">
    <q-banner v-if="!applicant" rounded class="bg-negative text-white">
      Абитуриент не найден.
    </q-banner>
    <ApplicantInfoCard v-else :applicant="applicant" />
  </q-page>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import ApplicantInfoCard from 'src/components/ApplicantInfoCard.vue';
import { useApplicants } from 'src/composables/useApplicants';

const route = useRoute();
const { getById } = useApplicants();

const applicant = computed(() => {
  const id = Number(route.params.id);
  return Number.isNaN(id) ? null : getById(id);
});
</script>
