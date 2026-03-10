"use strict";

/**
 *  category controller
 */

const { createCoreController } = require("@strapi/strapi").factories;

module.exports = createCoreController(
  "api::category.category",
  ({ strapi }) => ({
    async brandCategories(ctx) {
      const { name } = ctx.params;
      const query = ctx.query;

      const categories = await strapi
        .documents("api::category.category")
        .findMany({
          where: {
            brand: {
              name: {
                $eqi: name,
              },
            },
          },
          ...query,
        });

      return categories;
    },
  }),
);
