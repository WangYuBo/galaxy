/**
 * Complete Planet Data for Solar System Simulation
 * All distances, diameters, and statistics are approximate real-world values
 */

const planetData = {
  sun: {
    name: "太阳",
    englishName: "Sun",
    type: "恒星",
    diameter: "1,392,700 km",
    distance: "0 km (中心)",
    period: "约25天 (自转)",
    temperature: "表面: 5,778K (5,505°C)",
    description:
      "太阳是太阳系的中心恒星，是一颗黄矮星。它的质量占整个太阳系质量的99.86%，通过核聚变反应将氢转化为氦，为地球上的生命提供光和热。",
    color: "#FDB813",
    orbitSpeed: 0,
    image: "☀️",
    moons: "8大行星 + 小行星",
    gravity: "274 m/s²",
    age: "约46亿年",
    composition: "73% 氢, 25% 氦",
    interestingFact:
      "🌟 太阳每秒将约6亿吨氢转化为氦，产生的能量相当于数万亿颗原子弹。",
    discovered: "古代已知",
    structure: "核心、辐射区、对流区、光球层、色球层、日冕",
  },

  mercury: {
    name: "水星",
    englishName: "Mercury",
    type: "类地行星",
    diameter: "4,879 km",
    distance: "5,790万公里",
    period: "88地球日",
    temperature: "-173°C 至 427°C",
    description:
      "水星是距离太阳最近的行星，也是太阳系中最小的行星。由于没有大气层，水星的昼夜温差极大，是太阳系中环境最严酷的行星之一。",
    color: "#8C7853",
    orbitSpeed: 3,
    image: "☿",
    moons: "0",
    gravity: "3.7 m/s²",
    age: "约46亿年",
    composition: "铁核、硅酸盐幔层",
    interestingFact:
      "🌟 水星的一天比一年还长！它绕太阳公转一圈需要88天，但自转一圈需要59天。",
    discovered: "古代已知",
    structure: "巨大的铁核、薄硅酸盐幔层、稀薄的外逸层",
  },

  venus: {
    name: "金星",
    englishName: "Venus",
    type: "类地行星",
    diameter: "12,104 km",
    distance: "1.082亿公里",
    period: "225地球日",
    temperature: "462°C (表面)",
    description:
      "金星是太阳系中最热的行星，甚至比水星还要热。金星拥有浓厚的二氧化碳大气层，产生强烈的温室效应，导致表面温度极高。",
    color: "#FFC649",
    orbitSpeed: 5,
    image: "♀",
    moons: "0",
    gravity: "8.87 m/s²",
    age: "约46亿年",
    composition: "铁核、岩石幔层、二氧化碳大气",
    interestingFact:
      "🌟 金星是太阳系中唯一逆向自转的行星。在金星上，太阳从西边升起，东边落下。",
    discovered: "古代已知",
    structure: "铁核、岩石幔层、96% CO₂大气层、硫酸云",
  },

  earth: {
    name: "地球",
    englishName: "Earth",
    type: "类地行星",
    diameter: "12,756 km",
    distance: "1.496亿公里",
    period: "365.25天",
    temperature: "平均 15°C",
    description:
      "地球是目前已知宇宙中唯一存在生命的星球。地球拥有适宜的大气层、液态水和保护性磁场，这些条件共同创造了适宜生命繁衍的环境。",
    color: "#6B93D6",
    orbitSpeed: 7,
    image: "🌍",
    moons: "1 (月球)",
    gravity: "9.8 m/s²",
    age: "约46亿年",
    composition: "铁核、岩石幔层、氮氧大气",
    interestingFact:
      "🌟 地球表面71%被水覆盖，因此从太空中看，地球是一个美丽的蓝色星球。",
    discovered: "我们的家园",
    structure: "铁镍核、硅酸盐地幔、地壳、水圈、大气圈",
  },

  mars: {
    name: "火星",
    englishName: "Mars",
    type: "类地行星",
    diameter: "6,792 km",
    distance: "2.279亿公里",
    period: "687地球日",
    temperature: "-87°C 至 -5°C",
    description:
      '火星被称为"红色星球"，因为其表面富含氧化铁。火星拥有太阳系最大的火山（奥林匹斯山）和最深的峡谷（水手谷），是人类太空探索的热点。',
    color: "#C1440E",
    orbitSpeed: 9,
    image: "♂",
    moons: "2 (火卫一、火卫二)",
    gravity: "3.71 m/s²",
    age: "约46亿年",
    composition: "铁核、岩石幔层、稀薄CO₂大气",
    interestingFact:
      "🌟 火星拥有太阳系中最大的火山——奥林匹斯山，高度约21公里，是珠穆朗玛峰的2.4倍高。",
    discovered: "古代已知",
    structure: "铁硫核、玄武岩地幔、氧化铁表面、稀薄大气",
  },

  jupiter: {
    name: "木星",
    englishName: "Jupiter",
    type: "气态巨行星",
    diameter: "142,984 km",
    distance: "7.783亿公里",
    period: "11.86地球年",
    temperature: "-145°C (云层)",
    description:
      "木星是太阳系中最大的行星，质量超过其他所有行星质量的总和。木星是一颗气态巨行星，主要由氢和氦组成，拥有众多卫星和壮观的卫星系统。",
    color: "#D88C47",
    orbitSpeed: 13,
    image: "♃",
    moons: "79+ (包括四大伽利略卫星)",
    gravity: "24.79 m/s²",
    age: "约46亿年",
    composition: "氢、氦、甲烷、氨",
    interestingFact:
      "🌟 木星的大红斑是一个持续了几百年的巨大风暴，其大小足以容纳2-3个地球！",
    discovered: "古代已知",
    structure: "岩石核心、液态金属氢、液态氢、大气层",
  },

  saturn: {
    name: "土星",
    englishName: "Saturn",
    type: "气态巨行星",
    diameter: "120,536 km",
    distance: "14.27亿公里",
    period: "29.45地球年",
    temperature: "-178°C (云层)",
    description:
      "土星是太阳系中最美丽的行星之一，以其壮观的环系统而闻名。土星是一颗气态巨行星，密度比水还小，是太阳系中最轻的行星。",
    color: "#FAD5A5",
    orbitSpeed: 15,
    image: "♄",
    moons: "82+ (包括泰坦、瑞亚等)",
    gravity: "10.44 m/s²",
    age: "约46亿年",
    composition: "氢、氦、甲烷、氨",
    interestingFact:
      "🌟 土星的环主要由数以亿计的冰块和岩石颗粒组成，厚度只有几千米，但宽度却超过28万公里！",
    discovered: "古代已知",
    structure: "岩石核心、液态氢、液态氦、气体大气",
  },

  uranus: {
    name: "天王星",
    englishName: "Uranus",
    type: "冰巨星",
    diameter: "51,118 km",
    distance: "28.7亿公里",
    period: "84地球年",
    temperature: "-195°C (云层)",
    description:
      "天王星是一颗冰巨星，主要由水、甲烷和氨的冰组成。天王星的独特之处在于它的自转轴几乎平躺在轨道平面上，就像一个滚动着前进的球。",
    color: "#4FD0E7",
    orbitSpeed: 18,
    image: "♅",
    moons: "27+",
    gravity: "8.69 m/s²",
    age: "约46亿年",
    composition: "水、甲烷、氨冰、岩石核心",
    interestingFact:
      '🌟 天王星几乎是"躺着"绕太阳公转的，它的自转轴倾斜角度高达98度！',
    discovered: "1781年 威廉·赫歇尔",
    structure: "岩石冰核心、水甲烷冰幔、氢氦大气",
  },

  neptune: {
    name: "海王星",
    englishName: "Neptune",
    type: "冰巨星",
    diameter: "49,528 km",
    distance: "44.97亿公里",
    period: "164.8地球年",
    temperature: "-200°C (云层)",
    description:
      "海王星是距离太阳最远的行星，也是一颗冰巨星。海王星拥有太阳系中最强的风暴，风速可达每小时2100公里，是太阳系中最寒冷的区域之一。",
    color: "#4166F5",
    orbitSpeed: 20,
    image: "♆",
    moons: "14+ (包括海卫一)",
    gravity: "11.15 m/s²",
    age: "约46亿年",
    composition: "水、甲烷、氨冰、岩石核心",
    interestingFact:
      "🌟 海王星是太阳系中风最大的地方，风速可达每小时2100公里，比地球上最强的飓风还要快10倍！",
    discovered: "1846年 勒维耶、加勒",
    structure: "岩石冰核心、水甲烷冰幔、氢氦大气",
  },
};

