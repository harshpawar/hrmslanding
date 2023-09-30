import router from "../router";
import { createStore } from 'vuex'

const store = createStore({
  state() {
    return {
      text: "",
      color: "",
      timeout: "",
      loading: false,
      token: "",
      user: {token: 'blabla'},
    };
  },
  getters: {
    loading(state) {
      return state.loading;
    },
    getLayoutPage(state) {
      return state.layoutPage;
    },
    token(state) {
      return state.token;
    },
    userDetails(state) {
      return state.userDetails;
    },
  },
  mutations: {
    SHOW_MESSAGE(state, payload) {
      state.text = payload.text;
      state.color = payload.color;
      state.timeout = payload.timeout;
    },
    SET_LOADING(state, payload) {
      state.loading = payload;
    },
    SET_USER(state, payload) {
      localStorage.setItem("token", payload.token);
      state.token = payload.token;
      state.userDetails = payload.user;
    },
    REMOVE_USER(state) {
      localStorage.removeItem("token");
      state.token = "";
      router.push("/auth/login");
    },
  },

  actions: {
    showSnack({ commit }, payload) {
      commit("SHOW_MESSAGE", payload);
    },
    loading({ commit }, payload) {
      commit("SET_LOADING", payload);
    },
    logout({ commit }) {
      commit("REMOVE_USER");
    },
    setUser({ commit }, payload) {
      commit("SET_USER", payload);
    },
  },
  modules: {},
});

export default store