<template>
  <q-page class="q-pa-md q-gutter-md">
    <q-card flat bordered class="q-pa-md">
      <div class="text-h6 q-mb-md">Добавление экзаменов</div>
      <div v-if="!applicant" class="text-grey-7">Выберите абитуриента из списка на странице "Абитуриенты"</div>
      <div v-else>
        <div class="text-subtitle1">{{ applicant.personId }} - {{ applicant.name }}</div>
      </div>
    </q-card>

    <ApplicantInfoCard v-if="applicant" :applicant="applicant" />

    <q-card v-if="applicant" flat bordered class="q-pa-md">
      <ExamsTableEditor :rows="examRows" :subjects="subjects" @update:rows="onRowsUpdate" />
      <div class="q-mt-md">
        <q-checkbox v-model="talkPassed" label="Пройдено собеседование" />
      </div>
      <div class="row justify-end q-mt-md">
        <q-btn color="primary" label="Сохранить" @click="save" :loading="saving" />
      </div>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useQuasar } from 'quasar';
import { useRoute } from 'vue-router';
import ApplicantInfoCard from 'src/components/ApplicantInfoCard.vue';
import ExamsTableEditor from 'src/components/ExamsTableEditor.vue';
import { useApplicants } from 'src/composables/useApplicants';
import { useExams } from 'src/composables/useExams';
import { Applicant, Exam } from 'src/types/applicant';

const $q = useQuasar();
const route = useRoute();
const applicant = ref<Applicant | null>(null);
const examRows = ref<Exam[]>([]);
const talkPassed = ref(false);
const saving = ref(false);

const { getById, setExams } = useApplicants();
const { subjects, saveApplicantExams, setTalk, loadSubjects } = useExams();

const fillApplicant = (id: number) => {
  const appl = getById(id);
  if (!appl) {
    applicant.value = null;
    examRows.value = [];
    return;
  }
  applicant.value = appl;
  examRows.value = appl.exams.map((item) => ({ ...item }));
  talkPassed.value = appl.talk || false;
};

const onRowsUpdate = (rows: Exam[]) => {
  examRows.value = rows;
};

const save = async () => {
  if (!applicant.value) return;
  const invalid = examRows.value.some((exam) => exam.score < 0 || exam.score > 100 || !exam.subject);
  if (invalid) {
    $q.notify({ type: 'negative', message: 'Проверьте баллы и предметы' });
    return;
  }
  saving.value = true;
  try {
    await saveApplicantExams(applicant.value.personId, examRows.value);
    await setTalk(applicant.value.personId, talkPassed.value);
    await setExams(applicant.value.personId, examRows.value);
    applicant.value.talk = talkPassed.value;
    examRows.value = applicant.value.exams.map((item) => ({ ...item }));
    $q.notify({ type: 'positive', message: 'Сохранено' });
  } catch (error) {
    console.error(error);
    $q.notify({ type: 'negative', message: 'Ошибка сохранения' });
  } finally {
    saving.value = false;
  }
};

onMounted(async () => {
  await loadSubjects();
  const idFromQuery = Number(route.query.personId);
  if (Number.isNaN(idFromQuery) || !idFromQuery) return;
  fillApplicant(idFromQuery);
});
</script>