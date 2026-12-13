import Vue from 'vue';
import VueI18n from 'vue-i18n';
import en from './en.json';
import { profile } from '../data/career.json';

Vue.use(VueI18n);

const messages = {
    en: {
        ...en,
        myName: profile.name,
        job: profile.headline,
        location: profile.location,
        education: profile.educationSummary
    }
};

const i18n = new VueI18n({
    locale: 'en', // set locale
    seo: true,
    // fallbackLocale: 'es', // set fallback locale
    messages, // set locale messages
});

export default i18n