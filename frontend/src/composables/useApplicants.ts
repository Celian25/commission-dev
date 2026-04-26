import { computed, ref } from 'vue';
import { Applicant, ApplicantCreatePayload, EnrollmentType, Exam, EnrolledApplicant, RegistrarInfo } from 'src/types/applicant';
import { GetApplicants, CreateApplicant, UpdateApplicant, GetRegions, GetRegistrars, GetSpecialities, CreateEnrollment, GetEnrollments, GetSpecialitiesWithMinScore, GetApplicantScoreForSpeciality, GetApplicantsBySpeciality } from '../../wailsjs/go/main/App';
import { ent, main } from '../../wailsjs/go/models';

const applicants = ref<Applicant[]>([]);
const total = ref(0);
const loading = ref(false);
const regions = ref<string[]>([]);
const registrars = ref<RegistrarInfo[]>([]);
const specialities = ref<string[]>([]);
const specialitiesWithMinScore = ref<{ name: string; minScore: number }[]>([]);
const specialityApplicants = ref<Applicant[]>([]);
const nextPersonId = ref(Math.max(...applicants.value.map((item) => item.personId), 1000) + 1);
const nextContractId = ref(9000);
const nextExamId = ref(1);

const transformApplicant = (entApplicant: ent.Applicant): Applicant => {
  const exams = entApplicant.edges?.exams?.map(e => ({
    id: e.id || 0,
    subjectId: e.edges?.subject?.id || e.subject_id || 0,
    subject: e.edges?.subject?.name || '',
    score: e.score || 0,
    egeNumber: e.ege || '',
  })) || [];

  const totalScore = exams.reduce((sum, exam) => sum + exam.score, 0);

  let status: 'registered' | 'examined' | 'enrolled' = 'registered';
  if (entApplicant.result && entApplicant.result > 0) {
    status = 'enrolled';
  } else if (exams.length > 0) {
    status = 'examined';
  }

  const birthDate = entApplicant.birth
    ? new Date(entApplicant.birth).toISOString().split('T')[0]
    : '';

  const transformedSpecialities = entApplicant.edges?.choices?.map(c => ({
    speciality: c.edges?.speciality?.name || '',
    priority: c.priority || 1,
  })) || [];

  return {
    personId: entApplicant.id || 0,
    name: entApplicant.name || '',
    birth: birthDate,
    address: entApplicant.address || '',
    phone: entApplicant.phone || '',
    passport: entApplicant.passport || '',
    school: entApplicant.school || '',
    attestat: entApplicant.attestat || '',
    middle: entApplicant.middle || 0,
    speciality: entApplicant.edges?.choices?.[0]?.edges?.speciality?.name || '',
    specialities: transformedSpecialities,
    money: entApplicant.money || false,
    talk: entApplicant.talk || false,
    employee: entApplicant.registrar_id || undefined,
    registrar: entApplicant.edges?.registrar?.name || '',
    region: entApplicant.edges?.region?.region_name || '',
    contract: entApplicant.edges?.contract ? {
      contractId: entApplicant.edges.contract.id || 0,
      companyName: entApplicant.edges.contract.contract_about || '',
      address: entApplicant.edges.contract.cont_address || '',
      phone: entApplicant.edges.contract.cont_phone || '',
      payment: entApplicant.edges.contract.payment || false,
    } : undefined,
    exams,
    totalScore,
    status,
    enrollmentType: entApplicant.result === 1 ? 0 : entApplicant.result === 2 ? 1 : undefined,
  };
};

const fetchApplicants = async (page: number, pageSize: number, search = '') => {
  loading.value = true;
  try {
    const response = await GetApplicants(page, pageSize, search);
    applicants.value = response.applicants.map(transformApplicant);
    total.value = response.total;
  } catch (error) {
    console.error('Failed to fetch applicants:', error);
  } finally {
    loading.value = false;
  }
};

const simulateRequest = async () => {
  loading.value = true;
  await new Promise((resolve) => setTimeout(resolve, 250));
  loading.value = false;
};

const recomputeStatus = (applicant: Applicant) => {
  if (applicant.enrollmentType) {
    applicant.status = 'enrolled';
    return;
  }
  applicant.status = applicant.exams.length > 0 ? 'examined' : 'registered';
};

const recomputeTotal = (applicant: Applicant) => {
  applicant.totalScore = applicant.exams.reduce((sum, exam) => sum + exam.score, 0);
  recomputeStatus(applicant);
};

