<template>
  <q-form class="q-gutter-md" @submit="onSubmit">
    <div class="row q-col-gutter-md">
      <q-input v-model="form.name" class="col-12 col-md-6" label="ФИО" :rules="[requiredRule]" />
      <q-input
        v-model="form.birth"
        type="date"
        class="col-12 col-md-3"
        input-class="text-center"
        label="Дата рождения"
        :rules="[requiredRule]"
      />
      <q-input
        v-model="form.phone"
        class="col-12 col-md-3"
        label="Телефон"
        :rules="[requiredRule]"
      />
      <q-input
        v-model="form.address"
        class="col-12 col-md-8"
        label="Адрес"
        :rules="[requiredRule]"
      />
      <q-input
        v-model="form.passport"
        class="col-12 col-md-4"
        label="Паспорт"
        :rules="[requiredRule]"
      />
      <q-input
        v-model="form.school"
        class="col-12 col-md-6"
        label="Школа"
        :rules="[requiredRule]"
      />
      <q-input
        v-model="form.attestat"
        class="col-12 col-md-3"
        label="Аттестат"
        :rules="[requiredRule]"
      />
      <q-input
        v-model="form.middle"
        type="number"
        step="any"
        class="col-12 col-md-3"
        label="Средний балл"
        :rules="[requiredRule, middleRule]"
      />
      <q-select
        v-model="form.region"
        class="col-12 col-md-6"
        label="Регион"
        :options="regions"
      />
      <div class="col-12">
        <div class="text-subtitle1 q-mb-md">Выбор специальностей</div>
        <div v-for="(choice, index) in form.specialities" :key="index" class="row q-col-gutter-md items-center q-mb-sm">
          <q-select
            v-model="choice.speciality"
            class="col-12 col-md-6"
            label="Специальность"
            :options="specialities"
            :rules="[requiredRule]"
          />
          <q-input
            v-model.number="choice.priority"
            type="number"
            class="col-12 col-md-3"
            label="Приоритет"
            :rules="[priorityRule]"
            min="1"
            max="3"
          />
          <q-btn
            icon="remove"
            color="negative"
            flat
            round
            @click="removeSpeciality(index)"
            :disable="form.specialities.length === 1"
          />
        </div>
        <q-btn
          icon="add"
          color="primary"
          flat
          round
          @click="addSpeciality"
          label="Добавить специальность"
        />
      </div>
      <div class="col-12 col-md-6 flex items-center">
        <q-checkbox v-model="form.money" label="Возможность оплаты" />
        <q-checkbox v-model="hasContract" class="q-ml-md" label="Есть договор" />
      </div>
    </div>

    <q-card v-if="hasContract" flat bordered class="q-pa-md">
      <div class="text-subtitle1 q-mb-md">Договор</div>
      <div class="row q-col-gutter-md">
        <q-input
          v-model="contract.companyName"
          class="col-12 col-md-4"
          label="Компания"
          :rules="[requiredRule]"
        />
        <q-input
          v-model="contract.address"
          class="col-12 col-md-4"
          label="Адрес компании"
          :rules="[requiredRule]"
        />
        <q-input
          v-model="contract.phone"
          class="col-12 col-md-4"
          label="Телефон компании"
          :rules="[requiredRule]"
        />
        <div class="col-12">
          <q-checkbox v-model="contract.payment" label="Оплата подтверждена" />
        </div>
      </div>
    </q-card>

    <div class="row justify-end">
      <q-btn color="primary" type="submit" :label="submitLabel" :loading="loading" />
    </div>
  </q-form>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import { useUserStore } from 'src/stores/user';
import { Applicant, ApplicantCreatePayload, ContractInfo, SpecialityChoice, RegistrarInfo } from 'src/types/applicant';

const props = withDefaults(
  defineProps<{
    specialities: string[];
    registrars: RegistrarInfo[];
    regions?: string[];
    loading?: boolean;
    initialValue?: Applicant | null;
    submitLabel?: string;
    resetOnSubmit?: boolean;
  }>(),
  {
    initialValue: null,
    submitLabel: 'Сохранить',
    resetOnSubmit: true,
    regions: () => [],
    registrars: () => [],
  }
);

const emit = defineEmits<{
  (e: 'submit', payload: ApplicantCreatePayload): void;
}>();

const userStore = useUserStore();

const form = reactive<ApplicantCreatePayload>({
  name: '',
  birth: '',
  address: '',
  phone: '',
  passport: '',
  school: '',
  attestat: '',
  middle: '4',
  specialities: [{ speciality: '', priority: 1 }],
  money: false,
  employee: 0,
  region: undefined,
});

const hasContract = ref(false);
const contract = reactive<ContractInfo>({
  contractId: 0,
  companyName: '',
  address: '',
  phone: '',
  payment: false,
});

const requiredRule = (value: string | number | boolean | null) =>
  (value !== null && value !== undefined && value !== '' && value !== 0) || 'Обязательное поле';

const middleRule = (value: number | string) => {
  const num = typeof value === 'number' ? value : parseFloat(value as string);
  return (num >= 0 && num <= 5) || 'Оценка от 0 до 5';
};
const priorityRule = (value: number) => (value >= 1 && value <= 3) || 'Приоритет от 1 до 3';

const addSpeciality = () => {
  form.specialities.push({ speciality: '', priority: form.specialities.length + 1 });
};

const removeSpeciality = (index: number) => {
  if (form.specialities.length > 1) {
    form.specialities.splice(index, 1);
  }
};

const resetForm = () => {
  form.name = '';
  form.birth = '';
  form.address = '';
  form.phone = '';
  form.passport = '';
  form.school = '';
  form.attestat = '';
  form.middle = '4';
  form.specialities = [{ speciality: '', priority: 1 }];
  form.employee = 0;
  form.region = undefined;
  form.money = false;
  hasContract.value = false;
  contract.companyName = '';
  contract.address = '';
  contract.phone = '';
  contract.payment = false;
};

const onSubmit = () => {
  const payload: ApplicantCreatePayload = {
    ...form,
    employee: props.initialValue?.employee ?? userStore.userId,
    contract: hasContract.value
      ? {
          ...contract,
          contractId: 0,
        }
      : undefined,
  };
  emit('submit', payload);
  if (props.resetOnSubmit) {
    resetForm();
  }
};

const toDateInput = (value?: string) => {
  if (!value) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }
  if (/^\d{2}\.\d{2}\.\d{4}$/.test(value)) {
    const [day, month, year] = value.split('.');
    return `${year}-${month}-${day}`;
  }
  return value;
};

watch(
  () => props.initialValue,
  (value) => {
    if (!value) return;
    form.name = value.name;
    form.birth = toDateInput(value.birth);
    form.address = value.address;
    form.phone = value.phone;
    form.passport = value.passport;
    form.school = value.school;
    form.attestat = value.attestat;
    form.middle = value.middle;
    form.specialities = value.specialities?.length
      ? value.specialities.map(s => ({ speciality: s.speciality, priority: s.priority }))
      : [{ speciality: value.speciality || '', priority: 1 }];
    form.region = value.region;
    form.money = value.money;
    form.employee = value.employee ?? 0;
    hasContract.value = Boolean(value.contract);
    contract.companyName = value.contract?.companyName ?? '';
    contract.address = value.contract?.address ?? '';
    contract.phone = value.contract?.phone ?? '';
    contract.payment = value.contract?.payment ?? false;
  },
  { immediate: true }
);
</script>
