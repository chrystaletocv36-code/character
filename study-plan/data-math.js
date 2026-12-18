U({id:'m1',c:'math',wk:4,zh:'函数与图像',en:'Functions and their graphs',time:'约 10 小时 / ~10 h'},String.raw`
@why
“函数”是整门数学 B 的语言：多项式、指数、对数、三角都是函数，导数和积分是对函数的操作。物理里的每个公式也是函数，例如位置是时间的函数 $x(t)$。如果函数的概念模糊，后面每章都会吃力。

~ Functions are the language of the whole course; derivatives and integrals act on functions, and every physics formula is one.

@goals
- 理解函数定义、函数记号 $f(x)$ Understand definition and notation
- 求定义域与值域 Find domain and range
- 复合函数与反函数 Composite and inverse functions
- 用平移、伸缩、翻折画图 Transform graphs
- 认识基本函数的图像：$x^2,x^3,\sqrt x,\frac1x,|x|$ Know the basic graphs

@lesson
### 1. 什么是函数 What is a function

函数是一个“规则”：每输入一个 $x$，**恰好**输出一个 $y$。记作 $y=f(x)$。$f(3)$ 的意思是“把 3 放进规则里”。为什么强调“恰好一个”？因为如果一个输入对应两个输出，结果就不确定，没法做计算。图像上用**竖线检验 vertical line test**：任意竖线与图像最多交于一点。圆 $x^2+y^2=1$ 不是函数。

> **例**：$f(x)=2x^2-1$，$f(-3)=2(9)-1=17$，$f(a+1)=2(a+1)^2-1=2a^2+4a+1$。

~ A function gives exactly one output for each input. Vertical line test.

### 2. 定义域与值域 Domain and range

定义域 = 允许输入的所有 $x$；值域 = 所有可能的输出。找定义域只看三件事：**分母不能为 0；偶次根号下不能为负；对数里必须为正**（M3 学）。

> **例**：$f(x)=\frac{1}{x-2}$：$x\neq2$。$g(x)=\sqrt{4-x}$：$x\le4$，值域 $y\ge0$。

区间记号 interval notation：$[a,b]$ 包含端点，$(a,b)$ 不包含。$x\le4$ 记为 $(-\infty,4]$。

### 3. 复合函数 Composite functions

$f(g(x))$，也写作 $(f\circ g)(x)$：**先做 $g$，再做 $f$**。$f(x)=x^2$，$g(x)=x+3$：$f(g(x))=(x+3)^2$，而 $g(f(x))=x^2+3$。顺序不同结果不同。复合函数在求导时（链式法则 M7）是核心。

### 4. 反函数 Inverse functions

反函数 $f^{-1}$ 把输出变回输入：$f^{-1}(f(x))=x$。求法：写 $y=f(x)$，交换 $x,y$，再解出 $y$。图像关于直线 $y=x$ 对称。只有**一一对应**（水平线检验 horizontal line test）的函数才有反函数；$x^2$ 要限制定义域 $x\ge0$ 才有反函数 $\sqrt x$。

> **例**：$f(x)=\frac{2x-1}{3}$。$x=\frac{2y-1}{3}\Rightarrow 3x=2y-1\Rightarrow y=\frac{3x+1}{2}$，所以 $f^{-1}(x)=\frac{3x+1}{2}$。

!! 注意：$f^{-1}(x)$ 不是 $\frac{1}{f(x)}$！$f^{-1}$ means inverse, not reciprocal.

### 5. 图像变换 Transformations

以 $y=f(x)$ 为基础：
- $y=f(x)+k$：上移 $k$ shift up
- $y=f(x-h)$：**右**移 $h$（括号里减号反而向右）shift right
- $y=af(x)$：竖直伸缩 $a$ 倍 vertical stretch
- $y=f(bx)$：水平压缩为 $\frac1b$ horizontal compression
- $y=-f(x)$：关于 $x$ 轴翻折；$y=f(-x)$：关于 $y$ 轴翻折

为什么 $f(x-h)$ 向右？原来在 $x=0$ 发生的事，现在需要 $x-h=0$，即 $x=h$ 才发生——推迟到了右边。

> **例**：$y=(x-2)^2+1$ 是 $y=x^2$ 右移 2、上移 1，顶点 $(2,1)$。

### 6. 基本图像 Basic graphs

必须能随手画出：直线、$y=x^2$（抛物线）、$y=x^3$、$y=\sqrt{x}$、$y=\frac{1}{x}$（双曲线，渐近线是两条坐标轴）、$y=|x|$（V 形）。奇函数 $f(-x)=-f(x)$ 关于原点对称（如 $x^3$）；偶函数 $f(-x)=f(x)$ 关于 $y$ 轴对称（如 $x^2$）。

@master
- 第 1 天：读第 1–2 节；30 道求函数值与定义域题。
- 第 2 天：复合与反函数 20 题，每个反函数都用 $f(f^{-1}(x))=x$ 验证。
- 第 3 天：在 Desmos 里输入 $y=a(x-h)^2+k$，拖动滑块，写下每个参数的作用（中英各一句）。
- 第 4 天：不用计算器画 12 个变换后的图，再用 Desmos 对照。
- 第 5 天：OpenStax Precalculus 1.1–1.7 选做课后题；自测。
- 检验标准：给出任何 $y=af(b(x-h))+k$，能 1 分钟内说出图像怎么来的。

@res
- Khan Academy · Algebra 2 (Functions; Transformations) | https://www.khanacademy.org/math/algebra2
- OpenStax Precalculus 2e · Ch.1 Functions | https://openstax.org/details/books/precalculus-2e
- Paul's Online Notes · Functions / Transformations | https://tutorial.math.lamar.edu/Classes/Alg/Alg.aspx
- Desmos | https://www.desmos.com/calculator

@quiz
? $f(x)=x^2-3x$，$f(-2)=$
- $-2$
+ $10$
- $-10$
- $2$
= $(-2)^2-3(-2)=4+6=10$。Use brackets when substituting negatives.
? $f(x)=\frac{\sqrt{x+1}}{x-3}$ 的定义域 Domain
- $x\ge-1$
+ $x\ge-1$ 且 $x\neq3$
- $x>-1$ 且 $x\neq3$
- $x\neq3$
= 根号内 $x+1\ge0$；分母 $x-3\neq0$。Both conditions.
? $f(x)=2x+1$，$g(x)=x^2$，则 $f(g(3))=$
- $49$
+ $19$
- $14$
- $7$
= 先 $g(3)=9$，再 $f(9)=19$。Inner function first.
? $f(x)=\frac{x+4}{5}$ 的反函数 Inverse
- $\frac{5}{x+4}$
+ $5x-4$
- $5x+4$
- $\frac{x-4}{5}$
= 交换 $x,y$：$x=\frac{y+4}{5}\Rightarrow y=5x-4$。
? $y=\sqrt{x}$ 变为 $y=\sqrt{x+3}-2$，图像如何移动？ How does the graph move?
- 右 3，下 2 right 3, down 2
+ 左 3，下 2 left 3, down 2
- 左 3，上 2 left 3, up 2
- 右 3，上 2 right 3, up 2
= $x+3$ 即 $x-(-3)$：左移 3；$-2$：下移 2。
? 下列哪个是奇函数？ Which is odd?
- $x^2+1$
+ $x^3-x$
- $|x|$
- $x^3+1$
= $f(-x)=-x^3+x=-(x^3-x)$。$x^3+1$ 的常数项破坏了奇性。
? $f(x)=(x-1)^2+4$ 的值域 Range
- $y\ge1$
+ $y\ge4$
- 全体实数 all reals
- $y\le4$
= 平方 $\ge0$，所以最小值 4（在 $x=1$）。
? 圆 $x^2+y^2=9$ 不是函数，原因是 The circle is not a function because
- 它没有定义域 no domain
+ 一个 $x$ 对应两个 $y$ some $x$ give two $y$
- 它不经过原点 not through origin
- 它是曲线 it is curved
= 如 $x=0$ 时 $y=\pm3$，未通过竖线检验。

@deep
### 把函数想成机器 / A function is a machine

画一个盒子：左边进 $x$，右边出 $f(x)$。$f(x)=2x^2-1$ 的机器内部：“平方 → 乘 2 → 减 1”。复合函数是两台机器串联；反函数是把机器倒着运行，每一步都换成相反操作，顺序也反过来：“加 1 → 除以 2 → 开方”。

~ Composite = machines in series; inverse = run the machine backwards.

### 变换规律的统一记法

括号**里面**的改变影响 $x$ 方向，而且“反着来”（$+3$ 向左，乘 2 压缩）；括号**外面**的改变影响 $y$ 方向，“正着来”。

### 加练 Extra practice

P: $g(x)=\frac{1}{x}$，求 $g(g(x))$ || $\frac{1}{1/x}=x$（$x\neq0$）
P: $f(x)=\sqrt{2x-6}$ 的定义域与值域 || $x\ge3$；$y\ge0$
P: $f(x)=x^3+2$ 的反函数 || $f^{-1}(x)=\sqrt[3]{x-2}$
P: 描述 $y=-2(x+1)^2+3$ 的图像 || $x^2$ 左移 1，竖直拉伸 2 倍并上下翻转，上移 3；顶点 $(-1,3)$，开口向下
P: 判断 $f(x)=x^4-x^2$ 的奇偶 || $f(-x)=f(x)$，偶函数
`);

