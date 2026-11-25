/* 推荐挑战：5 大分类，每类若干挑战。metric: streak/days/count/minutes；type: null/run/walk/brisk/bike/swim/strength/ball */
window.MY_CHALLENGE_CATS = [
  {
    name: '本周精选', icon: '🔥', items: [
      { title:'七日之约', icon:'🗓️', metric:'streak', type:null, target:7, desc:'连续打卡 7 天' },
      { title:'本周四动', icon:'📅', metric:'days', type:null, target:4, desc:'本周打卡满 4 天' },
      { title:'三百分钟', icon:'⏱️', metric:'minutes', type:null, target:300, desc:'累计运动 300 分钟' },
      { title:'半月坚持', icon:'🌗', metric:'days', type:null, target:15, desc:'累计打卡 15 天' },
      { title:'双周连续', icon:'🔗', metric:'streak', type:null, target:14, desc:'连续打卡 14 天' },
      { title:'百次打卡', icon:'💯', metric:'count', type:null, target:100, desc:'累计运动 100 次' }
    ]
  },
  {
    name: '新手起步', icon: '🌱', items: [
      { title:'第一次', icon:'👣', metric:'count', type:null, target:1, desc:'完成第一次运动' },
      { title:'三日先行', icon:'3️⃣', metric:'streak', type:null, target:3, desc:'连续打卡 3 天' },
      { title:'散步五回', icon:'🚶', metric:'count', type:'walk', target:5, desc:'累计散步 5 次' },
      { title:'轻松十日', icon:'🌤️', metric:'days', type:null, target:10, desc:'累计打卡 10 天' },
      { title:'走走停停', icon:'🍃', metric:'minutes', type:'walk', target:150, desc:'散步累计 150 分钟' },
      { title:'一周一成', icon:'📈', metric:'streak', type:null, target:7, desc:'连续 7 天动起来' }
    ]
  },
  {
    name: '力量与增肌', icon: '💪', items: [
      { title:'力量初阶', icon:'🏋️', metric:'count', type:'strength', target:8, desc:'完成 8 次力量训练' },
      { title:'力量二十', icon:'💪', metric:'count', type:'strength', target:20, desc:'完成 20 次力量训练' },
      { title:'力量五百', icon:'🔥', metric:'minutes', type:'strength', target:500, desc:'力量累计 500 分钟' },
      { title:'器械十日', icon:'📆', metric:'days', type:'strength', target:10, desc:'力量训练满 10 天' },
      { title:'核心进阶', icon:'🎯', metric:'count', type:'strength', target:30, desc:'完成 30 次力量训练' },
      { title:'力量连续', icon:'🔁', metric:'streak', type:'strength', target:5, desc:'连续 5 天力量训练' }
    ]
  },
  {
    name: '有氧与心肺', icon: '❤️', items: [
      { title:'跑步入门', icon:'🏃', metric:'count', type:'run', target:5, desc:'累计跑步 5 次' },
      { title:'单车十回', icon:'🚴', metric:'count', type:'bike', target:10, desc:'累计骑行 10 次' },
      { title:'游泳入门', icon:'🏊', metric:'count', type:'swim', target:6, desc:'累计游泳 6 次' },
      { title:'快走习惯', icon:'🚶', metric:'count', type:'brisk', target:12, desc:'累计快走 12 次' },
      { title:'有氧四百', icon:'❤️', metric:'minutes', type:null, target:400, desc:'有氧累计 400 分钟' },
      { title:'心肺千里', icon:'🌊', metric:'minutes', type:null, target:1000, desc:'有氧累计 1000 分钟' }
    ]
  },
  {
    name: '趣味挑战', icon: '🎲', items: [
      { title:'晨光初现', icon:'🌅', metric:'count', type:null, target:5, desc:'早上打卡 5 次' },
      { title:'夜色同行', icon:'🌙', metric:'count', type:null, target:5, desc:'晚上打卡 5 次' },
      { title:'周末战士', icon:'🎮', metric:'days', type:null, target:8, desc:'周末打卡满 8 天' },
      { title:'球类玩家', icon:'🏀', metric:'count', type:'ball', target:8, desc:'累计球类 8 次' },
      { title:'花样百出', icon:'🎨', metric:'count', type:null, target:10, desc:'尝试不同运动 10 次' },
      { title:'悠然散步', icon:'🍂', metric:'minutes', type:'walk', target:300, desc:'散步累计 300 分钟' }
    ]
  }
];
