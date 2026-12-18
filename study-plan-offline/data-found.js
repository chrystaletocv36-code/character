window.UNITS=window.UNITS||[];
function U(m,t){window.UNITS.push(Object.assign(m,{raw:t}))}

window.METHOD=String.raw`
<h2>学习方法 / How you will learn</h2>

这份计划不是“读完就算学过”，而是**每一步都要求你证明自己会了**。下面 6 条方法都来自认知科学里被反复验证的研究，计划里每天的安排都是按它们设计的。

~ This plan is built on six techniques with strong research support. Every daily block in the plan uses them.

### 1. 提取练习（考自己）/ Retrieval practice

**是什么**：合上书，从脑子里把知识“拿出来”——做题、默写公式、讲给别人听。**为什么**：Roediger 与 Karpicke（2006）的实验发现，读一遍后再自测的学生，一周后的记忆明显好于把同样时间用来重读的学生。Dunlosky 等人（2013）对 10 种常见学习方法的综述中，“练习测试”被评为效用最高的方法之一。**怎么做**：每个单元最后的测验、每天开头 10 分钟的回忆，都是提取练习。

~ Testing yourself strengthens memory far more than rereading (Roediger & Karpicke, 2006; Dunlosky et al., 2013). The unit quizzes and the 10-minute daily recall are retrieval practice.

### 2. 间隔重复 / Spaced repetition

**是什么**：同一内容隔几天、再隔更久复习。**为什么**：Cepeda 等人（2006）对数百项研究的元分析表明，分散在多天的学习比集中一次的学习保持得更久。**怎么做**：测验得分 ≥ 80% 后，网站会在第 1、3、7、14、30 天把这个单元放进“总览 → 到期复习”，你只要重做测验。

~ Spreading practice over days beats cramming (Cepeda et al., 2006). After you pass a quiz, the site schedules re-tests at +1, +3, +7, +14 and +30 days.

### 3. 交错练习 / Interleaving

**是什么**：把不同类型的题混在一起做。**为什么**：考试时没人告诉你“这是第几章的题”，你必须自己判断用哪种方法；交错练习训练的就是这个判断。**怎么做**：数学和物理每天都学；复习周和期末模拟都是混合题。

~ Mixing problem types trains you to choose the method — exactly what exams demand.

### 4. 示例 → 渐退 / Worked examples, then fading

**是什么**：新手先完整看懂一道例题，再做一道“去掉几步”的同类题，最后独立做。**为什么**：认知负荷理论指出，新手直接硬做难题时，注意力被“找方法”耗光，学不到结构；先看示例效率更高。**怎么做**：每个讲解里都有“例题”，请先遮住解答自己试，再对照。

~ Beginners learn fastest from a complete worked example, then partial ones, then independent problems.

### 5. 费曼法 / The Feynman technique

**是什么**：假装给一个初中生讲这个概念，讲不下去的地方就是没懂的地方。**为什么**：解释迫使你把零散的记忆连成因果链。**怎么做**：每天最后 15 分钟，用中文讲一遍，再用英文讲一遍。英文很重要——你的考试、教材、老师都用英文。

~ Explain each idea in simple words, in Chinese and then English. Where you get stuck is where you need to study.

### 6. 错题本 / An error log

**是什么**：记录每道错题、错因（概念不懂 / 公式记错 / 计算粗心 / 读题错误）和正确思路。**为什么**：同类错误会反复出现，只有记录才能看到模式。**怎么做**：网站自动把测验错题收进“错题本”；你在纸上补充“错因”一栏。

~ Log each error with its cause: concept, formula, arithmetic slip or misreading. Patterns appear quickly.

### 怎么用这个网站 / How to use this site

- 第一步：在“总览”里选开始日期（建议下一个周一）。Set a start date on the Today page.
- 每天打开“总览”，从上往下做：深度教学 → 到期复习 → 需复习 → 本周新单元。Work top to bottom on the Today page.
- 每个单元页按顺序读：为什么 → 目标 → 讲解 → 怎么掌握 → 资源 → 自测。Read each unit page in order.
- 测验结果会自动给出下一步，并在路线图上给单元加颜色边框。The quiz tells you the next step and colours the roadmap.
- 遇到“需深度教学”，可以点按钮把错题复制给 Claude，获得一对一讲解。You can copy your mistakes to Claude for one-to-one help.

### 关于课程内容 / About the syllabus

本计划依据同类大学预科与一年级课程（OpenStax 教材、Khan Academy、MIT OpenCourseWare 等公开资源）的常见内容编写：Fundamentals of Mathematics B 通常包括函数、指数与对数、三角、微分与积分入门；Physics 1A 通常包括运动学、牛顿定律、能量、动量、转动、振动与波、热学。**请拿到学校的 course outline 后对照一次**：多出的主题告诉 Claude 补充，没有的主题可以略过。

~ Content follows the usual scope of these courses, built from free sources such as OpenStax, Khan Academy and MIT OCW. Compare it with your official course outline once you have it.

### 参考文献 / References

- Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning. Psychological Science, 17(3).
- Cepeda, N. J., et al. (2006). Distributed practice in verbal recall tasks. Psychological Bulletin, 132(3).
- Dunlosky, J., et al. (2013). Improving students' learning with effective learning techniques. Psychological Science in the Public Interest, 14(1).
`;

