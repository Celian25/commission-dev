import { Applicant } from 'src/types/applicant';

const specialities = [
  'Информатика и вычислительная техника',
  'Информационные системы и технологии',
  'Прикладная информатика',
  'Биоинформационные системы и технологии',
  'Радиоэлектронные системы и технологии',
  'Программная инженерия',
];

const regions = [
  'Москва',
  'Санкт-Петербург',
  'Казань',
  'Новосибирск',
  'Екатеринбург',
  'Самара',
  'Краснодар',
  'Владивосток',
];

const schools = [
  'Лицей N 1',
  'Гимназия N 24',
  'Школа N 31',
  'Школа N 12',
  'Лицей N 150',
];

const names = [
  'Иванов Иван Иванович',
  'Петров Петр Сергеевич',
  'Сидорова Анна Викторовна',
  'Кузнецов Максим Игоревич',
  'Смирнова Мария Андреевна',
  'Васильев Алексей Романович',
  'Федорова Дарья Павловна',
  'Николаев Кирилл Дмитриевич',
];

const registrars = ['Авенова А.В.', 'Сигитова Д.Е.', 'Серикова Н.М.', 'Ибраев К.Т.'];

const subjects = ['Русский язык', 'Математика', 'Информатика', 'Обществознание', 'Физика'];

const random = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const phone = () => `+7 (${random(900, 999)}) ${random(100, 999)}-${random(10, 99)}-${random(10, 99)}`;

const passport = () => `${random(1000, 9999)} ${random(100000, 999999)}`;

const date = () => {
  const year = random(2004, 2008);
  const month = String(random(1, 12)).padStart(2, '0');
  const day = String(random(1, 28)).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const examsForApplicant = (id: number) => {
  const selected = subjects.slice(0, random(2, 4));
  return selected.map((subject, index) => ({
    id: id * 10 + index + 1,
    subject,
    score: random(45, 98),
    egeNumber: Math.random() > 0.5 ? `EGE-${random(100000, 999999)}` : undefined,
  }));
};

const createApplicant = (index: number): Applicant => {
  const personId = 1000 + index;
  const hasContract = Math.random() > 0.72;
  const exams = examsForApplicant(personId);
  const totalScore = exams.reduce((sum, exam) => sum + exam.score, 0);
  const region = regions[index % regions.length];

  return {
    personId,
    name: names[index % names.length],
    birth: date(),
    address: `${region}, ул. Центральная, д. ${random(1, 200)}`,
    phone: phone(),
    passport: passport(),
    school: schools[index % schools.length],
    attestat: `AT-${random(100000, 999999)}`,
    middle: Number((Math.random() * 1.8 + 3.2).toFixed(2)),
    speciality: specialities[index % specialities.length],
    money: Math.random() > 0.5,
    registrar: registrars[index % registrars.length],
    contract: hasContract
      ? {
          contractId: 5000 + index,
          companyName: `ООО Партнер ${index + 1}`,
          address: `${region}, пр-т Мира, д. ${random(1, 120)}`,
          phone: phone(),
          payment: Math.random() > 0.3,
        }
      : undefined,
    exams,
    totalScore,
    status: totalScore > 210 ? 'examined' : 'registered',
    enrollmentType: undefined,
  };
};

export const mockApplicants: Applicant[] = Array.from({ length: 42 }, (_, idx) =>
  createApplicant(idx + 1)
);

export const mockSpecialities = specialities;
export const mockSubjects = subjects;
export const mockRegistrars = registrars;
