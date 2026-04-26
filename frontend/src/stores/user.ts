import { defineStore } from 'pinia';

const USER_STATE_KEY = 'admission-user-state';

export const useUserStore = defineStore('user', {
    state: () => ({
        userId: 0 as number,
        isLead: false as boolean,
    }),
    getters: {
        currentRole: (state) => (state.isLead ? 'Заместитель председателя' : 'Сотрудник'),
        hasReportsAccess: (state) => state.isLead,
    },
    actions: {
        login(userId: number, isLead: boolean) {
            this.userId = userId;
            this.isLead = isLead;
            this.saveState();
        },

        logout() {
            this.userId = 0;
            this.isLead = false;
            localStorage.removeItem(USER_STATE_KEY);
        },

        initFromStorage() {
            const raw = localStorage.getItem(USER_STATE_KEY);
            if (!raw) {
                return;
            }

            try {
                const parsed = JSON.parse(raw);
                this.userId = Number(parsed.userId) || 0;
                this.isLead = Boolean(parsed.isLead);
            } catch {
                this.userId = 0;
                this.isLead = false;
            }
        },

        saveState() {
            localStorage.setItem(
                USER_STATE_KEY,
                JSON.stringify({ userId: this.userId, isLead: this.isLead }),
            );
        },
    },
});
