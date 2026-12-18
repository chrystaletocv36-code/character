U({id:'m6',c:'math',wk:10,zh:'极限与导数的定义',en:'Limits and the definition of the derivative',time:'约 12 小时 / ~12 h'},String.raw`
@why
导数回答一个问题：“**这一瞬间**变化有多快？”速度就是位置在一瞬间的变化率，加速度是速度在一瞬间的变化率。但“一瞬间”时间间隔是 0，不能直接除以 0——极限就是为了解决这个问题而发明的。理解了这一单元，整个微积分就有了地基。

~ The derivative answers "how fast is it changing right now?" Limits make "right now" precise without dividing by zero.

@goals
- 直观理解极限，读懂 $\lim_{x\to a}f(x)=L$ Understand limits intuitively
- 用代入、因式分解约分、有理化求极限 Evaluate limits
- 求 $x\to\infty$ 的极限 Limits at infinity
- 理解连续性 Continuity
- 用定义（first principles）求导数，理解导数 = 切线斜率 = 瞬时变化率 Derivative from first principles

@lesson
### 1. 极限是什么 What is a limit

$\lim_{x\to a}f(x)=L$ 的意思是：当 $x$ **越来越接近** $a$（但不等于 $a$）时，$f(x)$ 越来越接近 $L$。关键：极限关心的是“附近”，不关心 $x=a$ 那一点本身。

> **例**：$f(x)=\frac{x^2-1}{x-1}$ 在 $x=1$ 没有定义（0/0）。但取 $x=0.9,0.99,0.999$：$f=1.9,1.99,1.999$；取 $x=1.1,1.01$：$f=2.1,2.01$。所以 $\lim_{x\to1}f(x)=2$。

~ A limit describes what $f(x)$ approaches as $x$ gets close to $a$, ignoring the value at $a$ itself.

### 2. 求极限的方法 Evaluating limits

**① 直接代入**：如果函数在 $a$ 处连续，代入即可：$\lim_{x\to2}(x^2+1)=5$。

**② 0/0 型：因式分解约分**：$\lim_{x\to3}\frac{x^2-9}{x-3}=\lim_{x\to3}(x+3)=6$。约分合法，因为 $x\neq3$。

**③ 0/0 型含根号：有理化**（乘以共轭）：$\lim_{x\to0}\frac{\sqrt{x+4}-2}{x}=\lim_{x\to0}\frac{(x+4)-4}{x(\sqrt{x+4}+2)}=\lim_{x\to0}\frac{1}{\sqrt{x+4}+2}=\frac14$。

**④ 无穷远处 $x\to\infty$**：分子分母同除以最高次幂。$\lim_{x\to\infty}\frac{3x^2+1}{2x^2-x}=\lim\frac{3+1/x^2}{2-1/x}=\frac32$。（与 M2 水平渐近线是同一件事。）

**⑤ 重要极限**：$\lim_{x\to0}\frac{\sin x}{x}=1$（$x$ 用弧度）。这就是为什么微积分必须用弧度。

### 3. 连续 Continuity

$f$ 在 $a$ 连续，当且仅当 $\lim_{x\to a}f(x)=f(a)$：图像在那里“一笔画过”，没有断点、跳跃或洞。多项式、$e^x$、$\sin x$ 处处连续；$\frac1x$ 在 $0$ 不连续。

### 4. 从平均变化率到瞬时变化率 From average to instantaneous rate

曲线上两点 $(x,f(x))$ 和 $(x+h,f(x+h))$ 连线（割线 secant）的斜率是**平均变化率**：$\frac{f(x+h)-f(x)}{h}$。让 $h\to0$，割线变成切线 tangent，斜率变成**瞬时变化率**——导数：
$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$$

记号：$f'(x)$、$\frac{dy}{dx}$、$\frac{d}{dx}f(x)$。$\frac{dy}{dx}$ 读作 “dy by dx”，提醒你它来自 $\frac{\Delta y}{\Delta x}$。

> **例（定义求导）**：$f(x)=x^2$。
> $\frac{(x+h)^2-x^2}{h}=\frac{2xh+h^2}{h}=2x+h\ \to\ 2x$（$h\to0$）。
> 所以 $f'(x)=2x$：在 $x=3$ 处切线斜率为 6。

> **物理意义**：若位置 $s(t)=5t^2$（米），则速度 $v(t)=s'(t)=10t$。$t=2$ s 时速度 20 m/s。

~ Shrink the secant to a tangent: the derivative is the limit of average rates of change.

@master
- 第 1 天：观看 3Blue1Brown《微积分的本质》第 1–2 集（B 站有官方中文版）；用计算器做 3 个数值逼近表。
- 第 2 天：极限 25 题（代入、约分、有理化、无穷远各类）。
- 第 3 天：用定义求导 8 题：$x^2,x^3,3x+1,\frac1x,\sqrt x$ 等。每题写全过程。
- 第 4 天：在 Desmos 中画 $y=x^2$ 和过 $(1,1)$、$(1+h,(1+h)^2)$ 的割线，拖动 $h\to0$，观察斜率→2。
- 第 5 天：自测；写一段中英文说明“导数是什么”。
- 检验标准：能不看书写出导数定义，并用它求 $x^3$ 的导数。

@res
- 3Blue1Brown · Essence of Calculus Ch.1–2 | https://www.3blue1brown.com/topics/calculus
- Khan Academy · Calculus 1 (Limits and continuity; Derivatives: definition) | https://www.khanacademy.org/math/calculus-1
- OpenStax Calculus Vol.1 · Ch.2 Limits, Ch.3.1–3.2 | https://openstax.org/details/books/calculus-volume-1
- Paul's Online Notes · Calculus I (Limits) | https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx
- MIT OCW 18.01SC Single Variable Calculus（进阶）| https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/

@quiz
? $\lim_{x\to2}\frac{x^2-4}{x-2}=$
- $0$
+ $4$
- $2$
- 不存在 does not exist
= 约分 $\frac{(x-2)(x+2)}{x-2}=x+2\to4$。
? $\lim_{x\to\infty}\frac{5x^3-x}{2x^3+7}=$
- $0$
+ $\frac52$
- $\infty$
- $-\frac17$
= 同除以 $x^3$：$\frac{5-1/x^2}{2+7/x^3}\to\frac52$。
? $\lim_{x\to9}\frac{\sqrt x-3}{x-9}=$
- $0$
+ $\frac16$
- $6$
- $\frac13$
= 有理化：$\frac{x-9}{(x-9)(\sqrt x+3)}=\frac{1}{\sqrt x+3}\to\frac16$。
? 导数的定义是 The definition of $f'(x)$
- $\frac{f(x)-f(0)}{x}$
+ $\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$
- $\lim_{h\to0}\frac{f(x+h)}{h}$
- $f(x+1)-f(x)$
= 割线斜率在 $h\to0$ 时的极限。
? 用定义求 $f(x)=3x^2$ 的导数，化简后的差商（极限前）是 The difference quotient simplifies to
- $3x+h$
+ $6x+3h$
- $6x$
- $3h$
= $\frac{3(x+h)^2-3x^2}{h}=\frac{6xh+3h^2}{h}=6x+3h$，$h\to0$ 得 $6x$。
? 位置 $s(t)=t^2+3t$（米）。$t=1$ 到 $t=3$ 的平均速度 Average velocity
- $9$ m/s
+ $7$ m/s
- $5$ m/s
- $18$ m/s
= $\frac{s(3)-s(1)}{2}=\frac{18-4}{2}=7$。
? $\lim_{x\to0}\frac{\sin x}{x}$（弧度）
- $0$
+ $1$
- $\infty$
- 不存在
= 重要极限；这也是 $(\sin x)'=\cos x$ 的来源。
? $f(x)=\frac{1}{x-1}$ 在哪里不连续？ Discontinuous where?
- $x=0$
+ $x=1$
- $x=-1$
- 处处连续
= 分母为 0，函数无定义。

@deep
### 用“放大镜”理解导数 / Zoom in

在 Desmos 中画 $y=x^2$，在点 $(1,1)$ 附近不断放大。放大到一定程度，曲线看起来就是一条直线——这条“看起来的直线”的斜率就是导数 2。**光滑曲线在局部都像直线**，这是微积分最核心的思想。

~ Zoom in far enough and any smooth curve looks straight. That straight line's slope is the derivative.

### 定义求导的固定 4 步

① 写出 $f(x+h)$ 并展开；② 减去 $f(x)$（不含 $h$ 的项应全部抵消，这是检查点）；③ 除以 $h$（每一项都至少含一个 $h$）；④ 令 $h=0$。

### 加练 Extra practice

P: $\lim_{x\to-1}\frac{x^2+3x+2}{x+1}$ || $\lim(x+2)=1$
P: $\lim_{x\to\infty}\frac{2x+1}{x^2}$ || $0$
P: 用定义求 $f(x)=x^3$ 的导数 || $\frac{3x^2h+3xh^2+h^3}{h}\to3x^2$
P: 用定义求 $f(x)=\frac1x$ 的导数 || $\frac{\frac{1}{x+h}-\frac1x}{h}=\frac{-1}{x(x+h)}\to-\frac{1}{x^2}$
P: 一块石头下落距离 $s=4.9t^2$，求 $t=3$ s 的瞬时速度 || $s'=9.8t$，$29.4$ m/s
`);

