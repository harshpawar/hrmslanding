<template>
  <div class="models-page">
    <div class="max-width">
      <v-row class="text-center mb-6" justify="center">
        <v-col cols="12" md="11" lg="11">
          <h2 class="font-40 primary--text font-700 mb-5">Extensions</h2>
        </v-col>
      </v-row>

      <div
        class="mb-10 relative model-card  "
        v-for="(extention, i) in extentions"
        :id="'extention-' + extention.id"
        :key="i"
      >
        <div class="models-page__card primary"></div>

        <div
          class="bg-white  radius-10 z-9 relative transition-03 cursor-pointer "
          :class="[extention.active ? 'py-8' : 'py-5', $vuetify.display.smAndDown ? 'px-6': ' px-14']"
          @click="toggleModel(i)"
        >
          <div class="d-flex align-start justify-space-between">
            <div class="d-flex">
              <img
                class=""
                width="65"
                height="65"
                :src="getImageUrl(extention.img)"
                alt=""
              />
              <div class="mx-10">
                <span
                  class="d-block font-22 dark--text font-600 uppercase"
                  :class="extention.active ? '' : 'mt-4'"
                  >{{ extention.title }}</span
                >
                <p
                  class="mt-2 grey--text models-page__section-p"
                  :class="extention.active ? 'models-page__section-p--active' : ''"
                  v-html="extention.desc"
                  v-if="!$vuetify.display.smAndDown"
                ></p>
              </div>
            </div>
            <img
              class="mt-2 cursor-pointer transition-03"
              :src="
                getImageUrl(
                  `core-models/arrow-${extention.active ? 'primary' : 'black'}.svg`
                )
              "
              alt=""
              :class="extention.active ? '' : 'mt-5'"
              @click="toggleModel(i)"
            />
          </div>
          <p
            class="mt-2 grey--text models-page__section-p"
            :class="extention.active ? 'models-page__section-p--active' : ''"
            v-html="extention.desc"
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
    extentions: [
      {
        id: 1,
        title: "SCHEDULING ASSISTANT",
        desc: `
        With this solution, employees can now easily schedule and manage their appointments, meetings, and events, all from one central location. They can check the availability of all parties involved and book their calendars with just a few clicks, without having to go through the hassle of coordinating with multiple people.
<br />
For managers, the Scheduling Assistant makes it easy to approve or reject employee requests for meetings or events and keep track of all the bookings and appointments in one place. They can view the availability of resources, schedule recurring meetings, and even set up automatic reminders for upcoming events.
<br /
The Scheduling Assistant also comes with advanced features such as calendar integration, which allows employees to sync their bookings with their personal calendars, and reporting capabilities that provide insights into resource utilization and availability.
<br /
Overall, this feature provides a simple, efficient, and streamlined solution to all your booking needs. Say goodbye to the hassle of manual coordination and scheduling, and hello to the future of effortless scheduling.
        `,
        img: "core-models/scheduling.png",
        active: true,
      },
      {
        id: 2,
        title: "ELECTRONIC SIGNATURE",
        desc: `
        This is the solution to streamline and simplify the entire document signing process for HR professionals, employees, and managers alike.
<br />
With the Electronic Signature feature, you can now sign and execute all your HR-related documents electronically, from anywhere, at any time, with just a few clicks. Whether it's an offer letter, an employment contract, or any other important document, you can easily create, send, sign, and store them securely in Mialysi.
<br />
The Electronic Signature feature is highly secure and compliant with all the latest regulations and standards, ensuring that your documents are legally binding and enforceable. It eliminates the need for printing, scanning, and faxing, saving you time, money, and hassle. You can also track the status of all your documents in real-time, ensuring that you never miss a deadline or forget to sign an important document.
<br />
Moreover, the Electronic Signature feature in Mialysi is highly customizable and can be tailored to meet your unique business needs. You can add your company's logo, customize the signing order, and even set up automatic reminders to ensure that all parties sign the documents on time.
<br />
Overall, this feature provides a simple, efficient, and secure solution to all your document signing needs. Say goodbye to the hassle of manual signing and hello to the future of effortless electronic signature.
        `,
        img: "core-models/electronic.png",
        active: false,
      },
      {
        id: 3,
        title: "INTERNAL MESSENGER",
        desc: `
        With the Internal Messenger feature, you can now easily connect and communicate with your colleagues, employees, and managers, all from one central location. You can send and receive messages, files, and even emojis, in real-time, without having to use external messaging apps or platforms.
<br/>
The Internal Messenger feature in Mialysi is highly secure and private, ensuring that your conversations are protected and confidential. It provides a closed communication system that allows you to communicate and collaborate with your team members within the organization.
<br/>
The Internal Messenger feature is also highly customizable, allowing you to personalize your chat experience according to your preferences. You can create chat groups for specific projects or departments, and even set up automatic notifications to stay up-to-date on important updates and messages.
<br/>
The Internal Company Messenger feature is also integrated with other features of Mialysi, including the employee directory, making it easy to find and connect with colleagues across the organization.
<br/>
Overall, the Internal Company Messenger feature in Mialysi is a game-changer, providing a simple, efficient, and secure solution to all your internal communication needs. Say goodbye to the hassle of using multiple messaging apps or platforms, and hello to the future of effortless and streamlined communication.
        <br/>
        `,
        img: "core-models/internal-messenger.png",
        active: false,
      },
      {
        id: 4,
        title: "Video-Conferencing",
        desc: `
        With this feature, you can now connect Mialysi with leading video-conferencing solutions like Zoom, Microsoft Teams, and Google Meet, and enjoy a seamless and streamlined virtual meeting experience. You can easily schedule virtual meetings from within Mialysi, and invite attendees with a few clicks. The integration also allows you to see your colleagues' availability, schedule recurring meetings, and set up automatic reminders for upcoming virtual events.
<br/>
This feature also enables you to join virtual meetings directly from Mialysi, without having to switch between different platforms or applications. You can view and manage your virtual meetings from one central location, as well as integrate with multiple video-conferencing solutions, set up access controls, and even monitor attendance and participation in virtual meetings.
        `,
        img: "core-models/video-extention.png",
        active: false,
      },
      {
        id: 5,
        title: "Mobile Application",
        desc: `
        You can now download Mialysi’s mobile app for free on your smartphone or tablet and enjoy a seamless and intuitive mobile experience. You can access your HR-related information, such as your payroll, benefits, and time-off balances, and easily request time off, view your schedule, and track your attendance, all from the palm of your hand.
<br />
Our mobile application also enables you to stay up-to-date on important HR-related news, updates, and notifications, ensuring that you never miss a deadline or important information. You can receive push notifications for upcoming events, new policy updates, and other critical information, and even communicate with your colleagues, employees, and managers through the internal messaging feature.
<br />
Overall, the free Mobile Application in Mialysi is a game-changer, providing a simple, efficient, and convenient solution to all your HR-related tasks and information needs on the go.
        `,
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
      this.extentions.forEach((modl, idx) => {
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
        this.extentions.forEach((extention) => {
          if (extention.id == id) {
            extention.active = true;
            window.scrollTo({
              top: document.querySelector("#extention-" + id).offsetTop - 300,
              behavior: "smooth",
            });
          } else {
            extention.active = false;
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
