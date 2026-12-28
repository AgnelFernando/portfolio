import Vue from 'vue';
import VueI18n from 'vue-i18n';
import en from './en.json';
import career from '../data/career.json';

Vue.use(VueI18n);

const messages = {
    en: {
        ...en,
        myName: career.profile.name,
        job: career.profile.headline,
        location: career.profile.location,
        education: career.profile.educationSummary
    }
};

const i18n = new VueI18n({
    locale: 'en', // set locale
    seo: true,
    // fallbackLocale: 'es', // set fallback locale
    messages, // set locale messages
});

export default i18n