U({id:'m7',c:'math',wk:11,zh:'求导法则',en:'Differentiation rules',time:'约 12 小时 / ~12 h'},String.raw`
@why
每次都用定义求导太慢。求导法则让你几秒钟就能求出任何常见函数的导数。考试里求导是基本功：应用题（M8）、积分（M9 的反向）、物理中的速度与加速度都依赖它。目标是**快且不出错**。

~ The rules let you differentiate anything quickly. Exams expect speed and accuracy here.

@goals
- 幂函数法则、常数倍、和差法则 Power, constant multiple, sum rules
- 记住 $e^x,\ln x,\sin x,\cos x,\tan x$ 的导数 Standard derivatives
- 乘积法则与商法则 Product and quotient rules
- 链式法则（最重要）The chain rule
- 求二阶导数 Second derivatives

@lesson
### 1. 基本法则 Basic rules

$$\frac{d}{dx}x^n=nx^{n-1}\quad(\text{对任何实数 }n)$$
$$\frac{d}{dx}[cf(x)]=cf'(x),\qquad \frac{d}{dx}[f\pm g]=f'\pm g',\qquad\frac{d}{dx}c=0$$

为什么 $x^n$ 的导数是 $nx^{n-1}$？M6 中你用定义求出 $x^2\to2x$，$x^3\to3x^2$，规律就是这样；用二项式展开可以对任意正整数证明。

> **例**：$y=4x^3-\frac{2}{x}+\sqrt x=4x^3-2x^{-1}+x^{1/2}$。
> $y'=12x^2+2x^{-2}+\frac12x^{-1/2}=12x^2+\frac{2}{x^2}+\frac{1}{2\sqrt x}$。
> **技巧**：先把根号和分母改写成指数形式。

### 2. 标准导数 Standard derivatives（要背）

<div class="scroll"><table><thead><tr><th>$f(x)$</th><th>$e^x$</th><th>$e^{kx}$</th><th>$\ln x$</th><th>$\sin x$</th><th>$\cos x$</th><th>$\tan x$</th></tr></thead><tbody><tr><td>$f'(x)$</td><td>$e^x$</td><td>$ke^{kx}$</td><td>$\frac1x$</td><td>$\cos x$</td><td>$-\sin x$</td><td>$\sec^2x$</td></tr></tbody></table></div>

为什么 $\sin x$ 的导数是 $\cos x$？看图：$\sin x$ 在 $x=0$ 斜率最大（为 1），在 $x=\frac\pi2$ 斜率为 0，在 $x=\pi$ 斜率为 $-1$——这些数正好是 $\cos x$ 的值。

### 3. 乘积法则 Product rule

$$(uv)'=u'v+uv'$$
> **例**：$y=x^2\sin x$：$y'=2x\sin x+x^2\cos x$。

!! $(uv)'\neq u'v'$。检验：$x\cdot x=x^2$，导数 $2x$；而 $u'v'=1\cdot1=1$。

### 4. 商法则 Quotient rule

$$\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$$
记法：“下导上减上导下，除以下平方”。分子顺序不能反。
> **例**：$y=\frac{x}{x^2+1}$：$y'=\frac{1\cdot(x^2+1)-x\cdot2x}{(x^2+1)^2}=\frac{1-x^2}{(x^2+1)^2}$。

### 5. 链式法则 Chain rule（最重要）

复合函数 $y=f(g(x))$：
$$\frac{dy}{dx}=f'(g(x))\cdot g'(x)\qquad\text{或}\qquad\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}$$
口诀：**外层求导（里面不动）× 里层求导**。为什么相乘？如果 $u$ 变化速度是 $x$ 的 3 倍，$y$ 变化速度是 $u$ 的 2 倍，那 $y$ 就是 $x$ 的 6 倍。

> **例 1**：$y=(3x^2+1)^5$：外层 $(\ )^5$ → $5(3x^2+1)^4$，里层 $6x$，$y'=30x(3x^2+1)^4$。
> **例 2**：$y=e^{-2x^2}$：$y'=e^{-2x^2}\cdot(-4x)$。
> **例 3**：$y=\sin(5t)$：$y'=5\cos(5t)$。物理中 $x=A\sin(\omega t)$ 的速度 $v=A\omega\cos(\omega t)$。
> **例 4**：$y=\ln(x^2+4)$：$y'=\frac{2x}{x^2+4}$。

### 6. 二阶导数 Second derivative

对导数再求导：$f''(x)$ 或 $\frac{d^2y}{dx^2}$。物理意义：位置的二阶导数是加速度。
> **例**：$s=t^3-6t^2$，$v=s'=3t^2-12t$，$a=s''=6t-12$。

@master
- 第 1 天：把标准导数表抄 3 遍并解释每一条的图像含义；做 30 道基本法则题（限时 15 分钟）。
- 第 2 天：乘积法则 15 题、商法则 15 题。
- 第 3–4 天：链式法则 40 题（从一层到三层嵌套）。每题先写出“外层 / 里层”。
- 第 5 天：混合 30 题（要自己判断用哪条法则）+ 二阶导数 10 题。
- 第 6 天：自测；Khan Academy “Differentiation: composite, implicit” 练习到 Mastered。
- 检验标准：20 道混合求导题 15 分钟内完成，正确率 ≥ 90%。

@res
- 3Blue1Brown · Essence of Calculus Ch.3–4 (Derivative formulas; chain & product rule visualised) | https://www.3blue1brown.com/topics/calculus
- Khan Academy · Calculus 1 (Derivatives: chain rule and other advanced topics) | https://www.khanacademy.org/math/calculus-1
- OpenStax Calculus Vol.1 · Ch.3.3–3.9 | https://openstax.org/details/books/calculus-volume-1
- Paul's Online Notes · Derivatives（大量带答案练习）| https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx

@quiz
? $\frac{d}{dx}\left(2x^4-\frac{3}{x}\right)=$
- $8x^3-\frac{3}{x^2}$
+ $8x^3+\frac{3}{x^2}$
- $8x^3+3$
- $2x^3+\frac3{x^2}$
= $-3x^{-1}$ 求导得 $3x^{-2}$。
? $\frac{d}{dx}\sqrt{x}=$
- $\sqrt{x}$
+ $\frac{1}{2\sqrt x}$
- $2\sqrt x$
- $\frac{1}{\sqrt x}$
= $x^{1/2}\to\frac12x^{-1/2}$。
? $y=x^3e^x$，$y'=$
- $3x^2e^x$
+ $3x^2e^x+x^3e^x$
- $x^3e^x$
- $3x^2e^{x-1}$
= 乘积法则 $u'v+uv'$。
? $y=\frac{\sin x}{x}$，$y'=$
+ $\frac{x\cos x-\sin x}{x^2}$
- $\frac{\sin x-x\cos x}{x^2}$
- $\cos x$
- $\frac{\cos x}{1}$
= 商法则：$\frac{u'v-uv'}{v^2}$，$u=\sin x,v=x$。
? $y=(2x-1)^6$，$y'=$
- $6(2x-1)^5$
+ $12(2x-1)^5$
- $6(2x)^5$
- $12x(2x-1)^5$
= 外层 $6(2x-1)^5$ × 里层 $2$。
? $y=\cos(3x^2)$，$y'=$
- $-\sin(3x^2)$
+ $-6x\sin(3x^2)$
- $6x\sin(3x^2)$
- $-\sin(6x)$
= 外层 $-\sin(3x^2)$ × 里层 $6x$。
? $y=\ln(\cos x)$，$y'=$
- $\frac{1}{\cos x}$
+ $-\tan x$
- $\tan x$
- $-\sin x$
= $\frac{1}{\cos x}\cdot(-\sin x)=-\tan x$。
? 位置 $x(t)=2\sin(3t)$，加速度 $a(t)=$
- $6\cos(3t)$
+ $-18\sin(3t)$
- $-6\sin(3t)$
- $18\cos(3t)$
= $v=6\cos3t$，$a=-18\sin3t=-9x$——这就是简谐运动的特征（P9）。

@deep
### 链式法则的“剥洋葱”法 / Peel the onion

把函数从外到内一层层写出来：$y=\sin^3(2x)=[\sin(2x)]^3$。
- 第 1 层（最外）：$(\ )^3$ → $3[\sin(2x)]^2$
- 第 2 层：$\sin(\ )$ → $\cos(2x)$
- 第 3 层：$2x$ → $2$
全部相乘：$y'=6\sin^2(2x)\cos(2x)$。

~ Write each layer from outside in, differentiate each, multiply.

### 如何判断用哪条法则

看式子的“最后一步运算”：最后一步是乘 → 乘积法则；是除 → 商法则（或改写成乘负指数）；是“函数套函数” → 链式法则；是加减 → 分开求。

### 加练 Extra practice

P: $\frac{d}{dx}(x^2+1)^{1/2}$ || $\frac{x}{\sqrt{x^2+1}}$
P: $\frac{d}{dx}e^{x}\cos x$ || $e^x(\cos x-\sin x)$
P: $\frac{d}{dx}\frac{e^x}{x^2}$ || $\frac{e^x(x-2)}{x^3}$
P: $\frac{d}{dx}\ln(3x)$ || $\frac1x$（因为 $\ln3x=\ln3+\ln x$）
P: $\frac{d}{dx}\tan(x^2)$ || $2x\sec^2(x^2)$
P: $s(t)=t^3-3t^2+2$，求 $t=2$ 时的速度和加速度 || $v=3t^2-6t=0$；$a=6t-6=6$
`);

