'use strict';

/**
 * quick-help service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::quick-help.quick-help');