/**
 * Get planet data by ID
 * @param {string} planetId - The planet identifier
 * @returns {Object|null} Planet data object or null
 */
function getPlanetData(planetId) {
  return planetData[planetId] || null;
}

/**
 * Get all planet IDs
 * @returns {Array<string>} Array of planet IDs
 */
function getAllPlanetIds() {
  return Object.keys(planetData);
}

/**
 * Get all planet data
 * @returns {Object} All planet data
 */
function getAllPlanets() {
  return { ...planetData };
}

/**
 * Search planets by name
 * @param {string} query - Search query
 * @returns {Array<Object>} Matching planets
 */
function searchPlanets(query) {
  const results = [];
  const lowerQuery = query.toLowerCase();

  for (const [id, planet] of Object.entries(planetData)) {
    if (
      planet.name.toLowerCase().includes(lowerQuery) ||
      planet.englishName.toLowerCase().includes(lowerQuery)
    ) {
      results.push({
        id,
        ...planet,
      });
    }
  }

  return results;
}

/**
 * Get planets sorted by distance from sun
 * @returns {Array<Object>} Planets sorted by distance
 */
function getPlanetsByDistance() {
  const distances = {
    sun: 0,
    mercury: 57900000,
    venus: 108200000,
    earth: 149600000,
    mars: 227900000,
    jupiter: 778300000,
    saturn: 1427000000,
    uranus: 2870000000,
    neptune: 4497000000,
  };

  return Object.entries(planetData)
    .map(([id, data]) => ({
      id,
      ...data,
      distanceKm: distances[id] || 0,
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm);
}

/**
 * Get planets sorted by size
 * @returns {Array<Object>} Planets sorted by diameter
 */
function getPlanetsBySize() {
  const sizes = {
    sun: 1392700,
    mercury: 4879,
    venus: 12104,
    earth: 12756,
    mars: 6792,
    jupiter: 142984,
    saturn: 120536,
    uranus: 51118,
    neptune: 49528,
  };

  return Object.entries(planetData)
    .map(([id, data]) => ({
      id,
      ...data,
      diameterKm: sizes[id] || 0,
    }))
    .sort((a, b) => b.diameterKm - a.diameterKm);
}

/**
 * Get random interesting fact
 * @returns {string} Random interesting fact
 */
function getRandomInterestingFact() {
  const facts = Object.values(planetData).map((p) => p.interestingFact);
  return facts[Math.floor(Math.random() * facts.length)];
}

// Export for use in other modules
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    planetData,
    getPlanetData,
    getAllPlanetIds,
    getAllPlanets,
    searchPlanets,
    getPlanetsByDistance,
    getPlanetsBySize,
    getRandomInterestingFact,
  };
}

// Make data available globally in browser
if (typeof window !== "undefined") {
  window.planetData = planetData;
  window.getPlanetData = getPlanetData;
  window.getAllPlanetIds = getAllPlanetIds;
  window.getAllPlanets = getAllPlanets;
  window.searchPlanets = searchPlanets;
  window.getPlanetsByDistance = getPlanetsByDistance;
  window.getPlanetsBySize = getPlanetsBySize;
  window.getRandomInterestingFact = getRandomInterestingFact;
}
