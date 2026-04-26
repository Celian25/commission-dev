<template>
  <q-page class="q-pa-md">
    <div class="q-mb-md">
      <q-tabs v-model="selectedTab" class="text-primary" align="left" dense>
        <q-tab name="applicants" label="Абитуриенты" icon="groups" />
        <q-tab name="enrollment" label="Зачисление" icon="how_to_reg" />
      </q-tabs>
    </div>

    <div v-if="selectedTab === 'enrollment'" class="q-mb-md">
      <q-card flat bordered class="q-pa-sm">
        <div class="row items-end q-col-gutter-md">
          <div class="col-12 col-md-5">
            <q-select
              v-model="selectedSpecialityForEnrollment"
              label="Специальность"
              :options="allSpecialityOptions"
              emit-value
              map-options
              outlined
            />
          </div>
          <div class="col-12 col-md-2">
            <q-btn
              label="Найти"
              color="primary"
              unelevated
              :disable="!selectedSpecialityForEnrollment"
              @click="findEnrollmentCandidates"
            />
          </div>
          <div class="col-12 col-md-5" v-if="selectedSpecialityForEnrollment">
            <q-badge color="info" class="q-mr-sm">Мин: {{ specialtyMinScore }}</q-badge>
          </div>
        </div>
      </q-card>
    </div>

    <ApplicantsTable
      :rows="tableRows"
      :loading="loading"
      :pagination="pagination"
      @view="openDetails"
      @edit="openEdit"
      @exams="openExams"
      @enroll="openEnroll"
      @request="onRequest"
      :showSpecialityScore="selectedTab === 'enrollment'"
    />

    <q-dialog v-model="enrollDialog">
      <q-card style="min-width: 350px; max-width: 500px">
        <q-card-section class="text-h6">Зачисление абитуриента</q-card-section>
        <q-card-section>
          <div class="text-subtitle2 q-mb-sm">{{ selectedApplicantName }}</div>
          <q-select
            v-model="selectedSpeciality"
            label="Специальность"
            :options="specialityOptions"
            emit-value
            map-options
            outlined
            class="q-mb-md"
          />
          <div v-if="selectedSpeciality" class="q-mb-md">
            <q-badge color="info" class="q-mr-sm">Мин: {{ minScore }}</q-badge>
            <q-badge :color="totalScore >= minScore ? 'positive' : 'negative'" class="q-mr-sm">Баллы: {{ totalScore }}</q-badge>
            <span v-if="totalScore < minScore" class="text-negative text-weight-bold">Недостаточно баллов</span>
          </div>
          <q-select
            v-model="enrollmentType"
            label="Форма обучения"
            :options="enrollmentOptions"
            emit-value
            map-options
            outlined
          />
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Отмена" v-close-popup />
          <q-btn
            color="positive"
            label="Зачислить"
            :disable="!canEnroll"
            @click="confirmEnroll"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useQuasar } from 'quasar';
import { useRouter } from 'vue-router';
import ApplicantsTable from 'src/components/ApplicantsTable.vue';
import { useApplicants } from 'src/composables/useApplicants';
import { EnrollmentType, Applicant } from 'src/types/applicant';

const router = useRouter();
const $q = useQuasar();
const {
  applicants,
  loading,
  enrollApplicant,
  getById,
  fetchApplicants,
  total,
  fetchSpecialitiesWithMinScore,
  getMinScore,
  fetchSpecialities,
  fetchApplicantsBySpeciality,
  specialities,
  getApplicantScoreForSpeciality,
} = useApplicants();

const selectedTab = ref<'applicants' | 'enrollment'>('applicants');
const selectedSpecialityForEnrollment = ref<string>('');
const enrollmentCandidates = ref<Applicant[]>([]);
const enrollDialog = ref(false);
const selectedPersonId = ref<number | null>(null);
const selectedSpeciality = ref<string>('');
const enrollmentType = ref<EnrollmentType>(0);
const scoreInfo = ref<{ minScore: number; totalScore: number }>({ minScore: 0, totalScore: 0 });

const pagination = ref({
  sortBy: 'personId',
  descending: false,
  page: 1,
  rowsPerPage: 12,
  rowsNumber: 0,
});

const tableRows = computed(() =>
  selectedTab.value === 'applicants' ? applicants.value : enrollmentCandidates.value
);
const allSpecialityOptions = computed(() =>
  specialities.value.map(s => ({ label: s, value: s }))
);
const specialtyMinScore = computed(() => getMinScore(selectedSpecialityForEnrollment.value));

