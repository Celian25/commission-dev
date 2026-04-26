import { computed, ref } from 'vue';
import { useApplicants } from 'src/composables/useApplicants';
import { Exam } from 'src/types/applicant';
import { GetSubjects, SetApplicantTalk, SaveExams } from '../../wailsjs/go/main/App';

const subjectsData = ref<{ id: number; name: string }[]>([]);

export const useExams = () => {
  const { getById } = useApplicants();

  const getApplicantExams = (personId: number) => getById(personId)?.exams ?? [];

  const saveApplicantExams = async (personId: number, exams: Exam[]) => {
    if (subjectsData.value.length === 0) {
      await loadSubjects();
    }
    const examRequests = exams.map(e => {
      const subject = subjectsData.value.find(s => s.name === e.subject);
      return {
        personId,
        subjectId: subject?.id || e.subjectId,
        score: e.score,
        egeNumber: e.egeNumber || '',
      };
    });
    await SaveExams(personId, examRequests);
  };

  const setTalk = async (personId: number, talk: boolean) => {
    await SetApplicantTalk(personId, talk);
  };

  const loadSubjects = async () => {
    try {
      const response = await GetSubjects();
      subjectsData.value = (response.subjectsData || []).map((s: { id: number; name: string }) => ({
        id: s.id,
        name: s.name,
      }));
    } catch (error) {
      console.error('Failed to load subjects:', error);
      subjectsData.value = [];
    }
  };

  const subjects = computed(() => subjectsData.value.map(s => s.name));

  const getSubjectId = (name: string) => {
    const subj = subjectsData.value.find(s => s.name === name);
    return subj?.id || 0;
  };

  return {
    subjects,
    getSubjectId,
    loadSubjects,
    getApplicantExams,
    saveApplicantExams,
    setTalk,
  };
};
