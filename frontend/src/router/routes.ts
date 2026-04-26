import { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    component: () => import('pages/LoginPage.vue'),
    meta: { public: true },
  },
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '', redirect: '/applicants' },
      { path: 'applicants/new', component: () => import('pages/ApplicantsNewPage.vue') },
      { path: 'applicants', component: () => import('pages/ApplicantsPage.vue') },
      { path: 'applicants/:id', component: () => import('pages/ApplicantDetailsPage.vue') },
      { path: 'exams', component: () => import('pages/ExamsPage.vue') },
      { path: 'enrollment', component: () => import('pages/EnrollmentPage.vue') },
      { path: 'enrolled', component: () => import('pages/EnrolledPage.vue') },
      { path: 'reports', component: () => import('pages/ReportsPage.vue'), meta: { requiresLead: true } },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