U({id:'m8',c:'math',wk:12,zh:'导数的应用',en:'Applications of differentiation',time:'约 12 小时 / ~12 h'},String.raw`
@why
这是导数“真正有用”的地方：求切线、判断函数何时增减、找最高点最低点、做最优化（最省材料、最大利润、最短时间），以及物理中的运动分析。考试的大题通常就出在这里。

~ This is where derivatives earn their keep: tangents, maxima/minima, optimisation, motion — usually the long exam questions.

@goals
- 求切线与法线方程 Tangent and normal lines
- 用 $f'$ 判断增减区间 Increasing/decreasing intervals
- 求并分类驻点（一阶/二阶导数检验）Classify stationary points
- 用 $f''$ 判断凹凸与拐点 Concavity and inflection
- 解最优化应用题 Optimisation problems
- 运动学：由位置求速度、加速度 Kinematics with derivatives

@lesson
### 1. 切线与法线 Tangent and normal

在 $x=a$ 处切线斜率 $m=f'(a)$，切点 $(a,f(a))$，用点斜式：$y-f(a)=f'(a)(x-a)$。法线与切线垂直，斜率 $-\frac{1}{f'(a)}$。

> **例**：$y=x^3-2x$ 在 $x=1$：$y(1)=-1$，$y'=3x^2-2$，$y'(1)=1$。切线 $y+1=x-1\Rightarrow y=x-2$；法线斜率 $-1$：$y=-x$。

### 2. 增减性 Increasing and decreasing

$f'(x)>0$ → 函数递增（切线向上倾斜）；$f'(x)<0$ → 递减。

### 3. 驻点 Stationary points

$f'(x)=0$ 的点：切线水平。可能是局部最大值、局部最小值或水平拐点。

**一阶导数检验**：看 $f'$ 在该点左右的符号：$+\to-$ 是最大值，$-\to+$ 是最小值，符号不变是水平拐点。

**二阶导数检验**：$f''(a)<0$ 最大值（开口向下像 ∩），$f''(a)>0$ 最小值（像 ∪），$f''(a)=0$ 检验失败，改用一阶检验。

> **例**：$f(x)=x^3-3x^2-9x+5$。$f'=3x^2-6x-9=3(x-3)(x+1)=0\Rightarrow x=-1,3$。$f''=6x-6$：$f''(-1)=-12<0$，局部最大 $f(-1)=10$；$f''(3)=12>0$，局部最小 $f(3)=-22$。

### 4. 凹凸性与拐点 Concavity and inflection

$f''>0$ 上凹 concave up（∪，斜率在变大）；$f''<0$ 下凹 concave down（∩）。$f''$ 变号的点是拐点 point of inflection。上例中 $f''=0\Rightarrow x=1$，左右变号，拐点 $(1,-6)$。

### 5. 画函数草图的完整流程 Curve sketching

① 定义域；② 截距；③ 驻点及类型；④ 拐点；⑤ 两端行为与渐近线；⑥ 连起来。

### 6. 最优化 Optimisation（考试重点）

固定 5 步：
① 画图，设变量；② 写出要最大/最小化的量（目标函数）；③ 用约束条件消去多余变量，变成一元函数；④ 求导令其为 0；⑤ 验证是最大还是最小，并检查端点，**回答原问题（带单位）**。

> **例**：用 600 cm² 的纸板做一个无盖的正方形底盒子，体积最大是多少？
> 设底边 $x$，高 $h$。约束：$x^2+4xh=600\Rightarrow h=\frac{600-x^2}{4x}$。
> 体积 $V=x^2h=\frac{x(600-x^2)}{4}=150x-\frac{x^3}{4}$。
> $V'=150-\frac{3x^2}{4}=0\Rightarrow x^2=200\Rightarrow x=10\sqrt2\approx14.14$ cm。
> $V''=-\frac{3x}{2}<0$，最大。$h=\frac{600-200}{4\cdot14.14}\approx7.07$ cm，$V\approx1414$ cm³。

### 7. 运动学 Kinematics

位移 $s(t)$，速度 $v=\frac{ds}{dt}$，加速度 $a=\frac{dv}{dt}=\frac{d^2s}{dt^2}$。$v=0$ 时物体瞬间静止（可能掉头）；$v$ 与 $a$ 同号时加速，异号时减速。物理 P2 会直接用到。

### 8. 相关变化率 Related rates（若课程包含）

两个量都随时间变化，用链式法则连接：气球半径增大时体积 $V=\frac43\pi r^3$ 的变化率 $\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}$。

@master
- 第 1 天：切线/法线 15 题。
- 第 2 天：驻点与分类 15 题，两种检验都用一遍；在 Desmos 上对照图像。
- 第 3 天：完整草图 6 个（多项式 4 个、含 $e^x$ 或 $\frac1x$ 的 2 个）。
- 第 4–5 天：最优化 12 题（篱笆、盒子、罐头、利润、距离），严格写 5 步。
- 第 6 天：运动学 10 题 + 自测。
- 检验标准：任何最优化题，你能在 2 分钟内写出目标函数和约束。

@res
- Khan Academy · Calculus 1 (Applying derivatives to analyze functions; Applications) | https://www.khanacademy.org/math/calculus-1
- OpenStax Calculus Vol.1 · Ch.4 Applications of Derivatives | https://openstax.org/details/books/calculus-volume-1
- Paul's Online Notes · Applications of Derivatives / Optimization | https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx
- MIT OCW 18.01SC Unit 2 Applications of Differentiation | https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/

@quiz
? $y=x^2-4x+1$ 在 $x=3$ 处的切线 Tangent at $x=3$
- $y=2x-4$
+ $y=2x-8$
- $y=-2x+4$
- $y=2x+1$
= $y(3)=-2$，$y'=2x-4$，$y'(3)=2$：$y+2=2(x-3)$。
? $f(x)=x^3-12x$ 的驻点 Stationary points at
- $x=0$
+ $x=\pm2$
- $x=\pm\sqrt{12}$
- $x=4$
= $f'=3x^2-12=0\Rightarrow x=\pm2$。
? 上题中 $x=2$ 是 At $x=2$ it is a
+ 局部最小值 local minimum
- 局部最大值 local maximum
- 拐点 inflection point
- 无法判断
= $f''=6x$，$f''(2)=12>0$。
? $f(x)=x^4$ 在 $x=0$，$f''(0)=0$。它是
- 拐点
+ 最小值（需用一阶检验）
- 最大值
- 不是驻点
= $f'=4x^3$ 左负右正，所以是最小值。$f''=0$ 时二阶检验失效。
? $f(x)=x^3-6x^2$ 的拐点横坐标 Inflection at
- $x=0$
+ $x=2$
- $x=4$
- $x=6$
= $f''=6x-12=0\Rightarrow x=2$，两侧变号。
? 两个正数和为 20，乘积最大是 Max product of two positives summing to 20
- $96$
+ $100$
- $91$
- $400$
= $P=x(20-x)$，$P'=20-2x=0\Rightarrow x=10$，$P=100$。
? $s(t)=t^3-9t^2+24t$，物体何时瞬间静止？ When is it at rest?
- $t=3$
+ $t=2$ 和 $t=4$
- $t=0$
- $t=6$
= $v=3t^2-18t+24=3(t-2)(t-4)=0$。
? 在区间上 $f'(x)<0$ 且 $f''(x)>0$，图像是
- 递增、上凹
+ 递减、上凹（越降越慢）
- 递减、下凹
- 递增、下凹
= 斜率为负但在变大（趋向 0），像 $y=e^{-x}$。

@deep
### 最优化总做不对？/ Optimisation keeps failing?

99% 的困难在第 ② ③ 步——把文字变成函数。练习方法：先不要求导，只写出“目标函数 + 约束 + 化成一元函数”，做 10 道题只写到这里。熟练以后再求导。另外：**一定要画图**并标出变量。

~ Practise only the setting-up step on 10 problems before solving any.

### 驻点分类口诀

$f''$ 是“笑脸 ∪”就是最小值（正），“哭脸 ∩”就是最大值（负）。

### 加练 Extra practice

P: $y=e^{2x}$ 在 $x=0$ 的切线 || $y=2x+1$
P: 求并分类 $y=2x^3+3x^2-12x$ 的驻点 || $x=1$ 最小 $(1,-7)$；$x=-2$ 最大 $(-2,20)$
P: 圆柱罐头体积 $V=\pi r^2h=500$，表面积 $S=2\pi r^2+2\pi rh$ 最小时 $r$ || $S=2\pi r^2+\frac{1000}{r}$，$S'=0\Rightarrow r=\sqrt[3]{\frac{250}{\pi}}\approx4.30$
P: 抛出的球 $h(t)=20t-5t^2$，最高点 || $t=2$，$h=20$ m
P: 正方形边长以 2 cm/s 增大，边长 5 cm 时面积变化率 || $\frac{dA}{dt}=2x\frac{dx}{dt}=20$ cm²/s
`);

