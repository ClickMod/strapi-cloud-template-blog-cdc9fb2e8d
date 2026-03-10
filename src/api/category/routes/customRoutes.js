"use strict";

/** @type {import('@strapi/strapi').Core.RouterConfig} */
const config = {
  type: "content-api",
  routes: [
    {
      method: "GET",
      path: "/brand/:name/categories",
      handler: "api::category.category.brandCategories",
    },
  ],
};

module.exports = config;
