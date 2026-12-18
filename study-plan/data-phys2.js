U({id:'p6',c:'phys',wk:10,zh:'功、能量与功率',en:'Work, energy and power',time:'约 12 小时 / ~12 h'},String.raw`
@why
很多用牛顿定律很难解的题（曲线轨道、变力、只问速度不问时间），用能量方法一两行就能解出。能量守恒是整个物理学最重要的原理之一，贯穿力学、热学、电学。这一单元教你第二种、往往更快的解题方法。

~ Energy methods solve in two lines what force methods struggle with — curved tracks, variable forces, speed-only questions.

@goals
- 计算恒力和变力做的功 Work by constant and variable forces
- 动能定理 $W_{net}=\Delta K$ Work–energy theorem
- 重力势能、弹性势能 Gravitational and elastic potential energy
- 机械能守恒，以及有摩擦时的能量方程 Conservation of energy, with friction
- 功率 Power

@lesson
### 1. 功 Work

恒力做功：
$$W=\vec F\cdot\vec d=Fd\cos\theta$$
单位焦耳 J = N·m。$\theta$ 是力与位移的夹角。$\theta<90^\circ$ 正功（帮助运动），$\theta=90^\circ$ 不做功（如支持力、向心力），$\theta>90^\circ$ 负功（如摩擦力）。

**变力做功**：$W=\int F\,dx$——$F$–$x$ 图下的面积。弹簧从 0 拉到 $x$：$W=\int_0^xkx\,dx=\frac12kx^2$。

### 2. 动能与动能定理 Kinetic energy and the work–energy theorem

$$K=\tfrac12mv^2,\qquad W_{net}=\Delta K=K_f-K_i$$
合力做的总功等于动能的变化。它由 $F=ma$ 和 $v^2=u^2+2as$ 推出：$Fs=mas=m\frac{v^2-u^2}{2}$。

> **例**：1000 kg 汽车从 20 m/s 刹停，摩擦力做的功 $=0-\frac12(1000)(400)=-2\times10^5$ J。

### 3. 势能 Potential energy

只有**保守力**（做功与路径无关：重力、弹力）才有势能。
- 重力势能 $U_g=mgh$（$h$ 相对你选定的零点）。
- 弹性势能 $U_s=\frac12kx^2$。

只有“变化量”有物理意义，所以零点可以任意选。

### 4. 能量守恒 Conservation of energy

只有保守力做功时，机械能守恒：
$$K_i+U_i=K_f+U_f$$
有摩擦等非保守力时：
$$K_i+U_i+W_{nc}=K_f+U_f\qquad(W_{nc}=-f_kd<0)$$
摩擦“损失”的机械能变成了内能（热）。

> **例 1（滑梯）**：从 5 m 高的光滑滑梯静止滑下，底部速度？$mgh=\frac12mv^2\Rightarrow v=\sqrt{2gh}=\sqrt{98}=9.9$ m/s。不管滑梯形状如何！（用牛顿定律几乎做不了。）

> **例 2（有摩擦）**：同样的滑梯，到底部后在 $\mu_k=0.25$ 的平地上滑多远停下？$mgh-\mu_kmgd=0\Rightarrow d=\frac{h}{\mu_k}=20$ m。

> **例 3（弹簧）**：$k=400$ N/m 的弹簧压缩 0.1 m，弹出 0.2 kg 的小球（光滑水平面）：$\frac12(400)(0.01)=\frac12(0.2)v^2\Rightarrow v=\sqrt{20}=4.47$ m/s。

### 5. 功率 Power

$$P=\frac{W}{t}=\frac{dW}{dt}=Fv$$
单位瓦特 W = J/s。$P=Fv$：汽车以恒定功率行驶时，速度越大，牵引力越小。

> **例**：电梯用 4 s 把 600 kg 匀速提升 10 m：$P=\frac{mgh}{t}=\frac{600\times9.8\times10}{4}=14.7$ kW。

### 选方法 Which method?

问**加速度、力、时间** → 牛顿定律。问**速度、高度、距离**，且路径复杂 → 能量。两者都能用时，用一个检查另一个。

@master
- 第 1 天：OpenStax 第 7 章；功的计算 15 题（各种角度、正负功）。
- 第 2 天：动能定理 12 题。
- 第 3 天：机械能守恒 15 题（滑梯、单摆、弹簧、抛体）。
- 第 4 天：含摩擦的能量题 10 题；功率 8 题。
- 第 5 天：选 6 道 P4/P5 的旧题用能量方法重做；自测。
- 检验标准：能说出什么时候能量方法更快，并能写出“初态 + 外功 = 末态”的完整方程。

@res
- OpenStax University Physics Vol.1 · Ch.7 Work and Kinetic Energy, Ch.8 Potential Energy and Conservation of Energy | https://openstax.org/details/books/university-physics-volume-1
- Khan Academy · Physics (Work and energy) | https://www.khanacademy.org/science/physics
- PhET “Energy Skate Park: Basics” | https://phet.colorado.edu/
- The Physics Classroom · Work, Energy, and Power | https://www.physicsclassroom.com/

@quiz
? 用 50 N、与水平成 $60^\circ$ 的力拉箱子水平移动 10 m，做功
- $500$ J
+ $250$ J
- $433$ J
- $0$
= $W=Fd\cos60^\circ=50\times10\times0.5=250$ J。
? 匀速圆周运动中向心力做的功
+ $0$
- $\frac{mv^2}{r}\cdot2\pi r$
- 正功
- 负功
= 力始终垂直于速度（位移），$\cos90^\circ=0$。
? 2 kg 物体从 3 m/s 加速到 5 m/s，合力做功
- $4$ J
+ $16$ J
- $2$ J
- $34$ J
= $\Delta K=\frac12(2)(25-9)=16$ J。
? 从 20 m 高处静止下落（$g=10$，忽略空气阻力），落地速度
- $10$ m/s
+ $20$ m/s
- $200$ m/s
- $14$ m/s
= $v=\sqrt{2gh}=\sqrt{400}=20$。
? 单摆从比最低点高 0.45 m 处静止释放（$g=10$），最低点速度
- $4.5$ m/s
+ $3$ m/s
- $9$ m/s
- $0.9$ m/s
= $\sqrt{2\times10\times0.45}=\sqrt9=3$。
? $k=100$ N/m 的弹簧被拉长 0.2 m，储存的弹性势能
- $20$ J
+ $2$ J
- $10$ J
- $4$ J
= $\frac12kx^2=\frac12(100)(0.04)=2$ J。
? 物块以 6 m/s 在 $\mu_k=0.3$ 的地面上滑行（$g=10$），停下前滑行距离
- $3$ m
+ $6$ m
- $12$ m
- $1.8$ m
= $\frac12mv^2=\mu_kmgd\Rightarrow d=\frac{36}{6}=6$ m。
? 一台机器以 2 m/s 的速度匀速拉动物体，拉力 300 N，功率
- $150$ W
+ $600$ W
- $300$ W
- $1200$ W
= $P=Fv=600$ W。

@deep
### 能量“记账法” / Energy bookkeeping

把能量当作钱：初始存款（$K_i+U_i$），加上外部收入（正功），减去支出（摩擦生热），等于最终存款（$K_f+U_f$）。写方程前先列出初态、末态各有哪些能量，**选好零势能面**（通常选最低点）。

~ Treat energy like money: start balance + income − losses = final balance. Choose the zero of height first.

### 为什么光滑滑梯的形状不影响末速度？

支持力始终垂直于运动方向，不做功；只有重力做功，而重力做功只取决于高度差 $mgh$。所以 5 m 的直滑梯和 5 m 的弯曲滑梯，底部速度相同（但用时不同——时间问题还得用牛顿定律）。

### 加练 Extra practice

P: 过山车从 30 m 高处以 5 m/s 出发，到 10 m 高处的速度（$g=10$，光滑）|| $v^2=25+2\times10\times20=425$，$v\approx20.6$ m/s
P: 3 kg 物体在 $F=(2x+1)$ N 作用下从 $x=0$ 到 $x=3$ m，做功 || $\int_0^3(2x+1)dx=12$ J
P: 70 kg 的人 10 s 爬上 5 m 高楼梯（$g=10$），平均功率 || $350$ W
P: 0.5 kg 小球从 2 m 高处落到弹簧上（$k=1000$ N/m），最大压缩量（$g=10$，忽略压缩时的高度变化）|| $10=500x^2$，$x\approx0.14$ m
`);

