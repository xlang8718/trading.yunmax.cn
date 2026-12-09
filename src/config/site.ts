/**
 * 不随语言变化的企业信息集中在这里。
 * 所有会翻译的文案（导航、首页、页脚说明）都在 src/i18n/dictionaries.ts。
 * 替换公司资料时只改这一处。
 */
export const siteConfig = {
  url: 'https://trading.yunmax.cn',
  name: 'Yunmax Trading Co., Ltd.',
  nameZh: '云迈贸易有限公司',
  shortName: 'Yunmax',
  email: 'sales@yunmax.cn',
  phone: '+86 574 0000 0000',
  address: 'Ningbo, China',
  addressZh: '中国宁波',
} as const;
