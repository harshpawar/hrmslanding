<template>
  <div class="drawer px-5">
    <v-app-bar
      prominent
      class="w-100 d-flex align-center justify-space-between drawer-navbar drawer-navbar--scrolled"
      elevation="0"
    >
      <div class="d-flex align-center">
        <img
          @click="$router.push('/')"
          class="cursor-pointer"
          width="120"
          src="@/assets/images/logo.png"
        />
      </div>
      <transition name="fade" mode="out-in">
        <v-app-bar-nav-icon
          class="primary--text"
          style="z-index: 999999"
          @click.stop="drawer = !drawer"
        ></v-app-bar-nav-icon>
      </transition>
    </v-app-bar>

    <!-- drawer -->
    <v-navigation-drawer v-model="drawer" color="primary" temporary left absolute>
      <!-- close -->
      <div class="text-right pa-2">
        <v-icon @click="drawer = false"> mdi-close-circle </v-icon>
      </div>

      <div class="px-5">
        <!-- logo -->
        <router-link to="/">
          <img src="@/assets/images/logo-footer.png" />
        </router-link>

      </div>
      <v-list class="px-3" v-model="group">
        <v-list-item class="cursor-pointer" @click="$router.push('/')">
          <span class="font-16 d-inline-block pb-1 pt-2 text-white">Home</span>
        </v-list-item>
        <v-list-item class="cursor-pointer" @click="$router.push('/core-models')">
          <span class="font-16 d-inline-block pb-1 pt-2 text-white">Core Modules</span>
        </v-list-item>
        <v-list-item class="cursor-pointer" @click="$router.push('/extentions')">
          <span class="font-16 d-inline-block pb-1 pt-2 text-white">Extensions</span>
        </v-list-item>
        <v-list-item class="cursor-pointer" @click="$router.push('/about-us')">
          <span class="font-16 d-inline-block pb-1 pt-2 text-white">About us</span>
        </v-list-item>
        <v-list-item class="cursor-pointer" @click="$router.push('/contact-us')">
          <span class="font-16 d-inline-block pb-1 pt-2 text-white">Contact us</span>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
  </div>
</template>

<script>
export default {
  data: () => ({
    drawer: false,
  }),
};
</script>

<style lang="scss">
.drawer {
  height: 80px;
  .v-toolbar__content {
    width: 100%;
    background: white;
    padding: 10px 10px 10px 20px;
    height: 80px !important;
    justify-content: space-between;
  }
  .v-app-bar-nav-icon {
    margin: 0px !important;
  }

  .v-navigation-drawer {
    position: fixed !important;
    width: 400px !important;
    height: 100vh !important;
    z-index: 9999999 !important;
    top: 0px !important;
    background: #2e2d35;
  }
}
</style>
