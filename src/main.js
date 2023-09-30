import App from "./App.vue";
import { createApp, h } from "vue";

import vuetify from "./plugins/vuetify";
import store from "./store";
import router from "./router/index";
import "./styles/main.scss";
// Plugins

import axios from "axios";
import VueWriter from "vue-writer";
import VueSplide from '@splidejs/vue-splide';
import '@splidejs/vue-splide/css';

axios.defaults.baseURL = "http://backend.mrbitcoin.io/";
axios.defaults.headers = {
  accept: "application/json",
  "Content-Type": "multipart/form-data",
  "x-access-token": `${localStorage.getItem("token")}`,
};

// show loader in each request
axios.interceptors.request.use(
  (confiq) => {
    store.dispatch("loading", true);
    return confiq;
  },
  (error) => {
    return error;
  }
);
axios.interceptors.response.use(
  function (response) {
    store.dispatch("loading", false);
    return response;
  },
  async function (error) {
    if (error.response.status == 401) {
      store.dispatch("logout");
    }
    store.dispatch("loading", false);
    // response with status code > 200 is here
    return error.response.data;
  }
);

const app = createApp({
  render: () => h(App),
});

app.config.globalProperties.$axios = { ...axios };
app.use(store);
app.use(vuetify);
app.use(VueWriter);
app.use( VueSplide );
app.use(router);
app.mount("#app");
