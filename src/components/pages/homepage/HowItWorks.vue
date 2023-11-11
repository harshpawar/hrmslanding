<template>
  <div class="how-it-works white py-14">
    <div class="text-center mb-10 px-4">
      <span class="uppercase font-600 font-40 primary--text d-block"
        >How MIALYSI works?</span
      >
    </div>

    <div class="max-width">
      <div class="flex-container">
        <div
          v-for="(slide, i) in slides"
          :key="i"
          class="flex-slide primary"
          :class="slide.active ? 'flex-slide--active secondary' : ''"
          @click="clickHandler(i)"
        >
          <transition name="fade" mode="out-in">
            <div class="slide-content" v-if="slide.active">
              <img width="90" height="90" :src="getImageUrl(slide.img)" />
              <div class="slide-line mx-0"></div>
              <span class="uppercase white--text font-600 font-30 d-block">{{
                slide.title
              }}</span>
              <div class="slide-line mx-0"></div>
              <p class="white--text font-16">{{ slide.desc }}</p>
              <div
                class="d-flex"
                :class="
                  $vuetify.display.smAndDown
                    ? ' justify-center'
                    : ' justify-end'
                "
              >
                <div
                  class="slide-count primary mx-0 mt-13"
                  
                >
                  <span class="white--text font-600 font-15">{{ i + 1 }}</span>
                </div>
              </div>
            </div>
            <div class="slide-content text-center" v-else>
              <img width="90" height="90" :src="getImageUrl(slide.img)" />
              <div class="slide-line"></div>

              <span class="uppercase white--text font-600 font-30 d-block">{{
                slide.title
              }}</span>

              <div class="slide-count secondary" @click="clickHandler(i)">
                <span class="white--text font-600 font-15">{{ i + 1 }}</span>
              </div>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    slides: [
      {
        img: "need",
        title: "Need",
        desc: "Every company needs Mialysi, regardless of size, activities, or geographic location, you have to determine your specific need.",
        active: true,
      },
      {
        img: "demo",
        title: "Demo",
        desc: "Every company needs Mialysi, regardless of size, activities, or geographic location, you have to determine your specific need.",
        active: false,
      },
      {
        img: "customize",
        title: "Customize",
        desc: "Every company needs Mialysi, regardless of size, activities, or geographic location, you have to determine your specific need.",
        active: false,
      },
      {
        img: "train",
        title: "Train",
        desc: "Every company needs Mialysi, regardless of size, activities, or geographic location, you have to determine your specific need.",
        active: false,
      },
      {
        img: "launch",
        title: "Launch",
        desc: "Every company needs Mialysi, regardless of size, activities, or geographic location, you have to determine your specific need.",
        active: false,
      },
    ],
  }),
  methods: {
    getImageUrl(name) {
      return new URL(`../../../assets/images/${name}.png`, import.meta.url)
        .href;
    },
    clickHandler(i) {
      this.slides.forEach((slide) => {
        slide.active = false;
      });
      this.slides[i].active = true;
    },
  },
};
</script>

<style lang="scss" scoped>
.how-it-works {
  $defaultSeconds: 3s;
  margin-bottom: 60px;

  .flex-container {
    height: 650px;
    width: 100%;

    display: -webkit-flex; /* Safari */
    display: flex;
    border-radius: 16px;
    overflow: hidden;

    @media (max-width: 968px) {
      height: auto;
      flex-direction: column;
    }
  }

  .flex-slide {
    -webkit-flex: 1; /* Safari 6.1+ */
    -ms-flex: 1; /* IE 10 */
    flex: 1;
    cursor: pointer;
    transition: 0.8s;
    border-left: 1px solid rgba(255, 255, 255, 0.7);
    border-left: 1px solid rgba(255, 255, 255, 0.7);
    padding: 180px 20px;
    @media screen and (max-width: 968px) {
      padding: 20px;
      border-left: none;
      border-right: none;
      border-top: 1px solid rgba(255, 255, 255, 0.7);
      border-bottom: 1px solid rgba(255, 255, 255, 0.7);
    }
  }
  .flex-slide--active {
    -webkit-flex-grow: 4;
    flex-grow: 4;
    padding: 120px 40px;
    @media (max-width: 968px) {
      padding: 20px;
    }
  }
  .slide-line {
    height: 4px;
    width: 175px;
    background: white;
    margin: 20px auto;
  }
  .slide-count {
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    margin: auto;
    margin-top: 100px;
    @media (max-width: 968px) {
      margin-top: 20px;
    }
  }
  @keyframes aboutFlexSlide {
    0% {
      -webkit-flex-grow: 1;
      flex-grow: 1;
    }
    50% {
      -webkit-flex-grow: 4;
      flex-grow: 4;
    }
    100% {
      -webkit-flex-grow: 1;
      flex-grow: 1;
    }
  }

  @media (max-width: 960px) {
    .slide-content {
      img {
        width: 65px !important;
        height: 65px !important;
      }
    }
  }
}
</style>
