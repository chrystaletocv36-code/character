U({id:'p1',c:'phys',wk:4,zh:'物理量、单位与矢量',en:'Physical quantities, units and vectors',time:'约 10 小时 / ~10 h'},String.raw`
@why
物理就是用数学描述世界，而物理量分两种：只有大小的**标量**（质量、时间、能量）和既有大小又有方向的**矢量**（位移、速度、力）。整个力学都是在做矢量运算：力的合成、速度分解、抛体运动。矢量没掌握，后面每一章都会出错。

~ Mechanics is vector arithmetic. Forces, velocities and displacements all have direction — master vectors now.

@goals
- 区分标量和矢量 Distinguish scalars and vectors
- 用量纲分析检查公式 Use dimensional analysis
- 把矢量分解为 $x,y$ 分量，由分量求大小和方向 Resolve vectors into components
- 用分量法相加/相减矢量 Add vectors by components
- 使用单位矢量 $\hat i,\hat j$；理解点积（和叉积的概念）Unit vectors, dot product

@lesson
### 1. 物理量与单位 Quantities and units

每个物理量 = 数值 × 单位。“速度是 20” 没有意义，“20 m/s” 才有意义。SI 基本单位：m、kg、s、A、K、mol、cd。导出单位：力 N $=$ kg·m/s²，能量 J $=$ N·m，功率 W $=$ J/s。

**量纲分析 dimensional analysis**：用 $[L]$ 长度、$[M]$ 质量、$[T]$ 时间表示。等式两边量纲必须相同。检查 $s=ut+\frac12at^2$：$[L]=[L/T][T]+[L/T^2][T^2]=[L]$ ✓。这是考场上发现错误的最快办法。

### 2. 标量与矢量 Scalars and vectors

标量 scalar：质量、时间、路程 distance、速率 speed、能量、温度。
矢量 vector：位移 displacement、速度 velocity、加速度、力、动量。

**路程 vs 位移**：绕 400 m 跑道跑一圈，路程 400 m，位移 0。

记号：粗体 $\mathbf{A}$ 或带箭头 $\vec A$；大小写作 $|\vec A|$ 或 $A$。

### 3. 分量 Components（最重要）

矢量 $\vec A$ 大小 $A$、与 $+x$ 轴夹角 $\theta$：
$$A_x=A\cos\theta,\qquad A_y=A\sin\theta$$
反过来：
$$A=\sqrt{A_x^2+A_y^2},\qquad\tan\theta=\frac{A_y}{A_x}$$
注意：$\tan^{-1}$ 只给出 $-90^\circ$ 到 $90^\circ$ 的角，要根据分量符号判断象限（M4 的 ASTC）。

> **例**：一个 50 N 的力，与水平成 $37^\circ$ 向上：$F_x=50\cos37^\circ\approx40$ N，$F_y=50\sin37^\circ\approx30$ N。

!! 角度不一定从 $x$ 轴量！如果题目给的是与竖直方向的夹角，sin 和 cos 要互换。**画图**，找到与角相邻的边用 cos。
If the angle is measured from the vertical, the components swap. The side adjacent to the angle gets cos.

### 4. 矢量相加 Adding vectors

**图解法**：首尾相接 head-to-tail，结果从第一个的尾指向最后一个的头。
**分量法（考试用这个）**：$\vec R=\vec A+\vec B\Rightarrow R_x=A_x+B_x$，$R_y=A_y+B_y$。

> **例**：一个人先向东走 3 km，再向北偏东 $30^\circ$（即与东方向成 $60^\circ$）走 4 km。
> $R_x=3+4\cos60^\circ=5$，$R_y=4\sin60^\circ=3.46$。
> $R=\sqrt{25+12}=6.08$ km，方向 $\tan^{-1}(3.46/5)=34.7^\circ$（东偏北）。

减法：$\vec A-\vec B=\vec A+(-\vec B)$，$-\vec B$ 与 $\vec B$ 等大反向。

### 5. 单位矢量 Unit vectors

$\hat i,\hat j,\hat k$ 是沿 $x,y,z$ 方向、长度为 1 的矢量。$\vec A=3\hat i-4\hat j$ 的大小 $5$。分量写法让计算变成代数运算。

### 6. 点积与叉积 Dot and cross products

**点积**（结果是标量）：$\vec A\cdot\vec B=AB\cos\theta=A_xB_x+A_yB_y+A_zB_z$。用途：功 $W=\vec F\cdot\vec d$（P6）。两矢量垂直时点积为 0。
**叉积**（结果是矢量）：大小 $|\vec A\times\vec B|=AB\sin\theta$，方向由右手定则确定。用途：力矩 $\vec\tau=\vec r\times\vec F$（P8）。

@master
- 第 1 天：OpenStax University Physics Vol.1 第 1 章 1.1–1.4；10 道量纲分析题。
- 第 2 天：分量分解 25 题（角度从水平、从竖直、在各象限都要练），**每题画图**。
- 第 3 天：矢量相加 15 题（分量法），再用 PhET “Vector Addition” 验证 5 道。
- 第 4 天：单位矢量与点积 15 题。
- 第 5 天：自测；用中英文各解释一遍“为什么位移是矢量而路程不是”。
- 检验标准：不看书在 1 分钟内完成一道“两矢量求合矢量大小和方向”的题。

@res
- OpenStax University Physics Vol.1 · Ch.1 Units and Measurement, Ch.2 Vectors | https://openstax.org/details/books/university-physics-volume-1
- Khan Academy · Physics (One-dimensional motion; Two-dimensional motion — vectors) | https://www.khanacademy.org/science/physics
- PhET “Vector Addition” | https://phet.colorado.edu/
- The Physics Classroom · Vectors（讲解很适合初学者）| https://www.physicsclassroom.com/
- HyperPhysics · Vectors | http://hyperphysics.phy-astr.gsu.edu/hbase/index.html

@quiz
? 下列哪个是矢量？ Which is a vector?
- 速率 speed
+ 位移 displacement
- 能量 energy
- 时间 time
= 位移有方向；速率只是速度的大小。
? 一个物体的加速度单位是 m/s²，那么 $\frac{v^2}{r}$（$v$ 速度，$r$ 半径）的单位是
- m/s
+ m/s²
- m²/s²
- s⁻¹
= $\frac{(\text{m/s})^2}{\text{m}}=\frac{\text{m}^2/\text{s}^2}{\text{m}}=\text{m/s}^2$——这就是向心加速度（P3）。
? 一个 20 N 的力与**竖直方向**成 $30^\circ$，其水平分量 Horizontal component of 20 N at $30^\circ$ from vertical
- $17.3$ N
+ $10$ N
- $20$ N
- $11.5$ N
= 与竖直方向的夹角，竖直分量用 cos（17.3 N），水平分量用 sin：$20\sin30^\circ=10$ N。
? $\vec A=-6\hat i+8\hat j$ 的大小 Magnitude
- $2$
+ $10$
- $14$
- $100$
= $\sqrt{36+64}=10$。
? 上题 $\vec A$ 与 $+x$ 轴的夹角 Direction from $+x$
- $-53.1^\circ$
+ $126.9^\circ$
- $53.1^\circ$
- $233.1^\circ$
= $\tan^{-1}(8/-6)$ 计算器给 $-53.1^\circ$，但 $A_x<0,A_y>0$ 在第二象限：$180^\circ-53.1^\circ=126.9^\circ$。
? $\vec A=2\hat i+3\hat j$，$\vec B=4\hat i-\hat j$，$\vec A+\vec B=$
+ $6\hat i+2\hat j$
- $6\hat i+4\hat j$
- $8\hat i-3\hat j$
- $-2\hat i+4\hat j$
= 分量分别相加。
? 上题 $\vec A\cdot\vec B=$
- $6\hat i+2\hat j$
+ $5$
- $11$
- $8$
= $2\times4+3\times(-1)=5$。点积是标量。
? 两个大小分别为 3 N 和 4 N 的力，合力**不可能**是 Resultant cannot be
- 1 N
- 5 N
- 7 N
+ 8 N
= 合力范围 $|A-B|\le R\le A+B$，即 1 N 到 7 N。

@deep
### 分量分解的“万能方法” / A method that always works

① 画坐标轴；② 把矢量画出来，从矢量尖端向 $x$ 轴作垂线，形成直角三角形；③ 题目给的角在三角形哪个位置？与角**相邻**的那条直角边 = 大小 × cos，**相对**的那条 = 大小 × sin；④ 根据方向加正负号。不要背“$x$ 用 cos”，因为角度不一定从 $x$ 轴量。

~ Draw the right triangle; the side next to the given angle gets cos, the opposite side gets sin; then add signs from the picture.

### 为什么要用分量？

两个斜着的矢量直接相加需要余弦定理和正弦定理，很麻烦。分解成水平和竖直后，同一方向的分量可以直接加减——把二维问题变成两个一维问题。这个思想会贯穿整个 Physics 1A。

### 加练 Extra practice

P: 速度 15 m/s，方向与水平成 $53^\circ$，求分量 || $v_x=9$，$v_y=12$ m/s（取 $\cos53^\circ\approx0.6$）
P: $\vec A=5$ m 向北，$\vec B=12$ m 向东，求 $\vec A+\vec B$ || $13$ m，东偏北 $22.6^\circ$
P: 检查 $T=2\pi\sqrt{L/g}$ 的量纲 || $\sqrt{[L]/[L/T^2]}=[T]$ ✓
P: $\vec A=3\hat i+4\hat j$，$\vec B=4\hat i-3\hat j$，夹角 || 点积 $12-12=0$，垂直，$90^\circ$
`);