U({id:'f1',c:'found',wk:1,zh:'数与代数基础',en:'Numbers and algebra basics',time:'约 12 小时 / ~12 h'},String.raw`
@why
数学 B 和物理 1A 里几乎每一道题，最后都会落到“分数、负数、指数、展开括号、因式分解”这些操作上。很多同学觉得微积分难，其实是代数步骤频繁出错。把这些操作练到不用想，后面 19 周会轻松很多。

~ Almost every calculus or physics problem ends in algebra. Slips with fractions, signs and powers are the most common reason students lose marks. Make these automatic now.

@goals
- 正确处理负数、分数、运算顺序 Handle negatives, fractions and order of operations
- 熟练使用指数法则（包括负指数和分数指数）Use all index (exponent) laws
- 展开括号与因式分解（提公因式、十字相乘、平方差）Expand and factorise
- 化简代数分式 Simplify algebraic fractions
- 读懂英文数学术语 Read the English vocabulary

@lesson
### 1. 运算顺序 Order of operations

先括号，再指数，再乘除（从左到右），最后加减（从左到右）。英文记作 BIDMAS 或 PEMDAS。为什么要规定顺序？因为同一串符号必须只有一个意思，否则全世界的计算结果都不一样。

> **例 Example**：$2+3\times 4^2 = 2+3\times16 = 2+48 = 50$
> 不是 $(2+3)\times 4^2=80$，也不是 $(2+3\times4)^2=196$。

~ Brackets, Indices, Division/Multiplication (left to right), Addition/Subtraction (left to right).

### 2. 负数与减号 Negative numbers

最常见的错误：$-3^2$ 等于 $-9$，而 $(-3)^2=9$。因为指数先算，$-3^2$ 的意思是 $-(3^2)$。减去一个负数等于加上它：$5-(-2)=7$。括号前是负号时，括号里每一项都要变号：$-(x-4)=-x+4$。

~ Watch the sign: $-3^2=-9$ but $(-3)^2=9$. A minus in front of a bracket flips every sign inside.

### 3. 分数 Fractions

分数加减必须先通分：$\frac{1}{3}+\frac{1}{4}=\frac{4}{12}+\frac{3}{12}=\frac{7}{12}$。乘法分子乘分子、分母乘分母；除以一个分数等于乘它的倒数：$\frac{2}{3}\div\frac{4}{5}=\frac{2}{3}\times\frac{5}{4}=\frac{10}{12}=\frac{5}{6}$。为什么除法变乘倒数？因为“除以 $\frac45$”问的是“几个 $\frac45$ 凑成 $\frac23$”，乘倒数正好回答这个问题。

~ Add with a common denominator; divide by multiplying by the reciprocal.

### 4. 指数法则 Index laws

$$a^m a^n=a^{m+n},\quad \frac{a^m}{a^n}=a^{m-n},\quad (a^m)^n=a^{mn},\quad (ab)^n=a^nb^n$$
$$a^0=1,\quad a^{-n}=\frac{1}{a^n},\quad a^{1/n}=\sqrt[n]{a},\quad a^{m/n}=\left(\sqrt[n]{a}\right)^m$$

这些不是要死记的规则，而是可以“数出来”的：$a^3a^2=(aaa)(aa)=a^5$，所以指数相加。$a^0=1$ 是因为 $\frac{a^3}{a^3}=a^{3-3}=a^0$，而任何非零数除以自己都是 1。负指数和分数指数都是为了让这些法则继续成立而“定义”出来的。

> **例**：$8^{2/3}=(\sqrt[3]{8})^2=2^2=4$；$\;\frac{x^5y^{-2}}{x^2y}=x^{3}y^{-3}=\frac{x^3}{y^3}$

~ Index laws come from counting factors. Zero, negative and fractional powers are defined so the laws keep working.

### 5. 展开 Expanding

分配律：$a(b+c)=ab+ac$。两个括号相乘，每一项乘每一项：$(x+3)(x-5)=x^2-5x+3x-15=x^2-2x-15$。三个必须记住的公式：
$$(a+b)^2=a^2+2ab+b^2,\quad (a-b)^2=a^2-2ab+b^2,\quad (a+b)(a-b)=a^2-b^2$$
最常见的错误是写 $(a+b)^2=a^2+b^2$——用 $a=b=1$ 检验：左边 4，右边 2，明显不对。

~ Multiply every term by every term. $(a+b)^2\neq a^2+b^2$: test with numbers whenever unsure.

### 6. 因式分解 Factorising

因式分解是展开的逆过程，用来解方程和化简分式。顺序：① 先提公因式 $6x^2+9x=3x(2x+3)$；② 平方差 $x^2-9=(x-3)(x+3)$；③ 二次三项式 $x^2+bx+c$：找两个数，乘积为 $c$、和为 $b$。$x^2-2x-15$：乘积 $-15$、和 $-2$ 的两个数是 $-5$ 和 $3$，所以 $=(x-5)(x+3)$。④ 首项系数不是 1 时用十字相乘或“拆中项”：$2x^2+7x+3$，找乘积 $2\times3=6$、和 $7$ 的数：$6,1$，拆成 $2x^2+6x+x+3=2x(x+3)+(x+3)=(2x+1)(x+3)$。

~ Order: common factor → difference of squares → trinomial (product $c$, sum $b$) → split the middle term.

### 7. 代数分式 Algebraic fractions

只有**因式**才能约分，项不能约。$\frac{x^2-9}{x+3}=\frac{(x-3)(x+3)}{x+3}=x-3$（$x\ne-3$）。但 $\frac{x+3}{3}$ 不能约成 $x$！

~ Cancel factors, never terms.

### 8. 英文词汇 Vocabulary

- sum 和，difference 差，product 积，quotient 商
- coefficient 系数，constant 常数，term 项，expression 表达式，equation 方程
- expand 展开，factorise 因式分解，simplify 化简，evaluate 求值
- numerator 分子，denominator 分母，reciprocal 倒数，index / exponent / power 指数

@master
- 第 1 天：读第 1–3 节，做 Khan Academy “Arithmetic properties / Negative numbers / Fractions” 各 2 组练习，正确率到 90% 再往下。
- 第 2 天：指数法则——不要背，自己用“数因子”的方法推导每一条，写在卡片上。
- 第 3 天：展开 30 题（OpenStax College Algebra 1.4 节习题），每题完成后用 $x=2$ 代入两边检查。
- 第 4 天：因式分解 30 题，按“提公因式→平方差→三项式”的顺序判断。
- 第 5 天：代数分式 15 题 + 英文词汇表默写。
- 第 6 天：做本页自测；错题按“深度教学”补。
- 检验标准：能在 10 分钟内无错完成 10 道混合题。Benchmark: 10 mixed problems in 10 minutes, no errors.

@res
- Khan Academy · Algebra basics（中文字幕可开）| https://www.khanacademy.org/math/algebra-basics
- OpenStax College Algebra 2e · Ch.1 Prerequisites（免费教材）| https://openstax.org/details/books/college-algebra-2e
- Paul's Online Math Notes · Algebra（例题非常细）| https://tutorial.math.lamar.edu/Classes/Alg/Alg.aspx
- Desmos 计算器（验证答案）| https://www.desmos.com/calculator

@quiz
? 计算 Evaluate: $-2^2+(-3)^2$
- $13$
+ $5$
- $-13$
- $1$
= $-2^2=-4$（先算指数再取负），$(-3)^2=9$，所以 $-4+9=5$。The power applies before the minus sign.
? 化简 Simplify: $\frac{2}{3}\div\frac{4}{9}$
- $\frac{8}{27}$
+ $\frac{3}{2}$
- $\frac{2}{3}$
- $\frac{6}{4}\cdot\frac{1}{2}$
= 乘倒数 multiply by the reciprocal：$\frac23\times\frac94=\frac{18}{12}=\frac32$。
? $16^{-3/4}=$
- $-12$
- $8$
+ $\frac{1}{8}$
- $-8$
= $16^{3/4}=(\sqrt[4]{16})^3=2^3=8$，负指数取倒数得 $\frac18$。A negative index means reciprocal, not a negative number.
? 展开 Expand: $(2x-3)^2$
- $4x^2+9$
- $4x^2-9$
+ $4x^2-12x+9$
- $2x^2-12x+9$
= $(a-b)^2=a^2-2ab+b^2$，$a=2x,b=3$：$4x^2-12x+9$。
? 因式分解 Factorise: $x^2+x-12$
+ $(x+4)(x-3)$
- $(x-4)(x+3)$
- $(x+6)(x-2)$
- $(x-12)(x+1)$
= 乘积 $-12$、和 $+1$ 的两个数是 $4$ 和 $-3$。Check by expanding: $x^2-3x+4x-12$. ✓
? 因式分解 Factorise: $3x^2-12$
- $3(x-2)^2$
+ $3(x-2)(x+2)$
- $(3x-2)(x+6)$
- $3(x^2-12)$
= 先提公因式 3：$3(x^2-4)$，再用平方差 $x^2-4=(x-2)(x+2)$。Always take out the common factor first.
? 化简 Simplify: $\frac{x^2-5x+6}{x-2}$
- $x-6$
+ $x-3$
- $x^2-5x+3$
- 无法化简 cannot be simplified
= $x^2-5x+6=(x-2)(x-3)$，约去因式 $(x-2)$ 得 $x-3$（$x\neq2$）。
? $\frac{(x^3)^2\, x^{-1}}{x^2}=$
- $x^4$
+ $x^3$
- $x^{2}$
- $x^{5}$
= $(x^3)^2=x^6$，$x^6\cdot x^{-1}=x^5$，$x^5/x^2=x^3$。

@deep
### 如果你在这里卡住：从“为什么”重新理解 / If you are stuck

**负号问题**最好用“数轴”理解：正数向右走，负数向左走；“减去”是转身。$5-(-2)$：从 5 出发，本来要向左走 2，但“减”让你转身，于是向右走 2，到 7。

**指数问题**：把每个式子都“写开”。$\frac{x^5}{x^2}=\frac{xxxxx}{xx}=xxx=x^3$。练 10 道后你就不需要写开了。负指数：$2^3=8,2^2=4,2^1=2,2^0=1$，每次除以 2，那么下一个 $2^{-1}=\frac12$，$2^{-2}=\frac14$——规律自然延续。

**因式分解问题**：先练“展开”到闭眼都对，再倒过来。拿到 $x^2+bx+c$，把 $c$ 的所有因数对列出来（例如 12：1×12，2×6，3×4，以及负的版本），找和为 $b$ 的那一对。

~ Use the number line for signs; write powers out in full until the laws feel obvious; list all factor pairs of $c$ when factorising.

### 加练 Extra practice（先做再看答案）

P: $-(3-x)+2(x-1)$ || $-3+x+2x-2=3x-5$
P: $\frac{3}{4}-\frac{5}{6}$ || 通分到 12：$\frac{9}{12}-\frac{10}{12}=-\frac{1}{12}$
P: $27^{2/3}$ || $(\sqrt[3]{27})^2=9$
P: $(x+5)(x-5)-(x-1)^2$ || $x^2-25-(x^2-2x+1)=2x-26$
P: 因式分解 $x^2-7x+10$ || $(x-2)(x-5)$
P: 因式分解 $2x^2+5x-3$ || 乘积 $-6$、和 $5$：$6,-1$ → $2x^2+6x-x-3=(2x-1)(x+3)$
P: 化简 $\frac{x^2-16}{x^2+4x}$ || $\frac{(x-4)(x+4)}{x(x+4)}=\frac{x-4}{x}$
P: 化简 $\frac{a^{-2}b^3}{a^{2}b^{-1}}$ || $a^{-4}b^4=\frac{b^4}{a^4}$
`);

