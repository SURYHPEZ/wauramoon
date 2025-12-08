const path = require('path');

module.exports = {
  i18n: {
    defaultLocale: 'zh-CN',
    locales: ['zh-CN', 'en-US'],
    localeDetection: false,
  },
  localePath: path.resolve('./public/locales'),
};