U({id:'p2',c:'phys',wk:5,zh:'一维运动学',en:'Motion in one dimension',time:'约 12 小时 / ~12 h'},String.raw`
@why
运动学描述物体**怎么动**（不管为什么动）：位置、速度、加速度如何随时间变化。它是整个力学的第一步，也是考试中分值稳定的部分。学会这一章的“解题模板”，后面的抛体运动、牛顿定律题都会用到。

~ Kinematics describes how things move. Its problem-solving template is reused all through mechanics.

@goals
- 区分位移、路程、速度、速率、加速度 Define the key quantities
- 读懂并画出 $x$–$t$、$v$–$t$、$a$–$t$ 图 Read and draw motion graphs
- 熟练使用恒定加速度四个公式 Use the constant-acceleration equations
- 解自由落体问题 Solve free-fall problems
- 理解 $v=\frac{dx}{dt}$，$a=\frac{dv}{dt}$ 的含义 Connect to calculus

@lesson
### 1. 基本量 Basic quantities

- 位置 position $x$，位移 displacement $\Delta x=x_f-x_i$（有正负）。
- 平均速度 average velocity $\bar v=\frac{\Delta x}{\Delta t}$；瞬时速度 $v=\frac{dx}{dt}$。
- 加速度 acceleration $a=\frac{dv}{dt}$，单位 m/s²：每秒速度变化多少 m/s。

**选定正方向**是第一步。通常向右或向上为正。负的加速度**不一定**表示减速：如果速度也是负的，物体在加速（往负方向越来越快）。**$v$ 与 $a$ 同号：加速；异号：减速。**

### 2. 运动图像 Motion graphs

- $x$–$t$ 图的**斜率** = 速度。
- $v$–$t$ 图的**斜率** = 加速度；$v$–$t$ 图下的**面积** = 位移。
- $a$–$t$ 图下的面积 = 速度变化量。

这就是 F3 的“斜率与面积”和 M6/M9 的“导数与积分”。

### 3. 恒定加速度公式 Constant-acceleration equations

当 $a$ 为常数时（M10 中由积分推出）：
$$v=u+at\qquad s=ut+\tfrac12at^2\qquad v^2=u^2+2as\qquad s=\tfrac{(u+v)}{2}t$$
（$u$ 初速度，$v$ 末速度，$s$ 位移，$t$ 时间。有的教材写成 $v_0$、$x-x_0$。）

每个公式缺一个量：缺 $s$ 用第一个，缺 $v$ 用第二个，缺 $t$ 用第三个，缺 $a$ 用第四个。**解题模板**：
① 画图，选正方向；② 列出已知的五个量中的三个，标出要求的量；③ 选缺“无关量”的那个公式；④ 代入（带符号！）求解；⑤ 检查单位和合理性。

> **例**：汽车以 25 m/s 行驶，刹车加速度 $-5$ m/s²，刹车距离多少？
> $u=25,v=0,a=-5$，求 $s$，不涉及 $t$ → $v^2=u^2+2as$：$0=625-10s$，$s=62.5$ m。

### 4. 自由落体 Free fall

忽略空气阻力，所有物体下落加速度相同：$g\approx9.8$ m/s²，**方向向下**。若取向上为正，$a=-9.8$ m/s²。

> **例**：从地面以 20 m/s 竖直上抛（向上为正）。
> 最高点：$v=0$，$0=20-9.8t\Rightarrow t=2.04$ s；高度 $v^2=u^2+2as\Rightarrow s=\frac{400}{19.6}=20.4$ m。
> 回到地面：$s=0=20t-4.9t^2\Rightarrow t=4.08$ s（上升和下降时间相等）。落地速度 $-20$ m/s。

!! 最高点速度为 0，但加速度仍然是 $-9.8$ m/s²（不是 0）！如果加速度是 0，物体会停在空中。
At the top $v=0$ but $a=-g$, not zero.

### 5. 变加速度：用微积分 Non-constant acceleration

若 $x(t)=2t^3-t$，则 $v=6t^2-1$，$a=12t$。恒定加速度公式此时**不能用**。反过来，已知 $a(t)$ 求 $v,x$ 要积分（M10）。

@master
- 第 1 天：OpenStax 第 3 章 3.1–3.4；用 PhET “The Moving Man” 做 3 个运动并画出三种图像。
- 第 2 天：图像题 15 道（由 $x$–$t$ 画 $v$–$t$，由 $v$–$t$ 求位移）。
- 第 3 天：恒定加速度 20 题，严格写模板 5 步。
- 第 4 天：自由落体与竖直上抛 12 题；两车追及问题 4 题。
- 第 5 天：微积分型运动学 8 题；自测。
- 检验标准：做题时第一行总是“取……为正方向”，且选公式不犹豫。

@res
- OpenStax University Physics Vol.1 · Ch.3 Motion Along a Straight Line | https://openstax.org/details/books/university-physics-volume-1
- Khan Academy · Physics (One-dimensional motion) | https://www.khanacademy.org/science/physics
- The Physics Classroom · 1-D Kinematics | https://www.physicsclassroom.com/
- PhET “The Moving Man” | https://phet.colorado.edu/
- MIT OCW 8.01SC Classical Mechanics · Week 1 Kinematics | https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/

@quiz
? 物体速度为 $-4$ m/s，加速度为 $-2$ m/s²，它在 Velocity $-4$, acceleration $-2$: the object is
- 减速 slowing down
+ 加速 speeding up
- 静止 at rest
- 匀速 constant speed
= $v$ 与 $a$ 同号，速率在增大。
? $v$–$t$ 图下的面积表示 Area under a $v$–$t$ graph is
- 加速度
+ 位移
- 速度
- 力
= 面积 = 速度 × 时间 = 位移。
? 一辆车从静止开始以 3 m/s² 加速 4 s，行驶距离 Distance from rest, $a=3$, $t=4$
- $12$ m
+ $24$ m
- $48$ m
- $6$ m
= $s=ut+\frac12at^2=0+\frac12(3)(16)=24$ m。
? 一辆车 30 m/s 在 75 m 内匀减速停下，加速度大小 Deceleration magnitude
- $3$ m/s²
+ $6$ m/s²
- $12$ m/s²
- $0.4$ m/s²
= $0=900+2a(75)\Rightarrow a=-6$ m/s²。
? 球竖直上抛到最高点时 At the top of a vertical throw
- $v=0$，$a=0$
+ $v=0$，$a=g$ 向下
- $v=g$，$a=0$
- $v$ 最大，$a=0$
= 重力一直作用，加速度始终 $g$ 向下。
? 从 45 m 高处静止释放的石头，落地时间（$g=10$ m/s²）Fall time from 45 m
- $4.5$ s
+ $3$ s
- $9$ s
- $2$ s
= $45=\frac12(10)t^2\Rightarrow t^2=9$。
? $x(t)=t^3-3t$（m），$t=2$ s 的加速度
- $9$ m/s²
+ $12$ m/s²
- $6$ m/s²
- $2$ m/s²
= $v=3t^2-3$，$a=6t=12$。恒定加速度公式此时不适用。
? $x$–$t$ 图是一条向下倾斜的直线，说明 A straight line sloping down on $x$–$t$ means
- 物体在减速
+ 物体以恒定速度向负方向运动
- 加速度为负
- 物体静止
= 斜率恒定且为负：匀速，负方向；加速度为 0。

@deep
### 运动学“三问” / Three questions before every problem

1. 正方向是哪边？（写下来）
2. 加速度恒定吗？（恒定 → 四个公式；不恒定 → 微积分）
3. 我知道哪三个量？要求哪一个？哪个量与题目无关？（这决定用哪个公式）

### 竖直上抛的对称性

忽略空气阻力时：上升时间 = 下落时间；同一高度处，上升和下降的速率相同、方向相反。用这一点可以快速检查答案。

### 用图像理解 $v^2=u^2+2as$

$v$–$t$ 图是一条直线，下面的梯形面积 $s=\frac{(u+v)}{2}t$，再用 $t=\frac{v-u}{a}$ 代入，就得到 $v^2=u^2+2as$。四个公式其实只有两个独立的。

~ The four equations come from one straight-line $v$–$t$ graph: slope $=a$, area $=s$.

### 加练 Extra practice

P: 火车从 10 m/s 加速到 30 m/s 用了 8 s，行驶距离 || $s=\frac{10+30}{2}\times8=160$ m
P: 从 80 m 高楼以 10 m/s 向下抛球，落地速度（$g=9.8$）|| $v^2=100+2(9.8)(80)=1668$，$v\approx40.8$ m/s
P: 车 A 以 20 m/s 匀速，车 B 从静止以 2 m/s² 同时同地出发，何时追上 || $20t=t^2\Rightarrow t=20$ s
P: 石头从井口静止释放，2.5 s 后听到落水（忽略声速时间），井深 || $\frac12(9.8)(6.25)\approx30.6$ m
`);