U({id:'f2',c:'found',wk:2,zh:'方程与不等式',en:'Equations and inequalities',time:'约 12 小时 / ~12 h'},String.raw`
@why
“解方程”是数学和物理里用得最多的技能：求时间、求速度、求函数的零点、求切线……都是解方程。物理题的最后一步几乎总是“把公式变形，解出未知量”。这一单元教你为什么可以“移项”，以及每种方程的标准解法。

~ Solving equations is the single most used skill in both courses: every physics problem ends with rearranging a formula.

@goals
- 理解“两边做同样的事”的原理，解一次方程 Solve linear equations and know why it works
- 变换公式（物理里叫 rearranging / changing the subject）Change the subject of a formula
- 用因式分解、配方、求根公式解二次方程 Solve quadratics three ways
- 解二元一次方程组 Solve simultaneous equations
- 解一次不等式，知道何时变号 Solve linear inequalities

@lesson
### 1. 方程的本质：天平 The balance

等号表示两边一样重。只要**两边做同样的操作**（同加、同减、同乘、同除以非零数），等式仍然成立。所谓“移项变号”，其实是两边同时减去那一项。

> **例**：$3x+5=20$ → 两边减 5：$3x=15$ → 两边除以 3：$x=5$。
> **检验** check：$3(5)+5=20$ ✓

~ An equation is a balance: do the same thing to both sides. "Moving a term across" is just subtracting it from both sides.

### 2. 含分数和括号的方程

先乘以所有分母的最小公倍数，把分数消掉：$\frac{x}{2}+\frac{x-1}{3}=4$，两边乘 6：$3x+2(x-1)=24$，$5x=26$，$x=\frac{26}{5}$。

### 3. 变换公式 Changing the subject

物理里经常要把 $v=u+at$ 变成 $t=\frac{v-u}{a}$。方法和解方程完全一样：把目标字母当作未知数 $x$，其余字母当作已知数字。

> **例**：从 $E_k=\frac12mv^2$ 解出 $v$：两边乘 2：$2E_k=mv^2$；除以 $m$：$v^2=\frac{2E_k}{m}$；开方：$v=\sqrt{\frac{2E_k}{m}}$（速度大小取正）。

~ Treat the target letter as $x$ and every other letter as a known number.

### 4. 二次方程 Quadratic equations $ax^2+bx+c=0$

**方法一：因式分解。** 依据：若 $AB=0$，则 $A=0$ 或 $B=0$。$x^2-x-6=0\Rightarrow(x-3)(x+2)=0\Rightarrow x=3$ 或 $x=-2$。

**方法二：配方 Completing the square。** $x^2+6x+2=0$：$x^2+6x+9=7$，$(x+3)^2=7$，$x=-3\pm\sqrt7$。为什么加 9？因为 $(x+3)^2=x^2+6x+9$，加上“一次项系数一半的平方”就能凑成完全平方。配方以后还会用来找抛物线顶点、圆心。

**方法三：求根公式 Quadratic formula**（由配方推导而来）：
$$x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$$
判别式 $\Delta=b^2-4ac$：$\Delta>0$ 两个实根，$\Delta=0$ 一个（重根），$\Delta<0$ 无实根。

!! 常见错误：两边同时除以 $x$。$x^2=3x$ 如果除以 $x$ 得 $x=3$，就丢了 $x=0$。正确做法：$x^2-3x=0\Rightarrow x(x-3)=0\Rightarrow x=0$ 或 $3$。
Never divide both sides by something that could be zero — you lose solutions.

### 5. 方程组 Simultaneous equations

**代入法**：从一个方程解出一个字母，代入另一个。**消元法**：把两个方程相加减，消掉一个字母。

> **例**：$2x+y=7$，$x-y=2$。相加：$3x=9$，$x=3$，再代回：$y=1$。检验两式都成立。

### 6. 不等式 Inequalities

和方程一样操作，**唯一的区别**：两边乘或除以负数时，不等号方向要反过来。原因：$2<5$，两边乘 $-1$ 得 $-2$ 和 $-5$，在数轴上 $-2$ 在 $-5$ 右边，所以 $-2>-5$。

> **例**：$3-2x>7\Rightarrow-2x>4\Rightarrow x<-2$。区间表示 interval notation：$(-\infty,-2)$。

~ Same as equations, except: multiplying or dividing by a negative flips the inequality.

@master
- 第 1 天：30 道一次方程（含分数、括号），每题都代回检验。
- 第 2 天：变换公式 20 题——直接用物理公式练：$v=u+at$，$s=ut+\frac12at^2$，$F=ma$，$P=\frac{W}{t}$，$E=mc\Delta T$。
- 第 3 天：二次方程三种方法各 10 题；自己从配方推一遍求根公式（只需推一次，终生受益）。
- 第 4 天：方程组 15 题（代入、消元各半）。
- 第 5 天：不等式 15 题，每题在数轴上画出解集。
- 第 6 天：自测 + 错题。
- 检验标准：给你任何一个物理公式，30 秒内正确解出任意一个字母。

@res
- Khan Academy · Algebra 1（Solving equations & inequalities；Quadratics）| https://www.khanacademy.org/math/algebra
- OpenStax College Algebra 2e · Ch.2 Equations and Inequalities | https://openstax.org/details/books/college-algebra-2e
- Paul's Online Math Notes · Solving Equations and Inequalities | https://tutorial.math.lamar.edu/Classes/Alg/Alg.aspx
- PhET “Equality Explorer”（天平模拟）| https://phet.colorado.edu/

@quiz
? 解方程 Solve: $\frac{x+1}{2}=\frac{x-2}{3}+1$
- $x=1$
+ $x=-1$
- $x=5$
- $x=-7$
= 乘 6：$3(x+1)=2(x-2)+6\Rightarrow3x+3=2x+2\Rightarrow x=-1$。Check: LHS $=0$, RHS $=-1+1=0$ ✓
? 从 $s=ut+\frac12at^2$ 解出 $a$ / Make $a$ the subject
- $a=\frac{s-ut}{2t^2}$
+ $a=\frac{2(s-ut)}{t^2}$
- $a=\frac{2s-ut}{t^2}$
- $a=2s-ut-t^2$
= 两边减 $ut$：$s-ut=\frac12at^2$；乘 2 再除以 $t^2$：$a=\frac{2(s-ut)}{t^2}$。
? 解 Solve $x^2=5x$
- $x=5$
+ $x=0$ 或 or $x=5$
- $x=0$
- $x=\pm\sqrt5$
= 不能两边除以 $x$。$x^2-5x=0\Rightarrow x(x-5)=0$。Dividing by $x$ loses $x=0$.
? $2x^2-3x-1=0$ 的解 solutions
- $x=\frac{3\pm\sqrt{1}}{4}$
+ $x=\frac{3\pm\sqrt{17}}{4}$
- $x=\frac{-3\pm\sqrt{17}}{4}$
- $x=\frac{3\pm\sqrt{17}}{2}$
= $a=2,b=-3,c=-1$：$\Delta=9+8=17$，$x=\frac{3\pm\sqrt{17}}{4}$。注意分母是 $2a=4$。
? $x^2+4x+k=0$ 有两个相等实根，$k=$ / equal roots when $k=$
- $2$
+ $4$
- $-4$
- $16$
= 重根要求 $\Delta=0$：$16-4k=0\Rightarrow k=4$。
? 解方程组 Solve: $x+2y=8$, $3x-y=3$
+ $x=2,\;y=3$
- $x=3,\;y=2$
- $x=4,\;y=2$
- $x=1,\;y=3.5$
= 由第二式 $y=3x-3$，代入：$x+6x-6=8\Rightarrow x=2$，$y=3$。
? 解不等式 Solve: $5-3x\le 11$
- $x\le-2$
+ $x\ge-2$
- $x\ge2$
- $x\le2$
= $-3x\le6$，除以 $-3$ 要变号：$x\ge-2$。Dividing by a negative flips the sign.
? 配方 Complete the square: $x^2-8x+3=$
- $(x-4)^2+3$
+ $(x-4)^2-13$
- $(x-8)^2-61$
- $(x+4)^2-13$
= $(x-4)^2=x^2-8x+16$，所以 $x^2-8x+3=(x-4)^2-16+3=(x-4)^2-13$。

@deep
### 用“操作链”看方程 / Equations as a chain of operations

把方程左边看作对 $x$ 做的一串操作，解方程就是按**相反顺序**做**相反操作**。$\frac{3x-4}{2}=7$：对 $x$ 依次做了“乘 3 → 减 4 → 除以 2”。反过来：乘 2 → 加 4 → 除以 3：$14\to18\to6$，所以 $x=6$。物理公式变形也一样。

~ Undo the operations in reverse order, like taking off socks after shoes.

### 二次方程的选择 / Which method?

先看能不能因式分解（10 秒内找到两个数）；找不到就直接用求根公式；题目要求顶点或“写成 $(x-h)^2+k$ 形式”时用配方。

### 不等式为什么变号——再看一次

$x>3$ 表示 $x$ 在 3 右边。两边乘 $-1$：$-x$ 与 $-3$ 关于 0 镜像翻转，右边变成了左边，所以 $-x<-3$。

### 加练 Extra practice

P: $\frac{2x-1}{3}-\frac{x+2}{4}=1$ || 乘 12：$8x-4-3x-6=12\Rightarrow5x=22\Rightarrow x=4.4$
P: 从 $v^2=u^2+2as$ 解出 $s$ || $s=\frac{v^2-u^2}{2a}$
P: 从 $T=2\pi\sqrt{\frac{L}{g}}$ 解出 $L$ || $\frac{T}{2\pi}=\sqrt{\frac Lg}\Rightarrow L=\frac{gT^2}{4\pi^2}$
P: $x^2-6x-7=0$ || $(x-7)(x+1)=0$，$x=7$ 或 $-1$
P: $3x^2+x-1=0$ || $x=\frac{-1\pm\sqrt{13}}{6}$
P: $2x+3y=12$, $4x-y=10$ || $y=4x-10$ 代入：$14x=42$，$x=3,y=2$
P: $-2(x-1)<6$ || $x-1>-3\Rightarrow x>-2$
`);

