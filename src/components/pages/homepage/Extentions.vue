<template>
  <div class="extentions-section">
    <div class="extentions-section__layout"></div>
    <div class="text-center mb-10 z-99 relative d-flex justify-center">
      <span class="uppercase font-600 font-40 primary--text d-block relative">
        <img
          class="direct-arrow"
          src="@/assets/images/direct-arrow.png"
          alt=""
        />
        Extensions</span
      >
    </div>

    <div class="max-width relative mt-14">
      <Splide
        class="slider relative z-99"
        :options="options"
        aria-label="My Favorite Images"
        ref="splide"
      >
        <SplideSlide class="pa-5" v-for="(card, i) in cards" :key="i">
          <div class="extention-card text-center">
            <img class="mx-auto mb-6" :src="getImageUrl(card.img)" />
            <span class="font-600 font-22 d-block mb-3">{{ card.title }}</span>
            <p class="font-16 lightgrey--text">{{ card.desc }}</p>
          </div>
        </SplideSlide>
      </Splide>
      <img
        class="prev-arrow cursor-pointer"
        @click="arrowHandler"
        src="@/assets/images/next-arrow.png"
      />
      <img
        class="next-arrow cursor-pointer"
        @click="prevHandler"
        src="@/assets/images/next-arrow.png"
      />
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    cards: [
      {
        img: "ex-1",
        title: "SCHEDULING ASSISTANT",
        desc: "Optimize & simplify the process of scheduling appointments, meetings and interviews",
      },
      {
        img: "ex-2",
        title: "ELECTRONIC SIGNATURE",
        desc: "Provide a simple, efficient & secure solution to all your document signing needs",
      },
      {
        img: "ex-3",
        title: "INTERNAL MESSENGER",
        desc: "Easily connect & communicate with your colleagues, employees & managers all from one central location",
      },
    ],
    options: {
      perPage: 3,
      autoWidth: true,
      focus: 0,
      arrows: false,
      pagination: false,
    },
  }),
  methods: {
    getImageUrl(name) {
      return new URL(`../../../assets/images/${name}.png`, import.meta.url)
        .href;
    },
    arrowHandler() {
      this.$refs.splide.go("-1");
    },
    prevHandler() {
      this.$refs.splide.go("+1");
    },
  },
};
</script>

<style lang="scss">
.extentions-section {
  background: url("../../../assets/images/extentions-bg.png") center no-repeat;
  background-size: cover;
  padding: 60px 0px 120px 0px;
  position: relative;

  &__layout {
    position: absolute;
    top: 0px;
    left: 0px;
    width: 100%;
    height: 100%;
    opacity: 0.3;
  }
  .extention-card {
    border-radius: 16px;
    background: white;
    padding: 110px 55px;
    width: 420px;
  }

  .next-arrow {
    position: absolute;
    bottom: -80px;
    right: 30px;
  }

  .prev-arrow {
    position: absolute;
    bottom: -80px;
    left: 30px;
    transform: scaleX(-1) !important
  }
  .direct-arrow {
    position: absolute;
    top: -10px;
    left: -140px;
    width: 140px;
  }
  @media (max-width: 1000px) {
  padding: 40px 0px 80px 0px;

  }
}
</style>
