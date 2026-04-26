<template>
  <q-card flat bordered class="q-pa-md">
    <div class="text-h5 text-center q-mb-md">{{ title }}</div>
    <div class="chart-wrapper" :style="{ height: `${chartHeight}px` }">
      <component :is="chartComponent" :data="chartData" :options="options" />
    </div>
  </q-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useQuasar } from 'quasar';
import { Bar } from 'vue-chartjs';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const props = defineProps<{
  title: string;
  labels: string[];
  values: number[];
  datasetLabel: string;
  horizontal?: boolean;
}>();
const $q = useQuasar();

const chartData = computed(() => ({
  labels: props.labels,
  datasets: [
    {
      label: props.datasetLabel,
      data: props.values,
      backgroundColor: '#4b74be',
    },
  ],
}));

const chartComponent = computed(() => Bar);

const chartHeight = computed(() => {
  if (props.horizontal) {
    return Math.max(320, props.labels.length * 56);
  }
  return $q.screen.lt.md ? 360 : 420;
});

const options = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  indexAxis: props.horizontal ? 'y' : 'x',
  layout: {
    padding: {
      left: $q.screen.lt.md ? 6 : 12,
      right: $q.screen.lt.md ? 6 : 12,
      top: 8,
      bottom: 0,
    },
  },
  scales: {
    x: {
      ticks: {
        autoSkip: false,
        maxRotation: $q.screen.lt.md ? 45 : 0,
        minRotation: $q.screen.lt.md ? 45 : 0,
        font: {
          size: $q.screen.lt.md ? 10 : 12,
        },
      },
      grid: {
        color: '#d6d6d6',
      },
    },
    y: {
      beginAtZero: true,
      ticks: {
        font: {
          size: $q.screen.lt.md ? 10 : 12,
        },
      },
      grid: {
        color: '#d6d6d6',
      },
    },
  },
  plugins: {
    legend: {
      position: 'bottom' as const,
      labels: {
        boxWidth: 12,
        font: {
          size: $q.screen.lt.md ? 11 : 13,
        },
      },
    },
  },
}));
</script>

<style scoped>
.chart-wrapper {
  width: 100%;
}
</style>
