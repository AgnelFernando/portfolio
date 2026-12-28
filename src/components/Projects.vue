<template>
    <div>
        <Title titlename="Projects" />
        <div class="flex flex-wrap justify-around px-4 gap-6">
            <div v-for="(project, index) in projects" :key="index" @click="openProject(project.link)" :class="[
                'min-w-0 rounded-lg border overflow-hidden bg-card-background border-border shadow-lg w-full max-w-sm flex flex-col h-full transition-transform duration-200 ease-in-out cursor-default',
                project.link ? 'transform hover:shadow-2xl lg:hover:scale-105' : '']">

                <!-- Project Image -->
                <div class="w-full relative" :class="project.name.toLowerCase().replace(/\s+/g, '-')">
                    <img :src="project.image" alt="Project Image" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-overlay"></div>
                </div>

                <!-- Project Details -->
                <div class="p-4 flex-grow">
                    <h6 class="font-bold text-lg text-card-title cursor-pointer">{{ project.name }}</h6>
                    <p class="text-card-body mt-2 cursor-pointer">{{ project.description }}</p>

                    <!-- Technologies -->
                    <div class="flex flex-wrap mt-4 gap-2">
                        <span v-for="(tech, ti) in project.technologies" :key="ti"
                            class="px-2 py-1 text-sm font-medium text-tag-text bg-tag-background rounded-md">
                            {{ tech }}
                        </span>
                    </div>
                </div>

            </div>
        </div>
    </div>

</template>

<script>
import career from '../data/career.json';
import Title from './Title.vue';

export default {
    name: 'Projects',
    components: {
        Title
    },
    methods: {
        openProject(link) {
            if (link) {
                window.open(link, "_blank"); // Opens in a new tab
            } else {
                console.warn("No link provided for this project.");
            }
        }
    },
    data() {
        return {
            projects: career.projects.map(project => ({ ...project, image: require('../assets/images/projects/' + project.image) }))
        };
    }
}
</script>
<style scoped>
.goal-master {
    display: flex;
    align-items: center;
    justify-content: center;
}

.goal-master img {
    max-width: 100%;
    max-height: 180px;
    object-fit: contain;
    border-radius: 0.5rem;
}
</style>
