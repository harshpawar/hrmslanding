<template>
  <div>
    <!-- section 1 -->

    <div class="max-width py-14">
      <v-row>
        <v-col md="3" cols="12">
          <div class=" " :class="$vuetify.display.smAndDown ? '': 'text-center pr-100'">
            <img
              class="d-block "
              :class="$vuetify.display.smAndDown ? '': ' mx-auto'"
              src="@/assets/images/about/logo-img.png"
            />
            <!-- <img
            v-if="!$vuetify.display.smAndDown"
              class="d-block mx-auto mt-8"
              src="@/assets/images/about/arrow.png"
            /> -->
            <!-- <img v-if="!$vuetify.display.smAndDown" class="d-block mx-auto mt-8" src="@/assets/images/logo.png" /> -->
          </div>
        </v-col>
        <v-col md="7" cols="12">
          <div >
            <h3 class="uppercase font-30 font-700">
              Personalized HR software solutions that fit your unique needs
            </h3>
            <!-- <img v-if="!$vuetify.display.smAndDown" class="opacity-0" src="@/assets/images/about/arrow.png" /> -->
            <p class="font-600 primary--text text-justify">{{ description }}</p>
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- section 2 -->
    <div class="bg-orange about-section">
      <div class="max-width">
        <v-row align="center">
          <v-col md="3" cols="12" class="text-center pr-100">
            <span class="font-30 primary--text font-700">VISION</span>
          </v-col>
          <v-col md="7" cols="12">
            <p class="font-500 text-white font-20">
              Be the leading provider of HRMS solutions globally. We strive to
              become the go-to platform for all companies seeking to transform
              their HR functions and deliver better employee experiences
            </p>
          </v-col>
        </v-row>
      </div>
    </div>

    <!-- section 3 -->
    <div class="primary about-section">
      <div class="max-width">
        <v-row align="center">
          <v-col md="3" cols="12" class="text-center pr-100">
            <span class="font-30 orange--text font-700">MISSION</span>
          </v-col>
          <v-col md="7" cols="12">
            <p class="font-500 text-white font-20">
              Provide innovative and reliable HRMS solutions that enable
              organizations to manage their human resources more efficiently and
              effectively. We aim to empower businesses to streamline their HR
              operations and maximize employee productivity and satisfaction.
            </p>
          </v-col>
        </v-row>
      </div>
    </div>
    <!-- section 4 -->
    <div class="last-section">
      <div class="max-width z-9 relative">
        <v-row>
          <v-col md="3" cols="12"  class="text-center pr-100">
            <span class="font-700 primary--text d-block font-30">CORE VALUES</span>
          </v-col>
          <v-col md="7" cols="12" >
            <div class="mb-6" v-for="(option, i) in options" :key="i">
                <span class="font-900 primary--text font-20">{{ option.title }}</span>
                <span class="opacity-9 font-20 font-600 primary--text">

                    {{ option.desc }}
                </span>
            </div>
          </v-col>
        </v-row>
      </div>
      <img
        class="last-section__img"
        src="@/assets/images/about/gif-values.gif"
      />
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    description:
      "With 15 years of experience in the HR business, we offer a single, comprehensive system that includes a variety of solutions, such as scheduling assistance, Applicant Tracking System, Learning Management System, invoicing, and electronic signature solution. Our system is compatible with Oracle and SAP, as well as video-conferencing solutions, and includes a free mobile app for both employees and managers to access self-service tools and manage requests in real-time. By automating time-off, leave tracking, tax calculations, and other repetitive tasks, we help companies increase efficiency, save time and money, and provide an unparalleled user experience.",
    options: [
      {
        title: "CUSTOMER-CENTRICITY: ",
        desc: "We prioritize the needs and expectations of our customers and aim to exceed their expectations with our products and services.",
      },
      {
        title: "INNOVATION: ",
        desc: "We believe in continuous improvement and embrace modern technologies and ideas to create innovative and cutting-edge HRMS solutions.",
      },
      {
        title: "ACCOUNTABILITY: ",
        desc: "We take responsibility for our actions and decisions and are committed to delivering quality products and services that meet our customers` expectations.",
      },
      {
        title: "INTEGRITY: ",
        desc: "We maintain high ethical standards in all our business dealings and operate with transparency and honesty.",
      },
      {
        title: "COLLABORATION: ",
        desc: "We foster a culture of teamwork and collaboration, both within our organization and with our customers, to achieve shared goals and deliver the best possible outcomes.",
      },
    ],
  }),
  methods: {},
};
</script>

<style lang="scss" scoped>
.about-section {
  padding: 100px 0px;
}
.last-section {
  background: #f4f4f4;
  position: relative;
  padding: 44px 0px;

  &__img {
    position: absolute;
    bottom: -45px;
    left: 0px;
    width: 400px;
    transform: scaleX(-1);
  }
}
.pr-100{
  padding-right: 100px;
}
@media (max-width: 760px) {
  .pr-100{
  padding-right: 12px;
  }
  .last-section {
    padding-bottom: 250px !important
  }
  }

</style>
