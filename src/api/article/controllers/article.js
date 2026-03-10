'use strict';

/**
 *  article controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController("api::article.article", ({ strapi }) => ({
  async getArticle(ctx) {
    const { documentId } = ctx.params;
    const query = ctx.query;

    const article = await strapi
      .documents("api::article.article")
      .findOne({ documentId, populate: "*", ...query });

    if (!article) {
      return ctx.notFound();
    }

    return article;
  },

  async getArticles(ctx) {
    const query = ctx.query;

    const articles = await strapi.documents("api::article.article").findMany({
      populate: "*",
      status: "published",
      sort: "createdAt:desc",
      ...query,
    });

    return articles;
  },
}));