U({id:'m2',c:'math',wk:5,zh:'二次函数、多项式与有理函数',en:'Quadratics, polynomials and rational functions',time:'约 10 小时 / ~10 h'},String.raw`
@why
抛射运动的轨迹是抛物线，能量与速度是平方关系，很多优化问题（M8）最后都是求二次函数的最值。多项式是微积分里最先被求导和积分的对象；有理函数的渐近线让你理解“趋近”的意思，为极限（M6）铺路。

~ Projectile paths are parabolas; optimisation reduces to quadratics; polynomials are the first things you differentiate; asymptotes prepare you for limits.

@goals
- 求抛物线的顶点、对称轴、截距并画图 Sketch parabolas
- 多项式除法、余数定理、因式定理 Polynomial division, remainder & factor theorems
- 画出因式分解后的多项式草图 Sketch factored polynomials
- 求有理函数的渐近线 Find asymptotes of rational functions

@lesson
### 1. 二次函数 Quadratic functions $y=ax^2+bx+c$

- $a>0$ 开口向上（有最小值），$a<0$ 开口向下（有最大值）。
- 对称轴 axis of symmetry：$x=-\frac{b}{2a}$，把它代回得顶点 vertex。
- $y$ 截距：$c$；$x$ 截距：解 $ax^2+bx+c=0$。

为什么对称轴是 $-\frac{b}{2a}$？两个根是 $\frac{-b\pm\sqrt\Delta}{2a}$，它们的中点正好是 $-\frac{b}{2a}$。

> **例**：$y=x^2-4x-5$。轴 $x=2$，顶点 $y=4-8-5=-9$，即 $(2,-9)$。根：$(x-5)(x+1)=0$，$x=5,-1$。$y$ 截距 $-5$。

> **应用例 Application**：用 40 m 篱笆围一个矩形，面积最大多少？设长 $x$，宽 $20-x$，$A=x(20-x)=-x^2+20x$，顶点 $x=10$，最大面积 $100$ m²。

### 2. 多项式 Polynomials

$P(x)=a_nx^n+\dots+a_1x+a_0$，最高次数 $n$ 叫**次数 degree**，$a_n$ 叫首项系数 leading coefficient。

**多项式长除法**与整数除法一样：$P(x)=D(x)Q(x)+R(x)$。

**余数定理 Remainder theorem**：$P(x)$ 除以 $(x-a)$ 的余数是 $P(a)$。原因：$P(x)=(x-a)Q(x)+R$，代入 $x=a$，第一项为 0。

**因式定理 Factor theorem**：若 $P(a)=0$，则 $(x-a)$ 是因式。用来分解三次多项式：先试 $\pm1,\pm2,\dots$（常数项的因数）。

> **例**：$P(x)=x^3-2x^2-5x+6$。$P(1)=1-2-5+6=0$，所以 $(x-1)$ 是因式。除得 $x^2-x-6=(x-3)(x+2)$。所以 $P(x)=(x-1)(x-3)(x+2)$。

### 3. 多项式草图 Sketching polynomials

步骤：① 分解得到根；② 看首项判断两端走向（$x^3$ 系数为正：左下右上；$x^4$ 系数为正：两端向上）；③ 单根穿过 $x$ 轴，二重根“碰一下弹回”，三重根“拐着穿过”；④ 标 $y$ 截距。

### 4. 有理函数 Rational functions $y=\frac{P(x)}{Q(x)}$

- **竖直渐近线** vertical asymptote：分母为 0（且分子不为 0）的 $x$。
- **水平渐近线** horizontal asymptote：看 $x\to\pm\infty$ 时的行为。分子分母同次：首项系数之比；分子次数低：$y=0$。

> **例**：$y=\frac{2x+1}{x-3}$：竖直渐近线 $x=3$，水平渐近线 $y=2$（因为 $x$ 很大时 $\approx\frac{2x}{x}$）。

另一种写法：$\frac{2x+1}{x-3}=2+\frac{7}{x-3}$，这是 $\frac1x$ 拉伸 7 倍、右移 3、上移 2——和 M1 的变换联系起来了。

@master
- 第 1 天：二次函数 20 题：顶点、截距、画图；3 道最值应用题。
- 第 2 天：多项式长除法 10 题（写竖式，和小学除法对照）。
- 第 3 天：因式定理分解三次式 10 题；草图 8 个。
- 第 4 天：有理函数渐近线 12 题，用 Desmos 检查。
- 第 5 天：自测 + OpenStax Precalculus 5.1–5.6 选题。
- 检验标准：给一个三次多项式，5 分钟内完成分解并画出草图。

@res
- Khan Academy · Algebra 2 (Polynomials, Rational functions) | https://www.khanacademy.org/math/algebra2
- OpenStax Precalculus 2e · Ch.5 Polynomial and Rational Functions | https://openstax.org/details/books/precalculus-2e
- Paul's Online Notes · Polynomial Functions | https://tutorial.math.lamar.edu/Classes/Alg/Alg.aspx
- Desmos | https://www.desmos.com/calculator

@quiz
? $y=2x^2+8x+3$ 的顶点 Vertex
- $(2,27)$
+ $(-2,-5)$
- $(-4,3)$
- $(-2,11)$
= 轴 $x=-\frac{8}{2\cdot2}=-2$，$y=8-16+3=-5$。
? $y=-x^2+6x$ 的最大值 Maximum value
- $6$
+ $9$
- $3$
- $36$
= 轴 $x=3$，$y=-9+18=9$；开口向下所以是最大值。
? $P(x)=x^3+2x^2-x+4$ 除以 $(x+2)$ 的余数 Remainder
- $0$
+ $6$
- $-2$
- $18$
= 余数 $=P(-2)=-8+8+2+4=6$。注意 $x+2=x-(-2)$。
? 下列哪个是 $x^3-7x+6$ 的因式？ Which is a factor?
+ $x-1$
- $x+1$
- $x-3$
- $x+2$
= $P(1)=1-7+6=0$。（另两个因式是 $x-2$ 和 $x+3$。）
? $y=(x-1)^2(x+2)$ 在 $x=1$ 处图像 At $x=1$ the graph
- 穿过 $x$ 轴 crosses the axis
+ 碰到 $x$ 轴后弹回 touches and turns back
- 有渐近线 has an asymptote
- 不经过 $x$ 轴 misses the axis
= 二重根 double root：图像与 $x$ 轴相切。
? $y=\frac{3x-1}{x+2}$ 的渐近线 Asymptotes
- $x=2,\;y=3$
+ $x=-2,\;y=3$
- $x=-2,\;y=-\frac12$
- $x=\frac13,\;y=3$
= 分母 0：$x=-2$；同次，系数比 $\frac31=3$。
? $y=\frac{x}{x^2+1}$ 的水平渐近线 Horizontal asymptote
+ $y=0$
- $y=1$
- 没有 none
- $x=0$
= 分子次数比分母低，$x\to\infty$ 时 $y\to0$。
? 首项为 $-2x^4$ 的多项式，两端走向 End behaviour of leading term $-2x^4$
- 左上，右下 up-left, down-right
+ 两端都向下 both ends down
- 两端都向上 both ends up
- 左下，右上 down-left, up-right
= 偶次 + 负系数：$x\to\pm\infty$ 时 $y\to-\infty$。

@deep
### 二次函数三种形式的转换 / Three forms of a quadratic

一般式 $ax^2+bx+c$（看截距 $c$）；顶点式 $a(x-h)^2+k$（看顶点，由配方得到）；因式式 $a(x-p)(x-q)$（看根）。同一个函数，问什么就换成哪种形式。把 $y=2x^2-12x+10$ 写成三种形式：顶点式 $2(x-3)^2-8$；因式式 $2(x-1)(x-5)$。

~ General form shows the intercept, vertex form shows the turning point, factored form shows the roots.

### 长除法手把手 / Long division step by step

$(x^3-2x^2-5x+6)\div(x-1)$：① $x^3\div x=x^2$，乘回 $x^3-x^2$，相减得 $-x^2-5x$；② $-x^2\div x=-x$，乘回 $-x^2+x$，相减得 $-6x+6$；③ $-6x\div x=-6$，乘回 $-6x+6$，余 0。商 $x^2-x-6$。

### 加练 Extra practice

P: $y=x^2+2x-8$ 的顶点、根、$y$ 截距 || 顶点 $(-1,-9)$，根 $2,-4$，截距 $-8$
P: 分解 $x^3-3x^2-4x+12$ || 分组：$x^2(x-3)-4(x-3)=(x-3)(x-2)(x+2)$
P: $2x^3+x^2-5x+2$ 除以 $x-1$ || 商 $2x^2+3x-2=(2x-1)(x+2)$，余 0
P: $y=\frac{x+1}{x^2-4}$ 的渐近线 || $x=\pm2$，$y=0$
P: 一个球的高度 $h=-5t^2+20t+1$，最高多少米、何时到达？ || $t=2$ s，$h=21$ m
`);

