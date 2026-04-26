<template>
  <q-page class="q-pa-md">
    <q-card flat bordered class="q-pa-md">
      <div class="text-h5 q-mb-md">Зачисление</div>
      <EnrollmentTable :rows="rankedApplicants" @enroll="onEnroll" />
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar';
import EnrollmentTable from 'src/components/EnrollmentTable.vue';
import { useApplicants } from 'src/composables/useApplicants';
import { EnrollmentType } from 'src/types/applicant';

const $q = useQuasar();
const { rankedApplicants, enrollApplicant } = useApplicants();

const onEnroll = async (payload: { personId: number; enrollmentType: EnrollmentType }) => {
  const enrolled = await enrollApplicant(payload.personId, payload.enrollmentType);
  if (!enrolled) {
    $q.notify({ type: 'negative', message: 'Не удалось зачислить' });
    return;
  }
  $q.notify({
    type: 'positive',
    message: `Зачислен ${enrolled.name}, YesID: YES-${enrolled.personId}`,
  });
};
</script>
