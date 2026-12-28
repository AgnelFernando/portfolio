<template>
  <div>
    <section id="home" class="mx-4 mt-4 lg:mx-12">
      <div class="grid gap-5 md:grid-cols-3 md:gap-8 p-5 sm:p-8 rounded-3xl bg-container-background container-shadow">
        <div class="md:col-span-2 text-center md:text-left space-y-2 md:space-y-4">
          <h1 class="text-3xl lg:text-5xl font-bold text-container-title">{{ $t('myName') }}</h1>
          <h2 class="text-xl sm:text-2xl lg:text-3xl text-container-subtitle focus-in-expand">{{ $t('job') }}</h2>
          <p class="text-base lg:text-xl text-container-subtitle">{{ $t('education') }}</p>
          <p class="text-sm lg:text-base text-container-body">{{ $t('location') }}</p>
        </div>
        <div class="md:row-span-2 flex flex-col items-center">
          <img class="w-36 h-36 sm:w-48 sm:h-48 md:w-full md:h-auto object-cover rounded-3xl"
            src="../assets/agnel.jpg" alt="Agnel Fernando" />
          <a href="/resume.html" target="_blank"
            class="mt-5 text-sm text-container-title font-semibold uppercase text-center hover:bg-accent hover:text-button-text py-3 px-4 border border-border rounded">
            {{ $t('seeResume') }}
          </a>
          <v-links />
        </div>
        <p class="md:col-span-2 leading-relaxed lg:leading-loose text-container-body whitespace-pre-line">{{ aboutMe }}</p>
      </div>
    </section>

    <!-- Skills Section -->
    <section id="skills" class="my-16 lg:my-32">
      <Skills />
    </section>

    <section id="timeline" class="my-16 lg:my-32">
      <Timeline />
    </section>

    <section id="projects" class="my-16 lg:my-32">
      <Projects />
    </section>

    <section id="blogs" class="my-16 lg:my-32">
      <Blogs />
    </section>

  </div>
</template>


<script>
import career from '../data/career.json';
import { mapGetters } from 'vuex'
import VLinks from '../components/links.vue'
import Skills from '../components/Skills.vue'
import Timeline from '../components/Timeline.vue';
import Projects from '../components/Projects.vue';
import Blogs from '../components/Blogs.vue';

export default {
  name: "Home",
  components: { VLinks, Skills, Timeline, Projects, Blogs },
  data() {
    return {
      dataTimeline: [],
      aboutMe: career.profile.summary
    };
  },
  computed: {
    ...mapGetters({ isTranslated: 'isTranslated' })
  },
  destroyed() {
    this.$store.commit('ToggleIsTranslated')
  }
};
</script>


<style scoped>
.typicalWrapper::after {
  content: "|";
  animation: blink 1s infinite step-start;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

@keyframes slit-in-diagonal-1 {
  0% {
    transform: translateZ(-800px) rotate3d(1, 1, 0, 90deg);
    animation-timing-function: ease-in;
    opacity: 0;
  }

  54% {
    transform: translateZ(-160px) rotate3d(1, 1, 0, 87deg);
    animation-timing-function: ease-in-out;
    opacity: 1;
  }

  100% {
    transform: translateZ(0) rotate3d(1, 1, 0, 0);
    animation-timing-function: ease-out;
  }
}

@keyframes focus-in-expand {
  0% {
    letter-spacing: -0.5em;
    filter: blur(12px);
    opacity: 0;
  }

  100% {
    filter: blur(0);
    opacity: 1;
  }
}

.slit-in-diagonal-1 {
  -webkit-animation: slit-in-diagonal-1 0.45s ease-out both;
  animation: slit-in-diagonal-1 0.45s ease-out both;
}

.focus-in-expand {
  animation: focus-in-expand 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
}

.container-shadow {
  --tw-shadow: 0 10px 36px -3px rgb(54 115 219), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 rgb(54 115 219)), var(--tw-ring-shadow, 0 0 rgb(54 115 219)), var(--tw-shadow);
}
</style>