U({id:'p7',c:'phys',wk:11,zh:'动量与碰撞',en:'Momentum and collisions',time:'约 10 小时 / ~10 h'},String.raw`
@why
碰撞、爆炸、火箭推进这类问题里，力往往非常大、时间非常短，用牛顿定律无法直接计算。但无论内部力多复杂，只要没有外力，**总动量守恒**。这是解决碰撞问题的唯一实用方法，也是考试的固定题型。

~ In collisions and explosions forces are huge and brief, but total momentum is conserved. This is how every collision problem is solved.

@goals
- 定义动量与冲量，使用冲量定理 Momentum and impulse
- 应用动量守恒 Conservation of momentum
- 区分弹性碰撞与非弹性碰撞 Elastic vs inelastic collisions
- 解二维碰撞问题 2D collisions
- 质心的概念 Centre of mass

@lesson
### 1. 动量与冲量 Momentum and impulse

动量 $\vec p=m\vec v$（kg·m/s），是矢量。牛顿第二定律的原始形式：$\sum\vec F=\frac{d\vec p}{dt}$。

冲量 impulse：$\vec J=\int\vec F\,dt=\Delta\vec p$。恒力时 $J=F\Delta t$。$F$–$t$ 图下的面积就是冲量。

**应用**：安全气囊、跳远沙坑、接球时手往后收——都是增大 $\Delta t$，使同样的 $\Delta p$ 对应更小的力 $F=\frac{\Delta p}{\Delta t}$。

> **例**：0.15 kg 的球以 40 m/s 飞来，被球棒以 50 m/s 反向击回，接触 2 ms。取击回方向为正：$\Delta p=0.15(50-(-40))=13.5$ kg·m/s，平均力 $F=\frac{13.5}{0.002}=6750$ N。**注意符号**：速度反向，$\Delta v=90$ 而不是 10。

### 2. 动量守恒 Conservation of momentum

系统不受外力（或外力合力为 0）时：
$$\sum\vec p_{\text{before}}=\sum\vec p_{\text{after}}$$
原因：第三定律。A 对 B 的力与 B 对 A 的力等大反向、作用时间相同，所以 A 获得的动量正好等于 B 失去的动量。

### 3. 碰撞类型 Types of collisions

- **弹性碰撞 elastic**：动量守恒，**动能也守恒**。
- **非弹性碰撞 inelastic**：动量守恒，动能减少（变成热、声、形变）。
- **完全非弹性 perfectly inelastic**：碰后粘在一起，以同一速度运动，动能损失最大。

**动量在所有碰撞中都守恒；动能只在弹性碰撞中守恒。**

> **例 1（完全非弹性）**：2 kg 以 6 m/s 撞上静止的 1 kg，粘在一起。$2\times6=3v\Rightarrow v=4$ m/s。动能：碰前 36 J，碰后 $\frac12(3)(16)=24$ J，损失 12 J。

> **例 2（一维弹性，一个静止）**：$m_1$ 以 $u_1$ 撞静止的 $m_2$：
> $v_1=\frac{m_1-m_2}{m_1+m_2}u_1$，$v_2=\frac{2m_1}{m_1+m_2}u_1$。
> 质量相等时 $v_1=0$，$v_2=u_1$：速度完全交换（台球的“定杆”）。

> **例 3（爆炸 / 反冲）**：静止的 50 kg 人站在冰上，把 2 kg 的球以 10 m/s 扔出：$0=2(10)+50v\Rightarrow v=-0.4$ m/s（向后）。

### 4. 二维碰撞 2D collisions

动量是矢量，所以 $x$、$y$ 方向**分别守恒**：$\sum p_x$ 前 = 后，$\sum p_y$ 前 = 后。

> **例**：1 kg 以 4 m/s 向东撞上静止的 1 kg，碰后第一个以 2 m/s、东偏北 $60^\circ$ 运动。$x$：$4=2\cos60^\circ+v_{2x}\Rightarrow v_{2x}=3$；$y$：$0=2\sin60^\circ+v_{2y}\Rightarrow v_{2y}=-1.73$。$v_2=\sqrt{9+3}=3.46$ m/s，东偏南 $30^\circ$。

### 5. 质心 Centre of mass

$x_{cm}=\frac{\sum m_ix_i}{\sum m_i}$。系统总动量 $=M\vec v_{cm}$。无外力时质心做匀速直线运动——即使炮弹在空中爆炸，碎片的质心仍沿原抛物线运动。

@master
- 第 1 天：OpenStax 第 9 章 9.1–9.3；冲量 12 题（特别注意反弹时的符号）。
- 第 2 天：一维动量守恒 15 题（碰撞、粘连、爆炸、反冲）。
- 第 3 天：弹性/非弹性判断 + 动能损失 10 题。
- 第 4 天：二维碰撞 6 题；质心 6 题。
- 第 5 天：综合题：先能量后动量（如子弹射入摆锤 ballistic pendulum）4 题；自测。
- 检验标准：能说出“为什么动量守恒而动能不一定守恒”，并正确处理所有速度的正负号。

@res
- OpenStax University Physics Vol.1 · Ch.9 Linear Momentum and Collisions | https://openstax.org/details/books/university-physics-volume-1
- Khan Academy · Physics (Impacts and linear momentum) | https://www.khanacademy.org/science/physics
- PhET “Collision Lab” | https://phet.colorado.edu/
- The Physics Classroom · Momentum and Its Conservation | https://www.physicsclassroom.com/

@quiz
? 0.2 kg 的球以 10 m/s 撞墙后以 8 m/s 弹回，动量变化的大小
- $0.4$ kg·m/s
+ $3.6$ kg·m/s
- $2$ kg·m/s
- $1.6$ kg·m/s
= $\Delta p=0.2(8-(-10))=3.6$。反向时速度变化是相加。
? 上题接触时间 0.01 s，墙对球的平均力
- $40$ N
+ $360$ N
- $36$ N
- $3.6$ N
= $F=\frac{\Delta p}{\Delta t}=360$ N。
? 3 kg 以 4 m/s 撞上静止的 1 kg 并粘在一起，共同速度
- $4$ m/s
+ $3$ m/s
- $12$ m/s
- $1$ m/s
= $12=4v$。
? 在哪种碰撞中动能守恒？ In which collision is kinetic energy conserved?
- 所有碰撞
+ 只有弹性碰撞
- 只有完全非弹性碰撞
- 从不守恒
= 动量总是守恒（无外力时），动能只在弹性碰撞中守恒。
? 两个质量相等的球弹性正碰，一个静止，碰后
- 两个都以一半速度前进
+ 运动的球停下，静止的球以原速度前进
- 两个都停下
- 运动的球反弹
= 质量相等的弹性碰撞交换速度。
? 静止的 60 kg 炮（无摩擦）发射 5 kg 炮弹，速度 120 m/s，炮的反冲速度
- $120$ m/s
+ $10$ m/s
- $2$ m/s
- $0$
= $0=5(120)+60v\Rightarrow v=-10$ m/s。
? 下列做法中，“延长作用时间以减小力”的是 Which increases collision time to reduce force?
- 用更硬的头盔外壳
+ 汽车安全气囊
- 增加车的质量
- 加快车速
= 同样的 $\Delta p$，$\Delta t$ 越长，平均力越小。
? 质量 2 kg 在 $x=0$，3 kg 在 $x=5$ m，质心位置
- $2.5$ m
+ $3$ m
- $2$ m
- $5$ m
= $\frac{0+15}{5}=3$ m。

@deep
### 碰撞题的固定流程 / A fixed routine

① 画“碰前”和“碰后”两张图；② 选正方向，给每个速度标符号；③ 写动量守恒；④ 如果是弹性碰撞再写动能守恒（或用“相对速度反向”：$u_1-u_2=-(v_1-v_2)$，更容易解）；⑤ 检查：动能不能增加（爆炸除外）。

~ Draw before/after pictures, sign every velocity, write momentum conservation, add energy only for elastic collisions.

### 子弹射入摆锤（两阶段）

第一阶段（碰撞，极短）：动量守恒，动能**不**守恒。第二阶段（摆起来）：机械能守恒，动量**不**守恒（重力和绳子是外力）。很多人把两个阶段混在一起，导致错误。

### 加练 Extra practice

P: 0.01 kg 子弹以 400 m/s 射入并停在 2 kg 的木块中，共同速度 || $4=2.01v$，$v\approx1.99$ m/s
P: 上题木块挂成摆，能摆起多高（$g=10$）|| $h=\frac{v^2}{2g}\approx0.198$ m
P: 4 kg 以 5 m/s 向右，2 kg 以 4 m/s 向左，相撞后粘在一起 || $20-8=6v$，$v=2$ m/s 向右
P: 网球 0.06 kg，从 0 被击到 50 m/s，球拍平均力 300 N，接触时间 || $\Delta t=\frac{3}{300}=0.01$ s
`);

