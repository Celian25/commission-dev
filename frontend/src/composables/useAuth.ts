import { useUserStore } from 'src/stores/user';

const AUTH_KEY = 'admission-mock-auth';
const USER_STATE_KEY = 'admission-user-state';

export const useAuth = () => {
  const userStore = useUserStore();

  const isAuthenticated = () => localStorage.getItem(AUTH_KEY) === '1';

  const login = (userId: number) => {
    const isLead = userId === 6;
    localStorage.setItem(AUTH_KEY, '1');
    userStore.login(userId, isLead);
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    userStore.logout();
  };

  const currentUser = () => userStore.currentRole;
  const isLead = () => userStore.isLead;

  const restore = () => {
    userStore.initFromStorage();
  };

  return {
    isAuthenticated,
    login,
    logout,
    currentUser,
    isLead,
    restore,
  };
};
