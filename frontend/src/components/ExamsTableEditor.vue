<template>
  <q-table flat bordered row-key="id" :rows="displayRows" :columns="columns">
    <template #top>
      <div class="row full-width justify-between items-center">
        <div class="text-h6">Результаты экзаменов</div>
        <q-btn
          color="primary"
          outline
          icon="add"
          label="Добавить"
          @click="addRow"
          :disable="displayRows.length >= 3"
        />
      </div>
    </template>
    <template #body-cell-subject="scope">
      <q-td :props="scope">
        <q-select
          v-model="scope.row.subject"
          dense
          outlined
          :options="subjects"
        />
      </q-td>
    </template>
    <template #body-cell-score="scope">
      <q-td :props="scope">
        <q-input
          v-model.number="scope.row.score"
          dense
          outlined
          type="number"
          min="0"
          max="100"
        />
      </q-td>
    </template>
    <template #body-cell-egeNumber="scope">
      <q-td :props="scope">
        <q-input v-model="scope.row.egeNumber" dense outlined />
      </q-td>
    </template>
    <template #body-cell-actions="scope">
      <q-td :props="scope">
        <q-btn flat dense icon="delete" color="negative" @click="removeRow(scope.row.id)" />
      </q-td>
    </template>
    <template #bottom>
      <div class="q-pa-md full-width text-subtitle1">
        <span v-if="hasInvalidScore" class="text-negative">
          Один или несколько экзаменов имеют балл больше 100.
        </span>
        <span v-else>
          Суммарный балл: <b>{{ total }}</b>
        </span>
      </div>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useQuasar } from 'quasar';
import { Exam } from 'src/types/applicant';

const $q = useQuasar();
const props = defineProps<{
  rows: Exam[];
  subjects: string[];
}>();

const emit = defineEmits<{
  (e: 'update:rows', value: Exam[]): void;
}>();

const displayRows = ref<Exam[]>([]);

const init = () => {
  displayRows.value = props.rows.map(item => ({ ...item }));
};

watch(
  () => props.rows,
  () => {
    init();
  },
  { deep: true, immediate: true }
);

watch(
  displayRows,
  () => {
    emit('update:rows', displayRows.value.map(item => ({ ...item })));
  },
  { deep: true }
);

const emitUpdate = () => {
  emit('update:rows', displayRows.value.map(item => ({ ...item })));
};

const columns = [
  { name: 'subject', label: 'Предмет', field: 'subject', align: 'left' as const },
  { name: 'score', label: 'Баллы (0-100)', field: 'score', align: 'left' as const },
  { name: 'egeNumber', label: 'Номер ЕГЭ', field: 'egeNumber', align: 'left' as const },
  { name: 'actions', label: '', field: 'actions', align: 'right' as const },
];

const total = computed(() => displayRows.value.reduce((sum, row) => sum + Number(row.score || 0), 0));
const hasInvalidScore = computed(() => displayRows.value.some((row) => Number(row.score) > 100));

const addRow = () => {
  if (displayRows.value.length >= 3) {
    $q.notify({
      type: 'warning',
      message: 'Максимум 3 экзамена',
    });
    return;
  }
  displayRows.value.push({
    id: Date.now(),
    subject: '',
    score: 0,
    egeNumber: '',
  });
  emitUpdate();
};

const removeRow = (id: number) => {
  displayRows.value = displayRows.value.filter((item) => item.id !== id);
  emitUpdate();
};
</script>