U({id:'p8',c:'phys',wk:12,zh:'转动：力矩、转动惯量与角动量',en:'Rotation: torque, moment of inertia, angular momentum',time:'约 14 小时 / ~14 h'},String.raw`
@why
车轮、门、扳手、陀螺、花样滑冰——转动无处不在。转动的每一个概念都和平动一一对应（位移↔角位移，力↔力矩，质量↔转动惯量，动量↔角动量），所以如果你已经掌握了 P2–P7，这一单元就是“换个变量再学一遍”。静力平衡（梯子、杆子）也是常见考题。

~ Every rotational idea mirrors a linear one. If you know P2–P7, you are learning a translation table.

@goals
- 角位移、角速度、角加速度与转动运动学 Rotational kinematics
- 线量与角量的关系 $v=r\omega$，$a_t=r\alpha$ Linking linear and angular
- 力矩与转动第二定律 $\tau=I\alpha$ Torque and $\tau=I\alpha$
- 转动动能、滚动 Rotational kinetic energy and rolling
- 角动量守恒 Conservation of angular momentum
- 静力平衡 Static equilibrium

@lesson
### 1. 对照表 The translation table

<div class="scroll"><table><thead><tr><th>平动 Linear</th><th>转动 Rotational</th><th>关系 Link</th></tr></thead><tbody>
<tr><td>位移 $x$</td><td>角位移 $\theta$ (rad)</td><td>$s=r\theta$</td></tr>
<tr><td>速度 $v$</td><td>角速度 $\omega$ (rad/s)</td><td>$v=r\omega$</td></tr>
<tr><td>加速度 $a$</td><td>角加速度 $\alpha$ (rad/s²)</td><td>$a_t=r\alpha$</td></tr>
<tr><td>质量 $m$</td><td>转动惯量 $I$</td><td>$I=\sum mr^2$</td></tr>
<tr><td>力 $F$</td><td>力矩 $\tau$</td><td>$\tau=rF\sin\phi$</td></tr>
<tr><td>$F=ma$</td><td>$\tau=I\alpha$</td><td></td></tr>
<tr><td>$K=\frac12mv^2$</td><td>$K=\frac12I\omega^2$</td><td></td></tr>
<tr><td>$p=mv$</td><td>$L=I\omega$</td><td></td></tr>
</tbody></table></div>

**转动运动学**（$\alpha$ 恒定）与 P2 完全对应：$\omega=\omega_0+\alpha t$，$\theta=\omega_0t+\frac12\alpha t^2$，$\omega^2=\omega_0^2+2\alpha\theta$。

> **例**：风扇从 0 均匀加速到 30 rad/s 用 6 s，转了多少圈？$\alpha=5$，$\theta=\frac12(5)(36)=90$ rad $=\frac{90}{2\pi}=14.3$ 圈。

### 2. 力矩 Torque

$$\tau=rF\sin\phi=F\times(\text{力臂 lever arm})$$
$r$ 是转轴到施力点的距离，$\phi$ 是 $\vec r$ 与 $\vec F$ 的夹角。力臂是转轴到力作用线的垂直距离。为什么门把手装在离铰链最远处？同样的力，$r$ 越大，力矩越大。逆时针通常取正。

### 3. 转动惯量 Moment of inertia

$I=\sum m_ir_i^2$：不仅取决于质量，还取决于**质量离转轴多远**。常用结果（绕对称轴/中心）：
- 细圆环 hoop：$I=MR^2$
- 实心圆盘/圆柱 solid disc：$I=\frac12MR^2$
- 实心球 solid sphere：$I=\frac25MR^2$
- 细杆绕中心 rod (centre)：$I=\frac1{12}ML^2$；绕一端 (end)：$I=\frac13ML^2$

平行轴定理 parallel-axis theorem：$I=I_{cm}+Md^2$。

### 4. 转动第二定律 $\tau=I\alpha$

> **例**：质量 2 kg、半径 0.1 m 的实心圆盘滑轮，绳子绕在上面挂着 1 kg 的物块（$g=9.8$）。
> 物块：$mg-T=ma$。滑轮：$TR=I\alpha=\frac12MR^2\cdot\frac aR\Rightarrow T=\frac12Ma=a$。
> 相加：$9.8=2a\Rightarrow a=4.9$ m/s²，$T=4.9$ N。（若滑轮无质量，$a$ 会是 $g$——滑轮的转动惯量“拖慢”了下落。）

### 5. 转动动能与滚动 Rotational KE and rolling

滚动不打滑 rolling without slipping：$v_{cm}=R\omega$。总动能 $K=\frac12Mv^2+\frac12I\omega^2$。

> **例**：实心圆柱从高 $h$ 的斜面滚下：$Mgh=\frac12Mv^2+\frac12\cdot\frac12MR^2\cdot\frac{v^2}{R^2}=\frac34Mv^2\Rightarrow v=\sqrt{\frac{4gh}{3}}$，比无摩擦滑下的 $\sqrt{2gh}$ 慢——一部分能量用来转动。

### 6. 角动量守恒 Conservation of angular momentum

$L=I\omega$。外力矩为 0 时 $L$ 守恒：$I_1\omega_1=I_2\omega_2$。花样滑冰运动员收拢手臂，$I$ 变小，$\omega$ 变大。

### 7. 静力平衡 Static equilibrium

物体静止需要两个条件：$\sum\vec F=0$（不平移）**且** $\sum\tau=0$（不转动，对**任意**点）。技巧：选未知力最多的点作为转轴，那些力的力矩为 0。

> **例**：4 m 长、重 200 N 的均匀木板两端搁在支架上，一个 600 N 的人站在离左端 1 m 处。对左端取力矩：$R\times4=200\times2+600\times1\Rightarrow R=250$ N；$L=800-250=550$ N。

@master
- 第 1 天：OpenStax 第 10 章 10.1–10.4；把对照表默写 2 遍；转动运动学 10 题。
- 第 2 天：力矩 10 题 + 转动惯量 8 题（含平行轴定理）。
- 第 3 天：$\tau=I\alpha$ 8 题（滑轮有质量的连接体）。
- 第 4 天：转动动能与滚动 8 题；角动量守恒 6 题（第 11 章）。
- 第 5 天：静力平衡 8 题（梯子靠墙、悬臂、木板）——第 12 章。
- 第 6 天：自测。
- 检验标准：看到任何转动题，能说出它对应的平动公式。

@res
- OpenStax University Physics Vol.1 · Ch.10 Fixed-Axis Rotation, Ch.11 Angular Momentum, Ch.12 Static Equilibrium | https://openstax.org/details/books/university-physics-volume-1
- Khan Academy · Physics (Torque and angular momentum) | https://www.khanacademy.org/science/physics
- PhET “Torque” / “Balancing Act” | https://phet.colorado.edu/
- MIT OCW 8.01SC · Rotational Dynamics | https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/

@quiz
? 轮子以 4 rad/s 转动，半径 0.5 m，边缘一点的线速度
- $8$ m/s
+ $2$ m/s
- $4.5$ m/s
- $0.125$ m/s
= $v=r\omega=0.5\times4=2$。
? 用 20 N 的力垂直作用在 0.3 m 长的扳手末端，力矩
- $66.7$ N·m
+ $6$ N·m
- $20.3$ N·m
- $0.015$ N·m
= $\tau=rF=0.3\times20=6$。
? 质量和半径都相同的圆环和实心圆盘，绕中心轴转动惯量
+ 圆环更大
- 圆盘更大
- 相等
- 无法比较
= 圆环 $MR^2$，圆盘 $\frac12MR^2$；圆环的质量都在最远处。
? 转动惯量 $I=2$ kg·m² 的物体受 10 N·m 的合力矩，角加速度
- $20$ rad/s²
+ $5$ rad/s²
- $0.2$ rad/s²
- $12$ rad/s²
= $\alpha=\tau/I$。
? 实心球、实心圆柱、圆环从同一斜面同时滚下（不打滑），最先到底的是
+ 实心球
- 实心圆柱
- 圆环
- 同时
= $I/(MR^2)$ 越小，用于转动的能量占比越小，平动越快：球 0.4 < 圆柱 0.5 < 圆环 1。
? 滑冰运动员转动惯量从 4 kg·m² 收到 1.6 kg·m²，原角速度 2 rad/s，新角速度
- $0.8$ rad/s
+ $5$ rad/s
- $3.2$ rad/s
- $2$ rad/s
= $4\times2=1.6\omega\Rightarrow\omega=5$。
? 静力平衡的条件是
- 只需合力为 0
+ 合力为 0 且合力矩为 0
- 只需合力矩为 0
- 速度为 0
= 两个条件都需要：不平移、不转动。
? 跷跷板支点在中间，40 kg 的孩子坐在离支点 1.5 m 处，60 kg 的孩子应坐在离支点
- $1.5$ m
+ $1$ m
- $2.25$ m
- $0.67$ m
= $40\times1.5=60d\Rightarrow d=1$ m（力矩平衡，$g$ 约掉）。

@deep
### 用对照表把新问题变成旧问题 / Translate to linear

遇到转动题，先问：“如果这是直线运动，我会怎么做？”然后把每个量替换成对应的转动量。例如“已知力矩和转动惯量，求转了 3 秒后的角速度”就是“已知力和质量，求 3 秒后的速度”：$\alpha=\tau/I$，$\omega=\alpha t$。

~ Ask "how would I do this in a straight line?" then swap each quantity for its rotational partner.

### 力矩的方向

想象用手指按住转轴，力会让物体逆时针转还是顺时针转？逆时针为正。静力平衡时，把所有逆时针力矩写在等号左边，顺时针写在右边，直接令它们相等，不容易出错。

### 加练 Extra practice

P: 飞轮从 120 rpm 匀减速到停止用了 10 s，角加速度 || $\omega_0=4\pi$ rad/s，$\alpha=-0.4\pi\approx-1.26$ rad/s²
P: 1 kg 的细杆长 2 m，绕一端的转动惯量 || $\frac13(1)(4)=1.33$ kg·m²
P: 实心圆柱以 4 m/s 滚动，质量 2 kg，总动能 || $\frac34Mv^2=24$ J
P: 5 m 长的均匀梯子（200 N）靠在光滑墙上，底端离墙 3 m，墙对梯子的力 || 对底端取力矩：$N_w\times4=200\times1.5$，$N_w=75$ N
`);

