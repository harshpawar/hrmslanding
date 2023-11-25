<template>
  <div class="about-section">
    <div class="max-width">
      <v-row class="d-flex align-center justify-space-between">
        <v-col cols="12" md="4">
          <span
            class="white--text font-40 font-600  uppercase"
            >Implementing an HRMS can:</span
          >
        </v-col>

        <v-col cols="12" md="6">
          <ul class="px-5">
            <li
              class="font-20 font-600 white--text"
              v-for="detail in details"
              :key="detail"
            >
              {{ detail }}
            </li>
          </ul>
        </v-col>
        <v-col cols="12" md="2">
          <request-button @click="$router.push('/contact-us')" :hasAnimation="false"></request-button>
        </v-col>
      </v-row>
    </div>
  </div>
</template>

<script>
import RequestButton from "@/components/base/RequestButton.vue";

export default {
  components: { RequestButton },

  data: () => ({
    details: [
      "Reduce staff turnover by 15%",
      "Enhance employee engagement by 20%",
      "Free up to 20 hours each week from manual HR tasks",
    ],
  }),
};
</script>

<style lang="scss">
.about-section {
  background: #3a3d55;
  padding: 35px;
}
</style>
