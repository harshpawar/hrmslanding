const routes = [

  {
    path: "/",
    component: () => import("../layouts/NavBar.vue"),
    children: [
      {
        path: "/",
        name: "Home ",
        component: () => import("../views/homepage/IndexView.vue"),
      },
      {
        path: "/about-us",
        name: "About us ",
        component: () => import("../views/aboutus/IndexView.vue"),
      },
      {
        path: "/contact-us",
        name: "Contact us ",
        component: () => import("../views/contactus/IndexView.vue"),
      },
      {
        path: "/core-modules",
        name: "Core Modules ",
        component: () => import("../views/core-models/IndexView.vue"),
      },
      {
        path: "/core-modules/:id",
        name: "Core Moduless",
        component: () => import("../views/core-models/IndexView.vue"),
      },
      {
        path: "/extentions",
        name: "Extentions ",
        component: () => import("../views/extentions/IndexView.vue"),
      },
      {
        path: "/extentions/:id",
        name: "Extentionss",
        component: () => import("../views/extentions/IndexView.vue"),
      },
    ]
  }
];

export { routes };
