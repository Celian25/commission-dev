<template>
  <q-table
    flat
    bordered
    row-key="personId"
    :rows="rows"
    :columns="columns"
    :pagination="{ rowsPerPage: 10, sortBy: 'totalScore', descending: true }"
  >
    <template #body-cell-rank="scope">
      <q-td :props="scope">{{ scope.pageIndex + 1 }}</q-td>
    </template>
    <template #body-cell-enrollmentType="scope">
      <q-td :props="scope">
        <q-select
          v-model="selectedTypes[scope.row.personId]"
          dense
          outlined
          :options="enrollmentOptions"
          emit-value
          map-options
        />
      </q-td>
    </template>
    <template #body-cell-actions="scope">
      <q-td :props="scope">
        <q-btn
          color="positive"
          label="Зачислить"
          :disable="scope.row.status === 'enrolled'"
          @click="enroll(scope.row.personId)"
        />
      </q-td>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { Applicant, EnrollmentType } from 'src/types/applicant';

defineProps<{ rows: Applicant[] }>();

const emit = defineEmits<{
  (e: 'enroll', payload: { personId: number; enrollmentType: EnrollmentType }): void;
}>();

const selectedTypes = reactive<Record<number, EnrollmentType>>({});

const enrollmentOptions = [
  { label: 'Бюджет', value: 'budget' },
  { label: 'Платное', value: 'paid' },
];

const columns = [
  { name: 'rank', label: '#', field: 'rank', align: 'left' as const },
  { name: 'personId', label: 'PersonID', field: 'personId', align: 'left' as const },
  { name: 'name', label: 'ФИО', field: 'name', align: 'left' as const },
  { name: 'speciality', label: 'Специальность', field: 'speciality', align: 'left' as const },
  { name: 'totalScore', label: 'Баллы', field: 'totalScore', align: 'left' as const, sortable: true },
  { name: 'enrollmentType', label: 'Форма обучения', field: 'enrollmentType', align: 'left' as const },
  { name: 'actions', label: '', field: 'actions', align: 'right' as const },
];

const enroll = (personId: number) => {
  emit('enroll', { personId, enrollmentType: selectedTypes[personId] ?? 'budget' });
};
</script>
