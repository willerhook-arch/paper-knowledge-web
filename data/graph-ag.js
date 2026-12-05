// 代数几何与非交换几何知识网数据
// 结构同 graph-tau-tilting.js：nodes [{id,label,intro,papers,alsoIn}]，edges [{source,target,type,explanation,papers}]
(function () {
const R = String.raw;
const P = {
  August: "August - The Tilting Theory of Contraction Algebras",
  BD: "BD - Tilting on non-commutative rational projective curves",
  Birkar: "Birkar - Lectures on birational geometry",
  Bridgeland: "Bridgeland - Flops and derived categories",
  VdB: "Van den Bergh - Three-dimensional flops and non-commutative rings",
  Wemyss: "Wemyss - A lockdown survey on cDV singularities",
  CRZ: "CRZ - Geometric model for weighted projective lines of type (p,q)",
  Orlov: "Orlov - Twisted tensor product, smooth DG algebras, and noncommutative resolutions of singular curves",
  JKM: "JKM - The Derived Auslander-Iyama Correspondence",
  OPS: "OPS - A geometric model for the derived category of gentle algebras",
  CCR: "CCR - The dual actions, equivariant autoequivalences and stable tilting objects",
};

const nodes = [
// —— 双有理几何 ——
{ id: "mmp", label: "极小模型纲领 (MMP)", papers: [P.Birkar],
  intro: R`**框架** 对（对数）对 $(X,B)$，若 $K_X+B$ 非 nef，由锥定理取 $(K_X+B)$-负的极端射线 $R$ 作收缩 $\phi_R$：除子收缩、flip 或 Mori 纤维空间；重复直至得到极小模型（$K+B$ nef）或 Mori 纤维空间。

**主要定理**（BCHM 2010 等）klt 对、$B$ 大时 flip 存在、带标度的 MMP 终止，对数极小模型存在且有限多个；Birkar 讲义系统讲述锥定理、flip 存在性与非消失。` },

{ id: "sing-pairs", label: "对的奇点", papers: [P.Birkar, P.Wemyss],
  intro: R`**定义** 对 $(X,B)$、对数消解 $f:Y\to X$，$K_Y+B_Y=f^*(K_X+B)$，差异 $a(E)=-\mathrm{mult}_EB_Y$。终端：所有例外 $E$ 有 $a(E)>0$；canonical：$\ge0$；klt：$>-1$ 且 $\lfloor B\rfloor=0$；lc：$\ge-1$。

**三维** 终端 Gorenstein 奇点恰为孤立 cDV 奇点（Reid）。` },

{ id: "flop", label: "flop", papers: [P.Bridgeland, P.VdB, P.Wemyss],
  intro: R`**定义** 双有理映射 $X\dashrightarrow X^+$ 在小收缩 $f:X\to Z\leftarrow X^+:f^+$ 上，$K_X$ 对 $f$ 数值平凡（$K_X\equiv_f0$）；与 flip 对比（flip 使 $K$ 由负变正）。

**三维** 终端三维簇之间的双有理极小模型由一串 flop 相连（Kollár）；flop 的例外轨迹是 $\mathbb P^1$ 的链。` },

{ id: "crepant", label: "crepant 消解", papers: [P.Bridgeland, P.VdB],
  intro: R`**定义** 消解 $f:Y\to X$ 称 crepant：$f^*K_X=K_Y$。三维带终端（或 canonical Gorenstein）奇点的簇，其 crepant 消解若存在则彼此由 flop 相连。

**例** $A_n$ 曲面奇点的极小消解；conifold $xy-zw=0$ 的两个小消解（Atiyah flop）。` },

{ id: "bondal-orlov", label: "Bondal–Orlov 猜想", papers: [P.Bridgeland, P.VdB],
  intro: R`**猜想**（Bondal–Orlov）$X,X'$ 光滑射影、双有理且 $K$-等价（如由 flop 相连），则 $D^b(X)\simeq D^b(X')$。

**定理**（Bridgeland 2002）三维情形成立：带终端奇点的射影三维簇的两个 crepant 消解导出等价；Van den Bergh 给出非交换环版本证明，Chen 推广到 Gorenstein 情形。` },

{ id: "perverse", label: "perverse coherent sheaf", papers: [P.Bridgeland, P.VdB],
  intro: R`**定义**（Bridgeland）$f:X\to Y$ 满足 $\mathbb Rf_*\mathcal O_X=\mathcal O_Y$、纤维维数 $\le1$。$p=-1,0$ 时 $\,{}^p\mathrm{Per}(X/Y)$ 为 $D^b(X)$ 中满足 $\mathbb Rf_*E\in\mathrm{Coh}\,Y$ 等条件的倾斜心（由挠对倾斜 $\mathrm{Coh}\,X$）。

**定理** flop $X^+$ 是 $\,{}^{-1}\mathrm{Per}(X/Y)$ 中"点对象"的精细模空间；Van den Bergh：$\,{}^p\mathrm{Per}(X/Y)\simeq\mathrm{mod}\,A$，$A=\mathrm{End}(\mathcal P)$。` },

{ id: "fm-flop", label: "Fourier–Mukai 与 flop 函子", papers: [P.Bridgeland, P.August, P.Wemyss], alsoIn: ["ag-basic:derived-coh"],
  intro: R`**定义** 核 $\mathcal P\in D^b(X\times X')$ 给出 $\Phi_{\mathcal P}=\mathbb R p_{2*}(p_1^*(-)\otimes^{\mathbb L}\mathcal P)$。Orlov：光滑射影簇间的全忠实正合函子都是 FM 型。

**flop 函子** Bridgeland 的等价 $D^b(X)\to D^b(X^+)$ 由 $\mathcal O_{X\times_YX^+}$ 为核给出；flop–flop 合成 $X\to X^+\to X$ 是非平凡自等价（Donovan–Wemyss：沿收缩代数的扭）。` },

// —— 非交换侧 ——
{ id: "tilting-bundle", label: "倾斜丛 / 倾斜对象", papers: [P.VdB, P.BD],
  intro: R`**定义** $\mathcal T\in D(\mathrm{Qcoh}\,X)$ 紧、生成且 $\mathrm{Ext}^{i\neq0}(\mathcal T,\mathcal T)=0$。

**定理** 此时 $\mathbb R\mathrm{Hom}(\mathcal T,-):D^b(\mathrm{coh}\,X)\xrightarrow\sim D^b(\mathrm{mod}\,\mathrm{End}\,\mathcal T)$（$X$ 光滑时 $\mathrm{End}$ 有有限整体维数）。**例** Beilinson：$\bigoplus_{i=0}^n\mathcal O(i)$ 于 $\mathbb P^n$；Van den Bergh：纤维 $\le1$ 维的射影态射 $f:X\to\mathrm{Spec}\,R$ 上 $\mathcal O\oplus\mathcal M$ 为局部投射生成子。` },

{ id: "nccr", label: "非交换 crepant 消解 (NCCR)", papers: [P.VdB, P.Wemyss],
  intro: R`**定义**（Van den Bergh 2004）$R$ 正规 Gorenstein，$A=\mathrm{End}_R(M)$（$M$ 自反）称 NCCR：$A$ 是 CM $R$-模且 gl.dim $A=\dim R$。

**定理** 三维 Gorenstein 孤立终端奇点：crepant 消解 $Y$ 上的倾斜丛给出 NCCR $\mathrm{End}_R(M)$，且 $D^b(Y)\simeq D^b(A)$；所有 crepant 消解与所有 NCCR 都导出等价（Iyama–Reiten、Iyama–Wemyss）。` },

{ id: "cdv", label: "cDV 奇点", papers: [P.Wemyss, P.August],
  intro: R`**定义** 三维奇点 $R=\mathbb C[[x,y,z,t]]/(f)$ 称复合 Du Val（cDV）：$f=g(x,y,z)+t\,h(x,y,z,t)$，$g$ 定义 ADE 曲面奇点（一般超平面截面为 Du Val）。

**事实** 孤立 cDV = 三维终端 Gorenstein 奇点；有 flopping 收缩 $X\to\mathrm{Spec}\,R$ 时，其极小模型、NCCR、MM 模、收缩代数等都受 ADE 根系与 Weyl 群控制（Wemyss 综述）。` },

{ id: "contraction-alg", label: "收缩代数", papers: [P.August, P.Wemyss],
  intro: R`**定义**（Donovan–Wemyss）flopping 收缩 $f:X\to\mathrm{Spec}\,R$，$\Lambda=\mathrm{End}_R(R\oplus N)\simeq\mathrm{End}_X(\mathcal O\oplus\mathcal M)$；收缩代数 $\Lambda_{\mathrm{con}}=\Lambda/[R]$。

**性质** 有限维对称代数；表示非交换地形变 flopping 曲线；$\dim\Lambda_{\mathrm{con}}$ 决定 Gopakumar–Vafa 不变量；收缩代数是 2-term silting/τ-tilting 有限的（August）。` },

{ id: "hyperplane", label: "超平面排列与自等价群", papers: [P.August, P.Wemyss],
  intro: R`**定理**（August；Iyama–Wemyss）收缩代数的二项倾斜复形 ↔ 某（有限型 Weyl 群商的）实超平面排列 $\mathcal H$ 的房；倾斜 mutation = 穿墙。

**推论** 标准导出等价沿房的路径合成，给出 $\pi_1(\mathbb C^n\setminus\mathcal H_{\mathbb C})\to\mathrm{Auteq}\,D^b(X)$ 的忠实群作用（Hirano–Wemyss），并完整描述 $\Lambda_{\mathrm{con}}$ 的导出自等价群。` },

{ id: "dw-conj", label: "Donovan–Wemyss 猜想", papers: [P.August, P.JKM, P.Wemyss], alsoIn: ["derived"],
  intro: R`**猜想** 完备局部孤立 cDV 奇点 $R,R'$（有 flopping 收缩）：$R\cong R'\iff\Lambda_{\mathrm{con}}$ 与 $\Lambda'_{\mathrm{con}}$ 导出等价。

**证明** $\Rightarrow$：August 由倾斜理论证明同一 $R$ 的所有收缩代数导出等价；$\Leftarrow$：Jasso–Keller–Muro 导出 Auslander–Iyama 对应 + Keller 附录（由 $\underline{\mathrm{CM}}\,R$ 的唯一增强及 Hua–Keller 重建）。` },

// —— 曲线与非交换曲线 ——
{ id: "nc-curve", label: "非交换射影曲线 / Auslander 序", papers: [P.BD],
  intro: R`**定义**（Burban–Drozd）约化曲线 $X$ 上的 Auslander 序层 $\mathcal A=\mathcal End_X(\mathcal O\oplus\mathcal I)$（$\mathcal I$ 为奇点处的导子理想），$\mathbb X=(X,\mathcal A)$ 为非交换曲线；$\mathrm{coh}\,\mathbb X$ 整体维数 2。

**定理** 只有结点/尖点的约化有理射影曲线：$\mathbb X$ 有倾斜复形，故 $D^b(\mathrm{coh}\,\mathbb X)\simeq D^b(\Lambda)$，且 $D^-(\mathrm{coh}\,X)\hookrightarrow D^-(\Lambda)$ 全忠实。` },

{ id: "nc-resolution", label: "奇异曲线的非交换消解", papers: [P.Orlov, P.BD], alsoIn: ["derived"],
  intro: R`**定理**（Orlov）任意约化（奇异）有理曲线都有光滑真的非交换消解：$\mathrm{perf}\,C\hookrightarrow\mathrm{per}\,A$，$A$ 光滑真 dg 代数（扭张量积构造）。

**比较** Burban–Drozd 的 Auslander 序给出的消解整体维数 2；Orlov 的构造给出"极小"的：只有两个单模的有限维代数。` },

{ id: "nodal", label: "结点曲线的 gentle 倾斜代数", papers: [P.BD, P.OPS], alsoIn: ["brauer-gentle"],
  intro: R`**定理**（Burban–Drozd）Kodaira 圈（$\mathbb P^1$ 的圈 $I_n$）及结点有理曲线链对应的非交换曲线，其倾斜代数是 **gentle** 代数。

**几何** 由 OPS/LP，这些 gentle 代数的导出范畴是某曲面的部分卷绕 Fukaya 范畴，从而实现结点曲线 ↔ 曲面的同调镜像对称。` },

{ id: "wpl", label: "加权射影线", papers: [P.CRZ, P.CCR], alsoIn: ["brauer-gentle"],
  intro: R`**定义**（Geigle–Lenzing）权序列 $(p_1,\dots,p_t)$、点 $\lambda_i\in\mathbb P^1$，$\mathbb X=\mathbb P^1$ 上的分次环 $S=k[X_1,\dots,X_t]/(X_i^{p_i}-X_2^{p_2}+\lambda_iX_1^{p_1})$，$\mathrm{coh}\,\mathbb X=\mathrm{mod}^{\mathbb L}S/\mathrm{fl}$。

**定理** $\mathrm{coh}\,\mathbb X$ 遗传，有倾斜丛（典范代数）。CRZ：权型 $(p,q)$ 时 $\mathrm{coh}\,\mathbb X$ 有曲面模型（带标记点的环面/圆柱上的弧）；CCR：tubular 型上的 $\tau^2$-稳定倾斜复形。` },

{ id: "equivariant-ag", label: "等变化与 orbifold 曲线", papers: [P.CCR], alsoIn: ["derived:equivariant"],
  intro: R`**事实** 加权射影线可看作 $\mathbb P^1$ 或椭圆曲线在有限群作用下的 orbifold 商：$\mathrm{coh}\,\mathbb X\simeq(\mathrm{coh}\,E)^G$ 型等价。CCR 的对偶作用 $(\mathcal A^G)^{\widehat G}\simeq\mathcal A$ 在两边的稳定倾斜对象间建立对应。` },
];

const edges = [
// MMP
{ source: "mmp", target: "flop", type: "construct", papers: [P.Birkar],
  explanation: R`MMP 运行中 $K$-平凡的小收缩给出 flop；三维时任意两个极小模型由 flop 序列相连（Kawamata、Kollár）。` },
{ source: "mmp", target: "sing-pairs", type: "tool", papers: [P.Birkar],
  explanation: R`MMP 需在 klt/终端等奇点类中运行，每一步（除子收缩、flip）保持这一奇点类。` },
{ source: "sing-pairs", target: "cdv", type: "apply", papers: [P.Wemyss],
  explanation: R`Reid：三维终端 Gorenstein 奇点恰是孤立 cDV 奇点；极小模型的奇点都是此类。` },
{ source: "flop", target: "crepant", type: "equiv", papers: [P.Bridgeland, P.VdB],
  explanation: R`同一奇异三维簇的不同 crepant 消解彼此由 flop 相连；flop 本身保持 $K$（crepant）。` },
{ source: "crepant", target: "bondal-orlov", type: "apply", papers: [P.Bridgeland],
  explanation: R`Bondal–Orlov 猜想在三维的形式：两个 crepant 消解导出等价。` },
{ source: "perverse", target: "bondal-orlov", type: "tool", papers: [P.Bridgeland],
  explanation: R`Bridgeland 的证明：把 flop $X^+$ 实现为 $\,{}^{-1}\mathrm{Per}(X/Y)$ 中点对象的模空间，再由 Bridgeland–King–Reid 型论证得到 FM 等价。` },
{ source: "flop", target: "perverse", type: "construct", papers: [P.Bridgeland],
  explanation: R`flop 自然作为 perverse coherent sheaf 的模空间出现——这是 Bridgeland 论文的核心观察。` },
{ source: "bondal-orlov", target: "fm-flop", type: "construct", papers: [P.Bridgeland],
  explanation: R`等价由核 $\mathcal O_{X\times_YX^+}$ 的 FM 变换实现，即 flop 函子。` },

// NC
{ source: "perverse", target: "tilting-bundle", type: "equiv", papers: [P.VdB],
  explanation: R`Van den Bergh：perverse 心 $\,{}^p\mathrm{Per}(X/Y)$ 有投射生成子 $\mathcal P$（即倾斜丛），故 $\,{}^p\mathrm{Per}\simeq\mathrm{mod}\,\mathrm{End}(\mathcal P)$。` },
{ source: "tilting-bundle", target: "nccr", type: "construct", papers: [P.VdB],
  explanation: R`crepant 消解 $Y$ 上倾斜丛的端代数 $\mathrm{End}_Y(\mathcal P)\cong\mathrm{End}_R(f_*\mathcal P)$ 就是 NCCR（Van den Bergh 正是由此提出 NCCR 定义）。` },
{ source: "nccr", target: "bondal-orlov", type: "tool", papers: [P.VdB],
  explanation: R`flop 两侧 $Y,Y^+$ 都导出等价于同一个非交换环 $A$，于是 $D^b(Y)\simeq D^b(A)\simeq D^b(Y^+)$：Bridgeland 定理的非交换证明。` },
{ source: "crepant", target: "nccr", type: "generalize", papers: [P.VdB, P.Wemyss],
  explanation: R`NCCR 是 crepant 消解的非交换类比：当几何 crepant 消解不存在时 NCCR 仍可能存在（如某些商奇点）。` },
{ source: "cdv", target: "contraction-alg", type: "construct", papers: [P.Wemyss, P.August],
  explanation: R`对 cDV 奇点 $R$ 的 flopping 收缩，取 $\mathrm{End}_R(R\oplus N)$ 模去经过 $R$ 的态射，得到收缩代数。` },
{ source: "nccr", target: "contraction-alg", type: "construct", papers: [P.Wemyss],
  explanation: R`收缩代数是（极大修改代数 / NCCR）$\Lambda=\mathrm{End}_R(R\oplus N)$ 的稳定商 $\Lambda/[R]$。` },
{ source: "contraction-alg", target: "hyperplane", type: "equiv", papers: [P.August],
  explanation: R`August：收缩代数的二项倾斜复形 ↔ 超平面排列的房，mutation ↔ 穿墙；标准导出等价随房间路径合成。` },
{ source: "hyperplane", target: "fm-flop", type: "apply", papers: [P.August, P.Wemyss],
  explanation: R`穿墙等价对应几何上的 flop 函子，绕一圈（flop–flop）给出自等价；由此得 $\pi_1$ 的补空间在 $D^b(X)$ 上的忠实作用。` },
{ source: "contraction-alg", target: "dw-conj", type: "apply", papers: [P.August, P.JKM],
  explanation: R`猜想说收缩代数的导出等价类恰好分类奇点 $R$；August 证明同一 $R$ 的所有收缩代数导出等价（$\Rightarrow$ 方向）。` },
{ source: "cdv", target: "dw-conj", type: "apply", papers: [P.JKM, P.Wemyss],
  explanation: R`反方向需从 $\underline{\mathrm{CM}}\,R$（带 $2\mathbb Z$-cluster tilting 对象的唯一增强三角范畴）重建 $R$：JKM + Hua–Keller。` },

// curves
{ source: "tilting-bundle", target: "nc-curve", type: "apply", papers: [P.BD],
  explanation: R`Burban–Drozd 在非交换曲线 $\mathbb X$ 上构造倾斜复形，得到 $D^b(\mathrm{coh}\,\mathbb X)\simeq D^b(\Lambda)$。` },
{ source: "nc-curve", target: "nc-resolution", type: "construct", papers: [P.BD, P.Orlov],
  explanation: R`Auslander 序给出奇异曲线的非交换消解（gl.dim 2）；Orlov 进一步给出光滑真的极小非交换消解。` },
{ source: "nccr", target: "nc-resolution", type: "generalize", papers: [P.Orlov, P.VdB],
  explanation: R`同一理念的不同维数：用有限整体维数的非交换代数替代奇异几何，曲线情形对应 Orlov / Burban–Drozd，三维对应 NCCR。` },
{ source: "nc-curve", target: "nodal", type: "apply", papers: [P.BD],
  explanation: R`对 Kodaira 圈和结点链，倾斜复形的端代数是 gentle 代数。` },
{ source: "nodal", target: "wpl", type: "tool", papers: [P.CRZ, P.OPS],
  explanation: R`两者都有曲面几何模型：gentle 代数（OPS）与 $(p,q)$ 型加权射影线（CRZ）的导出范畴都用曲面上的弧/曲线描述。` },
{ source: "tilting-bundle", target: "wpl", type: "apply", papers: [P.CRZ],
  explanation: R`加权射影线有倾斜丛，端代数为典范代数（Geigle–Lenzing），因此 $D^b(\mathrm{coh}\,\mathbb X)$ 可用有限维代数研究。` },
{ source: "wpl", target: "equivariant-ag", type: "equiv", papers: [P.CCR],
  explanation: R`加权射影线 = 曲线在有限群作用下的 orbifold 商；等变化把 $\mathrm{coh}$ 与等变层范畴联系起来。` },
{ source: "equivariant-ag", target: "fm-flop", type: "tool", papers: [P.CCR],
  explanation: R`CCR 证明对偶作用两边的等变自等价群同构，提供了计算导出自等价群（含 FM 型自等价）的工具。` },
{ source: "hyperplane", target: "tilting-bundle", type: "tool", papers: [P.August],
  explanation: R`房间对应的倾斜复形在几何上对应各个极小模型上的倾斜丛 $\mathcal O\oplus\mathcal M$（Iyama–Wemyss 的 MM 模 ↔ 极小模型）。` },
];

window.KG_GRAPHS = window.KG_GRAPHS || {};
window.KG_GRAPHS["ag"] = {
  title: "代数几何前沿（非交换几何）",
  description: "双有理几何与 flop、导出等价、NCCR 与收缩代数、非交换曲线与加权射影线",
  folder: "代数几何前沿",
  hubs: ["flop", "nccr", "contraction-alg", "nc-curve"],
  nodes, edges,
};
})();