U({id:'p9',c:'phys',wk:13,zh:'振动与波',en:'Oscillations and waves',time:'约 12 小时 / ~12 h'},String.raw`
@why
弹簧振子、单摆、建筑物晃动、声音、光、地震波——振动和波是自然界最普遍的运动形式。这一单元把 M4 的三角函数、M7 的求导、P5 的胡克定律和 P6 的能量完美地结合在一起。学会了它，说明你的数学和物理已经真正打通了。

~ Oscillations and waves unite trig (M4), derivatives (M7), Hooke's law (P5) and energy (P6).

@goals
- 理解简谐运动的条件与方程 $x=A\cos(\omega t+\phi)$ Simple harmonic motion
- 计算弹簧振子与单摆的周期 Periods of spring–mass and pendulum
- 简谐运动的能量 Energy in SHM
- 波的基本量：波长、频率、波速 $v=f\lambda$ Wave quantities
- 横波与纵波、叠加与驻波、声音 Transverse/longitudinal, superposition, standing waves, sound

@lesson
### 1. 简谐运动 Simple harmonic motion (SHM)

条件：回复力与位移成正比且方向相反：$F=-kx$。由 $F=ma$：
$$\frac{d^2x}{dt^2}=-\frac{k}{m}x=-\omega^2x$$
什么函数的二阶导数等于自己乘一个负数？$\cos$ 和 $\sin$（M7 测验最后一题）。所以
$$x(t)=A\cos(\omega t+\phi),\qquad\omega=\sqrt{\frac km},\qquad T=\frac{2\pi}{\omega}=2\pi\sqrt{\frac mk}$$
$A$ 振幅（最大位移），$\omega$ 角频率，$\phi$ 初相位，$f=\frac1T$。

速度与加速度：$v=-A\omega\sin(\omega t+\phi)$，$a=-A\omega^2\cos(\omega t+\phi)=-\omega^2x$。
- 在平衡位置：速度最大 $v_{max}=A\omega$，加速度 0。
- 在最大位移处：速度 0，加速度最大 $a_{max}=A\omega^2$。

**重要**：周期与振幅无关。

### 2. 单摆 Simple pendulum

小角度（$\lesssim15^\circ$）时近似为简谐运动（$\sin\theta\approx\theta$）：
$$T=2\pi\sqrt{\frac Lg}$$
周期只与摆长和 $g$ 有关，与质量和振幅无关。可以用单摆测 $g$。

> **例**：摆长 1 m：$T=2\pi\sqrt{1/9.8}=2.01$ s。

### 3. 简谐运动的能量 Energy in SHM

$$E=\tfrac12kx^2+\tfrac12mv^2=\tfrac12kA^2=\text{常数}$$
在平衡位置全是动能，在端点全是势能。由此 $v=\omega\sqrt{A^2-x^2}$。

> **例**：$k=200$ N/m，$m=0.5$ kg，$A=0.1$ m。$\omega=20$ rad/s，$T=0.314$ s，$v_{max}=2$ m/s，$E=1$ J。

### 4. 阻尼与共振 Damping and resonance（概念）

有阻力时振幅按指数衰减（M3）：$A(t)=A_0e^{-bt/2m}$。驱动频率等于固有频率时振幅最大：共振（桥梁、乐器、MRI）。

### 5. 波 Waves

波传递的是**能量**，不是物质。
- 横波 transverse：振动方向垂直于传播方向（绳波、光）。
- 纵波 longitudinal：振动方向平行于传播方向（声波）。

基本关系：
$$v=f\lambda=\frac{\lambda}{T}$$
波速由**介质**决定（绳子：$v=\sqrt{\frac{F_T}{\mu}}$，$\mu$ 为线密度），频率由**波源**决定。波从一种介质进入另一种介质，频率不变，波速和波长改变。

正弦波方程：$y(x,t)=A\sin(kx-\omega t)$，波数 $k=\frac{2\pi}{\lambda}$，$v=\frac\omega k$。

### 6. 叠加与驻波 Superposition and standing waves

两列波相遇时位移相加：同相加强（相长干涉 constructive），反相抵消（相消干涉 destructive）。

两端固定的弦（长 $L$）上的驻波：两端必须是波节 node，所以
$$\lambda_n=\frac{2L}{n},\qquad f_n=\frac{nv}{2L}\quad(n=1,2,3,\dots)$$
$n=1$ 是基频 fundamental。吉他调音就是改变张力（从而改变 $v$）。

### 7. 声音 Sound

声音是纵波，空气中约 343 m/s（20 °C）。声强级 $\beta=10\log\frac{I}{I_0}$ dB（M3 的对数），$I_0=10^{-12}$ W/m²。强度每增大 10 倍，增加 10 dB。多普勒效应 Doppler effect：声源靠近时听到的频率变高。

@master
- 第 1 天：OpenStax 第 15 章 15.1–15.4；自己由 $F=-kx$ 推出 $x=A\cos(\omega t+\phi)$（验证它满足方程）。
- 第 2 天：SHM 15 题（周期、最大速度、最大加速度、某时刻位置）。
- 第 3 天：单摆 6 题 + 能量 8 题；PhET “Pendulum Lab” 验证周期与质量无关。
- 第 4 天：第 16 章波；$v=f\lambda$ 10 题；PhET “Wave on a String”。
- 第 5 天：驻波 8 题 + 声音（分贝、多普勒）6 题（第 17 章）；自测。
- 检验标准：能画出 $x$、$v$、$a$ 随时间的三条曲线，并指出它们之间的相位关系。

@res
- OpenStax University Physics Vol.1 · Ch.15 Oscillations, Ch.16 Waves, Ch.17 Sound | https://openstax.org/details/books/university-physics-volume-1
- Khan Academy · Physics (Simple harmonic motion; Mechanical waves and sound) | https://www.khanacademy.org/science/physics
- PhET “Masses and Springs”, “Pendulum Lab”, “Wave on a String” | https://phet.colorado.edu/
- HyperPhysics · Waves / Sound | http://hyperphysics.phy-astr.gsu.edu/hbase/index.html

@quiz
? 质量 2 kg、劲度系数 $k=50$ N/m 的弹簧振子，角频率
- $25$ rad/s
+ $5$ rad/s
- $100$ rad/s
- $0.2$ rad/s
= $\omega=\sqrt{k/m}=\sqrt{25}=5$。
? 简谐运动中，速度最大的位置是 Maximum speed occurs at
+ 平衡位置 equilibrium
- 最大位移处 extremes
- 一半振幅处
- 每处都一样
= 平衡位置势能为 0，动能最大。
? 把振幅加倍，弹簧振子的周期 Doubling the amplitude makes the period
- 加倍
+ 不变
- 变为一半
- 变为 4 倍
= $T=2\pi\sqrt{m/k}$ 与 $A$ 无关。
? 单摆摆长变为原来的 4 倍，周期
- 4 倍
+ 2 倍
- 不变
- 一半
= $T\propto\sqrt L$。
? 振幅 0.05 m、$\omega=10$ rad/s 的简谐运动，最大加速度
- $0.5$ m/s²
+ $5$ m/s²
- $50$ m/s²
- $0.05$ m/s²
= $a_{max}=A\omega^2=0.05\times100=5$。
? 声波频率 680 Hz，声速 340 m/s，波长
- $2$ m
+ $0.5$ m
- $231200$ m
- $1.5$ m
= $\lambda=v/f=0.5$ m。
? 两端固定、长 0.6 m 的弦，波速 120 m/s，基频
- $200$ Hz
+ $100$ Hz
- $72$ Hz
- $50$ Hz
= $f_1=\frac{v}{2L}=\frac{120}{1.2}=100$ Hz。
? 声强增大到原来的 100 倍，声强级增加
- $100$ dB
+ $20$ dB
- $2$ dB
- $10$ dB
= $10\log100=20$ dB。

@deep
### 简谐运动 = 圆周运动的影子 / SHM is the shadow of circular motion

想象一个点在半径 $A$ 的圆上以角速度 $\omega$ 匀速转动，用光从侧面照它，它在墙上的影子就在做简谐运动：$x=A\cos(\omega t)$。这就是 $\omega$ 叫“角频率”的原因，也是为什么 M4 的单位圆在这里如此重要。

~ A point moving round a circle at constant $\omega$ casts a shadow that moves in SHM.

### 三个最容易混淆的量

$\omega$（角频率，rad/s）、$f$（频率，Hz，每秒几次）、$T$（周期，s，一次多久）。关系：$\omega=2\pi f=\frac{2\pi}{T}$。做题前先把已知的转换成 $\omega$。

### 加练 Extra practice

P: 0.25 kg 的物体挂在弹簧上振动周期 0.5 s，$k$ || $k=\frac{4\pi^2m}{T^2}\approx39.5$ N/m
P: $x=0.1\cos(4\pi t)$ m，求振幅、频率、最大速度 || $A=0.1$ m；$f=2$ Hz；$v_{max}=0.4\pi\approx1.26$ m/s
P: 在 $x=\frac A2$ 处，动能占总能量的比例 || $\frac{K}{E}=1-\frac14=\frac34$
P: 吉他弦基频 220 Hz，第三谐波频率 || $660$ Hz
`);

