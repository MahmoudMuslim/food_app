import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'expo-localization';

const resources = {
  en: {
    translation: {
      appName: 'FoodApp',
      signUp: 'Create account',
      fullName: 'Full name',
      fullNamePlaceholder: 'John Doe',
      email: 'Email',
      emailPlaceholder: 'john@example.com',
      password: 'Password',
      passwordPlaceholder: '••••••••',
      confirmPassword: 'Confirm password',
      confirmPasswordPlaceholder: '••••••••',
      alreadyHaveAccount: 'Already have an account?',
      logIn: 'Log in',
      createAccount: 'Create account',
      creating: 'Creating…',
      success: 'Account created',
      errorSignUp: 'Could not create account. Try again.',
      required: 'This field is required.',
      invalidEmail: 'Enter a valid email.',
      passwordsDontMatch: 'Passwords do not match.',
    },
  },
  ar: {
    translation: {
      appName: 'تطبيق الطعام',
      signUp: 'إنشاء حساب',
      fullName: 'الاسم الكامل',
      fullNamePlaceholder: 'أحمد علي',
      email: 'البريد الإلكتروني',
      emailPlaceholder: 'أحمد@example.com',
      password: 'كلمة المرور',
      passwordPlaceholder: '••••••••',
      confirmPassword: 'تأكيد كلمة المرور',
      confirmPasswordPlaceholder: '••••••••',
      alreadyHaveAccount: 'لديك حساب بالفعل؟',
      logIn: 'تسجيل الدخول',
      createAccount: 'إنشاء حساب',
      creating: 'جاري الإنشاء…',
      success: 'تم إنشاء الحساب',
      errorSignUp: 'تعذر إنشاء الحساب. حاول مرة أخرى.',
      required: 'هذا الحقل مطلوب.',
      invalidEmail: 'أدخل بريدًا إلكترونيًا صالحًا.',
      passwordsDontMatch: 'كلمات المرور غير متطابقة.',
    },
  },
};

const deviceLanguage = getLocales()[0]?.languageTag?.startsWith('ar') ? 'ar' : 'en';

i18n.use(initReactI18next).init({
  resources,
  lng: deviceLanguage,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export type Language = 'en' | 'ar';
export const changeLanguage = (lng: Language) => i18n.changeLanguage(lng);
export const isRTL = (lng: Language) => lng === 'ar';
export default i18n;
