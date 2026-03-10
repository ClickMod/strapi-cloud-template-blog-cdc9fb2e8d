"use strict";

/** @type {import('@strapi/strapi').Core.RouterConfig} */
const config = {
  type: "content-api",
  routes: [
    {
      method: "GET",
      path: "/article/:documentId",
      handler: "api::article.article.getArticle",
    },
    {
      method: "GET",
      path: "/article-list",
      handler: "api::article.article.getArticles",
    },
  ],
};

module.exports = config;
