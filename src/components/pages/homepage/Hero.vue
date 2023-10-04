<template>
  <div class="hero-section mt-4">
    <div class="max-width">
      <div class="d-flex align-center hero-title">
        <img width="250" :src="getImageUrl('gif1', 'gif')" />
        <div>
          <VueWriter
            class="z-9"
            :array="['Why choose multiple HR tools,|', 'When you can have the one solution?|']"
            :eraseSpeed="50"
            :typeSpeed="100"
            :delay="1000"
          >
          </VueWriter>
        </div>
      </div>
      <v-row
        class="relative"
        align="center"
        justify="center"
        v-if="!$vuetify.display.smAndDown"
        :key="keyUpdate"
      >
        <v-col md="4" class="relative">
          <img class="buble-1" :src="getImageUrl('animation-buble')" />
          <img :src="getImageUrl('img1')" />
        </v-col>
        <v-col md="4" class="pr-14 relative">
          <img class="buble-2" :src="getImageUrl('animation-buble')" />
          <img class="w-100 second-img" :src="getImageUrl('img2')" />
        </v-col>
        <v-col md="4" class="relative">
          <img class="buble-3" :src="getImageUrl('animation-buble')" />
          <img class="w-100" :src="getImageUrl('img3')" />
        </v-col>
      </v-row>

      <Splide
        class="relative z-99"
        :options="options"
        ref="splide"
        :key="keyUpdate"
        v-if="$vuetify.display.smAndDown"
      >
        <SplideSlide
          class="pa-5 text-center relative"
          v-for="(image, i) in images"
          :key="i"
        >
          <img :class="i == 0 ? 'buble-1': 'buble-2'" class="" :src="getImageUrl('animation-buble')" />

          <img class="mx-auto" :src="getImageUrl(image)" />
        </SplideSlide>
      </Splide>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    images: ["img1", "img2", "img3"],
    options: {
      perPage: 1,
      focus: 0,
      arrows: false,
      pagination: false,
      pauseOnHover: false,
      pauseOnFocus: false,
      autoplay: true,
      type: 'fade',
      interval: 3000,
    },
    keyUpdate: false
  }),
  methods: {
    getImageUrl(name, type = "png") {
      return new URL(
        `../../../assets/images/header/${name}.${type}`,
        import.meta.url
      ).href;
    },
  },
  created(){
    setInterval(() => {
    
      this.keyUpdate = !this.keyUpdate
    }, 10000);
  }
};
</script>

<style lang="scss">
.hero-section {
  position: relative;
  overflow: hidden;
  padding-bottom: 10px !important;

  &__max-width {
    max-width: 1500px;
    margin: auto;
  }
  &__text {
    margin-top: 70px;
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
  }
  &__clip {
    position: absolute;
    bottom: -122%;
    right: 0px;
  }

  .second-img {
    position: relative;
    left: -40px;
  }
  .buble-1 {
    position: absolute;
    left: 40%;
    top: 0px;
    transform: translateX(-50%) rotate(180deg);
    opacity: 0;
    animation: animationBuble 2000ms ease-in-out;
    animation-delay: 2000ms;
    top: 100px;
  }

  .buble-2 {
    position: absolute;
    left: 40%;
    top: 0px;
    transform: translateX(-50%);
    opacity: 0;
    animation: animationBubleReverse 2s ease-in-out ;
    animation-delay: 5000ms;
    top: -100px;
  }

  .buble-3 {
    position: absolute;
    left: 40%;
    top: 0px;
    transform: translateX(-50%);
    opacity: 0;
    animation: animationBubleReverse 2s ease-in-out ;
    animation-delay: 5000ms;
    top: -100px;
  }

  @media (max-width: 960px) {
    .hero-title {
      left: -70px;
      div {
        position: relative;
        left: -20px;
      }
    }
  }
}

@keyframes animationBuble {
  0% {
    opacity: 0;
    top: 100px;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    top: -100px;
  }
}
@keyframes animationBubleReverse {
  0%{
    opacity: 0;
    top: -90px;
  }
  100% {
    opacity: 1;
    top: 100px;
  }
}

</style>
