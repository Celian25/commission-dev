import { route } from 'quasar/wrappers';
import {
  createMemoryHistory,
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from 'vue-router';

import routes from './routes';
import { useAuth } from 'src/composables/useAuth';
import { useUserStore } from 'src/stores/user';

/*
 * If not building with SSR mode, you can
 * directly export the Router instantiation;
 *
 * The function below can be async too; either use
 * async/await or return a Promise which resolves
 * with the Router instance.
 */

export default route(function (/* { store, ssrContext } */) {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : (process.env.VUE_ROUTER_MODE === 'history' ? createWebHistory : createWebHashHistory);

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,

    // Leave this as is and make changes in quasar.conf.js instead!
    // quasar.conf.js -> build -> vueRouterMode
    // quasar.conf.js -> build -> publicPath
    history: createHistory(process.env.VUE_ROUTER_BASE),
  });

  Router.beforeEach((to) => {
    const userStore = useUserStore();
    userStore.initFromStorage();
    const { isAuthenticated } = useAuth();
    const isPublicRoute = Boolean(to.meta.public);

    if (!isPublicRoute && !isAuthenticated()) {
      return {
        path: '/login',
        query: { redirect: to.fullPath },
      };
    }

    if (to.meta.requiresLead && !userStore.isLead) {
      return { path: '/applicants' };
    }

    if (to.path === '/login' && isAuthenticated()) {
      return { path: '/applicants' };
    }

    return true;
  });

  return Router;
});
