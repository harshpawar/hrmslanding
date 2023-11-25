<template>
  <div class="py-14 core-modules">
    <div class="max-width">
      <div class="text-center mb-10 px-4">
        <span class="font-600 font-40 primary--text d-block mb-5 uppercase"
          >Core Modules</span
        >
        <p
          class="font-20 primary--text"
          :class="$vuetify.display.smAndDown ? '' : 'px-14'"
        >
          With MiaLysi, you can effectively manage your organization's
          workforce, automate essential tasks, and optimize employee engagement.
          Here are the core modules that make Mialysi a powerful tool for your
          team
        </p>
      </div>

      <v-row justify="center">
        <v-col
          cols="6"
          md="4"
          lg="3"
          v-for="(card, i) in cards"
          :key="i"
          style="flex-direction: column"
          class="mb-10"
        >
          <div
            class="module-card relative h-100 cursor-pointer"
            @click="$router.push('/core-modules/' + card.id)"
          >
            <div class="module-card__second-card secondary"></div>
            <div
              class="z-9 relative module-card__main py-8 px-4 text-center h-100"
            >
              <img
                class="d-block mx-auto mb-4 object-contain"
                :src="getImageUrl(card.img)"
                alt=""
                width="60"
                height="60"
              />
              <span
                class="d-block font-15 font-600 dark--text uppercase mb-1"
                >{{ card.title }}</span
              >
              <p class="grey--text font-13">{{ card.desc }}</p>
            </div>
          </div>
        </v-col>
      </v-row>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    cards: [
      {
        id: "1",
        img: "core-models/employee-general.png",
        title: "Employee general information",
        hash: "Employee general information",
        desc: "Streamline your HR processes & provide your team with easy access to secure employee data",
      },
      {
        id: "2",
        img: "core-models/time-tracking.png",
        title: "Time tracking",
        hash: "Time tracking",
        desc: "Accurately track employee attendance as well as simplify & automate time off requests",
      },
      {
        id: "3",
        img: "core-models/payroll-management.png",
        title: "Payroll management",
        hash: "Payroll management",
        desc: "Streamline your payroll processes & ensure that your employees are paid accurately & on time",
      },
      {
        id: "4",
        img: "core-models/invoicing.png",
        title: "invoicing",
        hash: "invoicing",
        desc: "Effortlessly generate & dispatch invoices to your clients seamlessly from within our platform ",
      },
      {
        id: "5",
        img: "core-models/task-management.png",
        title: "task management",
        hash: "task management",
        desc: "Assign tasks to team members, set deadlines & track progress all in one place",
      },
      {
        id: "6",
        img: "core-models/recruitment.png",
        title: "recruitment",
        hash: "recruitment",
        desc: "Have full control over your recruitment process with a streamlined & simplified feature",
      },
      {
        id: "7",
        img: "core-models/performance.png",
        title: "Performance management",
        hash: "Performance management",
        desc: "Set performance goals, provide regular feedback & conduct performance evaluations in one place",
      },
      {
        id: "8",
        img: "core-models/learning-management.png",
        title: "Learning management",
        hash: "Learning management",
        desc: "Create & manage training programs, track employee progress & evaluate the effectiveness of your training initiatives",
      },
    ],
  }),
  methods: {
    getImageUrl(name) {
      return new URL(`../../../assets/images/${name}`, import.meta.url)
        .href;
    },
  },
};
</script>

<style lang="scss" scoped>
.core-modules {
  background: #f8f8f8;

  .module-card {
    &__main {
      background: white;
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
      height: 250px;
      opacity: 0;
    }

    &:hover {
      span {
        color: #f57343;
      }
      .module-card__second-card {
        top: 0px;
        left: 11px;
        rotate: -4deg;
        opacity: 1;
      }
    }
  }
}
</style>
