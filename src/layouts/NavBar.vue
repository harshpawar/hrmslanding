<template>
  <div class="navbar relative">
    <drawer-app v-if="$vuetify.display.smAndDown"></drawer-app>
    <div
      class="max-width mt-4 mb-2 hidden-sm-and-down z-9"
      v-if="$vuetify.display.mdAndUp"
    >
      <div class="d-flex align-center justify-space-between h-100 w-100">
        <!-- logo -->
        <img
          @click="$router.push('/')"
          class="cursor-pointer"
          src="@/assets/images/logo.png"
        />
        <div class="py-3 d-flex align-center justify-center pt-10">
          <router-link
            :to="link.router"
            class="cursor-pointer mx-4 navbar__link"
            :class="link.active ? 'navbar__link__hovered ' : ''"
            v-for="(link, i) in links"
            :key="i"
          >
            <span class="font-16 font-500 text-black">{{ link.name }}</span>
          </router-link>

          <v-btn
          color="primary"
          elevation="0"
          width="180px"
          rounded

          height="45px"
          class="ml-3 cursor-pointer"
          @click="goTo"

        >
          <span class=" font-700 font-18">Sign In</span>
        </v-btn>

        </div>
      </div>
    </div>
    <transition name="fade" mode="out-in">
      <router-view />
    </transition>
    <footer-app></footer-app>

  </div>
</template>

<script>
import DrawerApp from "./Drawer.vue";
import FooterApp from './FooterApp.vue';

export default {
  components: {
    DrawerApp,
    FooterApp,
  },
  data: () => ({
    links: [
      {
        name: "Home",
        active: false,
        router: '/'
      },
      {
        name: "Core Modules",
        active: false,
        router: '/core-modules'
      },
      {
        name: "Extentions",
        active: false,
        router: '/extentions'
      },
      {
        name: "About us",
        active: false,
        router: '/about-us'
      },
      {
        name: "Contact us",
        active: false,
        router: '/contact-us'
      },
    ],
  }),
  watch:{
    $route:{
      handler(){
        this.checkRoute()
      }
    }
  },
  methods:{
    goTo(){
      window.open('https://dashboard.mialysi.com/login')
    },
    checkRoute(){
      this.links.forEach(link => {
        if(this.$route.name.slice(0, -1) == link.name){
          link.active = true
        }else{
          link.active = false

        }
      })

    }
  },
  created(){
this.checkRoute()
  }
};
</script>

<style lang="scss">
.navbar {
  width: 100%;
  z-index: 11;
  transition: 0.3s;
  background: white;

  .navbar__link {
    span {
      transition: 0.3s;
    }
    &:hover {
      span {
        color: #f57343 !important;
      }
    }
    
  }
  .navbar__link__hovered{
    span {
      color: #f57343 !important;
    }
  }

  &__logo {
    height: 50px;
    transition: 0.3s;
  }

  .search-field {
    width: 220px;
    box-shadow: 0px 20px 50px 0px #0000000a !important;

    border-radius: 10px;
    .v-field__loader {
      display: none !important;
    }
    .v-field__append-inner {
      i {
        padding-left: 10px;
        border-left: 1px solid #f2f2f2;
      }
    }
  }
}
.v-menu__content {
  z-index: 999999999 !important;
}
</style>
