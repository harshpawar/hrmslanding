<template>
  <div class="contact">
    <div class="contact-section1 mt-5">
      <div class="contact-section1--blur"></div>
      <div class="contact__max-width">
        <v-row>
          <v-col md="3" cols="4">
            <img
              class="contact__first-img w-100 small-img"
              src="@/assets/images/contact/back-mobile.png"
            />
          </v-col>
          <v-col md="5" cols="8">
            <img
              class="w-100 z-9 relative large-img"
              src="@/assets/images/contact/front-mobile.png"
              alt=""
            />
          </v-col>
          <v-col md="4" cols="12">
            <div class="radius-12 bg-white py-9 px-10 z-9 relative">
              <div class="w-100 text-justify">
                <p class="font-14 font-700 uppercase">
                  If you have any inquiry or require further information, please
                  feel free to reach out to us by filling the following fields.
                  Our dedicated team is committed to providing exceptional
                  customer service and ensuring that you have all the support
                  you need.
                </p>
              </div>

              <v-form class="mt-5">
                <input-field class="mt-4" placeholder="Name"></input-field>
                <input-field class="mt-4" placeholder="Company Name"></input-field>
                <input-field class="mt-4" placeholder="Email"></input-field>
                <input-field
                  class="mt-4"
                  placeholder="Phone Number"
                ></input-field>
                <textarea-field
                  class="mt-4"
                  placeholder="Message"
                ></textarea-field>

                <div class="d-flex justify-end">
                  <v-btn
                  class="mt-5"
                  color="secondary"
                  flat
                  height="40px"
                  width="110px"
                  rounded="xl"
                >
                  <span class="white--text font-6">SEND</span>
                </v-btn>
                </div>
              </v-form>
            </div>
          </v-col>
        </v-row>
      </div>
    </div>

    <div class="subscribe-section secondary">
      <div class="max-width relative">
        <div class="subscribe-bg">

          <span class="font-48 font-700 white--text d-block mb-3"
          >Subscribe Newsletter</span
        >
        <v-text-field
          v-model="message"
          variant="outlined"
          placeholder="Email address"
          type="text"
          dense
          class="subscribe-field mt-4"
        >
          <template v-slot:append-inner>
            <v-btn
              color="primary"
              height="50"
              flat
              class="px-10 d-flex align-center justify-center z-9 relative"
            >
              <span class="white--text">SEND</span>
            </v-btn>
          </template>
        </v-text-field>          
        </div>

        <!-- email section -->
        <div class="subscribe-contact-section">
          <div class="d-flex mb-5 align-start">
            <img src="@/assets/images/contact/phone.svg" alt="">
            <div class="mx-2">
              <span class="d-block primary--text mb-1 font-20 font-700">+1(514)605-0208</span>
              <span class="d-block primary--text font-30 font-700">Mon - Fri, 9am - 5pm</span>
            </div>
          </div>
          <div class="d-flex  align-center">
            <img src="@/assets/images/contact/email.svg" alt="">
              <span class="uppercase d-block primary--text  font-20 font-700 mx-2">Contact@Mialysi.com</span>
          </div>
          <div class="text-center">
            <img width="300" height="300" src="@/assets/images/contact/contact-gif.gif" alt="">
          </div>
        </div>
        <div class="d-flex align-center mt-1 contact-socials">
          <a class="mr-3" :href="social.url" v-for="(social, i) in socials" :key="i">
            <img width="27" height="27" :src="getImageUrl(social.img)" alt="" />
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import InputField from "@/components/base/InputField.vue";
import TextareaField from "@/components/base/TextareaField.vue";
export default {
  components: { InputField, TextareaField },
  data: () => ({
    socials: [
      {
        img: "insta-icon",
        url: 'https://www.instagram.com/mialysihr'
      },
      {
        img: "facebook",
        url: 'https://www.facebook.com/profile.php?id=100091941018195'
      },
      {
        img: "linkedIn",
        url: 'https://www.linkedin.com/company/mialysi/'
      },
    ],
  }),
  methods: {
    getImageUrl(name) {
      return new URL(`../../assets/images/${name}.png`, import.meta.url).href;
    },
  },
};
</script>

<style lang="scss">
.contact {
  &__max-width {
    max-width: 1500px;
    margin: auto;
    padding: 0px 2%;
  }

  &__first-img {
    margin-top: 250px;
  }

  .contact-section1 {
    padding: 50px 0px;
    background: radial-gradient(
      135.08% 114.99% at 53.81% 90.94%,
      rgba(241, 241, 241, 0.2) 0%,
      rgba(72, 72, 72, 0.2) 100%
    );
    position: relative;

    &--blur {
      background-blend-mode: multiply;
      backdrop-filter: blur(8.5px);
      position: absolute;
      z-index: 1;
      top: 0px;
      left: 0px;
      width: 100%;
      height: 100%;
    }
  }
}
.subscribe-section {
  padding: 100px 0px;
  .subscribe-bg{
    background: url('../../assets/images/contact/subscribe-bg.png');
    z-index: 99;
    position: relative;
    max-width: 800px
  }
  .subscribe-contact-section {
    padding: 110px 45px;
    box-shadow: 15px 15px 80px 0px #00000014;
    background: white;
    border-radius: 20px;
    position: absolute;
    top: -140px;
    right: 0px;
    width: 550px;
    height: 550px;
    z-index: 9;
  }
  .subscribe-field {
    padding: 42px 0px;
    max-width: 650px;
    width: 100%;
    .v-field {
      border-radius: 30px;
      padding: 0px;
      overflow: hidden;
      height: 50px;
      .v-field__input {
        padding: 0px 24px;
        input {
          height: 44px;
        }
      }
      div {
        height: 50px;
      }
    }
    .v-field__overlay {
      background: white !important;
    }
    .v-field__loader {
      display: none !important;
    }
  }
}

.small-img {
  animation: moveSmallImage 4s infinite;
}

.large-img {
  animation: moveLargeImage 4s infinite;
}


@media (max-width: 960px) {
  .subscribe-section 
  .subscribe-contact-section{
    padding: 50px 45px 20px 45px;
    position: relative ;
    top: 0px ;
    height: auto ;
    width: 100% 
  }
  .contact-socials{
    justify-content: center;
    margin-top: 20px !important
  }
}



@keyframes moveSmallImage {
  0% {
    transform: translateX(0px);
  }
  50% {
    transform: translateX(-20px);
  }
  100% {
    transform: translateX(0px);
  }
}

@keyframes moveLargeImage {
  0% {
    transform: translateX(0px);
  }
  50% {
    transform: translateX(-10px);
  }
  100% {
    transform: translateX(0px);
  }
}
</style>