U({id:'m3',c:'math',wk:6,zh:'指数函数与对数',en:'Exponential and logarithmic functions',time:'约 10 小时 / ~10 h'},String.raw`
@why
放射性衰变、电容放电、冷却、人口增长、复利都是指数函数。对数是指数的反函数，用来“解出指数”。数字 $e$ 是微积分最自然的底数：$e^x$ 的导数是它本身（M7）。物理 1A 的热学、阻尼振动都会出现指数。

~ Growth, decay, cooling and damping are exponential. Logs undo exponentials. $e^x$ is its own derivative.

@goals
- 画出并理解指数函数 $a^x$ 与 $e^x$ Sketch exponentials
- 理解对数的定义 $\log_a x=y\iff a^y=x$ Define logarithms
- 熟练使用对数法则 Use log laws
- 解指数方程与对数方程 Solve exponential and log equations
- 建立增长/衰减模型（半衰期）Model growth and decay

@lesson
### 1. 指数函数 Exponential functions

$y=a^x$（$a>0,a\neq1$）。$a>1$ 增长，$0\lt a\lt 1$ 衰减。所有图像都过 $(0,1)$，以 $y=0$ 为水平渐近线，值域 $y>0$。

**指数增长的特点**：每过相同的时间，**乘以**相同的倍数（线性增长是**加上**相同的数）。这就是为什么指数增长最终远远超过任何多项式。

### 2. 数 $e$ The number $e$

$e\approx2.71828$。来源：复利问题。本金 1，年利率 100%，一年分 $n$ 次复利得 $\left(1+\frac1n\right)^n$，$n\to\infty$ 时趋于 $e$。$y=e^x$ 是唯一一个在每一点的斜率都等于自身函数值的指数函数，所以在微积分和物理中最常用。

### 3. 对数 Logarithms

$$\log_a x=y \iff a^y=x$$
对数回答的问题是：“$a$ 的几次方等于 $x$？” $\log_2 8=3$ 因为 $2^3=8$。$\log_{10}$ 写作 $\log$ 或 $\lg$；$\log_e$ 写作 $\ln$（自然对数）。定义域 $x>0$。$y=\ln x$ 是 $y=e^x$ 关于 $y=x$ 的镜像。

### 4. 对数法则 Log laws

$$\log(xy)=\log x+\log y,\quad \log\frac{x}{y}=\log x-\log y,\quad \log x^n=n\log x$$
$$\log_a a=1,\quad \log_a1=0,\quad a^{\log_a x}=x,\quad \log_a x=\frac{\ln x}{\ln a}\ (\text{换底 change of base})$$

这些法则来自指数法则：因为 $a^ma^n=a^{m+n}$，“乘法变成指数相加”，所以“对数把乘法变成加法”。

!! 常见错误：$\log(x+y)\neq\log x+\log y$；$\frac{\log x}{\log y}\neq\log\frac xy$；$(\ln x)^2\neq2\ln x$。

### 5. 解指数方程 Solving exponential equations

方法：两边取对数，把指数“拿下来”。

> **例**：$3^{x}=20\Rightarrow x\ln3=\ln20\Rightarrow x=\frac{\ln20}{\ln3}\approx2.727$。
> **例**：$5e^{2x}=40\Rightarrow e^{2x}=8\Rightarrow 2x=\ln8\Rightarrow x=\frac{\ln8}{2}\approx1.040$。
> **例**（二次型）：$e^{2x}-5e^x+6=0$，令 $u=e^x$：$u^2-5u+6=0$，$u=2$ 或 $3$，$x=\ln2$ 或 $\ln3$。

解对数方程时，最后一定要检查真数为正。

### 6. 增长与衰减模型 Growth and decay

$N(t)=N_0e^{kt}$：$k>0$ 增长，$k<0$ 衰减。半衰期 half-life $T_{1/2}$：$\frac12=e^{kT_{1/2}}\Rightarrow k=-\frac{\ln2}{T_{1/2}}$。

> **例**：碳-14 半衰期约 5730 年。剩下 25% 需要多久？25% 是两个半衰期：约 11 460 年。用公式：$0.25=e^{kt}$，$t=\frac{\ln0.25}{k}=\frac{\ln 0.25}{-\ln2/5730}=11460$。

@master
- 第 1 天：Desmos 中画 $2^x,(1/2)^x,e^x,\ln x$，写出共同点。
- 第 2 天：把 20 个指数式与对数式互相改写（$2^5=32\iff\log_232=5$）。
- 第 3 天：对数法则 25 题；每条法则自己从指数法则推一遍。
- 第 4 天：指数/对数方程 20 题（包括二次型）。
- 第 5 天：应用题 8 道（半衰期、复利、冷却）；自测。
- 检验标准：能解释“为什么对数把乘法变加法”，并 3 分钟内解一道半衰期题。

@res
- Khan Academy · Exponential & logarithmic functions | https://www.khanacademy.org/math/algebra2
- OpenStax Precalculus 2e · Ch.4 Exponential and Logarithmic Functions | https://openstax.org/details/books/precalculus-2e
- 3Blue1Brown · What's so special about Euler's number e? (Essence of Calculus Ch.5) | https://www.3blue1brown.com/topics/calculus
- Paul's Online Notes · Exponential and Logarithm Functions | https://tutorial.math.lamar.edu/Classes/Alg/Alg.aspx

@quiz
? $\log_3 81=$
- $27$
+ $4$
- $3$
- $\frac{1}{4}$
= $3^4=81$。
? 化简 Simplify: $\log 50+\log 2$
- $\log 52$
+ $2$
- $100$
- $\log 25$
= $\log(50\times2)=\log100=2$（以 10 为底）。
? $2\ln x-\ln y=$
- $\ln(2x-y)$
+ $\ln\frac{x^2}{y}$
- $\frac{\ln x^2}{\ln y}$
- $\ln\frac{2x}{y}$
= $2\ln x=\ln x^2$，再用除法法则。
? 解 Solve $4^{x}=10$
- $x=2.5$
+ $x=\frac{\ln10}{\ln4}\approx1.661$
- $x=\ln\frac{10}{4}$
- $x=\frac{10}{4}$
= 两边取 $\ln$：$x\ln4=\ln10$。
? 解 Solve $\ln(x-1)=2$
- $x=3$
+ $x=e^2+1$
- $x=e^2-1$
- $x=2e$
= $x-1=e^2$。检查 $x-1>0$ ✓。
? 解 Solve $e^{2x}-3e^x+2=0$
- $x=1$ 或 $2$
+ $x=0$ 或 $\ln2$
- $x=\ln2$ 只有
- 无解 no solution
= 令 $u=e^x$：$(u-1)(u-2)=0$，$e^x=1\Rightarrow x=0$；$e^x=2\Rightarrow x=\ln2$。
? 某物质半衰期 8 天，24 天后剩下原来的 Fraction left after 24 days
- $\frac13$
+ $\frac18$
- $\frac16$
- $\frac1{24}$
= 24 天 = 3 个半衰期：$(\frac12)^3=\frac18$。
? $y=\ln(x+2)$ 的定义域与渐近线 Domain & asymptote
- $x>0$，$x=0$
+ $x>-2$，$x=-2$
- $x>2$，$x=2$
- 全体实数，$y=0$
= 真数 $x+2>0$；$\ln x$ 左移 2，竖直渐近线随之移到 $x=-2$。

@deep
### 从头理解对数 / Logs from scratch

把对数当作“数有几个因子”：$\log_2 32$ 问“32 是几个 2 相乘？”——$2\times2\times2\times2\times2$，5 个，所以是 5。$\log_{10}1000=3$：3 个 10。于是 $\log(1000\times100)=5=3+2$：因子个数相加——这就是乘法法则的全部秘密。

~ A log counts how many factors of the base you need. Multiplying numbers adds the counts.

### 指数方程的固定流程 / A fixed routine

① 把指数项单独放到一边（$5e^{2x}=40\to e^{2x}=8$）；② 两边取 $\ln$；③ 解一次方程；④ 用计算器保留 3–4 位有效数字；⑤ 代回检查。

### 加练 Extra practice

P: 改写：$\log_5 x=3$ || $x=5^3=125$
P: 化简 $\log_2 24-\log_2 3$ || $\log_2 8=3$
P: 解 $3e^{x/2}=12$ || $e^{x/2}=4$，$x=2\ln4\approx2.773$
P: 解 $\log_2(x+3)+\log_2(x-3)=4$ || $x^2-9=16$，$x=5$（$-5$ 舍去）
P: 1000 元年利率 5% 连续复利 $A=1000e^{0.05t}$，多少年翻倍？ || $t=\frac{\ln2}{0.05}\approx13.9$ 年
`);

