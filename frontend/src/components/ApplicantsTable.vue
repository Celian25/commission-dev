<template>
  <q-table
    flat
    bordered
    row-key="personId"
    :rows="rows"
    :columns="columns"
    :loading="loading"
    :pagination="pagination"
    @request="onRequest"
    :rows-per-page-options="[12, 25, 50]"
  >
    <template #top>
      <div class="row full-width items-center q-col-gutter-md">
        <div class="col-12 col-md-3 text-h6">Список абитуриентов</div>
        <q-input v-model="search" dense outlined class="col-12 col-md-6" label="Поиск (ФИО, ИД абитуриента)" @update:model-value="onSearchChanged">
          <template #append>
            <q-icon name="search" />
          </template>
        </q-input>
      </div>
    </template>
    <template #bottom="scope">
      <div class="row full-width items-center justify-between">
        <div class="text-caption">
          Всего: {{ scope.pagination.rowsNumber }}
        </div>
        <q-pagination
          v-model="scope.pagination.page"
          :max="Math.ceil(scope.pagination.rowsNumber / scope.pagination.rowsPerPage)"
          :max-pages="7"
          boundary-numbers
          direction-links
          push
          @update:model-value="handlePageChange(scope.pagination.page, scope.pagination.rowsPerPage, scope.pagination.rowsNumber)"
        />
      </div>
    </template>
    <template #body-cell-birth="scope">
      <q-td :props="scope" class="text-center">{{ formatDate(scope.value) }}</q-td>
    </template>
    <template #body-cell-photo="scope">
      <q-td :props="scope">
        <q-avatar size="48px" color="primary" text-color="white" icon="person" />
      </q-td>
    </template>
    <template #body-cell-money="scope">
      <q-td :props="scope">
        <q-badge :color="scope.value ? 'positive' : 'negative'" :label="scope.value ? 'Да' : 'Нет'" />
      </q-td>
    </template>
    <template #body-cell-specialityScore="scope">
      <q-td :props="scope" class="text-center">
        {{ scope.value ?? 0 }}
      </q-td>
    </template>
    <template #body-cell-contract="scope">
      <q-td :props="scope">
        <q-badge :color="scope.value ? 'positive' : 'negative'" :label="scope.value ? 'Да' : 'Нет'" />
      </q-td>
    </template>
    <template #body-cell-actions="scope">
      <q-td :props="scope">
        <q-btn flat round dense icon="more_vert" color="primary">
          <q-menu anchor="bottom right" self="top right">
            <q-list dense style="min-width: 220px">
              <q-item clickable v-close-popup @click="$emit('view', scope.row.personId)">
                <q-item-section avatar><q-icon name="visibility" /></q-item-section>
                <q-item-section>Просмотр</q-item-section>
              </q-item>
              <q-item clickable v-close-popup @click="$emit('edit', scope.row.personId)">
                <q-item-section avatar><q-icon name="edit" /></q-item-section>
                <q-item-section>Редактировать</q-item-section>
              </q-item>
              <q-item clickable v-close-popup @click="$emit('exams', scope.row.personId)">
                <q-item-section avatar><q-icon name="fact_check" /></q-item-section>
                <q-item-section>Добавить экзамены</q-item-section>
              </q-item>
              <q-item clickable v-close-popup @click="$emit('enroll', scope.row.personId)">
                <q-item-section avatar><q-icon name="how_to_reg" /></q-item-section>
                <q-item-section>Зачислить</q-item-section>
              </q-item>
            </q-list>
          </q-menu>
        </q-btn>
      </q-td>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { Applicant } from 'src/types/applicant';
import { formatDate } from 'src/utils/date';

const emit = defineEmits([
  'view',
  'edit',
  'exams',
  'enroll',
  'request'
]);

const props = defineProps<{
  rows: Applicant[];
  loading?: boolean;
  pagination: any;
  showSpecialityScore?: boolean;
}>();

const search = ref('');
let searchTimeout: number | null = null;

const onSearchChanged = () => {
  if (searchTimeout) {
    clearTimeout(searchTimeout);
  }
  searchTimeout = window.setTimeout(() => {
    emit('request', { pagination: { page: 1, rowsPerPage: props.pagination.rowsPerPage }, search: search.value });
  }, 300);
};

const onRequest = (details: any) => {
  const { page, rowsPerPage } = details.pagination;
  emit('request', { pagination: { page, rowsPerPage }, search: search.value });
};

const handlePageChange = (page: number, rowsPerPage: number, rowsNumber: number) => {
  emit('request', {
    pagination: { page, rowsPerPage, rowsNumber },
    search: search.value,
  });
};

const columns = computed(() => {
  const cols: any[] = [
    { name: 'photo', label: 'Фото', field: 'photo', align: 'center' },
    { name: 'personId', label: 'ИД абитуриента', field: 'personId', sortable: true },
    { name: 'name', label: 'ФИО', field: 'name', sortable: true },
    { name: 'birth', label: 'Дата рождения', field: 'birth', sortable: true },
    { name: 'middle', label: 'Средний балл', field: 'middle', sortable: true },
  ];

  if (props.showSpecialityScore) {
    cols.push({ name: 'specialityScore', label: 'Баллы по спец.', field: 'specialityScore', sortable: true, align: 'center' });
  }

  cols.push(
    { name: 'money', label: 'Возможность оплаты', field: 'money', align: 'center' },
    { name: 'contract', label: 'Наличие договора', field: 'contract', align: 'center' },
    { name: 'actions', label: '' },
  );
  return cols;
});
</script>
