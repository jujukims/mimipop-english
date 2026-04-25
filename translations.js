export const translations = {
  ko: {
    // Navigation
    nav: {
      overview: 'OVERVIEW',
      brand: '브랜드소개',
      company: '회사소개',
      history: '연혁',
      partner: '파트너',
      products: '제품소개',
      lineup: '제품소개',
      business: '기업상품',
      startup: '창업안내',
      webtoon: '창업 웹툰',
      stores: '매장안내',
      brandshop: '브랜드샵',
      roadshop: '로드샵',
      community: '커뮤니티',
      event: '이벤트',
      blog: '카드뉴스',
      news: '언론기사',
      proposal: '회사소개서',
    },
    
    // Hero Section
    hero: {
      title17: '17 Selected',
      titlePure: 'Pure grains from Nature',
      tagline: 'SINCE 1990 By Daniel Company Corp.',
      energy: 'Natural Energy',
      lifestyle: 'Healthy Lifestyle',
      snacks: 'Premium Korean Traditional Snacks',
      authentic: 'Authentic Taste',
      happy: 'Crispy Happiness',
      limit: 'Beyond the Limit of Taste',
    },

    // About Section
    about: {
      title: 'ABOUT MIMIPOP',
      subtitle: 'by Daniel-Company',
      description: '17가지 엄선된 원료로 만든 무설탕! 무사카린나트륨! 무보존료! 무색소!',
      sales: '누적 판매 10,007,320 봉 (2025년 12월 17일 기준)',
      smartstore: '스마트스토어 판매 1위 14,000 리뷰! 최고 평점 ★★★★★ 4.9점',
    },

    // News Section
    news: {
      award: '4년 연속 한국브랜드 소비자평가 대상',
      awardDesc: '수제간식부문 제조판매 부문 대상 수상',
      milestone: '누적판매 1,000 만봉 돌파',
      milestoneDesc: '숫자를 넘어 제품의 품질을 증명합니다.',
      newpackage: '미미뻥 10g (5개 入) 특판 제품 출시',
      packageDesc: '선물 및 답례품·전도·홍보용 소포장 패키지 출시.',
      collab: '미미뻥 콜라보레이션 상품 출시',
      collabDesc: '다양한 업종 브랜드와 함께 조화되는 콜라보레이션 제품 OEM',
      green: '미미뻥튀기 전제품 녹색인증 패키지 사용',
      greenDesc: '환경 오염 저감 및 에너지 효율 향상 패키지 사용.',
    },

    // Footer
    footer: {
      company: '주식회사 다니엘컴퍼니',
      office: 'Office',
      workshop: 'Workshop',
      factory: 'Smart Factory',
      address1: '서울시 구로구 부광로 96-5 구로에이스캠프 지식산업센터 803호',
      address2: '구로에이스캠프 지식산업센터 821호',
      address3: '구로에이스캠프 지식산업센터 815, 816, 819호',
      service: '고객만족센터',
      phone: '1600-6755',
      contact: '협업문의',
      email: 'master@daniel-company.co.kr',
      copyright: 'Copyrightⓒ Daniel-Company co.,Ltd All Rights Reserved.',
    },
  },

  en: {
    // Navigation
    nav: {
      overview: 'OVERVIEW',
      brand: 'Brand Story',
      company: 'About Company',
      history: 'History',
      partner: 'Partners',
      products: 'Products',
      lineup: 'Product Lineup',
      business: 'Corporate Products',
      startup: 'Franchise Opportunity',
      webtoon: 'Startup Webtoon',
      stores: 'Store Locator',
      brandshop: 'Brand Shop',
      roadshop: 'Road Shop',
      community: 'Community',
      event: 'Events',
      blog: 'Card News',
      news: 'Press',
      proposal: 'Company Profile',
    },

    // Hero Section
    hero: {
      title17: '17 Selected',
      titlePure: 'Pure grains from Nature',
      tagline: 'SINCE 1990 By Daniel Company Corp.',
      energy: 'Natural Energy',
      lifestyle: 'Healthy Lifestyle',
      snacks: 'Premium Korean Traditional Snacks',
      authentic: 'Authentic Taste',
      happy: 'Crispy Happiness',
      limit: 'Beyond the Limit of Taste',
    },

    // About Section
    about: {
      title: 'ABOUT MIMIPOP',
      subtitle: 'by Daniel-Company',
      description: 'Made with 17 selected premium ingredients - Sugar-free! No saccharin sodium! No preservatives! No artificial dyes!',
      sales: 'Cumulative sales: 10,007,320 bags (as of December 17, 2025)',
      smartstore: '#1 Best Seller on Smart Store - 14,000 Reviews! Highest Rating ★★★★★ 4.9/5',
    },

    // News Section
    news: {
      award: '4-Year Consecutive Korean Brand Consumer Evaluation Award',
      awardDesc: 'Homemade Snacks Category Manufacturing & Sales Award',
      milestone: '100 Million Bags Cumulative Sales Milestone',
      milestoneDesc: 'Our quality goes beyond numbers.',
      newpackage: 'Mimipop 10g (Pack of 5) Special Edition Launch',
      packageDesc: 'Special small-pack format for gifts, giveaways, and promotional use.',
      collab: 'Mimipop Collaboration Products Launch',
      collabDesc: 'Collaboration products with various brands - OEM service available.',
      green: 'All Mimipop Products Use Green-Certified Packaging',
      greenDesc: 'Reducing environmental impact and improving energy efficiency.',
    },

    // Footer
    footer: {
      company: 'Daniel Company Co., Ltd.',
      office: 'Office',
      workshop: 'Workshop',
      factory: 'Smart Factory',
      address1: '803, Guro Ace Camp Knowledge Industry Center, 96-5 Bugwang-ro, Guro-gu, Seoul',
      address2: '821, Guro Ace Camp Knowledge Industry Center',
      address3: '815, 816, 819, Guro Ace Camp Knowledge Industry Center',
      service: 'Customer Service Center',
      phone: '1600-6755',
      contact: 'Business Inquiry',
      email: 'master@daniel-company.co.kr',
      copyright: 'Copyrightⓒ Daniel-Company co.,Ltd All Rights Reserved.',
    },
  },
};

export function t(locale, key) {
  const keys = key.split('.');
  let value = translations[locale];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value || key;
}