U({id:'m4',c:'math',wk:7,zh:'三角函数：弧度、单位圆与图像',en:'Trigonometric functions: radians, unit circle, graphs',time:'约 12 小时 / ~12 h'},String.raw`
@why
物理 1A 里，把一个力分解成水平和竖直分量、算斜面上的力、描述圆周运动和简谐振动，全部要用 $\sin$ 和 $\cos$。数学 B 中，三角函数的导数与积分是重点。弧度是微积分里唯一“正确”的角度单位：$\frac{d}{dx}\sin x=\cos x$ 只在弧度下成立。

~ Resolving forces, inclines, circular motion and oscillations all use sine and cosine. Calculus requires radians.

@goals
- 直角三角形中的 sin、cos、tan（SOH-CAH-TOA）Right-triangle trig
- 角度与弧度互换，弧长与扇形面积 Radians, arc length, sector area
- 用单位圆定义任意角的三角函数，记住特殊角 Unit circle and exact values
- 画 $y=A\sin(B(x-C))+D$，读出振幅与周期 Graphs, amplitude, period
- 正弦定理与余弦定理 Sine and cosine rules

@lesson
### 1. 直角三角形 Right triangles

$$\sin\theta=\frac{\text{对边 opposite}}{\text{斜边 hypotenuse}},\quad\cos\theta=\frac{\text{邻边 adjacent}}{\text{斜边}},\quad\tan\theta=\frac{\text{对边}}{\text{邻边}}=\frac{\sin\theta}{\cos\theta}$$

记忆：SOH-CAH-TOA。为什么这些比值只取决于角度？因为同一个角的直角三角形都**相似**，放大缩小比值不变。

> **物理预告**：一个大小 $F$、与水平成 $\theta$ 角的力，水平分量 $F\cos\theta$，竖直分量 $F\sin\theta$。

### 2. 弧度 Radians

1 弧度 = 弧长等于半径时对应的圆心角。整圈周长 $2\pi r$，所以 $360^\circ=2\pi$ rad，$180^\circ=\pi$。换算：度 × $\frac{\pi}{180}$ = 弧度。

弧长 arc length $l=r\theta$，扇形面积 sector area $A=\frac12r^2\theta$（$\theta$ 用弧度）。为什么弧度更自然？因为 $l=r\theta$ 没有多余常数；而用度数时是 $l=\frac{\pi r\theta}{180}$。

### 3. 单位圆 The unit circle

半径 1 的圆上，角 $\theta$（从 $x$ 正半轴逆时针量）对应的点是 $(\cos\theta,\sin\theta)$。这样任何角（钝角、负角、大于 $2\pi$ 的角）都有三角函数值。

**符号（ASTC）**：第一象限全正 All；第二象限 Sin 正；第三象限 Tan 正；第四象限 Cos 正。

**特殊角 exact values**（要背，但可以用两个三角形推出来：边长 $1,1,\sqrt2$ 的等腰直角三角形，和边长 $1,\sqrt3,2$ 的 30-60-90 三角形）：

<div class="scroll"><table><thead><tr><th>$\theta$</th><th>$0$</th><th>$\frac{\pi}{6}$</th><th>$\frac{\pi}{4}$</th><th>$\frac{\pi}{3}$</th><th>$\frac{\pi}{2}$</th></tr></thead><tbody><tr><td>$\sin$</td><td>$0$</td><td>$\frac12$</td><td>$\frac{\sqrt2}{2}$</td><td>$\frac{\sqrt3}{2}$</td><td>$1$</td></tr><tr><td>$\cos$</td><td>$1$</td><td>$\frac{\sqrt3}{2}$</td><td>$\frac{\sqrt2}{2}$</td><td>$\frac12$</td><td>$0$</td></tr><tr><td>$\tan$</td><td>$0$</td><td>$\frac{\sqrt3}{3}$</td><td>$1$</td><td>$\sqrt3$</td><td>无定义</td></tr></tbody></table></div>

**参考角 reference angle**：$\sin\frac{5\pi}{6}$：$\frac{5\pi}{6}$ 在第二象限，参考角 $\frac\pi6$，sin 为正，所以 $=\frac12$。$\cos\frac{4\pi}{3}$：第三象限，参考角 $\frac\pi3$，cos 为负，$=-\frac12$。

### 4. 图像 Graphs

$y=\sin x$、$y=\cos x$：周期 $2\pi$，值域 $[-1,1]$。$\cos x$ 是 $\sin x$ 左移 $\frac\pi2$。$y=\tan x$：周期 $\pi$，在 $x=\frac\pi2+k\pi$ 有竖直渐近线。

一般形式 $y=A\sin(B(x-C))+D$：振幅 amplitude $|A|$；周期 period $\frac{2\pi}{B}$；相位移 phase shift $C$（向右）；中线 $y=D$。这与物理中的简谐振动 $x(t)=A\cos(\omega t+\phi)$ 完全对应（P9）。

### 5. 正弦定理与余弦定理 Sine and cosine rules

任意三角形（不一定是直角）：
$$\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C},\qquad c^2=a^2+b^2-2ab\cos C$$
已知两角一边或两边及对角用正弦定理；已知两边夹角或三边用余弦定理。面积 $=\frac12ab\sin C$。余弦定理是勾股定理的推广（$C=90^\circ$ 时 $\cos C=0$）。物理中用于求两个矢量和的大小。

@master
- 第 1 天：直角三角形 20 题；自己画出两个特殊三角形并推出整张特殊角表。
- 第 2 天：角度弧度互换 20 个；弧长、扇形面积 10 题。
- 第 3 天：在纸上画单位圆，标出 16 个特殊角的坐标；不看表求 20 个特殊角函数值。
- 第 4 天：Desmos 中拖动 $A,B,C,D$ 观察 $y=A\sin(B(x-C))+D$；画 8 个图。
- 第 5 天：正弦/余弦定理 12 题；自测。
- 检验标准：任意给一个 $\frac{k\pi}{6}$ 或 $\frac{k\pi}{4}$ 的角，10 秒内说出 sin 和 cos 的精确值。

@res
- Khan Academy · Trigonometry | https://www.khanacademy.org/math/trigonometry
- OpenStax Precalculus 2e · Ch.7 The Unit Circle, Ch.8 Periodic Functions | https://openstax.org/details/books/precalculus-2e
- PhET “Trig Tour”（单位圆动画）| https://phet.colorado.edu/
- Paul's Online Notes · Trig Cheat Sheet | https://tutorial.math.lamar.edu/

@quiz
? 一个直角三角形斜边 10，角 $30^\circ$ 的对边是 Opposite side to $30^\circ$, hypotenuse 10
- $8.66$
+ $5$
- $10\sqrt3$
- $20$
= $10\sin30^\circ=10\times\frac12=5$。
? $135^\circ$ 等于多少弧度？
- $\frac{2\pi}{3}$
+ $\frac{3\pi}{4}$
- $\frac{5\pi}{6}$
- $\frac{3\pi}{2}$
= $135\times\frac{\pi}{180}=\frac{3\pi}{4}$。
? 半径 6 cm、圆心角 $\frac{\pi}{3}$ 的弧长 Arc length
- $18$ cm
+ $2\pi$ cm
- $6\pi$ cm
- $\frac{\pi}{18}$ cm
= $l=r\theta=6\times\frac{\pi}{3}=2\pi$。
? $\cos\frac{5\pi}{4}=$
- $\frac{\sqrt2}{2}$
+ $-\frac{\sqrt2}{2}$
- $-\frac12$
- $\frac{\sqrt3}{2}$
= 第三象限，参考角 $\frac\pi4$，cos 为负。
? $\sin\theta=-\frac12$ 且 $\theta$ 在第四象限，$\theta=$（$0\le\theta<2\pi$）
- $\frac{7\pi}{6}$
+ $\frac{11\pi}{6}$
- $\frac{5\pi}{3}$
- $-\frac{\pi}{6}$
= 参考角 $\frac\pi6$，第四象限：$2\pi-\frac\pi6=\frac{11\pi}6$。（$-\frac\pi6$ 不在给定区间内。）
? $y=3\sin(2x)-1$ 的振幅和周期 Amplitude & period
- $3,\;2\pi$
+ $3,\;\pi$
- $2,\;3\pi$
- $3,\;4\pi$
= 振幅 $|A|=3$，周期 $\frac{2\pi}{2}=\pi$。
? 三角形两边 5 和 8，夹角 $60^\circ$，第三边 Third side
- $\sqrt{89}$
+ $7$
- $\sqrt{129}$
- $13$
= $c^2=25+64-2(5)(8)(\frac12)=49$，$c=7$。
? 一个 20 N 的力与水平方向成 $30^\circ$，竖直分量 Vertical component
- $17.3$ N
+ $10$ N
- $20$ N
- $11.5$ N
= $F\sin30^\circ=10$ N。水平分量是 $F\cos30^\circ\approx17.3$ N。

@deep
### 记不住单位圆？用“手”和“两个三角形” / Can't remember the unit circle?

只需要记住两个三角形：① 等腰直角：两条直角边 1，斜边 $\sqrt2$，角 $45^\circ$；② 把边长 2 的等边三角形对半切：斜边 2，短边 1，长边 $\sqrt3$，角 $30^\circ$ 与 $60^\circ$。任何特殊角先找参考角，用三角形求大小，再用 ASTC 决定正负——三步，不用背整张表。

~ Two triangles + reference angle + ASTC sign rule gives every exact value.

### sin 和 cos 到底是什么？

想象一个人站在单位圆上逆时针走。$\cos\theta$ 是他的横坐标（离中线左右多远），$\sin\theta$ 是纵坐标（高多少）。走一圈回到原处，所以三角函数是周期函数。把他的高度随时间画出来，就是正弦曲线——这正是简谐振动的样子。

### 加练 Extra practice

P: 把 $\frac{7\pi}{6}$ 化成度 || $210^\circ$
P: $\tan\frac{2\pi}{3}$ || 第二象限，参考角 $\frac\pi3$，tan 负：$-\sqrt3$
P: $y=2\cos\left(\frac{x}{2}\right)+1$ 的周期、最大值、最小值 || 周期 $4\pi$，最大 3，最小 $-1$
P: 三角形 $A=40^\circ,B=75^\circ,a=10$，求 $b$ || $b=\frac{10\sin75^\circ}{\sin40^\circ}\approx15.0$
P: 斜面倾角 $25^\circ$，物体重力 $49$ N，沿斜面分量 || $49\sin25^\circ\approx20.7$ N
`);