U({id:'p10',c:'phys',wk:14,zh:'热学：温度、热量与热力学第一定律',en:'Thermal physics: temperature, heat and the first law',time:'约 12 小时 / ~12 h'},String.raw`
@why
热学把能量守恒扩展到微观世界：摩擦“消失”的机械能去了哪里？发动机怎样把热变成功？为什么冰融化时温度不变？这一单元用你已经掌握的能量概念，解释日常生活中最常见的现象，也是很多 Physics 1A 课程的最后一部分。

~ Thermal physics extends energy conservation to the microscopic world — where friction's lost energy goes, and how engines work.

@goals
- 温度、温标与热平衡 Temperature and thermal equilibrium
- 热膨胀 Thermal expansion
- 比热容与潜热计算 Specific heat and latent heat
- 理想气体状态方程 $pV=nRT$ Ideal gas law
- 热力学第一定律 $\Delta U=Q-W$ 及常见过程 First law and thermodynamic processes
- 热传递方式（传导、对流、辐射）Heat transfer

@lesson
### 1. 温度与热量 Temperature and heat

**温度**衡量分子平均动能的大小；**热量** $Q$ 是因温差而传递的能量（单位 J）。两者不同：一杯开水和一桶温水，开水温度高，但温水储存的内能可能更多。

热力学第零定律：如果 A 与 C 热平衡、B 与 C 热平衡，则 A 与 B 热平衡——这是温度计能工作的原因。

温标：$T(\text{K})=T(^\circ\text{C})+273.15$。温度**差** 1 K = 1 °C。**气体公式里必须用开尔文**。

### 2. 热膨胀 Thermal expansion

$\Delta L=\alpha L_0\Delta T$（线膨胀），$\Delta V=\beta V_0\Delta T$，固体 $\beta\approx3\alpha$。铁轨留缝、桥梁伸缩缝就是这个原因。

### 3. 比热容与潜热 Specific heat and latent heat

升温：$$Q=mc\Delta T$$
$c$ 是比热容（J/(kg·K)），水 $c\approx4186$ J/(kg·K)。

相变（温度不变）：$$Q=mL$$
水的熔化热 $L_f\approx3.34\times10^5$ J/kg，汽化热 $L_v\approx2.26\times10^6$ J/kg。为什么相变时温度不变？吸收的能量用来打破分子之间的键，而不是增加分子动能。

**量热法 calorimetry**：孤立系统中，放出的热 = 吸收的热，或 $\sum Q=0$。

> **例**：0.2 kg、90 °C 的热水倒入 0.3 kg、20 °C 的冷水，最终温度？
> $0.2c(90-T)=0.3c(T-20)\Rightarrow18-0.2T=0.3T-6\Rightarrow T=48$ °C。

> **例（含相变）**：把 0.1 kg、0 °C 的冰变成 20 °C 的水需要的热：$Q=0.1\times3.34\times10^5+0.1\times4186\times20=33400+8372=41772$ J ≈ 41.8 kJ。

### 4. 理想气体 Ideal gas

$$pV=nRT=Nk_BT$$
$R=8.314$ J/(mol·K)，$k_B=1.38\times10^{-23}$ J/K，$n$ 为摩尔数。固定量气体：$\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}$。

动理论 kinetic theory：分子平均平动动能 $\bar K=\frac32k_BT$——温度就是分子运动的剧烈程度。

> **例**：一个轮胎在 27 °C 时压强 $2.0\times10^5$ Pa，开车后温度升到 57 °C（体积不变）：$p_2=2.0\times10^5\times\frac{330}{300}=2.2\times10^5$ Pa。

### 5. 热力学第一定律 First law of thermodynamics

$$\Delta U=Q-W$$
$\Delta U$ 内能变化；$Q$ 系统**吸收**的热；$W$ 系统**对外**做的功。（有些教材写 $\Delta U=Q+W$，那里 $W$ 是外界对系统做的功——**看清你的课程用哪种约定**。）这就是能量守恒。

气体做功：$W=\int p\,dV$——$p$–$V$ 图下的面积（又是积分！）。

常见过程：
- 等容 isochoric（$V$ 不变）：$W=0$，$\Delta U=Q$。
- 等压 isobaric（$p$ 不变）：$W=p\Delta V$。
- 等温 isothermal（$T$ 不变，理想气体 $\Delta U=0$）：$Q=W=nRT\ln\frac{V_2}{V_1}$。
- 绝热 adiabatic（$Q=0$）：$\Delta U=-W$，气体膨胀时降温。
- 循环 cycle：回到初态，$\Delta U=0$，净功 = 闭合曲线围成的面积。

### 6. 热传递 Heat transfer

传导 conduction：$P=\frac{kA\Delta T}{L}$。对流 convection：流体流动带走热。辐射 radiation：$P=e\sigma AT^4$（斯特藩–玻尔兹曼定律，$T$ 用开尔文）。

@master
- 第 1 天：OpenStax 第 1 章（Temperature and Heat，热学部分在 University Physics Vol.2 第 1–3 章）；温标与热膨胀 10 题。
- 第 2 天：比热与潜热 15 题（含冰→水→汽多段）。画“温度–吸热”折线图。
- 第 3 天：理想气体 12 题（每题先把 °C 换成 K）。
- 第 4 天：第一定律 12 题；对每种过程画 $p$–$V$ 图。
- 第 5 天：热传递 6 题；自测。
- 检验标准：能解释“温度、热量、内能”三个词的区别，并且做气体题从不忘记换开尔文。

@res
- OpenStax University Physics Vol.2 · Ch.1 Temperature and Heat, Ch.2 Kinetic Theory of Gases, Ch.3 First Law of Thermodynamics | https://openstax.org/details/books/university-physics-volume-2
- Khan Academy · Physics (Thermodynamics) | https://www.khanacademy.org/science/physics
- PhET “Gas Properties”, “States of Matter” | https://phet.colorado.edu/
- HyperPhysics · Heat and Thermodynamics | http://hyperphysics.phy-astr.gsu.edu/hbase/index.html

@quiz
? $-23$ °C 等于多少开尔文？
- $-250$ K
+ $250$ K
- $296$ K
- $23$ K
= $-23+273=250$ K（取整）。
? 把 2 kg 水从 20 °C 加热到 70 °C（$c=4200$ J/(kg·K)），需要热量
- $8.4\times10^4$ J
+ $4.2\times10^5$ J
- $5.88\times10^5$ J
- $2.1\times10^5$ J
= $Q=2\times4200\times50=420000$ J。
? 冰正在融化时，继续加热，冰水混合物的温度
- 升高
+ 保持 0 °C 不变
- 降低
- 先升后降
= 能量用于相变（打破分子间的键），温度不变直到冰全部融化。
? 1 kg 30 °C 的水与 1 kg 70 °C 的水混合（无热损失），最终温度
- $40$ °C
+ $50$ °C
- $100$ °C
- $60$ °C
= 质量和比热相同，取平均。
? 固定量理想气体，温度（K）加倍、体积不变，压强
+ 加倍
- 减半
- 不变
- 变为 4 倍
= $p\propto T$（$V$ 不变）。
? 理想气体等温膨胀时 In an isothermal expansion of an ideal gas
- $Q=0$
+ $\Delta U=0$，$Q=W$
- $W=0$
- $\Delta U=Q$
= 理想气体内能只取决于温度；温度不变则 $\Delta U=0$。
? 气体吸收 500 J 热量，对外做功 200 J（约定 $\Delta U=Q-W$），内能变化
- $700$ J
+ $300$ J
- $-300$ J
- $200$ J
= $\Delta U=500-200=300$ J。
? 绝热压缩气体，温度
+ 升高
- 降低
- 不变
- 无法判断
= $Q=0$，外界对气体做功（$W<0$），$\Delta U=-W>0$，温度升高（打气筒变热）。

@deep
### 温度、热量、内能——用“钱”来区分 / Temperature, heat, internal energy

内能像你银行账户里的**余额**；热量和功像**转账**（只在过程中存在，不能说“物体含有多少热量”）；温度像“平均每个分子有多少钱”。一大桶温水的总余额（内能）可以比一小杯开水多，尽管人均（温度）更低。

~ Internal energy is a balance; heat and work are transfers; temperature is the average per molecule.

### 多段加热题的流程

画“温度–时间（或吸热）”图：斜线段用 $mc\Delta T$，水平段用 $mL$。每段分别计算再相加。冰、水、水蒸气的比热各不相同（冰约 2100，水 4186，蒸汽约 2010 J/(kg·K)）。

### 加练 Extra practice

P: 0.05 kg、−10 °C 的冰变成 0 °C 的水（$c_{冰}=2100$，$L_f=3.34\times10^5$）|| $1050+16700=17750$ J
P: 2 mol 理想气体在 300 K、体积 0.05 m³ 时的压强 || $p=\frac{2\times8.314\times300}{0.05}\approx9.98\times10^4$ Pa
P: 气体在 $1\times10^5$ Pa 下等压从 0.01 m³ 膨胀到 0.03 m³，做功 || $W=p\Delta V=2000$ J
P: 30 m 长的钢轨（$\alpha=1.2\times10^{-5}$/K）温度升高 40 K，伸长 || $\Delta L=0.0144$ m $=14.4$ mm
`);
