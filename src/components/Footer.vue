<template>
    <div class="w-full shadow flex flex-col lg:flex-row justify-between items-center py-4 px-4 lg:px-24 xl:px-52 mt-16 lg:mt-32">
      <div class="flex flex-col min-w-0 max-w-full">
          <div><h4 class="text-3xl mb-2 text-text-title">{{$t('ContactMe')}}:</h4></div>
          <hr class="mb-2">
          <div class="flex flex-wrap gap-1 my-3 text-text-body xl:tracking-tight text-sm lg:text-base">
              <h6 class="font-semibold">{{$t('Email')}}: </h6><a class="hover:text-text-hover" href="mailto:agnelfernando53@gmail.com">agnelfernando53@gmail.com</a>
          </div>
      </div>
      <div>
          <v-links/>
      </div>
    </div>
  </template>
  
  
  <script>
  import VLinks from "./links.vue"
  
  export default {
      name: 'VFooter',
      components:{VLinks}
  }
  </script>