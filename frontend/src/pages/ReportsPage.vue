<template>
  <q-page class="q-pa-md q-gutter-md">
    <q-card flat bordered class="q-pa-md">
      <div class="row q-col-gutter-md items-end">
        <q-select
          v-model="selectedYear"
          class="col-12 col-md-3"
          label="Год"
          :options="years"
          emit-value
          map-options
          outlined
          dense
        />
        <q-select
          v-model="selectedType"
          class="col-12 col-md-5"
          label="Тип отчета"
          :options="typeOptions"
          emit-value
          map-options
          outlined
          dense
        />
        <div class="col-12 col-md-4 flex items-end justify-end">
          <q-btn
            color="primary"
            outline
            label="Экспорт в CSV"
            :loading="exporting"
            :disable="analyticsRows.length === 0"
            @click="handleExport"
          />
        </div>
      </div>
    </q-card>

    <q-table
      v-if="analyticsRows.length > 0"
      flat
      bordered
      :rows="analyticsRows"
      :columns="columns"
      row-key="speciality"
      :pagination="{ rowsPerPage: 12 }"
      :loading="loading"
    />

    <q-card v-if="analyticsRows.length > 0" flat bordered class="q-pa-md">
      <ReportChart
        :title="currentTypeLabel"
        :labels="chartLabels"
        :values="chartValues"
        :dataset-label="currentTypeLabel"
        :horizontal="selectedType === 'enrolled_middle_score'"
      />
    </q-card>

    <q-card v-if="!loading && analyticsRows.length === 0" flat bordered class="q-pa-md">
      <div class="text-center text-grey-7 q-pa-md">
        <q-icon name="analytics" size="48px" class="q-mb-sm" />
        <div>Нет данных для выбранного года</div>
      </div>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useQuasar } from 'quasar';
import ReportChart from 'src/components/ReportChart.vue';
import { useAnalytics, AnalyticsType } from 'src/composables/useAnalytics';

const $q = useQuasar();
const { loading, fetchAnalytics, exportToCSV } = useAnalytics();

const selectedYear = ref(new Date().getFullYear());
const selectedType = ref<AnalyticsType>('applicants_by_speciality');
const exporting = ref(false);
const analyticsRows = ref<{ speciality: string; faculty?: string; value: number }[]>([]);

const years = [2024, 2025, 2026];

const typeOptions = [
  { label: 'Число абитуриентов по специальностям', value: 'applicants_by_speciality' },
  { label: 'Средний балл зачисленных', value: 'enrolled_middle_score' },
  { label: 'Платные зачисления', value: 'paid_enrolled' },
];

const typeLabels: Record<AnalyticsType, string> = {
  applicants_by_speciality: 'Число абитуриентов',
  enrolled_middle_score: 'Средний балл зачисленных',
  paid_enrolled: 'Платные зачисления',
};

const currentTypeLabel = computed(() => typeLabels[selectedType.value]);

const columns = computed(() => {
  if (selectedType.value === 'applicants_by_speciality') {
    return [
      { name: 'speciality', field: 'speciality', label: 'Специальность', align: 'left' as const, sortable: true },
      { name: 'faculty', field: 'faculty', label: 'Факультет', align: 'left' as const, sortable: true },
      { name: 'value', field: 'value', label: 'Число абитуриентов', align: 'left' as const, sortable: true },
    ];
  }
  return [
    { name: 'speciality', field: 'speciality', label: 'Специальность', align: 'left' as const, sortable: true },
    { name: 'value', field: 'value', label: currentTypeLabel.value, align: 'left' as const, sortable: true },
  ];
});

const chartLabels = computed(() => analyticsRows.value.map(item => item.speciality));
const chartValues = computed(() => analyticsRows.value.map(item => item.value));

const loadAnalytics = async () => {
  analyticsRows.value = await fetchAnalytics(selectedType.value, selectedYear.value);
};

const handleExport = async () => {
  exporting.value = true;
  try {
    const success = await exportToCSV(selectedType.value, analyticsRows.value);
    if (success) {
      $q.notify({
        type: 'positive',
        message: 'Отчет экспортирован',
      });
    }
  } finally {
    exporting.value = false;
  }
};

watch([selectedYear, selectedType], loadAnalytics);

loadAnalytics();
</script>