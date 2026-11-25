/* 节气 + 节日彩蛋：命中当天则切换首页氛围与名言风格。mood: renew/vigor/still/deep/joy/warm
   三种写法（只认当天，不会连着一整周都显示）：
     date : '11-07'                固定公历日期，每年都命中
     dates: ['2026-06-19', ...]    农历节日，逐年的公历日期（农历每年不一样，所以要一年一条）
     nth  : {month:11,weekday:4,nth:4}  某月第几个星期几，weekday: 0=周日 … 4=周四
   端午 / 重阳 / 感恩节都是"每年换日子"的，用 dates 或 nth。
   以后给新年份加端午/重阳：查一下当年公历日期，往 dates 里补一条 '2029-06-16' 这种即可。 */
window.MY_FESTIVALS = [
  { name:'元旦',   type:'festival', date:'01-01', mood:'joy',   words:['新','始','希望','元'], note:'新的一年，愿你步履不停。' },
  { name:'小寒',   type:'solar', date:'01-06', mood:'deep',   words:['寒','冬','雪','静'], note:'天寒地冻，运动暖身。' },
  { name:'大寒',   type:'solar', date:'01-20', mood:'deep',   words:['寒','冬','静','待'], note:'最冷的日子，也在蓄势待发。' },
  { name:'立春',   type:'solar', date:'02-04', mood:'renew',  words:['春','东风','花','绿'], note:'立春了，万物开始舒展。' },
  { name:'情人节', type:'festival', date:'02-14', mood:'warm',  words:['爱','心','温暖','伴'], note:'爱自己，是终身浪漫的开始。' },
  { name:'雨水',   type:'solar', date:'02-19', mood:'renew',  words:['雨','春','润','生'], note:'雨水润物，身体也该苏醒。' },
  { name:'惊蛰',   type:'solar', date:'03-06', mood:'renew',  words:['春','生','动','雷'], note:'春雷响，万物长，一起动起来。' },
  { name:'妇女节', type:'festival', date:'03-08', mood:'warm',  words:['光','美','力量','她'], note:'愿你自在发光，活成自己喜欢的样子。' },
  { name:'植树节', type:'festival', date:'03-12', mood:'renew', words:['绿','树','春','生'], note:'种下一棵树，也种下健康。' },
  { name:'春分',   type:'solar', date:'03-21', mood:'renew',  words:['春','花','风','平'], note:'昼夜均分，春日正好。' },
  { name:'清明',   type:'solar', date:'04-05', mood:'still',  words:['春','雨','思','静'], note:'清明风起，慢下来走走。' },
  { name:'谷雨',   type:'solar', date:'04-20', mood:'renew',  words:['雨','春','生','长'], note:'雨生百谷，正是好时节。' },
  { name:'劳动节', type:'festival', date:'05-01', mood:'joy',   words:['劳','勤','动','光'], note:'劳动创造美好，运动滋养身心。' },
  { name:'立夏',   type:'solar', date:'05-06', mood:'vigor',  words:['夏','日','光','热'], note:'夏天来了，汗水更痛快。' },
  { name:'小满',   type:'solar', date:'05-21', mood:'vigor',  words:['夏','满','光','长'], note:'小得盈满，刚好就好。' },
  { name:'儿童节', type:'festival', date:'06-01', mood:'joy',   words:['童','乐','轻','快'], note:'心里住着孩子，运动也轻快。' },
  { name:'芒种',   type:'solar', date:'06-06', mood:'vigor',  words:['夏','种','忙','光'], note:'忙而不茫，动起来更有劲。' },
  { name:'端午',   type:'festival', dates:['2026-06-19','2027-06-09','2028-05-28'], mood:'warm', words:['端','舟','水','风'], note:'端午安康，愿你身心舒泰。' },
  { name:'夏至',   type:'solar', date:'06-21', mood:'vigor',  words:['夏','日','光','热'], note:'白昼最长的一天，尽情舒展。' },
  { name:'小暑',   type:'solar', date:'07-07', mood:'vigor',  words:['夏','暑','日','光'], note:'暑气渐盛，出汗正当时。' },
  { name:'建党节', type:'festival', date:'07-01', mood:'joy',   words:['光','火','征程','奋'], note:'砥砺前行，步履不停。' },
  { name:'大暑',   type:'solar', date:'07-23', mood:'vigor',  words:['夏','暑','热','光'], note:'最热的日子，坚持就是胜利。' },
  { name:'建军节', type:'festival', date:'08-01', mood:'joy',   words:['坚','强','志','行'], note:'致敬坚韧，做自己的勇士。' },
  { name:'立秋',   type:'solar', date:'08-07', mood:'still',  words:['秋','静','月','霜'], note:'立秋了，收敛心神，静养身心。' },
  { name:'处暑',   type:'solar', date:'08-23', mood:'still',  words:['秋','暑','退','凉'], note:'暑气渐退，秋意渐浓。' },
  { name:'教师节', type:'festival', date:'09-10', mood:'warm',  words:['师','恩','光','暖'], note:'感念引路人，也别忘了照顾自己。' },
  { name:'白露',   type:'solar', date:'09-08', mood:'still',  words:['秋','露','白','凉'], note:'蒹葭苍苍，白露为霜。' },
  { name:'秋分',   type:'solar', date:'09-23', mood:'still',  words:['秋','月','静','平'], note:'昼夜再均分，秋意正浓。' },
  { name:'国庆节', type:'festival', date:'10-01', mood:'joy',   words:['国','庆','光','盛'], note:'举国同庆，愿你安康。' },
  { name:'寒露',   type:'solar', date:'10-08', mood:'still',  words:['秋','寒','露','静'], note:'露气寒冷，注意添衣。' },
  { name:'重阳',   type:'festival', dates:['2026-10-18','2027-10-08','2028-10-26'], mood:'warm', words:['重','登高','秋','寿'], note:'九九重阳，登高望远。' },
  { name:'霜降',   type:'solar', date:'10-23', mood:'still',  words:['秋','霜','静','冷'], note:'霜降天凉，运动保暖。' },
  { name:'万圣节', type:'festival', date:'10-31', mood:'joy',   words:['夜','奇','趣','光'], note:'有点小调皮，今晚动出动感。' },
  { name:'立冬',   type:'solar', date:'11-07', mood:'deep',   words:['冬','藏','静','寒'], note:'立冬了，把热情收进心里。' },
  { name:'小雪',   type:'solar', date:'11-22', mood:'deep',   words:['冬','雪','静','寒'], note:'小雪飘落，室内也能动起来。' },
  { name:'感恩节', type:'festival', nth:{month:11, weekday:4, nth:4}, mood:'warm', words:['感','恩','暖','谢'], note:'感恩每一天的自己。' },
  { name:'大雪',   type:'solar', date:'12-07', mood:'deep',   words:['冬','雪','寒','静'], note:'大雪封山，心要热。' },
  { name:'冬至',   type:'solar', date:'12-21', mood:'deep',   words:['冬','至','静','藏'], note:'最长的一个夜晚，静待阳气回升。' },
  { name:'圣诞节', type:'festival', date:'12-25', mood:'joy',   words:['圣','光','暖','喜'], note:'灯火温暖，愿你被温柔以待。' },
  { name:'岁末',   type:'festival', date:'12-31', mood:'warm',   words:['岁','末','新','希望'], note:'岁末将至，感谢这一年的坚持。' }
];