U({id:'m9',c:'math',wk:13,zh:'积分',en:'Integration',time:'约 12 小时 / ~12 h'},String.raw`
@why
积分是导数的逆运算，也是“累加无数个小量”的工具。物理中由速度求位移、由力求功、由加速度求速度，都是积分。微积分基本定理把“求面积”和“求导”这两个看似无关的问题连在一起——这是数学史上最重要的发现之一。

~ Integration reverses differentiation and adds up infinitely many small pieces: displacement from velocity, work from force.

@goals
- 理解原函数与不定积分，记得 $+C$ Antiderivatives and $+C$
- 记住标准积分 Standard integrals
- 用代换法（反链式法则）积分 Integration by substitution
- 计算定积分，理解微积分基本定理 Definite integrals and the FTC
- 用积分求曲线下面积（含 $x$ 轴下方的情况）Area under curves

@lesson
### 1. 原函数 Antiderivatives

如果 $F'(x)=f(x)$，则 $F$ 是 $f$ 的原函数。$x^3$、$x^3+5$、$x^3-2$ 的导数都是 $3x^2$，所以
$$\int 3x^2\,dx=x^3+C$$
$C$ 是任意常数（因为常数的导数是 0）。**不写 $+C$ 会扣分。**

### 2. 标准积分 Standard integrals

$$\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\ (n\neq-1),\qquad\int\frac1x\,dx=\ln|x|+C$$
$$\int e^{kx}\,dx=\frac1ke^{kx}+C,\quad\int\sin kx\,dx=-\frac1k\cos kx+C,\quad\int\cos kx\,dx=\frac1k\sin kx+C$$
$$\int\sec^2x\,dx=\tan x+C$$

每一条都可以用“求导验证”：对答案求导，得回被积函数就对了。这是你永远可以用的自查方法。

> **例**：$\int\left(4x^3-\frac{2}{x^2}+\sqrt x\right)dx=\int(4x^3-2x^{-2}+x^{1/2})dx=x^4+2x^{-1}+\frac23x^{3/2}+C$。

### 3. 代换法 Substitution（反链式法则）

当被积函数是“某函数 × 它里层的导数”时，令 $u=$ 里层。

> **例 1**：$\int2x(x^2+1)^5dx$。令 $u=x^2+1$，$du=2x\,dx$：$\int u^5du=\frac{u^6}{6}+C=\frac{(x^2+1)^6}{6}+C$。
> **例 2**：$\int x e^{x^2}dx$。$u=x^2$，$du=2x\,dx$，$x\,dx=\frac12du$：$\frac12\int e^udu=\frac12e^{x^2}+C$。
> **例 3**：$\int\frac{\cos x}{\sin x}dx$。$u=\sin x$：$\int\frac{du}{u}=\ln|\sin x|+C$。

### 4. 定积分与微积分基本定理 Definite integrals and the FTC

定积分 $\int_a^bf(x)\,dx$ 的定义：把 $[a,b]$ 切成很多宽 $\Delta x$ 的小条，求 $\sum f(x_i)\Delta x$（黎曼和 Riemann sum），条数 $\to\infty$ 时的极限。几何意义：曲线与 $x$ 轴之间的**带符号面积**（$x$ 轴上方为正，下方为负）。

**微积分基本定理 FTC**：若 $F'=f$，则
$$\int_a^bf(x)\,dx=F(b)-F(a)=\Big[F(x)\Big]_a^b$$

为什么成立？想象 $f$ 是速度，$F$ 是位置。把每一小段时间的“速度 × 时间”加起来就是总位移，而总位移就是“终点位置 − 起点位置”。

> **例**：$\int_1^3(2x+1)dx=\Big[x^2+x\Big]_1^3=(9+3)-(1+1)=10$。

### 5. 面积 Area

曲线在 $x$ 轴下方时积分为负。求“面积”（总是正的）时，要先找出与 $x$ 轴的交点，分段积分，取绝对值再相加。

> **例**：$y=x^2-4$ 与 $x$ 轴在 $[0,3]$ 围成的面积。交点 $x=2$。
> $\int_0^2(x^2-4)dx=\left[\frac{x^3}3-4x\right]_0^2=\frac83-8=-\frac{16}3$ → 面积 $\frac{16}3$。
> $\int_2^3(x^2-4)dx=(9-12)-(\frac83-8)=\frac73$。
> 总面积 $\frac{16}3+\frac73=\frac{23}3$。（直接算 $\int_0^3$ 会得到 $-3$，是错的。）

@master
- 第 1 天：3Blue1Brown《微积分的本质》第 8 集（积分与导数互逆）；把标准导数表“倒过来”写成积分表。
- 第 2 天：不定积分 30 题，每题对答案求导验证。
- 第 3 天：代换法 20 题，先练“识别 $u$”。
- 第 4 天：定积分 20 题；画图标出正负面积。
- 第 5 天：面积题 10 题（必须先画草图找交点）；自测。
- 检验标准：能解释为什么 $\int_a^bf=F(b)-F(a)$，并且代换法题正确率 ≥ 85%。

@res
- 3Blue1Brown · Essence of Calculus Ch.8 (Integration and the fundamental theorem) | https://www.3blue1brown.com/topics/calculus
- Khan Academy · Calculus 1 (Integrals) | https://www.khanacademy.org/math/calculus-1
- OpenStax Calculus Vol.1 · Ch.5 Integration | https://openstax.org/details/books/calculus-volume-1
- Paul's Online Notes · Integrals | https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx

@quiz
? $\int(6x^2-4x+3)\,dx=$
- $12x-4+C$
+ $2x^3-2x^2+3x+C$
- $2x^3-4x^2+3x+C$
- $6x^3-4x^2+3x+C$
= 每项 $\frac{x^{n+1}}{n+1}$：$\frac{6x^3}3=2x^3$，$\frac{4x^2}{2}=2x^2$。
? $\int\frac{1}{x^3}\,dx=$
- $\ln|x^3|+C$
+ $-\frac{1}{2x^2}+C$
- $\frac{1}{2x^2}+C$
- $-\frac{3}{x^4}+C$
= $\int x^{-3}dx=\frac{x^{-2}}{-2}$。
? $\int e^{3x}\,dx=$
- $3e^{3x}+C$
+ $\frac13e^{3x}+C$
- $e^{3x}+C$
- $\frac{e^{3x+1}}{3x+1}+C$
= 求导验证：$\frac13\cdot3e^{3x}=e^{3x}$ ✓
? $\int\cos(2x)\,dx=$
- $2\sin2x+C$
+ $\frac12\sin2x+C$
- $-\frac12\sin2x+C$
- $\sin2x+C$
= 反链式法则：除以里层系数 2。
? $\int_0^2(3x^2+1)\,dx=$
- $12$
+ $10$
- $8$
- $13$
= $[x^3+x]_0^2=8+2=10$。
? $\int 2x\cos(x^2)\,dx=$
+ $\sin(x^2)+C$
- $x^2\sin(x^2)+C$
- $-\sin(x^2)+C$
- $2\sin(x^2)+C$
= $u=x^2$，$du=2x\,dx$：$\int\cos u\,du$。
? $\int_0^{\pi}\sin x\,dx=$
- $0$
+ $2$
- $-2$
- $1$
= $[-\cos x]_0^\pi=-(-1)-(-1)=2$。
? $y=x^2-1$ 与 $x$ 轴在 $[0,1]$ 之间的**面积**
- $-\frac23$
+ $\frac23$
- $\frac13$
- $0$
= 积分为 $\left[\frac{x^3}{3}-x\right]_0^1=-\frac23$，在 $x$ 轴下方，面积取正 $\frac23$。

@deep
### 积分 = 累加 / Integration means adding up

想象一辆车的速度表。每 1 秒记一次速度，乘以 1 秒得到这 1 秒走的距离，全部加起来就是总路程。间隔越短，结果越准；间隔趋于 0 时，这个和就是定积分。画一个速度–时间图，这个和就是图下的面积——这就是 F3 里“面积 = 位移”的升级版。

~ Sum (rate × small time) over all times; in the limit this is the definite integral — area under the graph.

### 代换法识别口诀

找“一个函数套着另一个函数，**而且外面乘着里层的导数（差一个常数也行）**”。$\int x^2(x^3+1)^4dx$：里层 $x^3+1$ 的导数 $3x^2$，外面有 $x^2$，差常数 3 → 可以代换，答案 $\frac{(x^3+1)^5}{15}+C$。

### 加练 Extra practice

P: $\int\left(\sqrt x+\frac{1}{\sqrt x}\right)dx$ || $\frac23x^{3/2}+2x^{1/2}+C$
P: $\int\frac{3}{x}dx$ || $3\ln|x|+C$
P: $\int_0^1e^{2x}dx$ || $\frac12(e^2-1)\approx3.19$
P: $\int\frac{2x}{x^2+5}dx$ || $\ln(x^2+5)+C$
P: $\int\sin^2x\,dx$（提示：M5 降幂公式）|| $\frac{x}{2}-\frac{\sin2x}{4}+C$
P: $y=x^3$ 与 $x$ 轴在 $[-1,1]$ 之间的面积 || $\frac14+\frac14=\frac12$（积分本身为 0）
`);

