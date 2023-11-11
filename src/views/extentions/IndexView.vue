<template>
  <div class="models-page">
    <div class="max-width">
      <v-row class="text-center mb-6" justify="center">
        <v-col cols="12" md="11" lg="11">
          <h2 class="font-40 primary--text font-700 mb-5">Extensions</h2>
        </v-col>
      </v-row>

      <div
        class="mb-10 relative model-card"
        v-for="(model, i) in models"
        :key="i"
      >
        <div class="models-page__card primary"></div>

        <div
          class="bg-white  radius-10 z-9 relative transition-03 cursor-pointer "
          :class="[model.active ? 'py-8' : 'py-5', $vuetify.display.smAndDown ? 'px-6': ' px-14']"
          @click="toggleModel(i)"
        >
          <div class="d-flex align-start justify-space-between">
            <div class="d-flex">
              <img
                class=""
                width="65"
                height="65"
                :src="getImageUrl(model.img)"
                alt=""
              />
              <div class="mx-10">
                <span
                  class="d-block font-22 dark--text font-600 uppercase"
                  :class="model.active ? '' : 'mt-4'"
                  >{{ model.title }}</span
                >
                <p
                  class="mt-2 grey--text models-page__section-p"
                  :class="model.active ? 'models-page__section-p--active' : ''"
                  v-html="model.desc"
                  v-if="!$vuetify.display.smAndDown"
                ></p>
              </div>
            </div>
            <img
              class="mt-2 cursor-pointer transition-03"
              :src="
                getImageUrl(
                  `core-models/arrow-${model.active ? 'primary' : 'black'}.svg`
                )
              "
              alt=""
              :class="model.active ? '' : 'mt-5'"
              @click="toggleModel(i)"
            />
          </div>
          <p
            class="mt-2 grey--text models-page__section-p"
            :class="model.active ? 'models-page__section-p--active' : ''"
            v-html="model.desc"
            v-if="$vuetify.display.smAndDown"
          ></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    models: [
      {
        id: 1,
        title: "SCHEDULING ASSISTANT",
        desc: `
        With this solution, employees can now easily schedule and manage
                their appointments, meetings, and events, all from one central
                location. They can check the availability of all parties
                involved and book their calendars with just a few clicks,
                without having to go through the hassle of coordinating with
                multiple people.
                <br />
                For managers, the Scheduling Assistant makes it easy to approve
                or reject employee requests for meetings or events and keep
                track of all the bookings and appointments in one place. They
                can view the availability of resources, schedule recurring
                meetings, and even set up automatic reminders for upcoming
                events.
                <br />
                The Scheduling Assistant also comes with advanced features such
                as calendar integration, which allows employees to sync their
                bookings with their personal calendars, and reporting
                capabilities that provide insights into resource utilization and
                availability. Overall, this feature provides a simple,
                efficient, and streamlined solution to all your booking needs.
                Say goodbye to the hassle of manual coordination and scheduling,
                and hello to the future of effortless scheduling.
        `,
        img: "core-models/scheduling.png",
        active: true,
      },
      {
        id: 1,
        title: "ELECTRONIC SIGNATURE",
        desc: "",
        img: "core-models/electronic.png",
        active: false,
      },
      {
        id: 1,
        title: "INTERNAL MESSENGER",
        desc: "",
        img: "core-models/internal-messenger.png",
        active: false,
      },
      {
        id: 1,
        title: "Video-Conferencing",
        desc: "",
        img: "core-models/video-extention.png",
        active: false,
      },
      {
        id: 1,
        title: "Mobile Application",
        desc: "",
        img: "core-models/mobile-application.png",
        active: false,
      },
    ],
  }),
  methods: {
    getImageUrl(name) {
      return new URL(`../../assets/images/${name}`, import.meta.url).href;
    },
    toggleModel(i) {
      this.models.forEach((modl, idx) => {
        if (i == idx) {
          modl.active = !modl.active;
        }
      });
    },
  },
};
</script>

<style lang="scss">
.models-page {
  background: #f8f8f8;
  padding: 60px 0px;
  &__section-p {
    opacity: 0;
    visibility: hidden;
    transition: 0.4s;
    max-height: 0;

    &--active {
      opacity: 1;
      visibility: visible;
      max-height: 1000px;
    }
  }

  .models-page__card {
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
  .model-card {
    &:hover {
      .models-page__card {
        top: 15px;
        left: 11px;
        rotate: -1deg;
        opacity: 1;
      }
    }
  }
}
</style>