U({id:'p3',c:'phys',wk:6,zh:'二维运动：抛体与圆周运动',en:'Motion in two dimensions: projectiles and circular motion',time:'约 12 小时 / ~12 h'},String.raw`
@why
现实中的运动大多是二维的：投篮、炮弹、跳远、汽车转弯、卫星绕地球。核心思想只有一个：**把运动分成水平和竖直两个独立的一维运动**。另外，圆周运动引出了“向心加速度”——即使速率不变，方向改变也是加速。

~ Split 2D motion into two independent 1D motions. Circular motion shows that changing direction is acceleration.

@goals
- 用分量描述二维的位置、速度、加速度 Vectors in 2D kinematics
- 解抛体运动：飞行时间、最大高度、射程 Projectile motion
- 理解水平与竖直运动的独立性 Independence of components
- 计算匀速圆周运动的向心加速度、周期 Uniform circular motion
- 相对速度 Relative velocity

@lesson
### 1. 二维运动 Motion in 2D

$\vec r=x\hat i+y\hat j$，$\vec v=\frac{d\vec r}{dt}$，$\vec a=\frac{d\vec v}{dt}$。每个方向分别满足一维运动学。

### 2. 抛体运动 Projectile motion

忽略空气阻力，抛出后只受重力：
- **水平方向**：$a_x=0$，匀速：$x=u_xt$，$u_x=u\cos\theta$。
- **竖直方向**：$a_y=-g$，就是 P2 的竖直上抛：$y=u_yt-\frac12gt^2$，$v_y=u_y-gt$，$u_y=u\sin\theta$。
- 两个方向**共用同一个时间 $t$**——时间是连接两者的桥梁。

**为什么独立？** 重力只在竖直方向，不影响水平速度。经典实验：同一高度，一颗子弹水平射出，另一颗同时自由下落，两者同时落地。

> **例**：以 20 m/s、仰角 $30^\circ$ 从地面抛出（$g=9.8$）。
> $u_x=17.32$，$u_y=10$ m/s。
> 飞行时间：$y=0\Rightarrow10t-4.9t^2=0\Rightarrow t=2.04$ s。
> 射程：$x=17.32\times2.04=35.3$ m。
> 最大高度：$v_y=0$，$h=\frac{u_y^2}{2g}=\frac{100}{19.6}=5.10$ m。

**水平抛出**（从高 $h$ 处，$u_y=0$）：先用竖直方向 $h=\frac12gt^2$ 求时间，再求水平距离。

**射程公式**（只在同一高度起落时成立）：$R=\frac{u^2\sin2\theta}{g}$，$45^\circ$ 时最大。考试中最好从分量推导，不要死套。

**轨迹是抛物线**：消去 $t$ 得 $y=x\tan\theta-\frac{g}{2u^2\cos^2\theta}x^2$——M2 的二次函数。

### 3. 匀速圆周运动 Uniform circular motion

速率不变，但方向一直变 → 有加速度，指向圆心，叫**向心加速度** centripetal acceleration：
$$a_c=\frac{v^2}{r}=\omega^2r,\qquad v=\omega r,\qquad T=\frac{2\pi r}{v}=\frac{2\pi}{\omega}$$
$\omega$ 是角速度（rad/s），$T$ 是周期，频率 $f=\frac1T$。

> **例**：汽车以 15 m/s 通过半径 50 m 的弯道：$a_c=\frac{225}{50}=4.5$ m/s²，指向弯道圆心。

### 4. 相对速度 Relative velocity

$\vec v_{A/C}=\vec v_{A/B}+\vec v_{B/C}$（A 相对 C = A 相对 B + B 相对 C）。

> **例**：船在静水中速度 4 m/s，垂直河岸开出，水流 3 m/s。船相对岸的速度 $\sqrt{16+9}=5$ m/s，偏向下游 $\tan^{-1}(3/4)=36.9^\circ$。河宽 80 m 时，过河时间 $\frac{80}{4}=20$ s（只由垂直分量决定），被冲到下游 $3\times20=60$ m。

@master
- 第 1 天：OpenStax 第 4 章 4.1–4.3；PhET “Projectile Motion” 改变角度和速度，记录射程，验证 $45^\circ$ 最远。
- 第 2 天：水平抛出 10 题。
- 第 3 天：斜抛 15 题；每题列一个“水平 / 竖直”两栏表格。
- 第 4 天：圆周运动 12 题；相对速度 8 题（过河、飞机侧风）。
- 第 5 天：自测；把抛体运动的解题步骤写成一张卡片（中英双语）。
- 检验标准：任何抛体题都能先写出“两栏表格”，并用时间连接两栏。

@res
- OpenStax University Physics Vol.1 · Ch.4 Motion in Two and Three Dimensions | https://openstax.org/details/books/university-physics-volume-1
- Khan Academy · Physics (Two-dimensional motion; Centripetal force) | https://www.khanacademy.org/science/physics
- PhET “Projectile Motion” | https://phet.colorado.edu/
- The Physics Classroom · Vectors and Projectiles; Circular Motion | https://www.physicsclassroom.com/
- MIT OCW 8.01SC · Week 2 (2D Kinematics, Circular Motion) | https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/

@quiz
? 抛体在最高点时 At the top of a projectile's path
- 速度为 0
+ 竖直速度为 0，水平速度不变
- 加速度为 0
- 水平速度为 0
= 只有 $v_y=0$；$v_x$ 全程不变，$a=g$ 向下。
? 从 20 m 高的桌边以 5 m/s 水平抛出（$g=10$），落地时间 Time to land
- $1$ s
+ $2$ s
- $4$ s
- $0.4$ s
= 竖直方向与水平速度无关：$20=5t^2\Rightarrow t=2$ s。
? 上题的水平距离 Horizontal distance
- $5$ m
+ $10$ m
- $20$ m
- $40$ m
= $x=5\times2=10$ m。
? 以 $u$、仰角 $60^\circ$ 从地面抛出，与仰角 _ 的射程相同（同速度）Same range as
- $45^\circ$
+ $30^\circ$
- $90^\circ$
- $120^\circ$
= $R\propto\sin2\theta$，$\sin120^\circ=\sin60^\circ$；互余的角射程相同。
? 以 10 m/s、仰角 $30^\circ$ 抛出，最大高度（$g=10$）Max height
- $5$ m
+ $1.25$ m
- $2.5$ m
- $3.75$ m
= $u_y=5$，$h=\frac{25}{20}=1.25$ m。
? 一个物体在半径 2 m 的圆上以 4 m/s 匀速运动，向心加速度
- $2$ m/s²
+ $8$ m/s²
- $16$ m/s²
- $0$
= $\frac{v^2}{r}=\frac{16}{2}=8$，指向圆心。
? 匀速圆周运动中，加速度的方向 Direction of acceleration
- 沿切线 tangent
+ 指向圆心 toward the centre
- 背离圆心 away from the centre
- 没有加速度
= 速率不变但方向在变，加速度指向圆心。
? 飞机空速 200 km/h 向北，风 50 km/h 向东，对地速度大小 Ground speed
- 250 km/h
+ 206 km/h
- 150 km/h
- 225 km/h
= $\sqrt{200^2+50^2}=\sqrt{42500}\approx206$。

@deep
### 两栏表格法 / The two-column table

<div class="scroll"><table><thead><tr><th></th><th>水平 x</th><th>竖直 y</th></tr></thead><tbody><tr><td>初速度 initial velocity</td><td>$u\cos\theta$</td><td>$u\sin\theta$</td></tr><tr><td>加速度 acceleration</td><td>$0$</td><td>$-g$</td></tr><tr><td>位移 displacement</td><td>?</td><td>?</td></tr><tr><td>时间 time</td><td>$t$（相同 same）</td><td>$t$（相同 same）</td></tr></tbody></table></div>

先在哪一栏有三个已知量，就先解哪一栏，通常是竖直栏（求时间）。时间求出后带到另一栏。

~ Fill a horizontal and a vertical column; solve whichever column has three knowns, then carry $t$ across.

### 为什么转弯需要加速度？

速度是矢量。方向变了，速度就变了，$\Delta\vec v\neq0$，所以有加速度。下一单元（P5）你会看到：提供这个加速度的力（摩擦力、拉力、重力）叫向心力。

### 加练 Extra practice

P: 从 1.8 m 高以 8 m/s 水平踢出足球（$g=10$），水平距离 || $t=0.6$ s，$x=4.8$ m
P: 以 25 m/s、$53^\circ$ 抛出（$\sin53^\circ=0.8$），飞行时间与射程（$g=10$）|| $u_y=20$，$t=4$ s；$u_x=15$，$R=60$ m
P: 地球绕太阳公转 $r=1.5\times10^{11}$ m，$T=1$ 年，求速率 || $v=\frac{2\pi r}{T}\approx3.0\times10^4$ m/s
P: 摩天轮半径 20 m，周期 40 s，乘客的向心加速度 || $v=\pi$ m/s，$a=\frac{\pi^2}{20}\approx0.49$ m/s²
`);

