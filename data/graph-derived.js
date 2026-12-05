// 导出范畴与高阶结构（DG、A∞、Fukaya、n-cluster tilting）知识网数据
// 结构同 graph-tau-tilting.js：nodes [{id,label,intro,papers,alsoIn}]，edges [{source,target,type,explanation,papers}]
(function () {
const R = String.raw;
const P = {
  ACH: "ACH - Formality of derived intersections and the orbifold HKR isomorphism",
  KAinf: "Keller - Introduction to A-infinity algebras and modules",
  KOrbit: "Keller - On triangulated orbit categories",
  Orlov: "Orlov - Twisted tensor product, smooth DG algebras, and noncommutative resolutions of singular curves",
  Toen: "Toën - The homotopy theory of dg-categories and derived Morita theory",
  Auroux: "Auroux - A beginner's introduction to Fukaya categories",
  BW: "BW - Fukaya categories of orbifold surfaces in representation theory",
  CCR: "CCR - The dual actions, equivariant autoequivalences and stable tilting objects",
  JK: "JK - An introduction to higher Auslander-Reiten theory",
  JKM: "JKM - The Derived Auslander-Iyama Correspondence",
  SPP: "SPP - Functorially finite hearts, simple-minded systems in negative cluster categories, and noncrossing partitions",
  CSP: "CSP - Simple-minded systems and reduction for negative Calabi-Yau triangulated categories",
  HI: "HaniharaIyama - Silting correspondences and Calabi-Yau dg algebras",
  IYquot: "IY - Quotients of triangulated categories and Equivalences of Buchweitz, Orlov and Amiot--Guo--Keller",
  Opper: "Opper - Autoequivalences of Fukaya categories of surfaces and graded gentle algebras",
  OPS: "OPS - A geometric model for the derived category of gentle algebras",
  August: "August - The Tilting Theory of Contraction Algebras",
  Wemyss: "Wemyss - A lockdown survey on cDV singularities",
  BD: "BD - Tilting on non-commutative rational projective curves",
};

const nodes = [
// —— DG / A∞ 基础 ——
{ id: "dg-cat", label: "dg 范畴", papers: [P.Toen, P.KAinf],
  intro: R`**定义** dg 范畴：Hom 为复形 $\mathcal A(x,y)\in C(k)$、复合为链映射的范畴；$H^0\mathcal A$ 为其同调范畴。dg 函子 $F$ 是**拟等价**：每个 $\mathcal A(x,y)\to\mathcal B(Fx,Fy)$ 拟同构且 $H^0F$ 本质满。

**定理**（Tabuada；Toën）$\mathrm{dgCat}$ 有以拟等价为弱等价的模型结构；同伦范畴 $\mathrm{Ho}(\mathrm{dgCat})$ 是对称幺半闭的，内 Hom $\mathbb R\underline{\mathrm{Hom}}(\mathcal A,\mathcal B)$ 由右拟可表 $\mathcal A\otimes^{\mathbb L}\mathcal B^{op}$-双模给出。` },

{ id: "morita", label: "导出 Morita 理论", papers: [P.Toen],
  intro: R`**定理**（Toën 2007）对 dg 范畴 $\mathcal A,\mathcal B$：
$$\mathbb R\underline{\mathrm{Hom}}_c\big(\widehat{\mathcal A},\widehat{\mathcal B}\big)\simeq\widehat{\mathcal A^{op}\otimes^{\mathbb L}\mathcal B}$$
即模范畴之间保余积的连续 dg 函子 = 双模。推论：导出等价都由双模（Fourier–Mukai 型核）给出；$X\times Y$ 上的完美复形 = $\mathrm{perf}\,X\to\mathrm{perf}\,Y$ 的函子；Hochschild 上同调 = 恒等函子的自同态。` },

{ id: "a-inf", label: "A∞ 代数与模", papers: [P.KAinf, P.Auroux],
  intro: R`**定义** $A_\infty$ 代数：分次空间 $A$ 带 $m_n:A^{\otimes n}\to A$（次数 $2-n$），满足
$$\textstyle\sum_{r+s+t=n}(-1)^{r+st}m_{r+1+t}(1^{\otimes r}\otimes m_s\otimes1^{\otimes t})=0.$$
$m_1$ 为微分，$m_2$ 同伦结合，$m_3$ 为结合子同伦。dg 代数 = $m_{\ge3}=0$。$A_\infty$ 态射 $f=(f_n)$，$f_1$ 拟同构即为弱等价。` },

{ id: "minimal-model", label: "极小模型与 formality", papers: [P.KAinf, P.ACH],
  intro: R`**定理**（Kadeishvili）任一 $A_\infty$ 代数 $A$ 拟同构于其同调 $HA$ 上的极小 $A_\infty$ 结构（$m_1=0$, $m_2$ = 诱导乘法），在 $A_\infty$ 同构意义下唯一。

**formal**：$A\simeq HA$ 作为 dg 代数（可取 $m_{\ge3}=0$）。**应用**（Keller）由 $\mathrm{Ext}^*_A(M,M)$ 的 $A_\infty$ 结构重建 $\mathrm{thick}(M)\simeq\mathrm{per}\,\mathrm{Ext}^*(M,M)$；Massey 积是 formality 的障碍。` },

{ id: "hochschild", label: "Hochschild 同调与 HKR", papers: [P.ACH, P.Toen],
  intro: R`**定义** $HH^*(A)=\mathrm{Ext}^*_{A^e}(A,A)$，$HH_*(A)=\mathrm{Tor}^{A^e}_*(A,A)$；对概形用 $\Delta_*\mathcal O_X$。

**HKR 定理** $X$ 光滑（特征 0）时 $\Delta^*\Delta_*\mathcal O_X\simeq\bigoplus_i\Omega^i_X[i]$，故 $HH_n(X)\cong\bigoplus_{q-p=n}H^p(X,\Omega^q)$，$HH^n(X)\cong\bigoplus_{p+q=n}H^p(X,\wedge^qT_X)$。ACH 推广到 orbifold（$[X/G]$）情形。` },

{ id: "derived-int", label: "导出交", papers: [P.ACH],
  intro: R`**定义** 闭子簇 $X,Y\subset S$ 的导出交 $W'=X\times^{\mathbb R}_SY$，结构层为 $\mathcal O_X\otimes^{\mathbb L}_{\mathcal O_S}\mathcal O_Y$。干净相交时 $\mathcal H^{-i}=\wedge^iE^\vee$，$E$ 为过剩丛 $T_S/(T_X+T_Y)|_W$。

**定理**（Arinkin–Căldăraru–Hablicsek）$W'$ formal（$\simeq$ 平移丛 $E[-1]$ 的全空间）$\iff$ 某个特定的扩张类消失；$X=Y$ 时恰为 $X$ 的一阶邻域可分裂条件（HKR 的推广）。` },

{ id: "smooth-proper", label: "光滑 / 真 dg 代数", papers: [P.Orlov, P.HI],
  intro: R`**定义** dg 代数 $A$ **光滑**：$A\in\mathrm{per}(A^e)$；**真**：$\sum_i\dim H^iA<\infty$。光滑真 dg 代数是"非交换光滑射影簇"。

**例** 有限维代数：光滑 $\iff$ gl.dim $<\infty$（完美域上）。Orlov 用**扭张量积**证明：若 $A,B$ 光滑，则其扭张量积仍光滑；由此构造只有两个单模、整体维数有限的代数族。` },

{ id: "nc-resolution", label: "奇异曲线的非交换消解", papers: [P.Orlov, P.BD], alsoIn: ["ag"],
  intro: R`**定义** 概形 $X$ 的非交换消解：光滑 dg 代数/范畴 $\mathcal D$ 及全忠实 $\mathrm{perf}\,X\hookrightarrow\mathcal D$（或 $D^b$ 的商）。

**定理**（Orlov）每条奇异有理曲线（或更一般约化曲线）都有**光滑真**的极小非交换消解，即嵌入某有限维有限整体维数代数的导出范畴；Burban–Drozd：结点/尖点有理曲线 $\hookrightarrow D^b(\Lambda)$，gl.dim $\Lambda=2$。` },

// —— 三角 / cluster ——
{ id: "orbit-cat", label: "三角轨道范畴", papers: [P.KOrbit],
  intro: R`**定义** 自等价 $F$ 作用下的轨道范畴 $\mathcal T/F$：对象同 $\mathcal T$，$\mathrm{Hom}(X,Y)=\bigoplus_{n\in\mathbb Z}\mathrm{Hom}_{\mathcal T}(X,F^nY)$。

**定理**（Keller 2005）$\mathcal H$ 遗传、$F$ 满足 (1) 每个 $\mathrm{ind}\,\mathcal H$ 的 $F$-轨道只含有限个 $\mathcal H$ 中对象、(2) 存在 $N$ 使 $\{F^nU\}$ 落在若干平移内，则 $D^b(\mathcal H)/F$ 有自然三角结构，且是 dg 轨道范畴的三角包。` },

{ id: "cluster-cat", label: "cluster 范畴", papers: [P.KOrbit, P.IYquot], alsoIn: ["tau-tilting:2cy-cto"],
  intro: R`**定义**（BMRRT）$\mathcal C_Q=D^b(kQ)/\tau^{-1}[1]$；更一般 $m$-cluster 范畴 $\mathcal C^{(m)}_Q=D^b(kQ)/\tau^{-1}[m]$，以及负 $w$-cluster 范畴 $D^b(kQ)/\tau[w]$。

**性质** 由 Keller 定理是三角范畴，$\mathcal C^{(m)}_Q$ 是 $(m+1)$-CY；cluster-tilting 对象 ↔ cluster 代数的 cluster。Amiot–Guo–Keller：$\mathcal C_\Pi=\mathrm{per}\,\Pi/D_{fd}\Pi$（Ginzburg dg 代数），可用 Iyama–Yang 的商实现。` },

{ id: "cy-tri", label: "Calabi–Yau 三角范畴", papers: [P.KOrbit, P.HI, P.SPP],
  intro: R`**定义** Hom 有限的 $k$-线性三角范畴 $\mathcal T$ 是 $d$-CY：$[d]$ 是 Serre 函子，$\mathrm{Hom}(X,Y)\cong D\mathrm{Hom}(Y,X[d])$ 自然同构。$d\le-1$ 时称负 CY。

**例** $d$-cluster 范畴（$d\ge2$）；$(d+1)$-CY 完备化 $\Pi_{d+1}(A)$ 的 $D_{fd}$；$\underline{\mathrm{mod}}$ 对称代数为 $(-1)$-CY；$D^b(kQ)/\tau[w]$ 为 $(-w)$-CY。` },

{ id: "cy-dg", label: "CY 完备化与 d-silting", papers: [P.HI], alsoIn: ["tau-tilting"],
  intro: R`**定义** 光滑 dg 代数 $A$ 的 $(d+1)$-CY 完备化 $\Pi_{d+1}(A)=T_A(\theta[d])$，$\theta=\mathbb R\mathrm{Hom}_{A^e}(A,A^e)$（Keller；$d=2$、$A=kQ$ 即 Ginzburg dg 代数）。

**定理**（Hanihara–Iyama）$-\otimes^{\mathbb L}_A\Pi:\mathrm{silt}^dA\hookrightarrow\mathrm{silt}\,\Pi$ 为 Hasse 箭图的全子箭图嵌入；silting 在 cluster 范畴 $\mathcal C(\Pi)$ 中给出 $d$-cluster tilting 对象。` },

{ id: "verdier", label: "Verdier 商的内部实现", papers: [P.IYquot], alsoIn: ["tau-tilting"],
  intro: R`**定理**（Iyama–Yang）在适当的挠对 / silting 条件下 $\mathcal T/\mathcal S\simeq\mathcal Z/[\mathcal P]$（$\mathcal Z\subset\mathcal T$ 为某中间子范畴）。

**统一推出** Buchweitz：$\underline{\mathrm{CM}}\,R\simeq D_{sg}(R)$；Orlov：分次奇点范畴与 $\mathrm{coh}$ 的关系；Amiot–Guo–Keller：$\mathrm{per}\,\Pi/D_{fd}\Pi$ 的基本区域。` },

{ id: "neg-cy", label: "负 CY 范畴中的 SMS", papers: [P.SPP, P.CSP], alsoIn: ["tau-tilting:sms", "brauer-gentle:sms"],
  intro: R`**定义** $(-w)$-CY 范畴中 $w$-simple-minded system：$\mathrm{Hom}(X,Y)=\delta_{XY}k$、$\mathrm{Hom}(X,Y[-i])=0$（$0<i<w$），且 $\mathcal T=\mathcal S*\mathcal S[-1]*\cdots*\mathcal S[1-w]$ 的扩张闭包。

**定理**（SPP）对任意无圈 $Q$：基本区域内的 SMC ↔ $\mathcal C_{-w}(kQ)$ 中的 $w$-SMS ↔ 正 $w$-非交叉划分；关键：t-结构的心函子有限 $\iff$ 心有足够投射与内射。` },

// —— 高阶 AR ——
{ id: "d-ct", label: "d-cluster tilting 子范畴", papers: [P.JK, P.JKM],
  intro: R`**定义** $\mathcal M\subseteq\mathrm{mod}\,A$（或三角范畴 $\mathcal T$）函子有限，且
$$\mathcal M=\{X\mid\mathrm{Ext}^{1..d-1}(X,\mathcal M)=0\}=\{X\mid\mathrm{Ext}^{1..d-1}(\mathcal M,X)=0\}.$$
**$d\mathbb Z$-cluster tilting**：另要求 $\mathcal M[d]=\mathcal M$。$d=1$ 即整个范畴，$d=2$ 是经典 cluster tilting。` },

{ id: "higher-ar", label: "高阶 AR 理论", papers: [P.JK],
  intro: R`**定理**（Iyama）$\mathcal M$ 为 $d$-cluster tilting 时，$d$-AR 平移 $\tau_d=\tau\Omega^{d-1}$、$\tau_d^-=\tau^-\Omega^{-(d-1)}$ 给出 $\underline{\mathcal M}\simeq\overline{\mathcal M}$，且每个非投射不可分解 $M\in\mathcal M$ 有 $d$-几乎可裂序列
$$0\to\tau_dM\to C_{d}\to\cdots\to C_1\to M\to0.$$
**$d$-representation finite**：gl.dim $\le d$ 且有 $d$-cluster tilting 模（Iyama–Oppermann）。$\mathcal M$ 是 $d$-Abel 范畴（Jasso）。` },

{ id: "dz-ct", label: "导出 Auslander–Iyama 对应", papers: [P.JKM],
  intro: R`**定理**（Jasso–Keller–Muro）完美域上，下列二者一一对应：
- 带 $d\mathbb Z$-cluster tilting 对象 $c$ 的 Hom 有限代数三角范畴 $(\mathcal T,c)$（取到等价）；
- 扭 $(d+2)$-周期的基本自入射代数 $\Lambda$：$\Omega^{d+2}_{\Lambda^e}\Lambda\cong{}_1\Lambda_\sigma$。

对应为 $c\mapsto\mathrm{End}_{\mathcal T}(c)$，并且 $\mathcal T\simeq\mathrm{add}\,c$ 的三角包**有唯一 dg 增强**。$d=1$ 给出 Amiot 的分类问题的解答。` },

{ id: "dg-enh", label: "dg 增强与唯一性", papers: [P.JKM, P.Toen],
  intro: R`**定义** 三角范畴 $\mathcal T$ 的 dg 增强：预三角 dg 范畴 $\mathcal A$ 及三角等价 $H^0\mathcal A\simeq\mathcal T$；代数三角范畴即有 dg 增强者。

**唯一性** Lunts–Orlov：$D^b(\mathrm{coh}\,X)$、$\mathrm{perf}\,X$ 有唯一增强；JKM：带 $d\mathbb Z$-cluster tilting 对象的三角范畴有唯一增强（方法：$A_\infty$ 障碍理论 + Hochschild 上同调计算）。` },

{ id: "dw-conj", label: "Donovan–Wemyss 猜想", papers: [P.JKM, P.August, P.Wemyss], alsoIn: ["ag"],
  intro: R`**猜想**（Donovan–Wemyss）$R,R'$ 为完备局部孤立 cDV 奇点、有 flopping 收缩 $X\to\mathrm{Spec}\,R$，则
$$R\cong R'\iff\text{收缩代数 }\Lambda_{\mathrm{con}}\text{ 与 }\Lambda'_{\mathrm{con}}\text{ 导出等价}.$$
**证明** $\Rightarrow$ 为 August；$\Leftarrow$ 由 JKM 导出 Auslander–Iyama 对应 + Keller 附录完成（$\underline{\mathrm{CM}}\,R$ 是带 $2\mathbb Z$-cluster tilting 对象的唯一增强三角范畴，Hua–Keller 由其重建 $R$）。` },

// —— Fukaya ——
{ id: "fukaya", label: "Fukaya 范畴", papers: [P.Auroux],
  intro: R`**定义** 辛流形 $(M,\omega)$ 的 Fukaya 范畴 $\mathcal F(M)$：对象为（带分次、自旋等装饰的）Lagrangian 子流形，$\hom(L_0,L_1)=CF(L_0,L_1)$（交点生成），$A_\infty$ 运算 $m_k$ 数伪全纯 $(k+1)$-边形。

**基本事实** $H^*CF(L,L)\cong H^*(L)$（无障碍时）；Lagrangian 手术给出正合三角；$D^\pi\mathcal F(M)$ 取 twisted complex 的幂等完备。` },

{ id: "wrapped", label: "（部分）卷绕 Fukaya 范畴", papers: [P.Auroux, P.BW],
  intro: R`**定义** Liouville 流形上允许非紧 Lagrangian，在无穷远处沿 Reeb 流"卷绕"：$HW(L_0,L_1)=\varinjlim_wHF(\phi^w(L_0),L_1)$。部分卷绕（stop）：只在边界上指定的停止点集之外卷绕。

**生成**（Ganatra–Pardon–Shende 等）曲面上由一组切开曲面成圆盘的弧生成，端代数可直接组合读出。` },

{ id: "fukaya-surface", label: "曲面的部分卷绕 Fukaya 范畴", papers: [P.Opper, P.OPS, P.BW], alsoIn: ["brauer-gentle"],
  intro: R`**定理**（Haiden–Katzarkov–Kontsevich；Lekili–Polishchuk）带停止点的分次曲面 $(\Sigma,M,\eta)$ 的部分卷绕 Fukaya 范畴 $\simeq\mathrm{per}(A)$，$A$ 为某（分次）gentle 代数；反之每个分次 gentle 代数都如此产生。

**推论**（OPS；Opper）$D^b(A)$ 的不可分解对象 ↔ 曲面上的分次曲线（带局部系统）；导出 Picard 群 ≅ 分次曲面的映射类群（模平移等）。` },

{ id: "orbifold", label: "orbifold 曲面与 skew-gentle", papers: [P.BW],
  intro: R`**定理**（Barmeier–Schroll–Wang）带 orbifold 点（阶 2）的分次曲面，其部分卷绕 Fukaya 范畴有形式生成元，端代数 $A$ 为分次结合代数；从而 $\mathcal W(\Sigma)\simeq\mathrm{per}\,A$。

**意义** 当 $A$ 集中在 0 次时恰为 skew-gentle 代数，几何给出与其导出等价的代数（猜想为全部）。` },

{ id: "mirror", label: "同调镜像对称", papers: [P.Auroux],
  intro: R`**猜想**（Kontsevich 1994）镜像对 $(X,X^\vee)$：$D^\pi\mathcal F(X)\simeq D^b\mathrm{Coh}(X^\vee)$，反之亦然（B-模型 ↔ A-模型）。

**例** 椭圆曲线（Polishchuk–Zaslow）；Fano 情形对 Landau–Ginzburg 模型 $W$：$\mathcal F(X)\simeq MF(W)$；曲面情形：部分卷绕 Fukaya 范畴 ↔ 结点曲线链 / gentle 代数的导出范畴。` },

// —— 群作用 ——
{ id: "equivariant", label: "等变化与对偶作用", papers: [P.CCR],
  intro: R`**定义** 有限群 $G$ 作用于 $k$-线性范畴 $\mathcal A$，等变化范畴 $\mathcal A^G$：对象 $(X,(\phi_g:X\xrightarrow\sim gX))$ 满足上闭链条件。$G$ 有限 Abel 时特征群 $\widehat G$ 经扭 $\phi$ 作用于 $\mathcal A^G$（对偶作用）。

**定理**（Chen–Chen–Ruan）$(\mathcal A^G)^{\widehat G}\simeq\mathcal A$；两侧等变自等价群同构；三角情形下 $G$-稳定倾斜对象 ↔ $\widehat G$-稳定倾斜对象。` },

{ id: "stable-tilting", label: "τ²-稳定倾斜复形", papers: [P.CCR], alsoIn: ["ag:wpl"],
  intro: R`**定义** 倾斜复形 $T$ 称 $F$-稳定：$F(T)\cong T$。CCR 将等变对应用于 tubular 型加权射影线 $\mathbb X$：$D^b(\mathrm{coh}\,\mathbb X)$ 中的 $\tau^2$-稳定倾斜复形可由另一加权射影线上的等变倾斜对象分类。` },
];

const edges = [
// DG 基础
{ source: "dg-cat", target: "morita", type: "construct", papers: [P.Toen],
  explanation: R`Toën 在 $\mathrm{Ho}(\mathrm{dgCat})$ 中构造内 Hom，并证明它由双模 dg 范畴实现；导出 Morita 理论就是这个内 Hom 的计算。` },
{ source: "a-inf", target: "dg-cat", type: "generalize", papers: [P.KAinf],
  explanation: R`dg 代数是 $m_{\ge3}=0$ 的 $A_\infty$ 代数；反之每个 $A_\infty$ 代数（经 bar–cobar）拟同构于 dg 代数，两种同伦理论等价，但 $A_\infty$ 允许把结构推到同调上。` },
{ source: "a-inf", target: "minimal-model", type: "construct", papers: [P.KAinf],
  explanation: R`Kadeishvili 定理：用同伦迁移（树公式）把 $A$ 上的结构转移到 $HA$ 上，得到极小模型。` },
{ source: "minimal-model", target: "derived-int", type: "tool", papers: [P.ACH],
  explanation: R`导出交 $W'$ 是否 formal 正是 $\mathcal O_{W'}$ 的 dg 结构能否取为其同调 $\wedge^\bullet E^\vee$ 的问题。` },
{ source: "derived-int", target: "hochschild", type: "apply", papers: [P.ACH],
  explanation: R`取 $X=Y=\Delta\subset S=X\times X$，自交 $\Delta\times^{\mathbb R}_{X\times X}\Delta$ 的 formality 恰为 HKR 分解；ACH 由此推出 orbifold HKR。` },
{ source: "morita", target: "hochschild", type: "apply", papers: [P.Toen],
  explanation: R`由 Morita 理论 $\mathbb R\underline{\mathrm{Hom}}(\mathcal A,\mathcal A)\simeq$ 双模范畴，$HH^*(\mathcal A)$ = 恒等双模的自同态，从而是导出不变量。` },
{ source: "dg-cat", target: "smooth-proper", type: "construct", papers: [P.Orlov, P.Toen],
  explanation: R`光滑/真是 dg 范畴的 Morita 不变性质：光滑 = 对角双模完美，真 = Hom 复形有限维；Toën 证明光滑真 dg 范畴恰为 $\mathrm{Ho}(\mathrm{dgCat}_{\mathrm{Mor}})$ 中的可对偶对象。` },
{ source: "smooth-proper", target: "nc-resolution", type: "apply", papers: [P.Orlov],
  explanation: R`Orlov 用扭张量积构造的光滑 dg 代数来"消解"奇异曲线：$\mathrm{perf}\,C\hookrightarrow\mathrm{per}\,A$，$A$ 光滑真。` },
{ source: "hochschild", target: "dg-enh", type: "tool", papers: [P.JKM],
  explanation: R`dg（$A_\infty$）增强的唯一性障碍落在 Hochschild 上同调群中；JKM 通过计算周期代数的 $HH^*$ 证明障碍消失。` },
{ source: "minimal-model", target: "dg-enh", type: "tool", papers: [P.JKM, P.KAinf],
  explanation: R`增强的分类等价于 $\mathrm{End}(c)$ 上极小 $A_\infty$ 结构的分类；JKM 证明满足 $m_{d+2}$ 条件的结构在 $A_\infty$ 同构下唯一。` },
{ source: "dg-cat", target: "dg-enh", type: "construct", papers: [P.Toen],
  explanation: R`dg 增强 = 预三角 dg 范畴 $\mathcal A$ 加 $H^0\mathcal A\simeq\mathcal T$；Toën 的同伦理论给出比较增强所需的框架（增强的模空间）。` },

// 三角 / cluster
{ source: "dg-cat", target: "orbit-cat", type: "tool", papers: [P.KOrbit],
  explanation: R`Keller 证明轨道范畴是三角范畴的方法：先作 dg 轨道范畴，再取其三角包，并证明 $D^b(\mathcal H)/F$ 与三角包等价。` },
{ source: "orbit-cat", target: "cluster-cat", type: "construct", papers: [P.KOrbit],
  explanation: R`取 $F=\tau^{-1}[1]$（或 $\tau^{-1}[m]$、$\tau[w]$）即得 cluster 范畴（$m$-cluster、负 cluster 范畴），Keller 定理保证其三角结构。` },
{ source: "cluster-cat", target: "cy-tri", type: "apply", papers: [P.KOrbit],
  explanation: R`$D^b(kQ)$ 的 Serre 函子 $\mathbb S=\tau[1]$，在 $\mathcal C^{(m)}=D^b/\tau^{-1}[m]$ 中 $\tau\simeq[m]^{-1}\cdot$，故 $\mathbb S\simeq[m+1]$：$(m+1)$-CY。` },
{ source: "cy-dg", target: "cluster-cat", type: "construct", papers: [P.HI, P.IYquot],
  explanation: R`Amiot–Guo 的广义 cluster 范畴 $\mathcal C(\Pi)=\mathrm{per}\,\Pi/D_{fd}\Pi$，$\Pi$ 为 CY 完备化；$\Pi=\Pi_3(kQ)$ 时回到经典 $\mathcal C_Q$。` },
{ source: "verdier", target: "cluster-cat", type: "tool", papers: [P.IYquot],
  explanation: R`Iyama–Yang 的商定理把 $\mathrm{per}\,\Pi/D_{fd}\Pi$ 实现为 $\mathrm{per}\,\Pi$ 中的基本区域的理想商，给出 AGK 等价的新证明。` },
{ source: "cy-dg", target: "cy-tri", type: "construct", papers: [P.HI],
  explanation: R`$(d+1)$-CY 完备化 $\Pi$ 的 $D_{fd}\Pi$ 是 $(d+1)$-CY，商 $\mathcal C(\Pi)$ 是 $d$-CY（Amiot、Guo）。` },
{ source: "cy-tri", target: "neg-cy", type: "generalize", papers: [P.SPP, P.CSP],
  explanation: R`把 CY 维数推到负数：$(-w)$-CY 范畴（如 $D^b(kQ)/\tau[w]$、对称代数的稳定范畴）里 cluster tilting 的角色由 $w$-SMS 承担。` },
{ source: "orbit-cat", target: "neg-cy", type: "construct", papers: [P.SPP],
  explanation: R`负 cluster 范畴 $\mathcal C_{-w}(kQ)=D^b(kQ)/\tau[w]$ 本身是轨道范畴；SPP 用 Keller 定理和基本区域研究其中的 SMS。` },
{ source: "cy-dg", target: "d-ct", type: "construct", papers: [P.HI],
  explanation: R`Hanihara–Iyama：$\Pi$ 的 silting 对象在 $\mathcal C(\Pi)$ 中的像是 $d$-cluster tilting 对象，并研究 $\mathrm{silt}\,\Pi\to d\text{-ctilt}\,\mathcal C(\Pi)$ 的可提升性。` },
{ source: "cluster-cat", target: "d-ct", type: "apply", papers: [P.KOrbit, P.JK],
  explanation: R`$m$-cluster 范畴中 $m$-cluster tilting 对象 ↔ Fomin–Reading 广义 cluster 复形；$d$-cluster tilting 子范畴把这一想法抽象出来。` },

// 高阶 AR
{ source: "d-ct", target: "higher-ar", type: "construct", papers: [P.JK],
  explanation: R`$d$-cluster tilting 子范畴是高阶 AR 理论的舞台：$\tau_d$ 在其上可逆，$d$-几乎可裂序列都留在 $\mathcal M$ 中。` },
{ source: "d-ct", target: "dz-ct", type: "generalize", papers: [P.JKM],
  explanation: R`加条件 $\mathcal M[d]=\mathcal M$ 得 $d\mathbb Z$-cluster tilting；此时 $\mathrm{End}(c)$ 自动是扭 $(d+2)$-周期的自入射代数（Geiss–Keller–Oppermann、Dugas）。` },
{ source: "dz-ct", target: "dg-enh", type: "equiv", papers: [P.JKM],
  explanation: R`导出 Auslander–Iyama 对应的核心：周期代数 $\Lambda$ 决定唯一的增强三角范畴 $(\mathcal T,c)$，使 $\mathrm{End}(c)\cong\Lambda$。` },
{ source: "dz-ct", target: "dw-conj", type: "apply", papers: [P.JKM, P.Wemyss],
  explanation: R`$\underline{\mathrm{CM}}\,R$ 带 $2\mathbb Z$-cluster tilting 对象，其端代数即收缩代数（的稳定版本）；JKM 唯一性 + Hua–Keller 重建 ⇒ 收缩代数决定 $R$。` },
{ source: "higher-ar", target: "dz-ct", type: "tool", papers: [P.JK, P.JKM],
  explanation: R`$d$-AR 平移与 $\Omega^{d+2}$ 的关系（$\tau_d\simeq[d]\circ\mathbb S^{-1}$ 型）是证明 $\mathrm{End}(c)$ 为扭周期代数的关键。` },

// Fukaya
{ source: "a-inf", target: "fukaya", type: "tool", papers: [P.Auroux],
  explanation: R`Fukaya 范畴本质上是 $A_\infty$ 范畴：$m_2$ 只在上同调层面结合，高阶 $m_k$ 由全纯多边形计数给出。` },
{ source: "fukaya", target: "wrapped", type: "generalize", papers: [P.Auroux],
  explanation: R`允许非紧 Lagrangian 并在无穷远处卷绕，得到 wrapped Fukaya 范畴；部分卷绕（stops）介于紧与全卷绕之间。` },
{ source: "wrapped", target: "fukaya-surface", type: "apply", papers: [P.OPS, P.Opper],
  explanation: R`曲面情形：取切开曲面的弧系作生成元，端代数为 gentle 代数，故 $\mathcal W(\Sigma)\simeq\mathrm{per}(\text{分次 gentle})$。` },
{ source: "fukaya-surface", target: "orbifold", type: "generalize", papers: [P.BW],
  explanation: R`把 HKK 的曲面模型推广到带 orbifold 点的曲面：gentle 代数推广为 skew-gentle（一般为分次结合）代数。` },
{ source: "minimal-model", target: "orbifold", type: "tool", papers: [P.BW],
  explanation: R`BSW 的关键是证明 orbifold 剖分给出的生成元是**形式**的，于是 $\mathcal W$ 的 $A_\infty$ 端代数可换成普通分次代数。` },
{ source: "fukaya", target: "mirror", type: "apply", papers: [P.Auroux],
  explanation: R`HMS 的 A-侧就是 Fukaya 范畴：$D^\pi\mathcal F(X)\simeq D^b\mathrm{Coh}(X^\vee)$。` },
{ source: "fukaya-surface", target: "mirror", type: "apply", papers: [P.OPS],
  explanation: R`曲面的部分卷绕 Fukaya 范畴镜像于结点曲线链（或其非交换消解）上的导出范畴，与 Burban–Drozd 的 gentle 倾斜代数相呼应。` },
{ source: "mirror", target: "nc-resolution", type: "apply", papers: [P.BD, P.Orlov],
  explanation: R`奇异曲线（如 Kodaira 圈）的非交换消解给出的 gentle 代数，正是镜像对称中曲面 Fukaya 范畴一侧的端代数。` },
{ source: "morita", target: "fukaya", type: "tool", papers: [P.Toen, P.Auroux],
  explanation: R`把 $\mathcal F(M)$ 当作 dg/$A_\infty$ 范畴，生成元 $L$ 给出 $D^\pi\mathcal F\simeq\mathrm{per}\,\mathrm{End}(L)$——这就是 Morita 理论在 Fukaya 范畴上的用法。` },

// 群作用
{ source: "equivariant", target: "stable-tilting", type: "apply", papers: [P.CCR],
  explanation: R`对偶作用下两侧稳定倾斜对象一一对应；用于 tubular 加权射影线上 $\tau^2$-稳定倾斜复形的分类。` },
{ source: "orbit-cat", target: "equivariant", type: "equiv", papers: [P.KOrbit, P.CCR],
  explanation: R`对有限群作用，轨道范畴与等变化范畴是对偶的两种"商"；Cibils–Marcos / Asashiba 型对偶在 CCR 中体现为 $(\mathcal A^G)^{\widehat G}\simeq\mathcal A$。` },
{ source: "equivariant", target: "orbifold", type: "tool", papers: [P.BW, P.CCR],
  explanation: R`orbifold 曲面可视为带 $\mathbb Z/2$ 作用的曲面之商；skew-gentle 代数也可由 gentle 代数的 $\mathbb Z/2$-斜群代数得到。` },
{ source: "hochschild", target: "equivariant", type: "apply", papers: [P.ACH],
  explanation: R`orbifold $[X/G]$ 的 Hochschild 同调分解为各 $g$-不动点轨迹的贡献，ACH 由导出交的 formality 给出这一分解。` },
];

window.KG_GRAPHS = window.KG_GRAPHS || {};
window.KG_GRAPHS["derived"] = {
  title: "导出范畴与高阶结构",
  description: "dg 范畴与 A∞、Morita 理论、轨道与 cluster 范畴、高阶 AR 理论、Fukaya 范畴",
  folder: "DG 代数 / Fukaya 范畴 / n-cluster tilting",
  hubs: ["dg-cat", "cluster-cat", "dz-ct", "fukaya"],
  nodes, edges,
};
})();
