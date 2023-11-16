const routes = [

  {
    path: "/",
    component: () => import("../layouts/NavBar.vue"),
    children: [
      {
        path: "/",
        name: "Home",
        component: () => import("../views/homepage/IndexView.vue"),
      },
      {
        path: "/about-us",
        name: "About",
        component: () => import("../views/aboutus/IndexView.vue"),
      },
      {
        path: "/contact-us",
        name: "Contact",
        component: () => import("../views/contactus/IndexView.vue"),
      },
      {
        path: "/core-models",
        name: "Core Models",
        component: () => import("../views/core-models/IndexView.vue"),
      },
      {
        path: "/core-models/:id",
        name: "Core Models",
        component: () => import("../views/core-models/IndexView.vue"),
      },
      {
        path: "/extentions",
        name: "Extentions",
        component: () => import("../views/extentions/IndexView.vue"),
      },
      {
        path: "/extentions/:id",
        name: "Extentions",
        component: () => import("../views/extentions/IndexView.vue"),
      },
    ]
  }
];

export { routes };