U({id:'p4',c:'phys',wk:7,zh:'牛顿运动定律',en:"Newton's laws of motion",time:'约 14 小时 / ~14 h'},String.raw`
@why
运动学告诉你“怎么动”，牛顿定律告诉你“为什么这样动”。几乎所有力学题都从**受力分析图**（free-body diagram）开始。这一单元是 Physics 1A 最核心的部分，考试分值最高，必须投入最多时间。

~ Newton's laws explain why things move. Every mechanics problem starts with a free-body diagram. This is the core of the course.

@goals
- 理解牛顿三定律及其适用条件 Understand the three laws
- 画出正确的受力分析图 Draw free-body diagrams
- 认识常见力：重力、支持力、拉力、（摩擦力见 P5）Weight, normal force, tension
- 用 $\sum\vec F=m\vec a$ 解单个物体和连接体问题 Apply Newton's 2nd law, including connected bodies
- 解斜面问题（无摩擦）Inclined planes

@lesson
### 1. 第一定律：惯性 First law: inertia

如果合力为 0，物体保持静止或匀速直线运动。力不是“维持运动”的原因，而是**改变运动**的原因。（亚里士多德认为需要力才能运动——这是最常见的直觉错误。）

### 2. 第二定律 Second law

$$\sum\vec F=m\vec a$$
合力（所有力的矢量和）等于质量乘加速度。单位：1 N = 1 kg·m/s²。分量形式：$\sum F_x=ma_x$，$\sum F_y=ma_y$。**质量**衡量惯性（kg）；**重量**是力：$W=mg$（N）。

### 3. 第三定律 Third law

A 对 B 施力，B 对 A 施一个等大、反向的力。**作用力与反作用力作用在不同物体上**，所以不会相互抵消。

!! 常见误解：书放在桌上，重力与支持力等大反向，但它们**不是**第三定律的一对（它们都作用在书上）。重力的反作用力是书对地球的引力。
Weight and normal force on a book are NOT a third-law pair — both act on the book.

### 4. 常见的力 Common forces

- 重力 weight $mg$，竖直向下。
- 支持力（法向力）normal force $N$，垂直于接触面，**不一定等于 $mg$**。
- 拉力 tension $T$，沿绳子方向，拉离物体。理想轻绳两端拉力相等。
- 摩擦力 friction（P5）。

### 5. 解题步骤 The method（每题都要这样写）

① 选研究对象（隔离体）；② 画受力分析图：只画作用在**这个物体上**的力；③ 选坐标轴（通常一个轴沿加速度方向）；④ 写 $\sum F_x=ma_x$ 和 $\sum F_y=ma_y$；⑤ 解方程，检查单位与极限情况。

> **例 1（电梯）**：60 kg 的人站在以 2 m/s² 向上加速的电梯中，体重秤读数？
> 受力：$N$ 向上，$mg$ 向下。$N-mg=ma\Rightarrow N=60(9.8+2)=708$ N。秤显示的是 $N$，所以人感觉“变重”。

> **例 2（无摩擦斜面）**：质量 $m$ 的物块在倾角 $\theta$ 的光滑斜面上下滑。
> 取沿斜面向下为 $x$，垂直斜面为 $y$。重力分量：沿斜面 $mg\sin\theta$，垂直斜面 $mg\cos\theta$。
> $y$：$N-mg\cos\theta=0\Rightarrow N=mg\cos\theta$。
> $x$：$mg\sin\theta=ma\Rightarrow a=g\sin\theta$。
> 检查：$\theta=0$ 时 $a=0$（平地不动）；$\theta=90^\circ$ 时 $a=g$（自由落体）✓。

> **例 3（连接体 / Atwood）**：质量 $m_1=3$ kg 放在光滑水平桌面上，用绳绕过桌边滑轮挂着 $m_2=2$ kg。
> $m_1$：$T=m_1a$。$m_2$：$m_2g-T=m_2a$。
> 相加：$m_2g=(m_1+m_2)a\Rightarrow a=\frac{2\times9.8}{5}=3.92$ m/s²，$T=3\times3.92=11.8$ N。
> 注意 $T\lt m_2g$——如果 $T=m_2g$，$m_2$ 就不会加速下落。

### 6. 平衡 Equilibrium

$\vec a=0$ 时 $\sum\vec F=0$（静止或匀速）。悬挂物体问题：把每根绳的拉力分解，水平和竖直分别平衡。

@master
- 第 1 天：OpenStax 第 5 章 5.1–5.5；写出三定律的中英文表述和一个生活例子。
- 第 2 天：只画受力图，不计算：20 个情境（书在桌上、被推的箱子、挂着的灯、电梯里的人、斜面上的块……）。
- 第 3 天：单物体 $F=ma$ 15 题（含电梯、斜面）。
- 第 4 天：平衡问题 10 题（两根绳挂重物）。
- 第 5 天：连接体 10 题（Atwood 机、桌面+悬挂、推两个并排的箱子）。
- 第 6 天：自测；错题全部重画受力图。
- 检验标准：每道题的第一步都是一张正确的受力图；能说出每个力的施力物体。

@res
- OpenStax University Physics Vol.1 · Ch.5 Newton's Laws of Motion | https://openstax.org/details/books/university-physics-volume-1
- Khan Academy · Physics (Forces and Newton's laws of motion) | https://www.khanacademy.org/science/physics
- The Physics Classroom · Newton's Laws（受力图讲得最清楚）| https://www.physicsclassroom.com/
- PhET “Forces and Motion: Basics” | https://phet.colorado.edu/
- MIT OCW 8.01SC · Week 2–3 Newton's Laws | https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/

@quiz
? 一个冰球在无摩擦冰面上匀速滑行，它受到的合力
+ 为 0
- 沿运动方向
- 与运动方向相反
- 等于 $mg$
= 匀速直线 → 加速度 0 → 合力 0（第一定律）。
? 5 kg 的物体受到 20 N 向右和 5 N 向左的力，加速度 Acceleration
- $5$ m/s² 向右
+ $3$ m/s² 向右
- $4$ m/s² 向右
- $1$ m/s² 向左
= 合力 15 N 向右，$a=15/5=3$。
? 书放在桌上，“书受到的重力”的反作用力是 The reaction to the book's weight is
- 桌子对书的支持力
+ 书对地球的引力
- 书对桌子的压力
- 没有反作用力
= 第三定律的一对作用在不同物体上：地球拉书 ↔ 书拉地球。
? 50 kg 的人在以 3 m/s² **向下**加速的电梯里，秤读数（$g=10$）Scale reading
- $650$ N
+ $350$ N
- $500$ N
- $150$ N
= 取向下为正：$mg-N=ma\Rightarrow N=50(10-3)=350$ N。
? 光滑斜面倾角 $30^\circ$，物块下滑加速度（$g=9.8$）
- $9.8$ m/s²
+ $4.9$ m/s²
- $8.5$ m/s²
- $0$
= $a=g\sin30^\circ=4.9$。与质量无关。
? 光滑斜面上，支持力的大小是 On a smooth incline the normal force is
- $mg$
+ $mg\cos\theta$
- $mg\sin\theta$
- $mg\tan\theta$
= 垂直斜面方向平衡：$N=mg\cos\theta\lt mg$。
? 光滑桌面上 4 kg 物块被绳连接悬挂的 1 kg 物块（$g=10$），加速度
- $10$ m/s²
+ $2$ m/s²
- $2.5$ m/s²
- $8$ m/s²
= $a=\frac{m_2g}{m_1+m_2}=\frac{10}{5}=2$。
? 上题绳子的拉力 Tension
- $10$ N
+ $8$ N
- $2$ N
- $40$ N
= 对 4 kg：$T=4\times2=8$ N（检查悬挂物：$10-8=1\times2$ ✓）。

@deep
### 受力图检查清单 / Free-body diagram checklist

对图上的每一个力，问：“**谁**施加的？”如果答不出来，这个力不存在（例如“运动的力”“惯性力”）。接触才有支持力、摩擦力、拉力；不接触的力只有重力（本课程范围内）。**不要**把 $ma$ 画成一个力——它是合力的结果。

~ For every arrow, name the object that exerts it. If you can't, delete it. Never draw "$ma$" as a force.

### 连接体的两种方法

① 分别对每个物体写方程，再联立（总是可行）；② 把整体当作一个物体求加速度（内部拉力抵消），再隔离一个物体求拉力（更快）。建议两种都会，用一种检查另一种。

### 为什么支持力不总是 $mg$？

支持力是“表面为了不让物体陷进去而推的力”，大小取决于需要多少。斜面上只需抵消垂直分量 $mg\cos\theta$；加速上升的电梯里要比 $mg$ 大；有人往下压书时更大。

### 加练 Extra practice

P: 10 kg 箱子被 50 N 的力以与水平 $37^\circ$ 向上拉，光滑地面，求加速度和支持力（$g=10$，$\cos37^\circ=0.8$）|| $a=4$ m/s²；$N=100-30=70$ N
P: Atwood 机两端 5 kg 和 3 kg（$g=10$），加速度和拉力 || $a=\frac{20}{8}=2.5$ m/s²；$T=3(10+2.5)=37.5$ N
P: 20 N 的灯用两根与水平成 $30^\circ$ 的绳对称悬挂，每根拉力 || $2T\sin30^\circ=20\Rightarrow T=20$ N
P: 2 kg 和 3 kg 两箱并排在光滑地面，用 10 N 推 2 kg 的箱，两箱间的力 || $a=2$，对 3 kg：$F=6$ N
`);

