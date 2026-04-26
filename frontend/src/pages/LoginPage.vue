<template>
  <div class="login-page row items-center justify-center q-pa-md">
    <q-card flat bordered class="auth-card q-pa-lg">
      <q-card-section class="text-center q-pb-md">
        <div class="text-h5">Вход в систему</div>
      </q-card-section>

      <q-form class="q-gutter-md" @submit.prevent="onSubmit">
        <q-input v-model="username" outlined label="Логин" />
        <q-input v-model="password" outlined type="password" label="Пароль" />
        <q-select
          v-model="roleId"
          outlined
          label="Роль"
          :options="roleOptions"
          option-label="label"
          option-value="id"
          emit-value
          map-options
        />

        <q-btn class="full-width" color="primary" label="Войти" type="submit" />
      </q-form>
    </q-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuth } from 'src/composables/useAuth';

const route = useRoute();
const router = useRouter();
const { login } = useAuth();

const username = ref('');
const password = ref('');
const roleId = ref<number>(1);
const roleOptions = [
  { id: 1, label: 'Сотрудник' },
  { id: 6, label: 'Заместитель председателя' },
];

const onSubmit = async () => {
  login(roleId.value);
  const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/applicants';
  await router.replace(redirect);
};
</script>

<style scoped>
.login-page {
  min-height: 100vh;
}

.auth-card {
  width: 100%;
  max-width: 420px;
}
</style>
