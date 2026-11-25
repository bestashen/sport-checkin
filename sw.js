/* 运动打卡 - 离线缓存 Service Worker
   说明：只在 https 或 localhost 下生效；本地 file:// 打开时浏览器不会注册，页面照旧可用。
   发布后首次联网打开会缓存全部资源，之后断网可完整使用。 */

var CACHE = 'sport-checkin-v1125i';

// 需要预缓存的核心骨架（图片按需缓存，避免首次安装下载 50 张大图）
var CORE = [
  './',
  './index.html',
  './manifest.json',
  './app-icon-192.webp',
  './app-icon-512.webp',
  './data/quotes.js',
  './data/encourage.js',
  './data/encourage-extra.js',
  './data/challenges.js',
  './data/festivals.js',
  './scenes/index.js'
];

// 全部场景图：首次联网时后台预缓存，之后任何天气都能离线切换
var SCENES = [
  './scenes/dl01.webp','./scenes/dl02.webp','./scenes/dl03.webp','./scenes/dl04.webp','./scenes/dl05.webp',
  './scenes/dl06.webp','./scenes/dl07.webp','./scenes/dl08.webp','./scenes/dl09.webp','./scenes/dl10.webp',
  './scenes/dl11.webp','./scenes/dl12.webp','./scenes/dl13.webp','./scenes/dl14.webp','./scenes/dl15.webp',
  './scenes/dl16.webp','./scenes/dl17.webp','./scenes/dl18.webp','./scenes/dl19.webp','./scenes/dl20.webp',
  './scenes/dl21.webp','./scenes/dl22.webp','./scenes/dl23.webp','./scenes/dl24.webp','./scenes/dl25.webp',
  './scenes/dl26.webp','./scenes/dl27.webp','./scenes/dl28.webp','./scenes/dl29.webp','./scenes/dl30.webp',
  './scenes/dl31.webp','./scenes/dl32.webp','./scenes/dl33.webp','./scenes/dl34.webp','./scenes/dl35.webp',
  './scenes/dl36.webp','./scenes/dl37.webp','./scenes/dl38.webp','./scenes/dl39.webp','./scenes/dl40.webp',
  './scenes/dl41.webp','./scenes/dl42.webp','./scenes/dl43.webp','./scenes/dl44.webp',
  './scenes/forest.webp','./scenes/mountain.webp','./scenes/night.webp','./scenes/river.webp','./scenes/sea.webp','./scenes/sunrise.webp'
];

function preCache(c, list){
  // 每 4 张一组并发，避免 50 张同时请求挤爆
  var i = 0;
  function next(){
    if(i >= list.length) return Promise.resolve();
    var batch = list.slice(i, i+4); i += 4;
    return Promise.all(batch.map(function(u){ return c.add(u).catch(function(){}); })).then(next);
  }
  return next();
}

self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open(CACHE).then(function(c){
      // 核心骨架优先缓存完成，安装才结束
      return Promise.all(CORE.map(function(u){
        return c.add(u).catch(function(){});
      }));
    }).then(function(){
      return self.skipWaiting();
    }).then(function(){
      // 图片后台慢慢补，不阻塞安装
      return caches.open(CACHE).then(function(c){ preCache(c, SCENES); });
    })
  );
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){
        if(k !== CACHE) return caches.delete(k);
      }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method !== 'GET') return;
  var url = new URL(req.url);
  if(url.origin !== self.location.origin) return;

  // 图片等静态资源：缓存优先，命中直接返回，否则联网取回并缓存
  e.respondWith(
    caches.match(req).then(function(hit){
      if(hit) return hit;
      return fetch(req).then(function(res){
        if(res && res.status === 200 && res.type === 'basic'){
          var copy = res.clone();
          caches.open(CACHE).then(function(c){ c.put(req, copy); });
        }
        return res;
      });
    })
  );
});