U({id:'p5',c:'phys',wk:8,zh:'摩擦力、圆周运动动力学与弹簧',en:'Friction, dynamics of circular motion and springs',time:'约 12 小时 / ~12 h'},String.raw`
@why
真实世界里到处有摩擦：走路、刹车、物体在斜面上停住。圆周运动的动力学解释汽车为什么能转弯、过山车为什么不掉下来、卫星为什么绕地球转。弹簧力（胡克定律）则直接引出 P9 的简谐振动。这一单元是牛顿定律的“实战版”。

~ Friction, circular dynamics and spring forces are Newton's laws in real situations; springs lead to oscillations in P9.

@goals
- 区分静摩擦与动摩擦，正确使用 $f_s\le\mu_sN$、$f_k=\mu_kN$ Static vs kinetic friction
- 解有摩擦的平面和斜面问题 Friction on flat and inclined surfaces
- 识别提供向心力的力，解水平和竖直圆周问题 Centripetal force problems
- 使用胡克定律 $F=-kx$ Hooke's law

@lesson
### 1. 摩擦力 Friction

**动摩擦** kinetic friction（在滑动时）：$f_k=\mu_kN$，方向与相对滑动方向相反。
**静摩擦** static friction（没滑动时）：$f_s\le\mu_sN$。静摩擦**大小可变**，等于“刚好阻止滑动所需的力”，最大值为 $\mu_sN$。通常 $\mu_s>\mu_k$（推动箱子比保持它滑动更费力）。

!! 最常见错误：直接写 $f_s=\mu_sN$。只有在“即将滑动 on the point of slipping”时才相等。
$f_s=\mu_sN$ only at the point of slipping. Otherwise $f_s$ is whatever is needed.

> **例 1**：10 kg 箱子放在地面，$\mu_s=0.5$，$\mu_k=0.3$（$g=10$）。用 30 N 推：最大静摩擦 $0.5\times100=50$ N $>30$，箱子不动，静摩擦 = 30 N。用 60 N 推：箱子滑动，$f_k=30$ N，$a=\frac{60-30}{10}=3$ m/s²。

### 2. 有摩擦的斜面 Inclines with friction

物块在倾角 $\theta$ 的斜面上下滑：沿斜面 $mg\sin\theta-\mu_kmg\cos\theta=ma$，所以 $a=g(\sin\theta-\mu_k\cos\theta)$。

**静止在斜面上的条件**：$mg\sin\theta\le\mu_smg\cos\theta\Rightarrow\tan\theta\le\mu_s$。所以可以通过“慢慢抬高斜面，测出物块开始滑动的角度”来测 $\mu_s=\tan\theta_c$。

### 3. 圆周运动的动力学 Dynamics of circular motion

匀速圆周运动需要指向圆心的合力：
$$\sum F_{\text{指向圆心}}=\frac{mv^2}{r}$$
**向心力不是一种新的力**，而是某个真实力（或几个力的合力）所扮演的角色。不要在受力图上额外画一个“向心力”。

> **例 1（水平弯道）**：汽车在平路上转弯，由静摩擦提供向心力：$\mu_smg\ge\frac{mv^2}{r}\Rightarrow v_{max}=\sqrt{\mu_sgr}$。$\mu_s=0.8$，$r=50$ m：$v_{max}=\sqrt{0.8\times9.8\times50}=19.8$ m/s。与质量无关。

> **例 2（竖直圆周最高点）**：过山车在半径 $r$ 的环顶。指向圆心（向下）：$N+mg=\frac{mv^2}{r}$。刚好不掉下来时 $N=0$：$v_{min}=\sqrt{gr}$。

> **例 3（圆锥摆 / 绳子拉着转）**：绳子与竖直成 $\theta$，竖直 $T\cos\theta=mg$，水平 $T\sin\theta=\frac{mv^2}{r}$，相除得 $\tan\theta=\frac{v^2}{rg}$。

**倾斜弯道 banked curve**（无摩擦）：支持力的水平分量提供向心力：$\tan\theta=\frac{v^2}{rg}$。

### 4. 弹簧与胡克定律 Springs and Hooke's law

$$F=-kx$$
$k$ 是劲度系数 spring constant（N/m），$x$ 是相对自然长度的伸长或压缩。负号表示弹簧力总是指向平衡位置（回复力 restoring force）——这个负号正是 P9 中振动的来源。

> **例**：挂 0.5 kg 的物体，弹簧伸长 4 cm：$k=\frac{mg}{x}=\frac{4.9}{0.04}=122.5$ N/m。

@master
- 第 1 天：OpenStax 第 6 章 6.1–6.2；10 道静摩擦/动摩擦判断题（先判断“动不动”）。
- 第 2 天：有摩擦的斜面 12 题（上滑、下滑、静止、被推上去）。
- 第 3 天：圆周动力学 12 题：水平弯道、倾斜弯道、竖直圆、圆锥摆。每题先问“谁提供向心力？”
- 第 4 天：胡克定律 8 题 + 综合题 6 道（摩擦 + 连接体）。
- 第 5 天：自测；把 P4–P5 的错题全部重做。
- 检验标准：任何摩擦题都先判断“滑动还是不滑动”；任何圆周题都能指出提供向心力的力。

@res
- OpenStax University Physics Vol.1 · Ch.6 Applications of Newton's Laws | https://openstax.org/details/books/university-physics-volume-1
- Khan Academy · Physics (Forces and Newton's laws; Centripetal force and gravitation) | https://www.khanacademy.org/science/physics
- The Physics Classroom · Circular Motion and Gravitation | https://www.physicsclassroom.com/
- PhET “Forces and Motion: Basics” / “Masses and Springs” | https://phet.colorado.edu/

@quiz
? 20 kg 箱子，$\mu_s=0.4$，用 50 N 水平推但没推动（$g=10$），静摩擦力是
- $80$ N
+ $50$ N
- $0$
- $30$ N
= 没动 → 静摩擦等于推力 50 N（最大可达 80 N）。
? 一物块在水平面上以初速度 10 m/s 滑行，$\mu_k=0.5$（$g=10$），滑行距离
- $5$ m
+ $10$ m
- $20$ m
- $2$ m
= $a=-\mu_kg=-5$，$0=100-10s\Rightarrow s=10$ m。
? 物块恰好静止在倾角 $\theta$ 的斜面上（即将下滑），则 $\mu_s=$
- $\sin\theta$
+ $\tan\theta$
- $\cos\theta$
- $\frac{1}{\tan\theta}$
= $mg\sin\theta=\mu_smg\cos\theta$。
? 有摩擦斜面（$\theta=37^\circ$，$\mu_k=0.25$，$g=10$，$\sin37^\circ=0.6$）上物块下滑的加速度
- $6$ m/s²
+ $4$ m/s²
- $8$ m/s²
- $2$ m/s²
= $a=g(\sin\theta-\mu_k\cos\theta)=10(0.6-0.25\times0.8)=4$。
? 汽车在平路上转弯时，提供向心力的是 The centripetal force on a car turning on a flat road is provided by
- 发动机的牵引力
+ 轮胎与地面的静摩擦力
- 重力
- 离心力
= 轮胎不侧滑，所以是静摩擦。“离心力”在惯性系中不存在。
? 质量 1 kg 的小球用 0.5 m 的绳在水平面内以 2 m/s 转动（忽略重力影响），拉力
- $4$ N
+ $8$ N
- $2$ N
- $1$ N
= $T=\frac{mv^2}{r}=\frac{4}{0.5}=8$ N。
? 过山车在半径 10 m 的竖直圆环顶端不掉下来的最小速度（$g=10$）
- $100$ m/s
+ $10$ m/s
- $\sqrt{10}$ m/s
- $0$
= $v_{min}=\sqrt{gr}=10$ m/s。
? 弹簧 $k=200$ N/m 被压缩 5 cm，弹力大小
- $1000$ N
+ $10$ N
- $40$ N
- $0.25$ N
= $F=kx=200\times0.05=10$ N（单位换算成米！）。

@deep
### 摩擦题三步判断 / Three steps for friction

1. 假设不滑动，算出需要多大的静摩擦 $f_{need}$。
2. 比较 $f_{need}$ 与 $\mu_sN$：若 $f_{need}\le\mu_sN$，确实不滑，摩擦力就是 $f_{need}$。
3. 若 $f_{need}>\mu_sN$，会滑动，摩擦力改用 $\mu_kN$，再用 $F=ma$ 求加速度。

### 圆周题的思维方式

把“$\frac{mv^2}{r}$”看作**需求**：为了让物体转弯，指向圆心的合力必须等于它。然后在受力图上找“供给”：哪些真实的力有指向圆心的分量？供给 = 需求，就能转；供给不足（摩擦不够、速度太快），物体就会沿切线“甩出去”。

~ Treat $mv^2/r$ as the demand; real forces toward the centre are the supply.

### 加练 Extra practice

P: 5 kg 物块在 $\mu_k=0.2$ 的地面上被 30 N 水平拉动（$g=10$），加速度 || $\frac{30-10}{5}=4$ m/s²
P: 物块以 8 m/s 冲上 $30^\circ$ 光滑斜面，能上滑多远（$g=10$）|| $a=-5$，$s=\frac{64}{10}=6.4$ m
P: 弯道半径 100 m，设计速度 20 m/s，无摩擦倾斜角（$g=10$）|| $\tan\theta=0.4$，$\theta\approx21.8^\circ$
P: 水桶在竖直圆周（$r=1$ m）最低点速度 5 m/s，质量 2 kg，绳拉力（$g=10$）|| $T-mg=\frac{mv^2}{r}\Rightarrow T=20+50=70$ N
`);
