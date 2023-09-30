<template>
  <div class="users-section">
    <div class="text-center mb-10 z-99 relative px-4">
      <span class="uppercase font-600 font-40 primary--text d-block"
        >What Our Clients Say About Us</span
      >
    </div>
    <div class="bg-animation d-flex flex-wrap w-100">
      <div
        class="shape"
        v-for="(shape, i) in shapes"
        :key="i"
        @mouseover="addAnimationHandler(i)"
      >
        <div
          class="shape-content"
          :class="shape.active ? 'shape-active' : ''"
        ></div>
      </div>
    </div>
    <Splide
      class="slider relative z-99"
      :options="options"
      aria-label="My Favorite Images"
    >
      <SplideSlide class="pa-5" v-for="(client, i) in clients" :key="i">
        <div class="client-card relative h-100">
          <div class="client-card__second-card secondary"></div>
          <div class="z-9 relative client-card__main py-8 px-4 h-100">
            <div class="d-flex align-center justify-space-between">
              <div class="d-flex align-center">
                <img
                  class="d-block mx-auto"
                  :src="getImageUrl(client.img)"
                  alt=""
                  width="50"
                  height="50"
                />
                <div class="mx-3">
                  <span class="d-block font-18">{{ client.name }}</span>
                  <span class="d-block font-14">{{ client.job }}</span>
                </div>
              </div>

              <v-rating
                :model-value="client.rate"
                class="ma-2"
                color="yellow-darken-3"
                density="compact"
                size="x-small"
              ></v-rating>
            </div>
            <div class="text-center mt-4">
              <span
                class="d-block font-15 font-600 dark--text uppercase mb-1"
                >{{ client.title }}</span
              >
              <p class="grey--text font-13 mt-2">{{ client.desc }}</p>
            </div>
          </div>
        </div>
      </SplideSlide>
    </Splide>
  </div>
</template>

<script>
import { Splide, SplideSlide } from "@splidejs/vue-splide";
export default {
  components: {
    Splide,
    SplideSlide,
  },
  data: () => ({
    shapes: [
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
      {},
    ],
    clients: [
      {
        img: "profile",
        name: "Leo",
        job: "Lead Designer",
        rate: 4,
        title: "It was a very good experience",
        desc: " Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim arcu. Elementum felis magna pretium in tincidunt. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu.",
      },
      {
        img: "profile",
        name: "Leo",
        job: "Lead Designer",
        rate: 4,
        title: "It was a very good experience",
        desc: " Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim arcu. Elementum felis magna pretium in tincidunt. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu.",
      },
      {
        img: "profile",
        name: "Leo",
        job: "Lead Designer",
        rate: 4,
        title: "It was a very good experience",
        desc: " Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim arcu. Elementum felis magna pretium in tincidunt. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu.",
      },
      {
        img: "profile",
        name: "Leo",
        job: "Lead Designer",
        rate: 4,
        title: "It was a very good experience",
        desc: " Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim arcu. Elementum felis magna pretium in tincidunt. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu.",
      },
      {
        img: "profile",
        name: "Leo",
        job: "Lead Designer",
        rate: 4,
        title: "It was a very good experience",
        desc: " Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim arcu. Elementum felis magna pretium in tincidunt. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu.",
      },
      {
        img: "profile",
        name: "Leo",
        job: "Lead Designer",
        rate: 4,
        title: "It was a very good experience",
        desc: " Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim arcu. Elementum felis magna pretium in tincidunt. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu.",
      },
      {
        img: "profile",
        name: "Leo",
        job: "Lead Designer",
        rate: 4,
        title: "It was a very good experience",
        desc: " Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim arcu. Elementum felis magna pretium in tincidunt. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu.",
      },
      {
        img: "profile",
        name: "Leo",
        job: "Lead Designer",
        rate: 4,
        title: "It was a very good experience",
        desc: " Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim arcu. Elementum felis magna pretium in tincidunt. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu.",
      },
    ],
    options: {
      perPage: 3,
      omitEnd: true,
      focus: 0,
      breakpoints: {
        1000: {
          perPage: 2,
        },
        600: {
          perPage: 1,
        },
      },
    },
  }),
  methods: {
    getImageUrl(name) {
      return new URL(`../../../assets/images/${name}.png`, import.meta.url)
        .href;
    },
    addAnimationHandler(i) {
      this.shapes[i] = { active: true };
      setTimeout(() => {
        this.shapes[i] = { active: false };
      }, 3000);
    },
  },
};
</script>

<style lang="scss">
.users-section {
  padding-top: 150px;
  overflow: hidden;
  position: relative;
  padding-bottom: 150px;

  .bg-animation {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0px;
    left: 0px;
    z-index: 9;
  }
  .shape {
    width: 50px;
    height: 60px;
  }
  .shape-content {
    background: rgb(255, 188, 188);
    clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
    width: 50px;
    height: 60px;
    transform: scale(0.3);
    opacity: 0;
    transition: 0.3s;
  }
  .shape-active {
    animation: colors 2.5s infinite ease-in-out;
  }
  .slider {
    max-width: 1000px;
    margin: auto;
    li {
      transition: 0.5s;
    }
    .is-next {
      transform: scale(1.1);
    }
    .splide__pagination {
      bottom: -35px !important;
    }
    .splide__pagination__page {
      background: #2e3d5eb2 !important;
      opacity: 1;
    }
    .splide__pagination {
      .is-active {
        background: #f57343 !important;
      }
    }
    .splide__track {
      padding: 10px;
    }
    .splide__arrows {
      position: absolute;
      bottom: 0px;
      left: 50%;
    }
    .splide__arrow--prev {
      position: absolute;
      left: -100px;
      transform: translateY(10px);
      background: transparent !important;
      svg {
        fill: #3a3d54 !important;
      }
    }
    .splide__arrow--next {
      position: absolute;
      right: -100px !important;
      transform: translateY(10px);
      background: transparent !important;
      svg {
        fill: #3a3d54 !important;
      }
    }
  }

  .client-card {
    &__main {
      background: white;
      box-shadow: 0px 0px 20px 0px #00000012;
      border-radius: 10px;
      span {
        transition: 0.3s;
      }
    }

    &__second-card {
      position: absolute;
      z-index: 0;
      width: 100%;
      height: 100%;
      top: 0px;
      left: 0px;
      border-radius: 12px;
      transition: 0.4s;
      height: 100%;
      opacity: 0;
    }

    &:hover {
      .client-card__second-card {
        top: 0px;
        left: 11px;
        rotate: -4deg;
        opacity: 1;
      }
    }
  }

  @media (max-width: 1000px) {
    padding: 80px 0px;
    .is-next{
      transform: unset !important;
    }
  }
}

@keyframes colors {
  0% {
    opacity: 0;
    background: rgb(255, 188, 188);
    transform: scale(0.3);
  }
  25% {
    background: rgb(255, 188, 188);
  }
  50% {
    background: rgb(255, 188, 188);

    transform: scale(1);
  }
  75% {
    opacity: 1;
    background: rgb(188, 209, 255);
  }
  100% {
    background: rgb(188, 255, 227);
    transform: scale(0.3);
  }
}
</style>