export const useApplicants = () => {
  const getById = (personId: number) =>
    applicants.value.find((item) => item.personId === personId);

  const createApplicant = async (payload: ApplicantCreatePayload) => {
    try {
      const created = await CreateApplicant(new main.CreateApplicantRequest({
        name: payload.name,
        birth: payload.birth,
        address: payload.address,
        phone: payload.phone,
        passport: payload.passport,
        school: payload.school,
        attestat: payload.attestat,
        middle: String(payload.middle),
        specialities: payload.specialities,
        money: payload.money,
        employee: payload.employee,
        region: payload.region || '',
        contract: payload.contract ? new main.ContractRequest({
          companyName: payload.contract.companyName,
          address: payload.contract.address,
          phone: payload.contract.phone,
          payment: payload.contract.payment,
        }) : undefined,
      }));
      const applicant = transformApplicant(created);
      applicants.value.unshift(applicant);
      return applicant;
    } catch (error) {
      console.error('Failed to create applicant:', error);
      throw error;
    }
  };

  const updateApplicant = async (personId: number, payload: ApplicantCreatePayload) => {
    try {
      const updated = await UpdateApplicant(new main.UpdateApplicantRequest({
        id: personId,
        name: payload.name,
        birth: payload.birth,
        address: payload.address,
        phone: payload.phone,
        passport: payload.passport,
        school: payload.school,
        attestat: payload.attestat,
        middle: String(payload.middle),
        specialities: payload.specialities,
        money: payload.money,
        employee: payload.employee,
        region: payload.region || '',
        contract: payload.contract ? new main.ContractRequest({
          companyName: payload.contract.companyName,
          address: payload.contract.address,
          phone: payload.contract.phone,
          payment: payload.contract.payment,
        }) : undefined,
      }));
      const applicant = transformApplicant(updated);
      const index = applicants.value.findIndex(a => a.personId === personId);
      if (index !== -1) {
        applicants.value[index] = applicant;
      }
      return applicant;
    } catch (error) {
      console.error('Failed to update applicant:', error);
      throw error;
    }
  };

  const fetchRegions = async () => {
    try {
      const response = await GetRegions();
      regions.value = response.regions;
    } catch (error) {
      console.error('Failed to fetch regions:', error);
    }
  };

  const fetchRegistrars = async () => {
    try {
      const response = await GetRegistrars();
      registrars.value = response.registrars;
    } catch (error) {
      console.error('Failed to fetch registrars:', error);
    }
  };

  const fetchSpecialities = async () => {
    try {
      const response = await GetSpecialities();
      specialities.value = response.specialities;
    } catch (error) {
      console.error('Failed to fetch specialities:', error);
    }
  };

  const fetchApplicantsBySpeciality = async (speciality: string) => {
    loading.value = true;
    try {
      const response = await GetApplicantsBySpeciality(speciality);
      const list = response.applicants.map(transformApplicant);
      const scored = await Promise.all(list.map(async (applicant) => {
        try {
          const score = await GetApplicantScoreForSpeciality(applicant.personId, speciality);
          applicant.specialityScore = score.totalScore;
        } catch (scoreError) {
          console.error('Failed to fetch speciality score for applicant:', applicant.personId, scoreError);
          applicant.specialityScore = 0;
        }
        return applicant;
      }));
      specialityApplicants.value = scored;
      return scored;
    } catch (error) {
      console.error('Failed to fetch applicants by speciality:', error);
      return [];
    } finally {
      loading.value = false;
    }
  };

  const setExams = async (personId: number, exams: Exam[]) => {
    await simulateRequest();
    const found = getById(personId);
    if (!found) return undefined;
    found.exams = exams.map((exam) => ({
      ...exam,
      id: exam.id || nextExamId.value++,
    }));
    recomputeTotal(found);
    return found;
  };

  const enrollments = ref<EnrolledApplicant[]>([]);

  const enrollApplicant = async (personId: number, speciality: string, enrollmentType: EnrollmentType) => {
    try {
      console.log('enrollApplicant:', personId, speciality, enrollmentType);
      const enrollment = await CreateEnrollment(new main.CreateEnrollmentRequest({
        personId,
        speciality,
        enrollmentType: enrollmentType as number,
      }));
      console.log('enrollment created:', enrollment);
      const found = getById(personId);
      if (found) {
        found.enrollmentType = enrollmentType;
        found.status = 'enrolled';
      }
      await fetchEnrollments();
      return enrollment;
    } catch (error) {
      console.error('Failed to enroll applicant:', error);
      return null;
    }
  };

  const fetchEnrollments = async () => {
    try {
      const response = await GetEnrollments();
      enrollments.value = response.enrollments.map(e => ({
        personId: e.personId,
        name: e.name,
        speciality: e.speciality,
        type: e.type as EnrollmentType,
      }));
    } catch (error) {
      console.error('Failed to fetch enrollments:', error);
    }
  };

  const fetchSpecialitiesWithMinScore = async () => {
    try {
      const response = await GetSpecialitiesWithMinScore();
      specialitiesWithMinScore.value = response.map(s => ({
        name: s.name,
        minScore: s.minScore,
      }));
    } catch (error) {
      console.error('Failed to fetch specialities:', error);
    }
  };

  const getApplicantScoreForSpeciality = async (personId: number, specialityName: string) => {
    try {
      return await GetApplicantScoreForSpeciality(personId, specialityName);
    } catch (error) {
      console.error('Failed to fetch score:', error);
      const minScore = getMinScore(specialityName);
      return { minScore, totalScore: 0 };
    }
  };

  const getMinScore = (specialityName: string) => {
    const spec = specialitiesWithMinScore.value.find(s => s.name === specialityName);
    return spec?.minScore || 150;
  };

  const rankedApplicants = computed(() =>
    [...applicants.value].sort((a, b) => b.totalScore - a.totalScore)
  );

  return {
    applicants,
    total,
    loading,
    regions,
    registrars,
    specialities,
    specialityApplicants,
    enrollments,
    specialitiesWithMinScore,
    rankedApplicants,
    getById,
    createApplicant,
    updateApplicant,
    setExams,
    enrollApplicant,
    fetchApplicants,
    fetchRegions,
    fetchRegistrars,
    fetchSpecialities,
    fetchApplicantsBySpeciality,
    fetchEnrollments,
    fetchSpecialitiesWithMinScore,
    getMinScore,
    getApplicantScoreForSpeciality,
  };
};
