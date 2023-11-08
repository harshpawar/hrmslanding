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
    ]
  }
];

export { routes };