U({id:'m10',c:'math',wk:14,zh:'积分的应用与简单微分方程',en:'Applications of integration and simple differential equations',time:'约 10 小时 / ~10 h'},String.raw`
@why
这一单元把积分用到真实问题：两条曲线之间的面积、由加速度求速度和位移、平均值、以及描述“变化规律”的微分方程。物理中的“已知加速度和初始条件求运动”，热学中的冷却定律、放射性衰变，本质都是微分方程。

~ Integrals solve real problems: areas between curves, motion from acceleration, averages, and differential equations like decay and cooling.

@goals
- 两曲线之间的面积 Area between curves
- 由加速度求速度和位置（用初始条件求 $C$）Motion from acceleration
- 函数平均值 Average value
- 解 $\frac{dy}{dx}=f(x)$ 和 $\frac{dy}{dx}=ky$ 型微分方程 Simple differential equations
- （若课程包含）旋转体体积 Volumes of revolution

@lesson
### 1. 两曲线之间的面积 Area between curves

$$A=\int_a^b\big[\text{上方曲线}-\text{下方曲线}\big]\,dx$$
$a,b$ 通常是两曲线交点。为什么相减？每一窄条的高度是“上减下”。

> **例**：$y=x$ 与 $y=x^2$ 围成的面积。交点 $x^2=x\Rightarrow x=0,1$。在 $(0,1)$ 内 $x>x^2$：
> $A=\int_0^1(x-x^2)dx=\left[\frac{x^2}2-\frac{x^3}3\right]_0^1=\frac16$。

### 2. 运动学 Kinematics

$v(t)=\int a(t)\,dt$，$s(t)=\int v(t)\,dt$。积分常数由**初始条件**决定。

> **例**：$a=6t$ m/s²，$v(0)=2$ m/s，$s(0)=0$。
> $v=3t^2+C$，$v(0)=2\Rightarrow C=2$，$v=3t^2+2$。
> $s=t^3+2t+D$，$s(0)=0\Rightarrow D=0$，$s=t^3+2t$。

**推导恒定加速度公式**：$a$ 为常数，$v=at+u$（$u$ 为初速度），$s=ut+\frac12at^2$。这正是物理 P2 的公式——它们是积分的结果，不需要死记。

**位移 vs 路程**：$\int_a^b v\,dt$ 是位移（可正可负）；路程 distance 是 $\int_a^b|v|\,dt$，要在 $v=0$ 处分段。

### 3. 平均值 Average value

$$\bar f=\frac{1}{b-a}\int_a^bf(x)\,dx$$
把曲线下面积“摊平”成同宽的矩形，高度就是平均值。平均速度 = 总位移 / 时间，就是这个公式。

### 4. 微分方程 Differential equations

含有导数的方程。“解”是一个函数。

**类型 1**：$\frac{dy}{dx}=f(x)$，直接积分。$\frac{dy}{dx}=2x$，$y(0)=3$ → $y=x^2+3$。

**类型 2：指数增长/衰减** $\frac{dy}{dt}=ky$：变化率与当前量成正比。解为
$$y=y_0e^{kt}$$
推导（分离变量 separation of variables）：$\frac{dy}{y}=k\,dt\Rightarrow\ln|y|=kt+C\Rightarrow y=y_0e^{kt}$。验证：$\frac{d}{dt}(y_0e^{kt})=ky_0e^{kt}=ky$ ✓。

**牛顿冷却定律**：$\frac{dT}{dt}=-k(T-T_{env})$，解为 $T=T_{env}+(T_0-T_{env})e^{-kt}$。

> **例**：一杯 90 °C 的茶放在 20 °C 房间，5 分钟后 60 °C。$60=20+70e^{-5k}\Rightarrow e^{-5k}=\frac47\Rightarrow k=\frac{\ln(7/4)}{5}\approx0.112$/min。

### 5. 旋转体体积（若课程包含）Volumes of revolution

绕 $x$ 轴旋转：$V=\pi\int_a^by^2\,dx$。每个薄片是半径为 $y$ 的圆盘，面积 $\pi y^2$。

> **例**：$y=\sqrt x$，$0\le x\le4$ 绕 $x$ 轴：$V=\pi\int_0^4x\,dx=8\pi$。

@master
- 第 1 天：两曲线面积 12 题（先画图、找交点、判断上下）。
- 第 2 天：运动学积分 12 题；自己从 $a$ 为常数推出 $v=u+at$ 和 $s=ut+\frac12at^2$。
- 第 3 天：平均值 6 题 + 位移与路程 6 题。
- 第 4 天：微分方程 15 题（直接积分型、指数型、冷却定律）。
- 第 5 天：（若大纲包含）旋转体体积 6 题；自测。
- 检验标准：给出加速度函数和两个初始条件，能独立求出位置函数。

@res
- Khan Academy · Calculus 2 / AP Calculus AB (Applications of integration; Differential equations) | https://www.khanacademy.org/math/ap-calculus-ab
- OpenStax Calculus Vol.1 · Ch.6 Applications of Integration | https://openstax.org/details/books/calculus-volume-1
- OpenStax Calculus Vol.2 · Ch.4 Introduction to Differential Equations | https://openstax.org/details/books/calculus-volume-2
- Paul's Online Notes · Applications of Integrals | https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx

@quiz
? $y=4-x^2$ 与 $y=0$ 围成的面积 Area
- $\frac{16}{3}$
+ $\frac{32}{3}$
- $8$
- $16$
= 交点 $\pm2$：$\int_{-2}^2(4-x^2)dx=\left[4x-\frac{x^3}3\right]_{-2}^2=\frac{16}3-(-\frac{16}3)=\frac{32}3$。
? $y=x^2$ 与 $y=2x$ 围成的面积
- $\frac{8}{3}$
+ $\frac43$
- $4$
- $\frac23$
= 交点 $0,2$；在其间 $2x>x^2$：$\int_0^2(2x-x^2)dx=4-\frac83=\frac43$。
? $a(t)=4$ m/s²，$v(0)=3$ m/s，则 $v(5)=$
- $20$ m/s
+ $23$ m/s
- $12$ m/s
- $53$ m/s
= $v=4t+3$。
? $v(t)=3t^2$，$s(0)=5$，则 $s(t)=$
- $6t+5$
+ $t^3+5$
- $t^3$
- $3t^3+5$
= 积分 $t^3+C$，$C=5$。
? $f(x)=x^2$ 在 $[0,3]$ 上的平均值 Average value
- $9$
+ $3$
- $4.5$
- $1$
= $\frac13\int_0^3x^2dx=\frac13\cdot9=3$。
? $\frac{dy}{dt}=-0.2y$，$y(0)=50$ 的解
- $y=50-0.2t$
+ $y=50e^{-0.2t}$
- $y=50e^{0.2t}$
- $y=-0.2e^{50t}$
= 指数衰减 $y_0e^{kt}$，$k=-0.2$。
? $v(t)=t-2$（m/s），$0\le t\le4$ 的**路程** Distance travelled
- $0$ m
+ $4$ m
- $2$ m
- $8$ m
= 位移 $\int_0^4(t-2)dt=0$，但 $t=2$ 时掉头：$|\int_0^2|=2$，$\int_2^4=2$，路程 4 m。
? $y=x$，$0\le x\le3$ 绕 $x$ 轴旋转的体积
- $3\pi$
+ $9\pi$
- $27\pi$
- $\frac{9\pi}{2}$
= $\pi\int_0^3x^2dx=\pi\cdot9$（一个圆锥：$\frac13\pi r^2h=\frac13\pi\cdot9\cdot3=9\pi$ ✓）。

@deep
### 两曲线面积：先画图！/ Always sketch

不画图最常见的错误是“上下颠倒”（得到负数）或漏掉交点。在区间内任取一个点代入两个函数，谁大谁在上。

### 初始条件为什么必要

积分得到的是“一族”函数（差一个常数）。同样的加速度，从不同的速度出发，运动完全不同。初始条件就是“从哪里开始”，它把一族函数确定为一个。

~ Integration gives a family of solutions; the initial condition picks the one that matches reality.

### 加练 Extra practice

P: $y=\sqrt x$ 与 $y=x$ 围成的面积 || $\int_0^1(\sqrt x-x)dx=\frac23-\frac12=\frac16$
P: $a=-10$，$v(0)=20$，$s(0)=0$，最高点 || $v=20-10t=0\Rightarrow t=2$，$s=40-20=20$ m
P: $\frac{dy}{dx}=3x^2-1$，$y(1)=2$ || $y=x^3-x+2$
P: 细菌每 3 小时翻倍，求 $k$ || $2=e^{3k}$，$k=\frac{\ln2}{3}\approx0.231$/h
P: $\sin x$ 在 $[0,\pi]$ 的平均值 || $\frac2\pi\approx0.637$
`);
