export type ApplicantStatus = 'registered' | 'examined' | 'enrolled';
export type EnrollmentType = 0 | 1;

export interface EnrolledApplicant {
  personId: number;
  name: string;
  speciality: string;
  type: EnrollmentType;
}

export interface Exam {
  id: number;
  subjectId: number;
  subject: string;
  score: number;
  egeNumber?: string;
}

export interface ContractInfo {
  contractId: number;
  companyName: string;
  address: string;
  phone: string;
  payment: boolean;
}

export interface SpecialityChoice {
  speciality: string;
  priority: number;
}

export interface RegistrarInfo {
  id: number;
  name: string;
}

export interface Applicant {
  personId: number;
  name: string;
  birth: string;
  address: string;
  phone: string;
  passport: string;
  school: string;
  attestat: string;
  middle: number;
  speciality: string;
  specialities?: { speciality: string; priority: number }[];
  money: boolean;
  talk?: boolean;
  employee?: number;
  registrar: string;
  region?: string;
  contract?: ContractInfo;
  exams: Exam[];
  totalScore: number;
  specialityScore?: number;
  status: ApplicantStatus;
  enrollmentType?: EnrollmentType;
}

export interface ApplicantCreatePayload {
  name: string;
  birth: string;
  address: string;
  phone: string;
  passport: string;
  school: string;
  attestat: string;
  middle: string;
  specialities: SpecialityChoice[];
  money: boolean;
  employee: number;
  region?: string;
  contract?: ContractInfo;
}
