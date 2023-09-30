<template>
  <div class="hero-section mt-4">

    <v-row class="h-100 hero-section__max-width relative">
      <v-col cols="12" md="6" class="relative h-100">
        <img
          class="hero-section__image"
          src="@/assets/images/hero-img.gif"
          alt=""
        />
        <div class="hero-title">
          <VueWriter
            class="z-9"
            :array="['Why choose multiple HR tools,|']"
            :eraseSpeed="50"
            :typeSpeed="100"
            :delay="1000"
          >
          </VueWriter>
        </div>
      </v-col>
      <v-col cols="12" md="6" class="hero-section__text">
        <span class="font-40 font-600 primary--text uppercase mb-4 d-block"
          >Implementing an HRMS can:</span
        >

        <ul class="px-5">
          <li
            class="font-20 font-600 primary--text"
            v-for="detail in details"
            :key="detail"
          >
            {{ detail }}
          </li>
        </ul>

        <request-button class="mt-4"></request-button>
      </v-col>
    </v-row>
    <img class="hero-section__clip" src="@/assets/images/hero-clip.png" alt="">
  </div>
</template>

<script>
import RequestButton from '@/components/base/RequestButton.vue';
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
.hero-section {
  height: 650px;
  position: relative;
  overflow: hidden;
  &__max-width{
    max-width: 1500px;
    margin: auto
  }
  &__text{
    margin-top: 70px
  }
  &__image {
    position: absolute !important;
    bottom: -10px;
    left: 0px;
    width: 750px;
  }
  &::before {
    content: " ";
    background: url("@/assets/images/header-bg.png") center center no-repeat;
    background-size: cover;
    display: block;
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    opacity: 0.04;
  }

  .is-typed {
    span {
      font-size: 30px;
      font-weight: 600;
    }
  }
  .hero-title {
    position: relative;
    top: 50px;
    left: 130px;
  }
  &__clip{
    position: absolute;
    bottom: -122%;
    right: 0px
  }

  @media (max-width: 960px) {
    &__image{
      left: -60px;
      width: 500px;
    }
    .hero-title {
      position: relative;
      top: 20px;
      left: 40px;
      width: 330px
    }
    &__clip{
      bottom: -150%;
    }
    &__text{
      top: 50px;
      position: absolute;
      left: 40px;
      z-index: 999
    }
  }
}
</style>
