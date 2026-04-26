import { mockApplicants } from 'src/mock/applicants';

export interface ReportAggregateRow {
  speciality: string;
  applicantsCount: number;
  admittedCount: number;
  averageScore: number;
}

const years = [2024, 2025, 2026];

const dataByYear = Object.fromEntries(
  years.map((year) => [
    year,
    mockApplicants.map((item, idx) => {
      const admittedByScore = item.totalScore >= 220;
      return {
        ...item,
        personId: item.personId + (year - 2024) * 1000 + idx,
        status: admittedByScore ? 'examined' : item.status,
      };
    }),
  ])
) as Record<number, typeof mockApplicants>;

export const getReportRows = (year: number): ReportAggregateRow[] => {
  const rows = dataByYear[year] ?? [];
  const grouped: Record<string, ReportAggregateRow> = {};

  rows.forEach((item) => {
    if (!grouped[item.speciality]) {
      grouped[item.speciality] = {
        speciality: item.speciality,
        applicantsCount: 0,
        admittedCount: 0,
        averageScore: 0,
      };
    }
    grouped[item.speciality].applicantsCount += 1;
    if (item.status === 'examined' || item.status === 'enrolled') {
      grouped[item.speciality].admittedCount += 1;
    }
    grouped[item.speciality].averageScore += item.totalScore;
  });

  return Object.values(grouped).map((item) => ({
    ...item,
    averageScore: Math.round(item.averageScore / (item.applicantsCount || 1)),
  }));
};
