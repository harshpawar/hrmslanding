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
        :id="'model-' + model.id"
        :key="i"
      >
        <div class="models-page__card secondary"></div>

        <div
          class="bg-white radius-10 z-9 relative transition-03 cursor-pointer"
          :class="[
            model.active ? 'py-8' : 'py-5',
            $vuetify.display.smAndDown ? 'px-6' : ' px-14',
          ]"
          @click="toggleModel(i)"
        >
          <div class="d-flex align-start justify-space-between">
            <div class="d-flex">
              <img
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
        <div class="accordion-body desc">
                                            <p >This powerful tool is designed to streamline your HR processes and provide your team with easy access to essential employee data.</p><p >With the Employee Information feature, you can easily store and manage all employee data in one centralized location. This includes personal information, job details, employment history, performance metrics, and more. You can also quickly generate reports and track important metrics such as turnover rates, average tenure, and more.</p><p ><br></p><p >Some key benefits of the Employee Information feature include:</p><ul><li >Improved data accuracy: With all employee data stored in one place, you can ensure that the information is up-to-date and accurate.</li><li >Increased efficiency: No more manually tracking down employee data - everything is easily accessible in one location.</li><li >Enhanced security: Mialysi has advanced security features to ensure that employee data is protected.</li></ul><p >In addition to these benefits, the Employee Information feature also integrates seamlessly with other modules in Mialysi, such as payroll and benefits administration.</p><p ><br></p><p >Overall, the Employee Information feature is a powerful tool that can help you streamline your HR processes, increase efficiency, and ensure that your employee data is accurate and secure. Try it out today and see the difference it can make for your team!</p><p><br></p>
                                        </div>
        `,
        img: "core-models/employee-general.png",
        active: true,
      },
      {
        id: 2,
        title: "Time tracking",
        desc: `
        <div class="accordion-body desc">
                                            <p >This feature is designed to simplify and automate the process of tracking employee attendance and managing leaves.</p><p >With this feature, employees can easily log their time-in and time-out, allowing you to accurately track their attendance. You can also set up rules and policies for attendance, such as overtime calculations, early or late check-ins, and more.</p><p ><br></p><p >The leave management component of this feature makes it easy for employees to request time off, and for managers to approve or reject those requests. You can also set up different types of leaves, such as sick leave, vacation leave, and more, and assign them to different employee categories.</p><p >Some key benefits of the Time Attendance and Leave Management feature include:</p><ul><li >Simplified attendance tracking: No more manual tracking of employee attendance - everything is automated and easy to access.</li><li >Increased productivity: By automating attendance tracking and leave management, you can reduce the administrative burden on your HR team and increase productivity.</li><li >Enhanced compliance: With accurate attendance tracking and leave management, you can ensure that your organization is in compliance with labor laws and regulations.</li></ul><p >In addition to these benefits, the Time Attendance and Leave Management feature also integrates seamlessly with other modules in Mialysi, such as payroll and performance management.</p><p ><br></p><p >Overall, this feature is a powerful tool that can help you simplify and automate your attendance tracking and leave management processes.</p><p><br></p>
                                        </div>
        `,
        img: "core-models/time-tracking.png",
        active: false,
      },
      {
        id: 3,
        title: "Payroll management",
        desc: `
        <div class="accordion-body desc">
                                            <p >With this feature, you can easily calculate salaries, taxes, and deductions for all of your employees. You can also set up different payroll cycles, such as weekly, bi-weekly, or monthly, and generate payroll reports for each cycle.</p><p >This feature also allows you to automate your payroll processes, such as generating pay slips, calculating bonuses, and processing reimbursements. It also includes a robust set of compliance features to ensure that your organization is in compliance with labor laws and regulations.</p><p >Some key benefits of the Payroll Management feature include:</p><ul><li >Simplified payroll processing: No more manual calculations or data entry - everything is automated and easy to access.</li><li >Increased accuracy: With automated payroll processing, you can reduce the risk of errors and ensure that your employees are paid accurately.</li><li >Enhanced compliance: With compliance features built-in, you can ensure that your organization is in compliance with labor laws and regulations.</li></ul><p >In addition to these benefits, the Payroll Management feature also integrates seamlessly with other modules in Mialysi, such as attendance tracking and benefits administration.</p><p >Overall, the Payroll Management feature is a powerful tool that can help you simplify and automate your payroll processes, increase accuracy, and ensure compliance.</p><p><br></p>
                                        </div>
        `,
        img: "core-models/payroll-management.png",
        active: false,
      },
      {
        id: 4,
        title: "Invoicing ",
        desc: `
        <div class="accordion-body desc">
                                            <p >Are you tired of manually creating and tracking invoices for your business? Say hello to the invoicing feature in Mialysi!</p><p >No need to switch between different tools or worry about data entry errors. You can even set up automated reminders to ensure timely payments and keep your cash flow consistent.</p><p >The invoicing feature also allows you to generate detailed reports and track the status of all your invoices in one place. This not only saves you time but also helps you make informed decisions about your business finances.</p>
                                        </div>
        `,
        img: "core-models/invoicing.png",
        active: false,
      },
      {
        id: 5,
        title: "task management",
        desc: `
        <div class="accordion-body desc">
                                            <p >Are you struggling to keep track of your team's tasks and deadlines? The task management feature in Mialysi can help!</p><p ><br></p><p >With this feature, you can prioritize tasks, add notes, and attach files to ensure everyone has the information they need to complete their work.</p><p >Gone are the days of scattered task lists and endless email threads. With the task management feature in Mialysi, you can keep everyone on the same page and ensure projects are completed on time.</p><p >You can also monitor your team's workload and make adjustments as needed to ensure everyone has a manageable workload. Plus, you can generate reports to get a big picture view of your team's productivity and identify areas for improvement.</p><p >Say goodbye to the chaos of task management and hello to the organized simplicity of the task management feature in Mialysi.</p>
                                        </div>
        `,
        img: "core-models/task-management.png",
        active: false,
      },
      {
        id: 6,
        title: "recruitment",
        desc: `
        <div class="accordion-body desc">
                                            <p >Are you tired of sifting through countless resumes and conducting endless interviews to find the right candidates for your business? Let the recruitment feature in Mialysi do the heavy lifting for you!</p><p ><br></p><p >You can customize your job postings and use targeted filters to attract the best candidates for your business.</p><p >The recruitment feature also allows you to track each candidate's progress through the hiring process, from initial application to onboarding. This ensures a smooth and efficient recruitment process that saves you time and resources.</p><p >Plus, you can access detailed analytics and reports to evaluate the effectiveness of your recruitment strategies and make data-driven decisions to improve your hiring process.</p><p ><br></p><p >Say goodbye to the stress and uncertainty of hiring and hello to the streamlined simplicity of the recruitment feature in Mialysi.</p>
                                        </div>
        `,
        img: "core-models/recruitment.png",
        active: false,
      },
      {
        id: 7,
        title: "Performance management",
        desc: `
        <div class="accordion-body desc">
                                            <p >Are you struggling to monitor and evaluate the performance of your team? The performance management feature in Mialysi can help!</p><p ><br></p><p >You can also use data to identify areas for improvement and create targeted training and development plans for your employees.</p><p >The performance management feature also enables you to track your team's progress towards their goals, identify high-performing employees, and manage any performance issues in a timely and efficient manner.</p><p >Plus, with access to comprehensive analytics and reporting, you can gain valuable insights into your team's performance and make data-driven decisions to improve your business outcomes.</p><p ><br></p><p >Investing in performance management not only helps you retain top-performing employees but also ensures that your team is motivated and engaged in their work.</p><p><br></p>
                                        </div>
        `,
        img: "core-models/performance.png",
        active: false,
      },
      {
        id: 8,
        title: "Learning management",
        desc: `
        <div class="accordion-body desc">
                                            <p >Are you struggling to manage employee training and development programs? The learning management system (LMS) feature in Mialysi can help!</p><p ><br></p><p >You can even use gamification features to make learning more engaging and interactive for your employees.</p><p >The LMS feature also allows you to assign specific training courses to employees based on their job responsibilities, skills gaps, and career goals. This helps ensure that your employees receive the training they need to be successful in their roles and grow in their careers.</p><p >Plus, with access to detailed analytics and reporting, you can measure the impact of your training programs on your business outcomes and adjust your initiatives as needed.</p><p ><br></p><p >Investing in your employees' learning and development not only helps retain top talent but also boosts employee engagement and productivity.</p>
                                        </div>
        `,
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
          modl.active = true;
        }else{
          modl.active = false;
        }
      });
    },
  },
  created() {
    let id = this.$route.params.id;
    setTimeout(() => {
      if (id) {
        this.models.forEach((model) => {
          if (model.id == id) {
            model.active = true;
            window.scrollTo({
              top: document.querySelector("#model-" + id).offsetTop - 300,
              behavior: "smooth",
            });
          } else {
            model.active = false;
          }
        });
      }
    }, 100);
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
