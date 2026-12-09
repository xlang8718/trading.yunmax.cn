/**
 * 全站文案字典。新增语言时：在这里加一个键，并在 astro.config.mjs 的
 * i18n.locales 中登记，再建对应的 src/pages/<locale>/ 路由即可。
 */
export const dictionaries = {
  en: {
    meta: {
      tagline: 'Global Sourcing, Reliable Delivery',
      description:
        'Yunmax Trading Co., Ltd. is a foreign trade enterprise providing global sourcing, OEM/ODM solutions and reliable logistics services for partners worldwide.',
    },
    nav: {
      home: 'Home',
      products: 'Products',
      about: 'About',
      contact: 'Contact',
      getQuote: 'Get a Quote',
      menu: 'Menu',
    },
    language: {
      label: 'Language',
      en: 'EN',
      zh: '中文',
    },
    hero: {
      badge: 'Trusted Foreign Trade Partner',
      explore: 'Explore Products',
      contact: 'Contact Us',
    },
    products: {
      title: 'What We Do',
      subtitle: 'Replace these placeholder cards with real product categories and images.',
      items: [
        {
          title: 'Global Sourcing',
          description:
            'A vetted supplier network across major manufacturing hubs, matched to your specification and budget.',
        },
        {
          title: 'OEM / ODM Support',
          description:
            'From sample development to private labeling, we help partners bring products to market faster.',
        },
        {
          title: 'Reliable Logistics',
          description:
            'Consolidated shipping, documentation and destination support for smooth cross-border delivery.',
        },
      ],
    },
    about: {
      eyebrow: 'About Us',
      title: 'Building long-term trade partnerships',
      description:
        'This section is a placeholder for your company story, factory overview, certifications and key markets. Keep paragraphs short and let images carry the trust signal.',
      stats: [
        { value: '15+', label: 'Years of experience' },
        { value: '30+', label: 'Export markets' },
        { value: '200+', label: 'Completed projects' },
        { value: '24h', label: 'Response time' },
      ],
    },
    contact: {
      title: 'Ready to start a conversation?',
      description:
        'Tell us what you need. Our team will reply with sourcing options and a quotation.',
    },
    footer: {
      description:
        'Yunmax Trading Co., Ltd. is a foreign trade enterprise providing global sourcing, OEM/ODM solutions and reliable logistics services for partners worldwide.',
      explore: 'Explore',
      contact: 'Contact',
      rights: 'All rights reserved.',
    },
  },

  zh: {
    meta: {
      tagline: '全球采购，稳健交付',
      description:
        '云迈贸易有限公司是一家外贸企业，为全球合作伙伴提供全球采购、OEM/ODM 方案与可靠的物流服务。',
    },
    nav: {
      home: '首页',
      products: '产品服务',
      about: '关于我们',
      contact: '联系我们',
      getQuote: '获取报价',
      menu: '菜单',
    },
    language: {
      label: '语言',
      en: 'EN',
      zh: '中文',
    },
    hero: {
      badge: '值得信赖的外贸合作伙伴',
      explore: '查看产品服务',
      contact: '联系我们',
    },
    products: {
      title: '我们的服务',
      subtitle: '请将以下占位卡片替换为真实的产品品类与图片。',
      items: [
        {
          title: '全球采购',
          description: '覆盖主要制造基地的认证供应商网络，按您的规格与预算精准匹配。',
        },
        {
          title: 'OEM / ODM 支持',
          description: '从打样到贴牌生产，帮助合作伙伴更快把产品推向市场。',
        },
        {
          title: '可靠物流',
          description: '集货运输、单证与目的港支持，让跨境交付更顺畅。',
        },
      ],
    },
    about: {
      eyebrow: '关于我们',
      title: '建立长期稳定的贸易伙伴关系',
      description:
        '此处用于展示公司故事、工厂概览、资质认证与主要出口市场。段落保持简短，用图片传递信任感。',
      stats: [
        { value: '15+', label: '年行业经验' },
        { value: '30+', label: '出口市场' },
        { value: '200+', label: '完成项目' },
        { value: '24h', label: '响应速度' },
      ],
    },
    contact: {
      title: '准备好开始合作了吗？',
      description: '告诉我们您的需求，团队将回复采购方案与报价。',
    },
    footer: {
      description:
        '云迈贸易有限公司是一家外贸企业，为全球合作伙伴提供全球采购、OEM/ODM 方案与可靠的物流服务。',
      explore: '快速导航',
      contact: '联系方式',
      rights: '版权所有。',
    },
  },
} as const;

export type Locale = keyof typeof dictionaries;
export type Dictionary = (typeof dictionaries)[Locale];
