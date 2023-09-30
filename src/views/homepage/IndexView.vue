<template>
  <div>
    <hero-section></hero-section>
    <core-models-section></core-models-section>
    <how-it-works-section></how-it-works-section>
    <extentions-section></extentions-section>
    <clients-section></clients-section>
  </div>
</template>

<script>
import HeroSection from "@/components/pages/homepage/Hero.vue";
import CoreModelsSection from "@/components/pages/homepage/CoreModels.vue";
import HowItWorksSection from "@/components/pages/homepage/HowItWorks.vue";
import ExtentionsSection from "@/components/pages/homepage/Extentions.vue";
import ClientsSection from "@/components/pages/homepage/Clients.vue";

export default {
  components: {
    HeroSection,
    CoreModelsSection,
    HowItWorksSection,
    ExtentionsSection,
    ClientsSection,
  },
  data: () => ({}),
  methods: {},
};
</script>

<style lang="scss" scoped></style>
