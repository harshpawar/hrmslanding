<template>
  <div class="models-page">
    <div class="max-width">
      <v-row class="text-center mb-6" justify="center">
        <v-col cols="12" md="11" lg="11">
          <h2 class="font-40 primary--text font-700 mb-5">Core Modules</h2>
          <p class="primary--text font-20">
            With MiaLysi, you can effectively manage your organization's
            workforce, automate essential tasks, and optimize employee
            engagement. Here are the core modules that make Mialysi a powerful
            tool for your team
          </p>
        </v-col>
      </v-row>

      <div
        class="mb-10 relative model-card"
        v-for="(model, i) in models"
        :key="i"
      >
        <div class="models-page__card secondary"></div>

        <div
          class="bg-white  radius-10 z-9 relative transition-03 cursor-pointer "
          :class="[model.active ? 'py-8' : 'py-5', $vuetify.display.smAndDown ? 'px-6': ' px-14']"
          @click="toggleModel(i)"
        >
          <div
            class="d-flex align-start justify-space-between "
          >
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
              class="mt-2 transition-03"
              :src="
                getImageUrl(
                  `core-models/arrow-${model.active ? 'primary' : 'black'}.svg`
                )
              "
              alt=""
              :class="model.active ? '' : 'mt-5'"
              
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
        title: "Employee general information",
        desc: `
        This feature is designed to simplify and automate the process of
                tracking employee attendance and managing leaves. With this
                feature, employees can easily log their time-in and time-out,
                allowing you to accurately track their attendance. You can also
                set up rules and policies for attendance, such as overtime
                calculations, early or late check-ins, and more. The leave
                management component of this feature makes it easy for employees
                to request time off, and for managers to approve or reject those
                requests. You can also set up different types of leaves, such as
                sick leave, vacation leave, and more, and assign them to
                different employee categories. Some key benefits of the Time
                Attendance and Leave Management feature include: Simplified
                attendance tracking: No more manual tracking of employee
                attendance - everything is automated and easy to access.
                Increased productivity: By automating attendance tracking and
                leave management, you can reduce the administrative burden on
                your HR team and increase productivity. Enhanced compliance:
                With accurate attendance tracking and leave management, you can
                ensure that your organization is in compliance with labor laws
                and regulations. In addition to these benefits, the Time
                Attendance and Leave Management feature also integrates
                seamlessly with other modules in Mialysi, such as payroll and
                performance management. Overall, this feature is a powerful tool
                that can help you simplify and automate your attendance tracking
                and leave management processes.
        `,
        img: "core-models/employee-general.png",
        active: true,
      },
      {
        id: 2,
        title: "Time tracking",
        desc: "",
        img: "core-models/time-tracking.png",
        active: false,
      },
      {
        id: 3,
        title: "Payroll management",
        desc: "",
        img: "core-models/payroll-management.png",
        active: false,
      },
      {
        id: 4,
        title: "Invoicing ",
        desc: "",
        img: "core-models/invoicing.png",
        active: false,
      },
      {
        id: 5,
        title: "task management",
        desc: "",
        img: "core-models/task-management.png",
        active: false,
      },
      {
        id: 6,
        title: "recruitment",
        desc: "",
        img: "core-models/recruitment.png",
        active: false,
      },
      {
        id: 7,
        title: "Performance management",
        desc: "",
        img: "core-models/performance.png",
        active: false,
      },
      {
        id: 8,
        title: "Learning management",
        desc: "",
        img: "core-models/learning-management.png",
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
