<template>
  <div class="footer primary pt-14 pb-4">
    <div class="max-width">
      <v-row>
        <v-col md="4" cols="12">
          <div class="footer-logo">
            <img src="@/assets/images/logo-footer.png" alt="" />
          </div>
        </v-col>
        <v-col md="8" cols="12">
          <v-row>
            <v-col
              class="d-flex align-center cursor-pointer"
              cols="12"
              md="4"
              sm="6"
              v-for="(contact, i) in contacts"
              :key="i"
              @click="contactHandler(contact.value, contact.type)"

            >
              <img
                width="60"
                height="60"
                :src="getImageUrl(contact.img)"
                alt=""
              />
              <div class="mx-3">
                <span class="d-block white--text font-20">{{
                  contact.title
                }}</span>
                <span class="d-block white--text font-18">{{
                  contact.description
                }}</span>
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-divider color="#6C6D72" class="my-8"></v-divider>

      <v-row>
        <v-col cols="12" md="8" class="d-flex">
          <v-row>
            <v-col cols="6" md="4" v-for="(list, i) in lists" :key="i">
              <span class="secondary--text font-600 font-20">{{
                list.title
              }}</span>
              <div class="my-3">
                <span
                  class="white--text font-500 font-18 cursor-pointer d-block mb-1"
                  v-for="(link, j) in list.links"
                  :key="j"
                >
                  {{ link.title }}
                </span>
              </div>
            </v-col>
          </v-row>
        </v-col>
        <!-- <v-col cols="12" md="4">
          <div class="footer-field">
            <span class="d-block white--text font-20 font-600">Subscribe</span>
            <span class="d-block white--text font-18"
              >Join Our Mailing List & to get our news.</span
            >

            <v-text-field
              v-model="message"
              variant="outlined"
              placeholder="your email address"
              type="text"
              dense
              class="footer-input mt-4"
              hide-details
            >
              <template v-slot:append-inner>
                <v-btn color="#F6F6FA" height="100%" flat> Subscribe </v-btn>
              </template>
            </v-text-field>
          </div>
        </v-col> -->
      </v-row>

      <v-divider color="#6C6D72" class="my-8"></v-divider>

      <div class="my-2 d-flex align-center justify-space-between">
        <span class="font-18 white--text">
          Copyright ©
          <span class="secondary--text">MIALYSI</span>
        </span>

        <div class="d-flex align-center justify-end">
          <span class="white--text mx-3">Follow :</span>

          <div class="d-flex align-center mt-1">
            <a class="mx-1" :href="social.url" v-for="(social, i) in socials" :key="i">
              <img width="22" height="22" :src="getImageUrl(social.img)" alt="" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    contacts: [
      {
        title: "Call Us",
        description: "+1(514)605-0208",
        value: "+1(514)605-0208",
        type: 'phone',
        img: "phone",
      },
      {
        title: "Mail Us",
        description: "Contact@Mialysi.com",
        value: "Contact@Mialysi.com",
        type: 'mail',
        img: "message",
      },
      {
        title: "Location",
        description: "Canada",
        type: 'location',
        value: "https://www.google.com/maps/d/viewer?mid=1cVySmzvB3jnyWKPrfxwJOaqkm-E&hl=en&ll=58.395352880658464%2C-102.23139867504932&z=6",
        img: "map",
      },
    ],
    lists: [
      {
        title: "Quick Link",
        links: [
          {
            title: "Home",
          },
          {
            title: "About Us",
          },
          {
            title: "Blog",
          },
          {
            title: "Services",
          },
          {
            title: "Contact",
          },
        ],
      },
      {
        title: "Our Services",
        links: [
          {
            title: "Financial Consulting",
          },
          {
            title: "Programs",
          },
          {
            title: "Company ",
          },
          {
            title: "Management",
          },
          {
            title: "Insurance & Finance",
          },
        ],
      },
      {
        title: "Uitility Page",
        links: [
          {
            title: "Style",
          },
          {
            title: "Guide",
          },
          {
            title: "Licenses",
          },
          {
            title: "Instructions",
          },
          {
            title: "Changelog",
          },
        ],
      },
    ],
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
      return new URL(`../assets/images/${name}.png`, import.meta.url).href;
    },
    contactHandler(value, type) {
      if(type == 'mail'){

        window.location.href = 'mailto:' + value;
      }
      if(type == 'location'){
        window.open('')
      }
      if(type == 'phone'){
        window.location.href = 'tel:' + value;
      }
}
  },
};
</script>

<style lang="scss">
.footer {
  .footer-logo {
    width: 300px;
  }
  .footer-field {
    background: #9094b3;
    padding: 42px 36px;
    width: 100%;
    .v-field {
      padding: 0px;
    }
    .v-field__overlay {
      background: white !important;
    }
    .v-field__loader {
      display: none !important;
    }
    .footer-input {
    }
  }

  @media (max-width: 600px) {
    .footer-field {
      padding: 14px;
    }
  }
}
</style>
