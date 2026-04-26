<template>
  <q-page class="q-pa-md">
    <q-card flat bordered>
      <q-card-section>
        <div class="text-h5">Зачисленные абитуриенты</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <q-table
          flat
          bordered
          row-key="personId"
          :rows="enrollments"
          :columns="columns"
          :loading="loading"
        >
          <template #body-cell-type="scope">
            <q-td :props="scope">
              {{ scope.value === 0 ? 'Бюджет' : 'Платное' }}
            </q-td>
          </template>
        </q-table>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useApplicants } from 'src/composables/useApplicants';

const { enrollments, loading, fetchEnrollments } = useApplicants();

const columns = [
  { name: 'personId', label: 'ИД', field: 'personId', align: 'left' as const },
  { name: 'name', label: 'ФИО', field: 'name', align: 'left' as const },
  { name: 'speciality', label: 'Специальность', field: 'speciality', align: 'left' as const },
  { name: 'type', label: 'Форма', field: 'type', align: 'left' as const },
];

onMounted(() => {
  fetchEnrollments();
});
</script>