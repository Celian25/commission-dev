<template>
  <q-page class="q-pa-md">
    <q-card flat bordered class="q-pa-md">
      <div class="text-h5 q-mb-md">{{ isEdit ? 'Редактирование абитуриента' : 'Регистрация абитуриента' }}</div>
      <ApplicantForm
        :specialities="specialities"
        :registrars="registrars"
        :regions="regions"
        :loading="loading"
        :initial-value="editableApplicant"
        :submit-label="isEdit ? 'Сохранить изменения' : 'Сохранить'"
        :reset-on-submit="!isEdit"
        @submit="handleSubmit"
      />
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useQuasar } from 'quasar';
import { useRoute, useRouter } from 'vue-router';
import ApplicantForm from 'src/components/ApplicantForm.vue';
import { useApplicants } from 'src/composables/useApplicants';
import { ApplicantCreatePayload } from 'src/types/applicant';

const $q = useQuasar();
const route = useRoute();
const router = useRouter();
const { createApplicant, updateApplicant, getById, specialities, registrars, regions, loading, fetchRegions, fetchRegistrars, fetchSpecialities } = useApplicants();

onMounted(() => {
  fetchRegions();
  fetchRegistrars();
  fetchSpecialities();
});

const editId = computed(() => Number(route.query.editId));
const isEdit = computed(() => Number.isFinite(editId.value) && !Number.isNaN(editId.value));
const editableApplicant = computed(() => (isEdit.value ? getById(editId.value) ?? null : null));

const handleSubmit = async (payload: ApplicantCreatePayload) => {
  if (isEdit.value && editableApplicant.value) {
    const updated = await updateApplicant(editId.value, payload);
    if (updated) {
      $q.notify({
        type: 'positive',
        message: `Данные абитуриента ${updated.personId} обновлены`,
      });
      await router.push('/applicants');
    }
    return;
  }
  const created = await createApplicant(payload);
  $q.notify({
    type: 'positive',
    message: `Абитуриент сохранен, ИД абитуриента: ${created.personId}`,
  });
  await router.push('/applicants');
};
</script>
