/* ============================================================
   风景图标签配置（50 张）
   ------------------------------------------------------------
   用于按「天气 + 季节」优先配图。每条三个字段：
     img : 图片路径（相对 index.html，必须和 scenes 里的文件名一致）
     w   : 天气，只能是 sunny / cloudy / overcast / rain / snow 之一
     s   : 季节，数组，可多选：spring 夏 summer 秋 autumn 冬 winter
   想加一张图：把图片丢进 scenes 文件夹，再照下面格式加一行即可。
   注：图库里没有真下雨的照片，rain 用阴天/雨雾城市/冷调山景代替；
       snow 只放真正看得出雪的照片，别把日落湖景、晴天山林混进来。
   ============================================================ */
window.MY_SCENES = [
  { img:'scenes/sunrise.webp', w:'sunny',    s:['spring','summer','autumn'] },
  { img:'scenes/mountain.webp',w:'snow',     s:['winter'] },
  { img:'scenes/sea.webp',     w:'sunny',    s:['summer','autumn'] },
  { img:'scenes/forest.webp',  w:'cloudy',   s:['spring','summer'] },
  { img:'scenes/river.webp',   w:'sunny',    s:['spring','summer'] },
  { img:'scenes/night.webp',   w:'sunny',    s:['spring','summer','autumn'] },
  { img:'scenes/dl01.webp',    w:'snow',     s:['winter'] },
  { img:'scenes/dl02.webp',    w:'sunny',    s:['spring','summer','autumn'] },
  { img:'scenes/dl03.webp',    w:'snow',     s:['winter'] },
  { img:'scenes/dl04.webp',    w:'cloudy',   s:['spring','summer'] },
  { img:'scenes/dl05.webp',    w:'sunny',    s:['spring','summer'] },
  { img:'scenes/dl06.webp',    w:'sunny',    s:['summer','autumn'] },
  { img:'scenes/dl07.webp',    w:'overcast', s:['autumn','winter'] },
  { img:'scenes/dl08.webp',    w:'sunny',    s:['spring','summer','autumn'] },
  { img:'scenes/dl09.webp',    w:'sunny',    s:['spring','summer'] },
  { img:'scenes/dl10.webp',    w:'sunny',    s:['summer'] },
  { img:'scenes/dl11.webp',    w:'cloudy',   s:['spring','summer'] },
  { img:'scenes/dl12.webp',    w:'overcast', s:['autumn','winter'] },
  { img:'scenes/dl13.webp',    w:'sunny',    s:['spring','summer'] },
  { img:'scenes/dl14.webp',    w:'snow',     s:['winter'] },
  { img:'scenes/dl15.webp',    w:'overcast', s:['spring','summer','autumn','winter'] },
  { img:'scenes/dl16.webp',    w:'sunny',    s:['spring','summer'] },
  { img:'scenes/dl17.webp',    w:'overcast', s:['spring','summer'] },
  { img:'scenes/dl18.webp',    w:'sunny',    s:['summer','autumn'] },
  { img:'scenes/dl19.webp',    w:'sunny',    s:['summer'] },
  { img:'scenes/dl20.webp',    w:'cloudy',   s:['spring','autumn'] },
  { img:'scenes/dl21.webp',    w:'sunny',    s:['spring','summer'] },
  { img:'scenes/dl22.webp',    w:'sunny',    s:['autumn'] },
  { img:'scenes/dl23.webp',    w:'sunny',    s:['spring'] },
  { img:'scenes/dl24.webp',    w:'sunny',    s:['spring'] },
  { img:'scenes/dl25.webp',    w:'overcast', s:['autumn'] },
  { img:'scenes/dl26.webp',    w:'sunny',    s:['summer'] },
  { img:'scenes/dl27.webp',    w:'sunny',    s:['autumn'] },
  { img:'scenes/dl28.webp',    w:'sunny',    s:['summer'] },
  { img:'scenes/dl29.webp',    w:'sunny',    s:['summer'] },
  { img:'scenes/dl30.webp',    w:'overcast', s:['spring','summer'] },
  { img:'scenes/dl31.webp',    w:'sunny',    s:['spring','summer'] },
  { img:'scenes/dl32.webp',    w:'overcast', s:['summer','autumn'] },
  { img:'scenes/dl33.webp',    w:'sunny',    s:['summer'] },
  { img:'scenes/dl34.webp',    w:'snow',     s:['winter'] },
  { img:'scenes/dl35.webp',    w:'sunny',    s:['autumn'] },
  { img:'scenes/dl36.webp',    w:'overcast', s:['autumn','winter'] },
  { img:'scenes/dl37.webp',    w:'sunny',    s:['summer'] },
  { img:'scenes/dl38.webp',    w:'sunny',    s:['spring','summer','autumn'] },
  { img:'scenes/dl39.webp',    w:'sunny',    s:['autumn','winter'] },
  { img:'scenes/dl40.webp',    w:'sunny',    s:['summer','autumn'] },
  { img:'scenes/dl41.webp',    w:'sunny',    s:['spring','summer'] },
  { img:'scenes/dl42.webp',    w:'overcast', s:['autumn','winter'] },
  { img:'scenes/dl43.webp',    w:'overcast', s:['spring','summer','autumn','winter'] },
  { img:'scenes/dl44.webp',    w:'sunny',    s:['summer','autumn'] },
  /* 雨：阴雨城市 / 冷雾山景（同一张图可同时归 overcast 和 rain） */
  { img:'scenes/dl15.webp',    w:'rain',     s:['spring','summer','autumn','winter'] },
  { img:'scenes/dl42.webp',    w:'rain',     s:['spring','summer','autumn','winter'] },
  { img:'scenes/dl12.webp',    w:'rain',     s:['spring','summer','autumn','winter'] },
  { img:'scenes/dl32.webp',    w:'rain',     s:['spring','summer','autumn','winter'] },
  { img:'scenes/dl36.webp',    w:'rain',     s:['spring','summer','autumn','winter'] },
  { img:'scenes/dl07.webp',    w:'rain',     s:['spring','summer','autumn','winter'] }
];