U({id:'m5',c:'math',wk:8,zh:'三角恒等式与三角方程',en:'Trigonometric identities and equations',time:'约 10 小时 / ~10 h'},String.raw`
@why
恒等式让你把复杂的三角式变简单——求导和积分三角函数时（M7、M9）几乎必用，例如 $\sin^2x=\frac{1-\cos2x}{2}$ 是积分 $\sin^2x$ 的唯一入门方法。三角方程出现在物理里“何时到达某位置”的振动问题，以及数学考试的必考大题。

~ Identities simplify expressions for calculus; trig equations answer "when" questions in oscillation problems.

@goals
- 熟练使用勾股恒等式 $\sin^2x+\cos^2x=1$ 及变形 Pythagorean identities
- 和差角与二倍角公式 Compound and double angle formulas
- 证明简单的恒等式 Prove identities
- 在给定区间内解三角方程（找全所有解）Solve trig equations on an interval
- 把 $a\sin x+b\cos x$ 写成 $R\sin(x+\alpha)$ Auxiliary angle form

@lesson
### 1. 基本恒等式 Fundamental identities

在单位圆上，点 $(\cos\theta,\sin\theta)$ 到原点距离为 1，由勾股定理：
$$\sin^2\theta+\cos^2\theta=1$$
除以 $\cos^2\theta$ 得 $\tan^2\theta+1=\sec^2\theta$；除以 $\sin^2\theta$ 得 $1+\cot^2\theta=\csc^2\theta$。其中 $\sec=\frac1\cos$，$\csc=\frac1\sin$，$\cot=\frac1\tan$。

> **例**：$\sin\theta=\frac35$，$\theta$ 为钝角，求 $\cos\theta$：$\cos^2\theta=1-\frac9{25}=\frac{16}{25}$，钝角 cos 为负，$\cos\theta=-\frac45$。

### 2. 和差角公式 Compound angles

$$\sin(A\pm B)=\sin A\cos B\pm\cos A\sin B$$
$$\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B$$
$$\tan(A\pm B)=\frac{\tan A\pm\tan B}{1\mp\tan A\tan B}$$
注意 cos 的符号是“反”的。用途：求非特殊角的精确值，如 $\sin75^\circ=\sin(45^\circ+30^\circ)=\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}+\frac{\sqrt2}{2}\cdot\frac12=\frac{\sqrt6+\sqrt2}{4}$。

### 3. 二倍角公式 Double angles

令 $A=B$：
$$\sin2A=2\sin A\cos A$$
$$\cos2A=\cos^2A-\sin^2A=2\cos^2A-1=1-2\sin^2A$$
$$\tan2A=\frac{2\tan A}{1-\tan^2A}$$
变形（积分时必用）：$\cos^2A=\frac{1+\cos2A}{2}$，$\sin^2A=\frac{1-\cos2A}{2}$。

### 4. 证明恒等式 Proving identities

规则：从**较复杂**的一边开始，化简到另一边；不能把等式两边同时操作（那是在“假设结论成立”）。常用手段：切化弦（tan, sec 换成 sin, cos）、通分、用 $\sin^2+\cos^2=1$。

> **例**：证明 $\frac{1-\cos2x}{\sin2x}=\tan x$。左边 $=\frac{2\sin^2x}{2\sin x\cos x}=\frac{\sin x}{\cos x}=\tan x$ = 右边。∎

### 5. 解三角方程 Solving trig equations

关键：三角函数是周期的，所以**有多个解**。步骤：
① 把方程化成 $\sin(\ldots)=k$ 的形式；② 找参考角；③ 用 ASTC 找出所有象限的解；④ 加上周期，列出区间内全部解。

> **例**：$2\cos x+1=0$，$0\le x\le2\pi$。$\cos x=-\frac12$，参考角 $\frac\pi3$，cos 负在第二、三象限：$x=\pi-\frac\pi3=\frac{2\pi}3$，$x=\pi+\frac\pi3=\frac{4\pi}3$。

> **例（倍角）**：$\sin2x=\frac{\sqrt3}2$，$0\le x\le2\pi$。令 $u=2x$，$0\le u\le4\pi$：$u=\frac\pi3,\frac{2\pi}3,\frac{7\pi}3,\frac{8\pi}3$，所以 $x=\frac\pi6,\frac\pi3,\frac{7\pi}6,\frac{4\pi}3$。**区间也要乘 2**，否则会漏解。

> **例（二次型）**：$2\sin^2x-\sin x-1=0$：$(2\sin x+1)(\sin x-1)=0$。$\sin x=1\Rightarrow x=\frac\pi2$；$\sin x=-\frac12\Rightarrow x=\frac{7\pi}6,\frac{11\pi}6$。

### 6. 辅助角 $R\sin(x+\alpha)$

$a\sin x+b\cos x=R\sin(x+\alpha)$，$R=\sqrt{a^2+b^2}$，$\tan\alpha=\frac ba$（$a>0$ 时）。展开右边比较系数即可得到。用途：求最大值 $R$；把两个振动合成一个。

> **例**：$\sin x+\sqrt3\cos x=2\sin\left(x+\frac\pi3\right)$，最大值 2。

@master
- 第 1 天：从单位圆推出 $\sin^2+\cos^2=1$；做 15 道“已知一个求其他”题。
- 第 2 天：和差角、二倍角公式——自己写 3 遍，再做 20 道求精确值/化简题。
- 第 3 天：证明 12 道恒等式。卡住时：全部换成 sin 和 cos。
- 第 4 天：三角方程 20 题，每题画单位圆标出所有解；用 Desmos 画图看交点个数是否一致。
- 第 5 天：辅助角 6 题；自测。
- 检验标准：解方程时从不漏解（用图像交点个数检查）。

@res
- Khan Academy · Trigonometry (Trig identities, equations) | https://www.khanacademy.org/math/trigonometry
- OpenStax Precalculus 2e · Ch.9 Trigonometric Identities and Equations | https://openstax.org/details/books/precalculus-2e
- Paul's Online Notes · Trig Cheat Sheet（打印出来）| https://tutorial.math.lamar.edu/
- Desmos（检查解的个数）| https://www.desmos.com/calculator

@quiz
? $\cos\theta=\frac{5}{13}$，$\theta$ 在第四象限，$\sin\theta=$
- $\frac{12}{13}$
+ $-\frac{12}{13}$
- $-\frac{5}{12}$
- $\frac{8}{13}$
= $\sin^2\theta=1-\frac{25}{169}=\frac{144}{169}$；第四象限 sin 负。
? $\sin2x$ 等于
- $2\sin x$
+ $2\sin x\cos x$
- $\sin^2x-\cos^2x$
- $\sin x\cos 2x$
= 二倍角公式。$\sin2x\neq2\sin x$（试 $x=\frac\pi2$：左 0，右 2）。
? $\cos(A+B)=$
- $\cos A\cos B+\sin A\sin B$
+ $\cos A\cos B-\sin A\sin B$
- $\sin A\cos B+\cos A\sin B$
- $\cos A+\cos B$
= cos 的和角公式符号相反。
? $\sin^2x$ 可以写成
- $\frac{1+\cos2x}{2}$
+ $\frac{1-\cos2x}{2}$
- $2\sin x$
- $1+\cos^2x$
= 由 $\cos2x=1-2\sin^2x$ 解出。积分时常用。
? 在 $0\le x<2\pi$ 内，$\tan x=1$ 的解
- 只有 $\frac\pi4$
+ $\frac\pi4,\ \frac{5\pi}4$
- $\frac\pi4,\ \frac{3\pi}4$
- $\frac\pi4,\ \frac{7\pi}4$
= tan 正在第一、三象限；周期 $\pi$。
? $\cos2x=0$，$0\le x\le\pi$ 内解的个数 Number of solutions
- 1
+ 2
- 4
- 0
= $u=2x\in[0,2\pi]$，$\cos u=0\Rightarrow u=\frac\pi2,\frac{3\pi}2$，$x=\frac\pi4,\frac{3\pi}4$。
? $3\sin x+4\cos x$ 的最大值 Maximum
- $7$
+ $5$
- $4$
- $1$
= $R=\sqrt{9+16}=5$，$R\sin(x+\alpha)$ 最大为 $R$。
? $2\sin^2x=\sin x$，$0\le x\le\pi$ 的解
- $\frac\pi6$ 只有
+ $0,\ \frac\pi6,\ \frac{5\pi}6,\ \pi$
- $\frac\pi6,\ \frac{5\pi}6$
- $0,\ \frac\pi2,\ \pi$
= 不能除以 $\sin x$！$\sin x(2\sin x-1)=0$：$\sin x=0\Rightarrow0,\pi$；$\sin x=\frac12\Rightarrow\frac\pi6,\frac{5\pi}6$。

@deep
### 公式太多记不住？只记一条 / Only memorise one

只要记住 $\sin(A+B)=\sin A\cos B+\cos A\sin B$ 和 $\cos(A+B)=\cos A\cos B-\sin A\sin B$：
- 用 $-B$ 代 $B$ 得差角公式；
- 令 $A=B$ 得二倍角公式；
- 再用 $\sin^2+\cos^2=1$ 得 $\cos2A$ 的另两种形式和降幂公式。
真正需要记的只有两行，其余 10 行都可以 30 秒推出。

~ Memorise the two sum formulas; derive everything else.

### 解方程为什么总漏解？

因为单位圆上有两个点的 sin（或 cos）相同。每次找到参考角后，问自己：“还有哪个象限符号相同？”然后加周期。最后用 Desmos 画 $y=$ 左边 和 $y=$ 右边，数交点——个数必须与你的答案一致。

### 加练 Extra practice

P: 精确值 $\cos15^\circ$ || $\cos(45^\circ-30^\circ)=\frac{\sqrt6+\sqrt2}{4}$
P: 证明 $(\sin x+\cos x)^2=1+\sin2x$ || 展开：$\sin^2+\cos^2+2\sin x\cos x=1+\sin2x$
P: 解 $2\sin x=\sqrt3$，$0\le x\le2\pi$ || $\frac\pi3,\frac{2\pi}3$
P: 解 $\cos2x=\cos x$，$0\le x<2\pi$ || $2\cos^2x-\cos x-1=0$，$\cos x=1$ 或 $-\frac12$：$x=0,\frac{2\pi}3,\frac{4\pi}3$
P: 把 $\sin x-\cos x$ 写成 $R\sin(x-\alpha)$ || $\sqrt2\sin\left(x-\frac\pi4\right)$
`);
