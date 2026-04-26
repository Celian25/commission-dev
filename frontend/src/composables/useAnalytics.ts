import { ref } from 'vue';
import { ApplicantBySpecialityAnalytics, EnrolledMiddleScoreAnalytics, PaidEnrolledApplicantsAnalytics, CSVExportAnalytics } from '../../wailsjs/go/main/App';
import { main } from '../../wailsjs/go/models';

export type AnalyticsType = 'applicants_by_speciality' | 'enrolled_middle_score' | 'paid_enrolled';

export interface AnalyticsRow {
  speciality: string;
  value: number;
  faculty?: string;
}

export interface AnalyticsExportRequest {
  headers: string[];
  values: string[][];
}

export const useAnalytics = () => {
  const loading = ref(false);
  const error = ref<string | null>(null);

  const fetchAnalytics = async (type: AnalyticsType, year: number): Promise<AnalyticsRow[]> => {
    loading.value = true;
    error.value = null;

    try {
      switch (type) {
        case 'applicants_by_speciality': {
          const data = await ApplicantBySpecialityAnalytics(year);
          return data.map(item => ({
            speciality: item.speciality_name,
            faculty: item.faculty,
            value: item.applicant_count,
          }));
        }
        case 'enrolled_middle_score': {
          const data = await EnrolledMiddleScoreAnalytics(year);
          return data.map(item => ({
            speciality: item.speciality_name,
            value: Math.round(item.middle_score),
          }));
        }
        case 'paid_enrolled': {
          const data = await PaidEnrolledApplicantsAnalytics(year);
          return data.map(item => ({
            speciality: item.speciality_name,
            value: item.applicant_count,
          }));
        }
        default:
          return [];
      }
    } catch (e) {
      error.value = String(e);
      console.error('Failed to fetch analytics:', e);
      return [];
    } finally {
      loading.value = false;
    }
  };

  const exportToCSV = async (type: AnalyticsType, rows: AnalyticsRow[]): Promise<boolean> => {
    if (rows.length === 0) {
      return false;
    }

    const typeLabels: Record<AnalyticsType, string> = {
      applicants_by_speciality: 'Число абитуриентов',
      enrolled_middle_score: 'Средний балл',
      paid_enrolled: 'Платные зачисления',
    };

    const headers: string[] = type === 'applicants_by_speciality'
      ? ['Специальность', 'Факультет', typeLabels[type]]
      : ['Специальность', typeLabels[type]];

    const values: string[][] = rows.map(row => {
      if (type === 'applicants_by_speciality') {
        return [row.speciality, row.faculty || '', String(row.value)];
      }
      return [row.speciality, String(row.value)];
    });

    try {
      await CSVExportAnalytics(new main.AnalyticsExportRequest({
        headers,
        values,
      }));
      return true;
    } catch (e) {
      console.error('Failed to export CSV:', e);
      return false;
    }
  };

  return {
    loading,
    error,
    fetchAnalytics,
    exportToCSV,
  };
};