U({id:'f3',c:'found',wk:3,zh:'坐标图像、直线与单位',en:'Graphs, straight lines and units',time:'约 12 小时 / ~12 h'},String.raw`
@why
数学 B 的函数、导数（切线斜率）、积分（面积）都画在坐标系上；物理 1A 的位移–时间图、速度–时间图是考试必考。这些图的核心就是**斜率**和**面积**。另外，物理题的一半分数在单位与数量级：单位换算错一步，整题就错。

~ Slope and area on a graph are the core of calculus and of kinematics graphs. Units and scientific notation are where physics marks are most often lost.

@goals
- 在坐标系中读、画点和直线 Plot points and lines
- 计算斜率，理解斜率 = 变化率 Find gradient; read it as a rate of change
- 写出直线方程 $y=mx+c$ 与点斜式 Write equations of lines
- 求两点距离和中点 Distance and midpoint
- 熟练使用科学计数法、有效数字、SI 单位与换算 Use scientific notation, significant figures, SI units

@lesson
### 1. 斜率 Gradient (slope)

$$m=\frac{\Delta y}{\Delta x}=\frac{y_2-y_1}{x_2-x_1}=\frac{\text{rise}}{\text{run}}$$

斜率的意思是：**$x$ 每增加 1，$y$ 增加多少**。这就是“变化率”。在物理里，位移–时间图的斜率是速度（米每秒，每过 1 秒位移增加多少米）；速度–时间图的斜率是加速度。到了微积分，“曲线某点的斜率”就是导数。所以这个概念要理解，不只是记公式。

> **例**：过 $(1,2)$ 和 $(4,11)$：$m=\frac{11-2}{4-1}=3$。$x$ 每增加 1，$y$ 增加 3。

~ Gradient = change in $y$ per unit change in $x$ — a rate. On an $x$–$t$ graph it is velocity; in calculus it becomes the derivative.

### 2. 直线方程 Equations of lines

斜截式 gradient–intercept：$y=mx+c$（$c$ 是与 $y$ 轴交点）。点斜式 point–gradient：$y-y_1=m(x-x_1)$——已知一点和斜率时最快。一般式 general form：$ax+by+c=0$。

平行线斜率相等；垂直线斜率乘积为 $-1$：$m_1m_2=-1$。

> **例**：过 $(2,-1)$ 且垂直于 $y=2x+5$：斜率 $-\frac12$，$y+1=-\frac12(x-2)\Rightarrow y=-\frac12x$。

### 3. 距离与中点 Distance and midpoint

距离来自勾股定理：$d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$。中点：$\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right)$。勾股定理在物理里用来求矢量的大小，非常重要。

### 4. 图像下的面积 Area under a graph

速度–时间图下的面积 = 位移。为什么？面积 = 高 × 宽 = 速度 × 时间 = 距离。对直线组成的图形，用矩形和三角形面积相加；曲线下面积就是将来的“积分”。

> **例**：速度从 0 均匀增加到 10 m/s，用时 4 s。图像是三角形，面积 $=\frac12\times4\times10=20$ m。

### 5. 科学计数法与有效数字 Scientific notation & significant figures

$a\times10^n$，$1\le a<10$。$0.00052=5.2\times10^{-4}$，$3\,800\,000=3.8\times10^6$。乘除时系数相乘、指数相加：$(2\times10^3)(4\times10^{-5})=8\times10^{-2}$。有效数字：答案的有效数字一般与题目数据中最少的那个相同（通常 2–3 位）。

### 6. SI 单位与换算 SI units and conversion

基本单位：米 m、千克 kg、秒 s、安培 A、开尔文 K、摩尔 mol。常用前缀：k $=10^3$，M $=10^6$，c $=10^{-2}$，m $=10^{-3}$，μ $=10^{-6}$，n $=10^{-9}$。

**换算方法：乘以“等于 1 的分数”**。$72\text{ km/h}=72\times\frac{1000\text{ m}}{1\text{ km}}\times\frac{1\text{ h}}{3600\text{ s}}=20\text{ m/s}$。记住：km/h ÷ 3.6 = m/s。面积和体积要平方、立方：$1\text{ cm}^2=10^{-4}\text{ m}^2$，$1\text{ L}=10^{-3}\text{ m}^3$。

**量纲检查 dimensional analysis**：等式两边单位必须相同。若算出“速度”的单位是 m/s²，一定错了。

~ Convert by multiplying by fractions equal to 1. Always check units on both sides.

@master
- 第 1 天：在 Desmos 中画 10 条直线，改变 $m$ 和 $c$，观察变化；写一段话解释斜率。
- 第 2 天：直线方程 25 题（两点式、点斜式、平行、垂直）。
- 第 3 天：画 5 个速度–时间图，计算斜率（加速度）和面积（位移）。
- 第 4 天：科学计数法与有效数字 20 题；单位换算 20 题（全部用“乘 1”写法）。
- 第 5 天：PhET “Graphing Lines” 与 “Moving Man” 模拟各 30 分钟。
- 第 6 天：自测 + 错题。
- 检验标准：看到任何图，能立刻说出“斜率表示什么、面积表示什么、单位是什么”。

@res
- Khan Academy · Linear equations & graphs | https://www.khanacademy.org/math/algebra
- OpenStax College Algebra 2e · Ch.2.1–2.2 & Ch.4 Linear Functions | https://openstax.org/details/books/college-algebra-2e
- OpenStax University Physics Vol.1 · Ch.1 Units and Measurement | https://openstax.org/details/books/university-physics-volume-1
- PhET 模拟 Graphing Lines / The Moving Man | https://phet.colorado.edu/
- Desmos 图形计算器 | https://www.desmos.com/calculator

@quiz
? 过点 $(-1,4)$ 和 $(3,-4)$ 的直线斜率 Gradient through $(-1,4)$ and $(3,-4)$
- $2$
+ $-2$
- $-\frac12$
- $0$
= $m=\frac{-4-4}{3-(-1)}=\frac{-8}{4}=-2$。
? 过 $(1,3)$ 且平行于 $y=-4x+2$ 的直线 Line through $(1,3)$ parallel to $y=-4x+2$
- $y=-4x+3$
+ $y=-4x+7$
- $y=\frac14x+\frac{11}{4}$
- $y=4x-1$
= 平行 → 斜率 $-4$：$y-3=-4(x-1)\Rightarrow y=-4x+7$。
? 直线 $y=\frac23x-1$ 的垂线斜率 Gradient perpendicular to $y=\frac23x-1$
- $\frac23$
- $-\frac23$
+ $-\frac32$
- $\frac32$
= $m_1m_2=-1\Rightarrow m_2=-\frac{3}{2}$（负倒数 negative reciprocal）。
? $(1,1)$ 与 $(4,5)$ 的距离 Distance
- $7$
+ $5$
- $25$
- $\sqrt{7}$
= $\sqrt{3^2+4^2}=\sqrt{25}=5$。
? 速度–时间图中，速度在 6 s 内从 2 m/s 均匀增加到 8 m/s。位移是多少？ Displacement?
- $36$ m
+ $30$ m
- $48$ m
- $6$ m
= 梯形面积 trapezium area：$\frac{(2+8)}{2}\times6=30$ m。
? $108$ km/h 等于 equals
- $38.9$ m/s
+ $30$ m/s
- $1.08\times10^5$ m/s
- $300$ m/s
= $108\div3.6=30$ m/s。
? $(3.0\times10^{4})\times(5.0\times10^{-7})=$
- $15\times10^{-3}$
+ $1.5\times10^{-2}$
- $1.5\times10^{-3}$
- $1.5\times10^{11}$
= 系数 $15$，指数 $4-7=-3$：$15\times10^{-3}=1.5\times10^{-2}$（系数要在 1 到 10 之间）。
? $2.5\ \text{cm}^2$ 等于多少 m²？
- $2.5\times10^{-2}$
+ $2.5\times10^{-4}$
- $2.5\times10^{-6}$
- $250$
= $1\text{ cm}=10^{-2}\text{ m}$，所以 $1\text{ cm}^2=(10^{-2})^2=10^{-4}\text{ m}^2$。

@deep
### 斜率的直觉 / Feeling the gradient

想象骑车上坡：水平走 100 m，升高 5 m，坡度 $=\frac{5}{100}=0.05$。斜率就是“陡不陡”加上“方向”：正斜率上坡，负斜率下坡，零斜率平路，竖直线斜率不存在（除以 0）。

**一定要做的练习**：在纸上画一个位移–时间图：0–2 s 匀速走 4 m，2–5 s 停住，5–7 s 往回走 6 m。然后画出对应的速度–时间图。如果你能做出来（速度分别是 2、0、−3 m/s），说明你真正理解了斜率。

~ Draw an $x$–$t$ graph with three segments, then its $v$–$t$ graph. If you can, you understand gradient.

### 单位换算总出错？/ Unit conversions keep going wrong?

永远写出单位，并像字母一样约掉：$\frac{\text{km}}{\text{h}}\times\frac{\text{m}}{\text{km}}\times\frac{\text{h}}{\text{s}}$，km 和 h 约掉，剩下 m/s。约不掉说明分数写反了。

### 加练 Extra practice

P: 过 $(0,-3)$，斜率 $\frac12$ 的直线 || $y=\frac12x-3$
P: 过 $(2,5)$ 且垂直于 $3x+y=1$ || 原斜率 $-3$，垂线斜率 $\frac13$：$y=\frac13x+\frac{13}{3}$
P: $(-2,3)$ 和 $(4,-5)$ 的中点和距离 || 中点 $(1,-1)$；距离 $\sqrt{36+64}=10$
P: $0.000\,0456$ 写成科学计数法 || $4.56\times10^{-5}$
P: $1.2\ \text{g/cm}^3$ 换算为 kg/m³ || $1.2\times\frac{10^{-3}}{10^{-6}}=1.2\times10^3\ \text{kg/m}^3$
P: 一辆车以 15 m/s 匀速行驶 4 s，再在 3 s 内匀减速到 0。总位移？ || $60+\frac12\times3\times15=82.5$ m
`);
