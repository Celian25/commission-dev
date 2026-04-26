<template>
  <q-card flat bordered>
    <q-card-section class="row q-col-gutter-md">
      <div class="col-12">
        <div class="text-h6">{{ applicantData.name }}</div>
        <div class="text-caption text-grey-7">ИД абитуриента: {{ applicantData.personId }}</div>
      </div>
    </q-card-section>
    <q-card-section v-if="applicantData.specialities && applicantData.specialities.length > 0" class="col-12">
      <div class="text-subtitle2">Выбранные специальности:</div>
      <div class="q-mt-sm row q-col-gutter-xs">
        <q-chip
          v-for="(spec, idx) in applicantData.specialities"
          :key="idx"
          color="primary"
          text-color="white"
          disable
          size="md"
        >
          {{ spec.speciality }} ({{ spec.priority }})
        </q-chip>
      </div>
    </q-card-section>
    <q-card-section v-else class="col-12">
      <div class="text-grey-7 text-caption">Специальности не выбраны</div>
    </q-card-section>
    <q-separator />
    <q-card-section class="row q-col-gutter-md">
      <div class="col-12"><b>Телефон:</b> {{ applicantData.phone }}</div>
      <div class="col-12"><b>Паспорт:</b> {{ applicantData.passport }}</div>
      <div class="col-12"><b>Дата рождения:</b> {{ applicantData.birth }}</div>
      <div class="col-12"><b>Адрес:</b> {{ applicantData.address }}</div>
      <div class="col-12"><b>Школа:</b> {{ applicantData.school }}</div>
      <div class="col-12"><b>Аттестат:</b> {{ applicantData.attestat }}</div>
      <div class="col-12"><b>Регистратор:</b> {{ applicantData.registrar }}</div>
      <div class="col-12"><b>Регион:</b> {{ applicantData.region || 'Не указан' }}</div>
      <div class="col-12"><b>Средний балл:</b> {{ applicantData.middle }}</div>
      <div class="col-12"><b>Суммарный балл:</b> {{ applicantData.totalScore }}</div>
      <div class="col-12"><b>Статус:</b> {{ statusLabel }}</div>
    </q-card-section>
    <q-separator v-if="applicantData.contract" />
    <q-card-section v-if="applicantData.contract">
      <div class="text-subtitle2">Договор</div>
      <div class="text-body2">{{ applicantData.contract.companyName }}, {{ applicantData.contract.address }}</div>
      <div class="text-body2">{{ applicantData.contract.phone }}</div>
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Applicant } from 'src/types/applicant';
import { formatDate } from 'src/utils/date';

const props = defineProps<{ applicant: Applicant }>();

const statusLabel = computed(() =>
  ({
    registered: 'Зарегистрирован',
    examined: 'Экзамены внесены',
    enrolled: 'Зачислен',
  })[props.applicant.status]
);

const applicantData = computed(() => ({
  ...props.applicant,
  birth: formatDate(props.applicant.birth),
}));
</script>
