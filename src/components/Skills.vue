<template>
  <div>
      <Title titlename="SKILLS"/>
      <div class="tabs flex flex-wrap justify-center gap-2 px-4 mb-8 lg:mb-16">
          <button
            v-for="tab in tabs"
            :key="tab"
            :class="['px-3 py-3 text-sm sm:text-base rounded', selectedTab === tab ? 'bg-button-base text-button-text' : 'bg-tag-background text-tag-text']"
            @click="selectedTab = tab"
          >
            {{ tab }}
          </button>
        </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 px-4 gap-4 lg:gap-10">
          <div v-for="skill in filteredSkills" :key="skill.name">
              <div class="flex flex-row items-center justify-center bg-icon-color p-6 w-24 h-24 lg:w-32 lg:h-32 mx-auto mb-2 rounded-lg">
                  <img v-if="skill.image" :src="skill.image" alt="" />
                  <span v-else class="font-bold" style="color: #3b2475" aria-hidden="true">{{ skill.badge }}</span>
              </div>
              <div class="text-center text-tag-text">{{skill.name}}</div>
          </div>
      </div>
  </div>
</template>
<script>
import career from '../data/career.json';
import Title from './Title.vue';

export default {
  name: "Skills",
  components: {Title},
  data() {
      return {
          selectedTab: 'AI/ML',
          tabs: ['All', ...new Set(career.skills.map(skill => skill.category))],
          skills: career.skills.map(skill => ({ ...skill, image: skill.image ? require('../assets/images/skills/' + skill.image) : null })),
      }
  },
  computed: {
  filteredSkills() {
    if (this.selectedTab === 'All') {
      return this.skills;
    }
    return this.skills.filter(skill => skill.category === this.selectedTab);
  },
}
};
</script>