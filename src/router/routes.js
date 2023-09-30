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
    ]
  }
];

export { routes };