const onRequest = async (props: any) => {
  if (selectedTab.value === 'applicants') {
    const page = props.pagination?.page || 1;
    const rowsPerPage = props.pagination?.rowsPerPage || 12;
    const search = props.search || '';
    await fetchApplicants(page, rowsPerPage, search);
    pagination.value = {
      page,
      rowsPerPage,
      rowsNumber: total.value,
      sortBy: 'personId',
      descending: false,
    };
  }
};

const selectedApplicant = computed(() => {
  if (!selectedPersonId.value) return null;
  return getById(selectedPersonId.value);
});

const selectedApplicantName = computed(() => selectedApplicant.value?.name || '');
const selectedSpecialities = computed(() => selectedApplicant.value?.specialities || []);

const minScore = computed(() => scoreInfo.value.minScore);
const totalScore = computed(() => scoreInfo.value.totalScore);

const hasBudget = computed(() => {
  if (!selectedApplicant.value) return false;
  return !!selectedApplicant.value.talk && totalScore.value >= minScore.value;
});

const canEnroll = computed(() => {
  if (!selectedPersonId.value || !selectedSpeciality.value) return false;
  if (!selectedApplicant.value) return false;
  if (enrollmentType.value === 0) {
    return hasBudget.value;
  }
  return enrollmentType.value === 1 ? selectedApplicant.value.money : false;
});

const specialityOptions = computed(() =>
  selectedSpecialities.value.map(s => ({ label: s.speciality, value: s.speciality }))
);

const enrollmentOptions = computed(() => {
  const opts: { label: string; value: EnrollmentType }[] = [];
  if (hasBudget.value) {
    opts.push({ label: 'Бюджет', value: 0 });
  }
  if (selectedApplicant.value?.money) {
    opts.push({ label: 'Платное', value: 1 });
  }
  return opts;
});

const findEnrollmentCandidates = async () => {
  if (!selectedSpecialityForEnrollment.value) {
    $q.notify({ type: 'warning', message: 'Выберите специальность' });
    return;
  }
  const candidates = await fetchApplicantsBySpeciality(selectedSpecialityForEnrollment.value);
  enrollmentCandidates.value = candidates;
  pagination.value.rowsNumber = candidates.length;
};

const openDetails = (personId: number) => {
  router.push(`/applicants/${personId}`);
};

const openEdit = (personId: number) => {
  router.push(`/applicants/new?editId=${personId}`);
};

const openExams = (personId: number) => {
  router.push(`/exams?personId=${personId}`);
};

const openEnroll = async (personId: number) => {
  selectedPersonId.value = personId;
  const applicant = getById(personId);
  selectedSpeciality.value = selectedSpecialityForEnrollment.value || applicant?.specialities?.[0]?.speciality || '';
  scoreInfo.value = { minScore: getMinScore(selectedSpeciality.value), totalScore: 0 };
  if (selectedSpeciality.value) {
    scoreInfo.value = await getApplicantScoreForSpeciality(personId, selectedSpeciality.value);
  }
  enrollmentType.value = hasBudget.value ? 0 : (selectedApplicant.value?.money ? 1 : 0);
  enrollDialog.value = true;
};

const confirmEnroll = async () => {
  if (!selectedPersonId.value || !selectedSpeciality.value) return;
  if (!canEnroll.value) {
    $q.notify({ type: 'negative', message: 'Выберите корректный тип зачисления' });
    return;
  }
  try {
    const enrolled = await enrollApplicant(
      selectedPersonId.value,
      selectedSpeciality.value,
      enrollmentType.value
    );
    if (!enrolled) {
      $q.notify({ type: 'negative', message: 'Ошибка зачисления' });
      return;
    }
    const applicant = getById(selectedPersonId.value);
    $q.notify({
      type: 'positive',
      message: `Зачислен ${applicant?.name ?? ''} на ${selectedSpeciality.value}`,
    });
    enrollDialog.value = false;
    await router.push('/applicants');
    await fetchApplicants(pagination.value.page, pagination.value.rowsPerPage, '');
  } catch (e) {
    console.error('enroll error:', e);
    $q.notify({ type: 'negative', message: 'Ошибка зачисления: ' + String(e) });
  }
};

onMounted(() => {
  fetchApplicants(1, 12, '');
  fetchSpecialities();
  fetchSpecialitiesWithMinScore();
});
</script>
