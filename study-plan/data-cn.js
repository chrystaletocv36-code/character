/* 国内可访问的学习资源 + 标注需要 VPN 的链接 / China-accessible resources */
{
const b=k=>'- B 站搜索：'+k+' | https://search.bilibili.com/all?keyword='+encodeURIComponent(k);
const mooc=k=>'- 中国大学MOOC 搜索：'+k+' | https://www.icourse163.org/search.htm?search='+encodeURIComponent(k)+'#/';
const CN={
 f1:[b('可汗学院 代数基础'),b('因式分解 十字相乘 讲解')],
 f2:[b('可汗学院 一元二次方程'),b('配方法 求根公式 推导')],
 f3:[b('可汗学院 直线 斜率'),b('科学计数法 单位换算 物理')],
 m1:[b('可汗学院 函数'),b('函数图像变换 平移 伸缩')],
 m2:[b('多项式 余数定理 因式定理'),b('有理函数 渐近线')],
 m3:[b('3Blue1Brown 自然常数e'),b('指数函数 对数函数 讲解')],
 m4:[b('三角函数 单位圆 讲解'),b('弧度制 讲解')],
 m5:[b('三角恒等变换 公式推导'),b('三角方程 解法')],
 m6:[b('3Blue1Brown 微积分的本质'),b('极限 导数的定义 讲解'),mooc('高等数学')],
 m7:[b('3Blue1Brown 链式法则 乘积法则'),b('求导法则 练习')],
 m8:[b('导数的应用 最值 优化问题'),b('函数单调性 极值 凹凸性')],
 m9:[b('3Blue1Brown 积分与微积分基本定理'),b('换元积分法 讲解'),mooc('高等数学')],
 m10:[b('定积分的应用 面积'),b('微分方程 入门 分离变量')],
 p1:[b('大学物理 矢量 分解 合成'),b('可汗学院 物理 矢量'),mooc('大学物理')],
 p2:[b('MIT 8.01 Walter Lewin 经典力学'),b('匀加速直线运动 公式 讲解')],
 p3:[b('抛体运动 讲解'),b('圆周运动 向心加速度')],
 p4:[b('牛顿运动定律 受力分析'),b('连接体问题 牛顿第二定律')],
 p5:[b('摩擦力 斜面 受力分析'),b('圆周运动 向心力 竖直圆周')],
 p6:[b('动能定理 机械能守恒'),b('功和功率 大学物理')],
 p7:[b('动量守恒 碰撞 讲解'),b('冲量 动量定理')],
 p8:[b('刚体转动 转动惯量 力矩'),b('角动量守恒 讲解')],
 p9:[b('简谐振动 大学物理'),b('机械波 驻波 讲解')],
 p10:[b('热力学第一定律 大学物理'),b('理想气体状态方程 比热容 潜热'),mooc('大学物理')]
};
const VPN=/khanacademy\.org|3blue1brown\.com|youtube\.com/;
for(const u of (window.UNITS||[])){
 u.raw=u.raw.replace(/^@res[ \t]*\n([\s\S]*?)(?=^@)/m,(all,body)=>{
  const marked=body.split('\n').map(l=>{
   if(!/\|\s*https?:/.test(l))return l;
   const [n,url]=l.split(/\s*\|\s*(?=https?:)/);
   return VPN.test(url)?n+'（在中国大陆通常需要 VPN） | '+url:l;
  }).join('\n').trim();
  const cn=(CN[u.id]||[]).join('\n');
  return '@res\n'+marked+'\n- 国内替代 In China：下面的 B 站 / 慕课链接打开的是搜索结果，选播放量高、讲解完整的视频即可。\n'+cn+'\n\n';
 });
}
window.METHOD=(window.METHOD||'')+String.raw`

### 在中国使用 / Studying from China

- **离线版**：下载离线包，解压后双击 index.html 就能用，不需要 Claude，也不需要 VPN，公式也能正常显示。
- **进度只存在当前电脑的浏览器里**：换电脑或清除浏览器数据会丢失进度。不要用浏览器的“无痕模式”打开。
- **资源**：每个单元的“网上资源”里都加了 B 站 / 中国大学MOOC 的替代链接。标着“需要 VPN”的链接在国内通常打不开。
- **教材**：OpenStax 教材可以在 openstax.org 免费下载 PDF。建议出国前或在澳洲时就把 University Physics Vol.1、Vol.2、Calculus Vol.1、Precalculus 下载好。
- **“复制错题给 Claude”按钮**：在国内请不要用这个按钮去访问 Claude。可以把错题记在纸上，等回到澳洲再问。

~ The offline package works without Claude or a VPN. Each unit lists Bilibili and icourse163 alternatives. Download the OpenStax PDFs in advance.
`;
}
