// τ-tilting 与 silting 知识网数据
// 结构：nodes [{id,label,intro,papers,alsoIn}]，edges [{source,target,type,explanation,papers}]
// type: generalize 推广 | equiv 等价/双射 | construct 构造 | tool 工具/方法 | apply 应用 | counter 反例
// papers 里写论文笔记的文件名（不含 .md），下面 P 表给出简写。
(function () {
const R = String.raw;
const P = {
  AI: "AI - Silting mutation in triangulated  categories",
  AIR: "AIR - τ-tilting theory",
  AKL: "AKL - Recollements and tilting objects",
  AKLY: "AKLY - Ladders and simplicity of derived module categories",
  AMV: "AMV - Silting modules",
  AP: "AP - Wide subcategories and lattices of torsion classes",
  AihHonma: "AihHonma - When is the silting-discreteness inherited",
  Aihara: "Aihara - Tilting-connected symmetric algebras",
  AM: "AiharaMizuno - Classifying tilting complexes over preprojective algebras of Dynkin type",
  AH: "Angeleri Hugel - Silting objects",
  Asai: "Asai - Semibricks",
  BM: "BM - tau-exceptional sequences",
  BMM: "BMM - Support tau-tilting modules and semibricks over group graded algebras",
  BS: "BS - A geometric model for the module category of a string algebra",
  BST: "BST - Wall and Chamber Structure for finite-dimensional Algebras",
  BY: "BY - Ordered Exchange Graphs",
  Bondarko: "Bondarko - Weight structures vs. t-structures; weight filtrations, spectral sequences, and complexes (for motives and in general)",
  Bonometti: "Bonometti - Gluing silting objects along recollements of well generated triangulated categories",
  CSP: "CSP - Simple-minded systems and reduction for negative Calabi-Yau triangulated categories",
  DIJ: "DIJ - tau-tilting finite algebras, bricks and g-vectors",
  DIRRT: "DIRRT - Lattice theory of torsion classes- Beyond tau-tilting theory",
  Dugas: "Dugas - Some algebras that are not silting connected",
  EJR: "EJR - A reduction theorem for τ-rigid modules",
  GHtri: "GaoHuang - Silting Modules over Triangular Matrix Rings",
  GHsplit: "GaoHuang - Support tau-Tilting Modules under Split-by-Nilpotent Extensions",
  GaoXie: "GaoXie - Support tau-tilting modules over one-point extensions",
  HHZ: "HHZ - Torsion pairs and recollements of extriangulated categories",
  HI: "HaniharaIyama - Silting correspondences and Calabi-Yau dg algebras",
  IJY: "IJY - Intermediate co-t-structures, two-term silting objects, tau-tilting modules, and torsion classes",
  IT: "IT - Noncrossing partitions and representations of quivers",
  IYquot: "IY - Quotients of triangulated categories and Equivalences of Buchweitz, Orlov and Amiot--Guo--Keller",
  IYred: "IY - Silting reduction and Calabi--Yau reduction of triangulated categories",
  IyamaJin: "IyamaJin - Positive Fuss-Catalan numbers and simple-minded systems in negative Calabi-Yau categories",
  Jasso: "Jasso - Reduction of τ-tilting modules and torsion pairs",
  Jin: "Jin - Reductions of triangulated categories and simple-minded collections",
  KKKMM: "KKKMM - tau-tilting theory and silting theory of skew group algebra extensions",
  KY: "KY - Silting objects, simple-minded collections, t-structures and co-t-structures for finite-dimensional algebras",
  LV: "LV - t-structures via recollements for piecewise hereditary algebras",
  LVY: "LVY - Glueing silting objects",
  LZgor: "LiZhang - A construction of Gorenstein projective tau-tilting modules",
  LZtriv: "LiZhang - Tau-tilting modules over trivial extensions",
  MS: "MS - Torsion classes, wide subcategories and localisations",
  MZ: "MZ - Lifting and restricting t-structures",
  MaHuang: "MaHuang - Torsion Pairs in Recollements of Abelian Categories",
  MXZ: "MaXieZhao - Support tau-tilting modules and recollements",
  MW: "MiyamotoWang - Representation-finite tensor product of simply connected algebras",
  NSZ: "NSZ - Silting Theory in triangulated categories with coproducts",
  PPP: "PPP - Non-kissing complexes and tau-tilting for gentle algebras",
  PPW: "PPW - Galois Coverings, tau-Rigidity and Mutations",
  PZ: "PZ - Co-t-structures, cotilting and cotorsion pairs",
  Plamondon: "Plamondon - tau-tilting finite gentle algebras are representation-finite",
  SPP: "SPP - Functorially finite hearts, simple-minded systems in negative cluster categories, and noncrossing partitions",
  SZ: "SZ - Lifting of recollements and gluing of partial silting sets",
  Suarez: "Suarez - tau-tilting modules over one-point extensions by a projective module",
  SZcosilt: "SunZhang - A note on gluing cosilting objects",
  SZsmc: "SunZhang - Gluing simple-minded collections in triangulated categories",
  Thomas: "Thomas - An introduction to the lattice of torsion classes",
  Treffinger: "Treffinger - tau-tilting theory -- An introduction",
  Zbrick: "Zhang - A construction of support tau-tilting modules over tau-tilting finite algebras",
  Zladder: "Zhang - Gluing support tau-tilting modules via symmetric ladders of height 2",
  ZH: "ZhangHuang - G-stable support tau-tilting modules",
};

const nodes = [
// ---------- 核心：τ-tilting ----------
{ id: "tau-rigid", label: "τ-rigid 模", papers: [P.AIR, P.DIJ, P.Treffinger, P.PPW, P.EJR],
  intro: R`**定义** $A$ 为有限维代数，$M\in\mathrm{mod}\,A$ 称为 τ-rigid，若 $\mathrm{Hom}_A(M,\tau M)=0$。τ-rigid 对 $(M,P)$：$M$ τ-rigid，$P$ 投射且 $\mathrm{Hom}_A(P,M)=0$。

**基本事实** τ-rigid 蕴含 rigid（$\mathrm{Ext}^1(M,M)=0$）；由 Auslander–Reiten 公式，$M$ τ-rigid $\iff$ $\mathrm{Fac}\,M\subseteq{}^{\perp}(\tau M)$。基本 τ-rigid 对满足 $|M|+|P|\le n=|A|$。` },

{ id: "stt", label: "support τ-tilting 模", papers: [P.AIR, P.Treffinger, P.AMV, P.IJY],
  intro: R`**定义** τ-rigid 对 $(M,P)$ 称为 support τ-tilting，若 $|M|+|P|=|A|$；等价地 $M$ 是 $A/\langle e\rangle$ 上的 τ-tilting 模（$|M|=|A/\langle e\rangle|$），$P=eA$。

**AIR 主定理** (1) 几乎完全的 support τ-tilting 对恰有两个补，由此定义 mutation；(2) 存在双射
$$\text{s}\tau\text{-tilt}\,A \;\leftrightarrow\; \text{f-tors}\,A \;\leftrightarrow\; \text{2-silt}\,A,$$
2-CY tilted 时再 $\leftrightarrow$ cluster-tilting 对象。这是“经典倾斜理论在 mutation 意义下的完备化”。` },

{ id: "tilting-mod", label: "倾斜模", papers: [P.AIR, P.AKL, P.AMV],
  intro: R`**定义**（经典）$T\in\mathrm{mod}\,A$ 称为倾斜模，若 $\mathrm{pd}\,T\le1$，$\mathrm{Ext}^1(T,T)=0$，且 $|T|=|A|$。

**事实** 倾斜模 = 忠实的 τ-tilting 模。经典理论的缺陷：几乎完全倾斜模可能只有一个补，mutation 不总可做——这正是 τ-tilting 理论要弥补的。大（无限生成）倾斜模推广到任意环，见 silting 模。` },

{ id: "tors", label: "函子有限挠类", papers: [P.AIR, P.DIJ, P.IJY, P.MS, P.Treffinger],
  intro: R`**定义** 挠对 $(\mathcal T,\mathcal F)$：$\mathrm{Hom}(\mathcal T,\mathcal F)=0$ 且每个模有短正合列 $0\to tM\to M\to M/tM\to0$。挠类 $\mathcal T$ 是对商与扩张闭的满子范畴；函子有限 = 在 $\mathrm{mod}\,A$ 中共变且反变有限。

**定理**（AIR）$M\mapsto\mathrm{Fac}\,M$ 给出 $\text{s}\tau\text{-tilt}\,A\cong\text{f-tors}\,A$，且是偏序同构（按包含序）。（DIJ）全部挠类都函子有限 $\iff$ $A$ τ-tilting 有限。` },

{ id: "two-term-silting", label: "二项 silting 复形", papers: [P.AIR, P.IJY, P.AMV, P.KY],
  intro: R`**定义** $K^b(\mathrm{proj}\,A)$ 中集中在 $-1,0$ 两个位置的 silting 复形 $P^{-1}\to P^0$。

**定理**（AIR）$(M,P)\mapsto (P_1\oplus P\xrightarrow{(f,0)}P_0)$，其中 $P_1\xrightarrow{f}P_0\to M\to0$ 为极小投射表现，给出 $\text{s}\tau\text{-tilt}\,A\cong\text{2-silt}\,A$，且与 mutation、偏序相容。（IJY）推广到一般三角范畴：二项 silting $\leftrightarrow$ 中间余 t-结构。` },

{ id: "silting", label: "silting 对象", papers: [P.AI, P.KY, P.AH, P.Aihara, P.BY],
  intro: R`**定义** 三角范畴 $\mathcal T$ 中对象 $S$ 称为 presilting，若 $\mathrm{Hom}(S,S[i])=0\ (i>0)$；若还有 $\mathrm{thick}\,S=\mathcal T$，称为 silting。

**基本理论**（Aihara–Iyama）silting 对象构成偏序集：$S\ge T\iff\mathrm{Hom}(S,T[i])=0\ (i>0)$；不可约 silting mutation 总可做，且 mutation 箭图 = 偏序的 Hasse 箭图；$K^b(\mathrm{proj}\,A)$ 中 silting 对象的直和项个数恒为 $|A|$。` },

{ id: "tilting-cx", label: "倾斜复形", papers: [P.AI, P.Aihara, P.AM, P.AKL],
  intro: R`**定义** silting 对象 $T$ 若还满足 $\mathrm{Hom}(T,T[i])=0\ (i<0)$，即 $\mathrm{Hom}(T,T[i])=0\ (i\ne0)$，称为倾斜（tilting）。

**Rickard 定理** $K^b(\mathrm{proj}\,A)$ 中存在倾斜复形 $T$ 且 $\mathrm{End}(T)\cong B$ $\iff$ $D^b(\mathrm{mod}\,A)\simeq D^b(\mathrm{mod}\,B)$。倾斜 mutation 不总可做；对称代数上 silting mutation 保持 tilting（Aihara）。` },

{ id: "mutation", label: "变换 (mutation)", papers: [P.AI, P.AIR, P.Aihara, P.BY],
  intro: R`**定义**（silting）$S=X\oplus M$，取极小左 $\mathrm{add}\,M$-逼近 $X\xrightarrow{f}M'$，补成三角 $X\to M'\to Y\to X[1]$，则 $\mu^-_X(S)=Y\oplus M$ 仍是 silting（左 mutation），右 mutation 对偶。

**相容性**（AIR）support τ-tilting 的 mutation（替换唯一的另一个补）与二项 silting mutation、2-CY 下 cluster-tilting mutation 完全对应；$\mu$ 只在两个补中切换，偏序上恰为 Hasse 箭图的一条箭头。` },

{ id: "hasse", label: "偏序与交换图", papers: [P.AI, P.AIR, P.BY, P.DIRRT],
  intro: R`**内容** $\text{s}\tau\text{-tilt}\,A$、$\text{silt}\,A$ 都是偏序集，其 Hasse 箭图恰为（左）mutation 图。

**Brüstle–Yang** 把挠对、t-结构、余 t-结构、silting、SMC、support τ-tilting、cluster-tilting 等的交换图统一公理化为“有序交换图”，并整理它们之间的全部双射与相容性。有限情形，极大链 = 极大绿序列。` },

{ id: "bongartz", label: "Bongartz 补", papers: [P.AIR, P.Jasso, P.Aihara, P.AMV],
  intro: R`**定理**（AIR）任意 τ-rigid 模 $U$ 可补成 τ-tilting 模：$T_U=P(\,{}^{\perp}(\tau U))$，即挠类 $\,{}^{\perp}(\tau U)$ 的 Ext-投射对象，称为 Bongartz 补；它是以 $U$ 为直和项的 support τ-tilting 模中**最大**的，最小者为 $P(\mathrm{Fac}\,U)$。

silting 情形的 Bongartz 型引理不总成立，Aihara 给出充分条件；silting 模情形见 AMV。` },

{ id: "2cy-cto", label: "cluster-tilting 对象", papers: [P.AIR, P.IT, P.ZH, P.IYred], alsoIn: ["derived:cluster-cat"],
  intro: R`**定义** 2-CY 三角范畴 $\mathcal C$ 中 $T$ 称为 cluster-tilting，若 $\mathrm{add}\,T=\{X\mid\mathrm{Hom}(T,X[1])=0\}$。

**定理**（AIR，2-CY tilted）$A=\mathrm{End}_{\mathcal C}(T)$ 时，$\mathrm{c\text{-}tilt}\,\mathcal C\cong\text{s}\tau\text{-tilt}\,A$，$X\mapsto(\mathrm{Hom}(T,X),\ldots)$；mutation 对应。cluster 范畴中 cluster-tilting 对象 ↔ cluster 代数的 cluster。` },

// ---------- 有限性、brick、g-向量 ----------
{ id: "tau-finite", label: "τ-tilting 有限", papers: [P.DIJ, P.Plamondon, P.Zbrick, P.KKKMM, P.MW],
  intro: R`**定义** $A$ 称为 τ-tilting 有限，若只有有限多个（同构类）基本 support τ-tilting 模。

**DIJ 定理** 以下等价：(1) $A$ τ-tilting 有限；(2) 所有挠类都函子有限；(3) 只有有限多个 brick。此时 g-向量扇是完备的，$\text{s}\tau\text{-tilt}\,A$ 是有限格。有限表示型 ⇒ τ-tilting 有限，反之不然；但对 gentle 代数两者等价（Plamondon）。` },

{ id: "brick", label: "brick", papers: [P.DIJ, P.Asai, P.DIRRT, P.Thomas],
  intro: R`**定义** $B$ 称为 brick，若 $\mathrm{End}_A(B)$ 是除环。

**DIJ** brick–τ-rigid 对应：$M\mapsto M/\mathrm{rad}_{\mathrm{End}(M)}M$ 给出 不可分解 τ-rigid 模 $\to$ brick 的单射，像为“有限”brick；τ-tilting 有限时为双射。brick 也给挠类格 Hasse 箭头的标签（brick labelling）。` },

{ id: "semibrick", label: "semibrick", papers: [P.Asai, P.BMM, P.GaoXie, P.Zbrick],
  intro: R`**定义** 两两 Hom-正交的 brick 之集 $\mathcal S$（$\mathrm{Hom}(S_i,S_j)=0,\ i\ne j$）。左有限：$\mathsf T(\mathcal S)$ 函子有限。

**Asai 定理** 典范双射
$$\text{s}\tau\text{-tilt}\,A\;\leftrightarrow\;\text{f}_L\text{-sbrick}\,A\;\leftrightarrow\;\text{2-smc}\,A,$$
$M\mapsto \mathrm{ind}(M/\mathrm{rad}_{\mathrm{End}M}M)$。semibrick ↔ wide 子范畴（Ringel）。统一了 Koenig–Yang 与 Ingalls–Thomas 双射。` },

{ id: "g-vector", label: "g-向量与 g-扇", papers: [P.AIR, P.DIJ, P.BST, P.PPP],
  intro: R`**定义** $M$ 的极小投射表现 $P_1\to P_0\to M\to0$，$g^M=[P_0]-[P_1]\in K_0(\mathrm{proj}\,A)\cong\mathbb Z^n$；对 $(M,P)$ 取 $g^M-g^P$。

**定理**（AIR）不同 τ-rigid 对的 g-向量不同，support τ-tilting 对的 g-向量构成 $\mathbb Z^n$ 的基。（DIJ）锥 $C(M,P)$ 构成单纯扇 $\Sigma(A)$；τ-tilting 有限时完备，同胚于 $S^{n-1}$。` },

{ id: "wall-chamber", label: "墙与房结构", papers: [P.BST, P.Treffinger],
  intro: R`**定义** 对 $\theta\in\mathbb R^n$，King 稳定性：$M$ θ-半稳定若 $\theta(M)=0$ 且其商 $N$ 满足 $\theta(N)\ge0$。墙 $\mathcal D(M)=\{\theta\mid M\ \theta\text{-半稳定}\}$，房 = 去掉所有墙闭包后的连通分支。

**BST 定理** 房 ↔ support τ-tilting 模：每个房恰是某个 g-向量锥的内部（取适当对偶）；墙由 brick 支撑。每个极大绿序列由一条 D-generic 路径诱导。` },

{ id: "mgs", label: "极大绿序列", papers: [P.BST, P.Zladder, P.Treffinger],
  intro: R`**定义** 从 $A$ 到 $0$ 的有限 mutation 序列，每步都是“绿”（向下）mutation；等价地，$\text{s}\tau\text{-tilt}\,A$ 的 Hasse 箭图中从最大元 $A$ 到最小元 $0$ 的有限极大链。

**结果** 由 brick/c-向量记录；BST：每个极大绿序列 = 墙–房结构中一条 D-generic 路径穿过的墙序列。粘合（Zhang）可从三角矩阵代数的两端构造极大绿序列。` },

// ---------- 格论与 wide ----------
{ id: "lattice", label: "挠类格", papers: [P.DIRRT, P.Thomas, P.AP, P.PPP],
  intro: R`**内容** $\mathrm{tors}\,A$ 按包含序是完备格：交即交集，并为 $\mathsf T(\bigcup\mathcal T_i)$。

**DIRRT 定理** $\mathrm{tors}\,A$ 是完全半分配、双代数、完全同余一致的格；Hasse 箭头 $\mathcal T\to\mathcal U$ 有唯一 brick 标签（$\mathcal T\cap\mathcal U^{\perp}$ 中唯一 brick），并刻画格同余为代数商 $A\to A/I$ 诱导的 $\mathrm{tors}\,A\to\mathrm{tors}\,A/I$。` },

{ id: "wide", label: "wide 子范畴", papers: [P.IT, P.MS, P.AP, P.Asai],
  intro: R`**定义** $\mathrm{mod}\,A$ 中对核、余核、扩张闭的满子范畴（正合阿贝尔子范畴）。

**对应** Ingalls–Thomas（遗传）：f.g. wide ↔ f.g. 挠类 ↔ cluster-tilting；Marks–Šťovíček：一般有限维代数 $\mathcal W\mapsto\mathsf T(\mathcal W)$ 单射，有限表示型时双射；wide 子范畴 ↔ semibrick（单对象集）。AP：wide 区间 $[\mathcal U,\mathcal T]\cong\mathrm{tors}(\mathcal U^{\perp}\cap\mathcal T)$。` },

// ---------- 约化 ----------
{ id: "tau-reduction", label: "τ-tilting 约化", papers: [P.Jasso, P.AP, P.BM, P.EJR],
  intro: R`**Jasso 定理** $U$ 基本 τ-rigid，$C=\mathrm{End}(T_U)/[U]$（$T_U$ 为 Bongartz 补），则 τ-垂直范畴 $U^{\perp}\cap{}^{\perp}(\tau U)\simeq\mathrm{mod}\,C$，且
$$\{T\in\text{s}\tau\text{-tilt}\,A\mid U\in\mathrm{add}\,T\}\;\cong\;\text{s}\tau\text{-tilt}\,C$$
为偏序同构；对应挠类区间 $[\mathrm{Fac}\,U,{}^{\perp}(\tau U)]\cong\mathrm{tors}\,C$。与 silting 约化、2-CY 约化相容。

另一种约化（EJR）：$I\subseteq Z(A)\cap\mathrm{rad}A$ 生成的理想，$\text{s}\tau\text{-tilt}\,A\cong\text{s}\tau\text{-tilt}\,A/I$。` },

{ id: "silting-reduction", label: "silting 约化", papers: [P.IYred, P.AI, P.IYquot],
  intro: R`**Iyama–Yang 定理** $P$ 为 presilting，$\mathcal U=\mathcal T/\mathrm{thick}\,P$（Verdier 商）。则 $\mathcal U\simeq\mathcal Z/[P]$，其中 $\mathcal Z={}^{\perp}(P[>0])\cap(P[<0])^{\perp}$；且
$$\{\text{含 }P\text{ 的 silting}\}\;\cong\;\text{silt}\,\mathcal U$$
为偏序同构。Aihara–Iyama 最初的 silting 约化即此情形。` },

{ id: "cy-reduction", label: "Calabi–Yau 约化", papers: [P.IYred, P.Jasso],
  intro: R`**Iyama–Yoshino** $d$-CY 三角范畴 $\mathcal C$、刚性子范畴 $\mathcal P$，子商 $\mathcal Z/[\mathcal P]$（$\mathcal Z={}^{\perp}(\mathcal P[1..d-1])$）仍是 $d$-CY 三角范畴，含 $\mathcal P$ 的 $d$-cluster tilting ↔ 约化范畴中的 $d$-cluster tilting。

**IY 2014** Amiot–Guo–Keller 的 cluster 范畴构造把 silting 约化送到 CY 约化：$\mathcal C(\Pi)$ 的约化 = 约化后 dg 代数的 cluster 范畴。` },

{ id: "smc-reduction", label: "SMC / SMS 约化", papers: [P.Jin, P.CSP],
  intro: R`**Jin** 三角范畴 $\mathcal T$ 中 pre-SMC $\mathcal R$，构造三角范畴 $\mathcal U$ 使
$$\{\mathcal T\text{ 中含 }\mathcal R\text{ 的 SMC}\}\leftrightarrow\{\mathcal U\text{ 的 SMC}\},$$
是 silting 约化的“单对象”对偶版；并给出 SMC 四元组下奇点范畴的 Buchweitz 型定理。

**CSP** $(-w)$-CY 范畴中 SMS 的约化（仿 Iyama–Yoshino，用 simple-minded mutation pair）；Jin 证明它是 SMC 约化的影子。` },

{ id: "tau-exc", label: "τ-例外序列", papers: [P.BM],
  intro: R`**定义**（Buan–Marsh）$(X_1,\dots,X_t)$ 称为 τ-例外序列，若 $X_t$ 是 $\mathrm{mod}\,A$ 中的 τ-rigid brick 型对象，且 $(X_1,\dots,X_{t-1})$ 是 τ-垂直范畴 $J(X_t)=X_t^{\perp}\cap{}^{\perp}\tau X_t$ 中的 τ-例外序列（递归）。

**定理** 长度 $t$ 的带符号 τ-例外序列 ↔ 有 $t$ 个直和项的有序基本 support τ-rigid 对。遗传时退化为 Igusa–Todorov 的（带符号）例外序列。` },

// ---------- silting 结构理论 ----------
{ id: "smc", label: "simple-minded collection", papers: [P.KY, P.Asai, P.SZsmc, P.Jin],
  intro: R`**定义** 三角范畴中对象集 $\{X_1,\dots,X_n\}$：$\mathrm{Hom}(X_i,X_j[<0])=0$，$\mathrm{End}(X_i)$ 是除环，$\mathrm{Hom}(X_i,X_j)=0\ (i\ne j)$，且 $\mathrm{thick}\{X_i\}=\mathcal T$。典型例：$D^b(\mathrm{mod}\,A)$ 中的单模。

**Koenig–Yang** $D^b(\mathrm{mod}\,\Lambda)$ 的 SMC ↔ $K^b(\mathrm{proj}\,\Lambda)$ 的 silting（$\mathrm{Hom}(S_i,X_j[m])=\delta_{ij}\delta_{m0}k$ 的“对偶基”）。二项 SMC ↔ semibrick（Asai）。` },

{ id: "t-str", label: "t-结构", papers: [P.KY, P.LV, P.NSZ, P.MZ, P.AH],
  intro: R`**定义**（BBD）$(\mathcal D^{\le0},\mathcal D^{\ge0})$：$\mathcal D^{\le0}[1]\subseteq\mathcal D^{\le0}$，$\mathrm{Hom}(\mathcal D^{\le0},\mathcal D^{\ge1})=0$，每个对象有截断三角。心 $\mathcal H=\mathcal D^{\le0}\cap\mathcal D^{\ge0}$ 是阿贝尔范畴。

**结果** (KY) silting ↔ 心为长度范畴的有界 t-结构，$S\mapsto(S[<0]^{\perp},S[>0]^{\perp})$；(NSZ) 带余积时 partial silting ↔ 由余心生成的 t-结构；(MZ) $D^b(\mathrm{mod}A)$ 的中间 t-结构可提升到 $D(\mathrm{Mod}A)$ 的紧生成 t-结构。` },

{ id: "co-t", label: "余 t-结构 / 权结构", papers: [P.Bondarko, P.KY, P.IJY, P.PZ, P.AH],
  intro: R`**定义**（Bondarko 权结构 = Pauksztello 余 t-结构）$(\mathcal A,\mathcal B)$：$\mathcal A[-1]\subseteq\mathcal A$，$\mathcal B[1]\subseteq\mathcal B$，$\mathrm{Hom}(\mathcal A,\mathcal B[1])=0$，每个对象有截断三角；余心 $\mathcal A\cap\mathcal B$ 一般不是阿贝尔范畴（是加法范畴）。

**结果** 有界余 t-结构 ↔ silting 子范畴（余心 = $\mathrm{add}\,S$）（AI、KY、Bondarko）；中间余 t-结构 ↔ 二项 silting（IJY）↔ 扩展余心中的完全余挠对（PZ）。t-结构与权结构可以“相邻”（adjacent）。` },

{ id: "silting-discrete", label: "silting-discrete", papers: [P.AM, P.AihHonma, P.AH, P.KKKMM],
  intro: R`**定义** 三角范畴称为 silting-discrete，若对任意 silting $S$ 与 $\ell>0$，满足 $S\ge T\ge S[\ell]$ 的 silting $T$ 只有有限多个。

**Aihara–Mizuno 判据** 等价于：对每个 silting $S$，$\{T\mid S\ge T\ge S[1]\}$ 有限（即 $\mathrm{End}(S)$ 都 τ-tilting 有限）。silting-discrete ⇒ silting-connected。（Aihara–Honma）全三角子范畴、幂等截断 $e\Lambda e$、同调满同态像继承 silting-discrete 性。` },

{ id: "silting-connected", label: "silting 连通性", papers: [P.AI, P.Aihara, P.AM, P.Dugas],
  intro: R`**问题**（Aihara–Iyama）$K^b(\mathrm{proj}\,A)$ 中任意两个 silting 对象能否由迭代不可约 mutation 连接？

**已知** 局部、遗传、典范代数（AI），有限表示型对称代数（Aihara，tilting-connected），silting-discrete 代数（AM）都成立。**反例**：Dugas 构造的代数，其 silting 箭图有无穷多个连通分支（用球面扭转与自同构扭转）。` },

// ---------- recollement 与粘合 ----------
{ id: "recollement", label: "recollement", papers: [P.AKL, P.AKLY, P.LV, P.SZ, P.AihHonma],
  intro: R`**定义** 三角（或阿贝尔）范畴的 recollement $\mathcal D'\rightleftarrows\mathcal D\rightleftarrows\mathcal D''$：六个函子 $i^*,\,i_*=i_!,\,i^!$ 与 $j_!,\,j^*,\,j_*$，满足伴随、$i_*,j_!,j_*$ 满忠实、$j^*i_*=0$ 及粘合三角。模型：幂等元 $e$ 给出 $\mathrm{mod}\,A/AeA\to\mathrm{mod}\,A\to\mathrm{mod}\,eAe$。

**AKL** 导出范畴 $D(\mathrm{Mod}R)$ 的 recollement 与倾斜对象互相构造；同调环满同态 / 泛局部化提供 recollement。` },

{ id: "gluing", label: "沿 recollement 粘合", papers: [P.LVY, P.LV, P.SZ, P.Bonometti, P.MXZ, P.MaHuang, P.HHZ, P.SZsmc, P.SZcosilt, P.Zbrick, P.Zladder],
  intro: R`**思想** 给定 recollement $(\mathcal D',\mathcal D,\mathcal D'')$，由两端的结构粘出中间的结构：BBD 粘合 t-结构 $\mathcal D^{\le0}=\{X\mid i^*X\in\mathcal D'^{\le0},\,j^*X\in\mathcal D''^{\le0}\}$。

**已知粘合** t-结构（BBD, LV）、余 t-结构与 silting（LVY；非紧情形 SZ, Bonometti）、SMC（Sun–Zhang）、cosilting（Sun–Zhang）、挠对（Ma–Huang 阿贝尔, HHZ 外三角）、support τ-tilting 与 semibrick（Ma–Xie–Zhao, Zhang）。一般需要检查与偏序和 mutation 的相容性。` },

{ id: "ladder", label: "recollement 的 ladder", papers: [P.AKLY, P.Zladder],
  intro: R`**定义**（AKLY）recollement 的 ladder：一列 recollement，每层的函子向上/向下继续有伴随，形成“梯子”；高度 = 层数。

**结果** ladder 高度控制 recollement 能否在 $D,D^-,D^b,K^b(\mathrm{proj})$ 之间提升/限制，并刻画各层的导出单性；给出有限维代数导出 Jordan–Hölder 定理的反例。高度 2 的对称 ladder 下可显式粘合 support τ-tilting 模（Zhang）。` },

// ---------- 大 silting / cosilting ----------
{ id: "large-silting", label: "silting 模 / 大 silting", papers: [P.AMV, P.NSZ, P.AH, P.MZ, P.Bonometti, P.GHtri],
  intro: R`**定义**（AMV）任意环 $R$，$T$ 是 silting 模若存在投射表现 $P_1\xrightarrow{\sigma}P_0\to T\to0$ 使 $\mathrm{Gen}\,T=\mathcal D_\sigma=\{X\mid\mathrm{Hom}(\sigma,X)\text{ 满}\}$。

**结果** silting 模同时推广大倾斜模与 support τ-tilting 模（有限维时 f.g. silting = support τ-tilting）；silting 模 ↔ 二项 silting 复形（大）↔ 某些 t-结构与余 t-结构。带余积三角范畴中非紧 silting ↔ t-结构（NSZ）。` },

{ id: "cosilting", label: "cosilting", papers: [P.AH, P.SZcosilt],
  intro: R`**定义** silting 的对偶：$C$ 称为 cosilting，若对任意集合 $I$ 有 $\mathrm{Hom}(C^{I},C[i])=0\ (i>0)$，且 $\mathrm{Prod}\,C$ 余生成整个范畴；在 $D(\mathrm{Mod}R)$ 中 cosilting 复形对应的 t-结构心是 Grothendieck 范畴。

**结果** cosilting 模 / 对象总是纯内射（pure-injective）；纯内射 cosilting 对象可沿 recollement 粘合，并与 cosilting mutation（Angeleri Hügel–Laking–Šťovíček–Vitória）相容（Sun–Zhang）。` },

// ---------- 负 CY 与组合 ----------
{ id: "sms", label: "w-SMS（负 CY）", papers: [P.CSP, P.IyamaJin, P.SPP, P.Jin], alsoIn: ["derived:neg-cy", "brauer-gentle"],
  intro: R`**定义** $(-w)$-CY 三角范畴中的 $w$-simple-minded system：brick 集 $\mathcal S$，两两 Hom 正交，$\mathrm{Hom}(\mathcal S,\mathcal S[-k])=0\ (0<k<w)$，且扩张闭包 $(\mathcal S)*\cdots*(\mathcal S[1-w])$ 为整个范畴。$w=1$ 时即 Riedtmann 型 SMS。

**定理** 负 cluster 范畴 $\mathcal C_{-w}(kQ)$ 中的 $w$-SMS ↔ $D^b(kQ)$ 中落在基本区域的 SMC（SPP，任意无圈 $Q$）↔ $D^{\le0}\cap D^{\ge1-w}$ 中的 silting（Iyama–Jin，Dynkin）。` },

{ id: "noncrossing", label: "非交叉划分 / Fuss–Catalan", papers: [P.IT, P.IyamaJin, P.SPP],
  intro: R`**内容** 有限 Coxeter 群 $W$ 的非交叉划分 $NC(W)$ = 区间 $[1,c]$（绝对序），个数为 Catalan 数 $\prod(h+e_i+1)/(e_i+1)$；$w$-版本个数为 Fuss–Catalan 数，正部分为 $C^+_w(W)$。

**表示论实现** Ingalls–Thomas：$NC(W)$ ↔ $kQ$ 的 f.g. wide 子范畴 ↔ cluster-tilting 对象；Iyama–Jin：$d$-SMS 个数 $=C^+_d(W)$；SPP：$w$-SMS ↔ 正 $w$-非交叉划分（任意无圈箭图）。` },

// ---------- 代数构造下的 τ-tilting ----------
{ id: "group-action", label: "群作用与 G-稳定", papers: [P.ZH, P.KKKMM, P.BMM, P.EJR],
  intro: R`**设定** 有限群 $G$ 作用于 $\Lambda$，斜群代数 $A=\Lambda*G$；或强 $G$-分次代数 $A$ 以 $B=A_1$ 为单位分量。

**结果**（Zhang–Huang）G-稳定版 AIR 双射；（KKKMM）限制–诱导给出偏序同构：$\Lambda$ 上 G-稳定 support τ-tilting ≅ $A$ 上 $(\mathrm{mod}\,G)$-稳定 support τ-tilting，silting 同理；（BMM）$B$ 自入射时 $(M,P)$ 诱导仍是 support τ-tilting ⇔ $M$ 是 G-不变的（Clifford 理论）。` },

{ id: "galois-cover", label: "Galois 覆盖", papers: [P.PPW],
  intro: R`**设定** Galois $G$-覆盖 $F:B\to A$，$G$ 无挠且在局部有界范畴 $B$ 上自由作用，push-down 函子 $F_\lambda:\mathrm{mod}\,B\to\mathrm{mod}\,A$。

**PPW 定理** $(G,\tau_B)$-rigid 子范畴、support $(G,\tau_B)$-tilting 对经 $F_\lambda$ 送到 $\tau_A$-rigid 模、support $\tau_A$-tilting 对，且与 mutation 交换；由此可从覆盖传递 τ-tilting 有限性。` },

{ id: "extensions", label: "扩张与矩阵代数", papers: [P.Suarez, P.GaoXie, P.GHtri, P.GHsplit, P.LZtriv, P.LZgor, P.MW],
  intro: R`**问题** 代数构造（一点扩张、三角矩阵环、平凡扩张、分裂幂零扩张、张量积）如何传递 support τ-tilting 模。

**代表结果** 投射一点扩张 $B[P]$：扩张/限制保持 sτ-tilting，Hasse 箭图全嵌入（Suárez）；任意一点扩张 $|\text{s}\tau\text{-tilt}\,A[X]|\ge2|\text{s}\tau\text{-tilt}\,A|$（Gao–Xie）；三角矩阵环 $\begin{pmatrix}\Lambda&0\\M&\Gamma\end{pmatrix}$：$(X,0)\oplus(Y\otimes M,Y)$ silting ⇔ $X,Y$ silting 且 $Y\otimes M\in\mathrm{Gen}X$（Gao–Huang）；分裂幂零扩张的诱导判据（Gao–Huang）；张量积构造 Gorenstein 投射 τ-tilting 模（Li–Zhang）。` },

{ id: "gentle-tau", label: "gentle 代数的 τ-tilting", papers: [P.PPP, P.Plamondon, P.BS], alsoIn: ["brauer-gentle"],
  intro: R`**PPP 定理** gentle 箭图 $Q$ 的 support τ-tilting 复形 = blossoming 箭图上 walk 的 non-kissing 复形；有限时 flip 图是同余一致格的 Hasse 图，g-向量扇是 non-kissing associahedron 的法扇。

**Plamondon** gentle 代数 τ-tilting 有限 ⇔ 有限表示型（无 band）。**Baur–Simões** 带标签的曲面剖分给出 string 代数模范畴的几何模型，support τ-tilting 模 ↔ 曲面中弧的特定极大集合。` },

{ id: "preproj", label: "预投射代数与 Weyl 群", papers: [P.AM, P.DIRRT],
  intro: R`**设定** Dynkin 型预投射代数 $\Pi$，Weyl 群 $W$，辫群 $B_W$。

**Mizuno / Aihara–Mizuno** $\text{s}\tau\text{-tilt}\,\Pi\cong W$（弱序），$\Pi$ 是 silting-discrete；倾斜复形 ↔ 折叠图辫群元素，从而确定其导出等价类。**DIRRT** $\mathrm{tors}\,\Pi\cong(W,\le_{\mathrm{weak}})$，代数商对应 Cambrian 格等格商。` },

{ id: "cy-dg", label: "CY dg 代数与 d-silting", papers: [P.HI, P.IYred], alsoIn: ["derived"],
  intro: R`**定义**（Hanihara–Iyama）$d$-silting 对象：silting $T$ 且 $\mathrm{End}$ 的整体维数型条件 $\le d$ 的推广（端代数 gl.dim $\le d$ 的 tilting 是典型例）。

**定理** 光滑 dg 代数 $A$ 的 $(d+1)$-CY 完备化 $\Pi$ 上，$-\otimes^{\mathbb L}_A\Pi:\text{silt}^dA\hookrightarrow\text{silt}\,\Pi$，Hasse 箭图为全子箭图；研究 $\text{silt}\,\Pi\to d\text{-ctilt}\,\mathcal C(\Pi)$ 的（F-）可提升性。` },

{ id: "verdier", label: "Verdier 商的内部实现", papers: [P.IYquot], alsoIn: ["derived"],
  intro: R`**Iyama–Yang 2017** 给出 Verdier 商 $\mathcal T/\mathcal S$ 可在 $\mathcal T$ 内部实现为理想商 $\mathcal Z/[\mathcal P]$ 的简单充分条件（基于挠对与 silting 约化）。

**应用** 统一推出三大等价：Buchweitz $\underline{\mathrm{CM}}\,R\simeq D_{\mathrm{sg}}(R)$；Orlov（分次奇点范畴与凝聚层）；Amiot–Guo–Keller（cluster 范畴 = per/D_fd 的基本区域）。` },

{ id: "extri", label: "外三角范畴", papers: [P.HHZ, P.PZ, P.Jin],
  intro: R`**定义**（Nakaoka–Palu）同时推广正合范畴与三角范畴的结构：加法范畴 + 双函子 $\mathbb E$ + realization $\mathfrak s$，满足类三角公理。

**本网中的用途** 扩展余心 $S*\Sigma S$ 是外三角范畴，其完全余挠对 ↔ 中间余 t-结构（Pauksztello–Zvonareva）；外三角 recollement 中挠对的粘合（HHZ）；SMC 约化中出现（Jin）。` },
];

const edges = [
// 核心双射
{ source: "stt", target: "tilting-mod", type: "generalize", papers: [P.AIR],
  explanation: R`support τ-tilting 推广经典倾斜模：忠实的 τ-tilting 模恰是倾斜模（τ-rigid 且忠实 ⇒ $\mathrm{pd}\le1$ 且 rigid）。推广后几乎完全的对恰有两个补，mutation 总可做。` },
{ source: "tau-rigid", target: "stt", type: "construct", papers: [P.AIR],
  explanation: R`support τ-tilting = 直和项个数达到上界 $|M|+|P|=|A|$ 的 τ-rigid 对；每个 τ-rigid 对都能补成 support τ-tilting（Bongartz 补）。` },
{ source: "stt", target: "tors", type: "equiv", papers: [P.AIR, P.Treffinger],
  explanation: R`AIR 双射 $M\mapsto\mathrm{Fac}\,M$，逆为 $\mathcal T\mapsto P(\mathcal T)$（Ext-投射对象）：$\text{s}\tau\text{-tilt}\,A\cong\text{f-tors}\,A$，保序。` },
{ source: "stt", target: "two-term-silting", type: "equiv", papers: [P.AIR],
  explanation: R`AIR 双射 $(M,P)\mapsto(P_1\oplus P\to P_0)$（极小投射表现加上 $P$ 放在 $-1$ 位），保 mutation 与偏序；$\mathrm{Hom}(M,\tau M)=0\iff$ 表现复形 presilting。` },
{ source: "stt", target: "2cy-cto", type: "equiv", papers: [P.AIR],
  explanation: R`$A=\mathrm{End}_{\mathcal C}(T)$ 为 2-CY tilted 代数时，$\mathrm{Hom}_{\mathcal C}(T,-)$ 诱导 $\mathrm{c\text{-}tilt}\,\mathcal C\cong\text{s}\tau\text{-tilt}\,A$，与 mutation 对应（推广 cluster-tilted 代数情形）。` },
{ source: "silting", target: "two-term-silting", type: "generalize", papers: [P.AIR, P.IJY],
  explanation: R`二项 silting 是 $S\ge T\ge S[1]$（取 $S=A$）区间中的 silting；一般 silting 区间 $[S,S[1]]$ 都同构于 $\text{s}\tau\text{-tilt}\,\mathrm{End}(S)$。` },
{ source: "silting", target: "tilting-cx", type: "generalize", papers: [P.AI],
  explanation: R`倾斜 = 还要求负向自 Hom 消失的 silting。silting 去掉此条件后 mutation 总可做，代价是 $\mathrm{End}$ 不再给出导出等价。` },
{ source: "tilting-mod", target: "tilting-cx", type: "generalize", papers: [P.AKL],
  explanation: R`倾斜复形推广倾斜模（作为集中在 0 次的复形）；两者都诱导导出等价（Happel / Rickard）。` },
{ source: "silting", target: "mutation", type: "construct", papers: [P.AI],
  explanation: R`Aihara–Iyama 用极小 $\mathrm{add}\,M$-逼近构造 silting mutation，并证明它就是偏序中覆盖关系。` },
{ source: "stt", target: "mutation", type: "tool", papers: [P.AIR],
  explanation: R`几乎完全对恰有两个补 ⇒ mutation 定义良好；AIR 证明 τ-tilting mutation 对应二项 silting mutation，并由 $\mathrm{Fac}$ 的大小决定左/右。` },
{ source: "mutation", target: "hasse", type: "equiv", papers: [P.AI, P.AIR, P.BY],
  explanation: R`不可约（左）mutation 图 = 偏序的 Hasse 箭图；Brüstle–Yang 把各种倾斜对象的这一现象公理化为有序交换图。` },
{ source: "bongartz", target: "tau-rigid", type: "construct", papers: [P.AIR],
  explanation: R`τ-rigid 模 $U$ 的 Bongartz 补 $P({}^{\perp}\tau U)$ 是以 $U$ 为直和项的最大 support τ-tilting 模。` },
{ source: "bongartz", target: "tau-reduction", type: "tool", papers: [P.Jasso],
  explanation: R`Jasso 约化中的代数 $C=\mathrm{End}(T_U)/[U]$ 正由 Bongartz 补 $T_U$ 给出；区间 $[\mathrm{Fac}U,{}^{\perp}\tau U]$ 的两端就是最小/最大补。` },
// KY 对应
{ source: "silting", target: "smc", type: "equiv", papers: [P.KY, P.SZsmc],
  explanation: R`Koenig–Yang：$K^b(\mathrm{proj}\Lambda)$ 的 silting $S$ ↔ $D^b(\mathrm{mod}\Lambda)$ 的 SMC $X$，满足 $\mathrm{Hom}(S_i,X_j[m])=\delta_{ij}\delta_{m0}$，与 mutation、偏序相容。` },
{ source: "silting", target: "co-t", type: "equiv", papers: [P.KY, P.AI, P.Bondarko],
  explanation: R`silting $S$ ↔ 有界余 t-结构 $(\mathcal A,\mathcal B)$，余心 $=\mathrm{add}\,S$，$\mathcal A=\mathrm{susp}$ 闭包、$\mathcal B$ 为 $S[<0]$ 的右正交。` },
{ source: "smc", target: "t-str", type: "equiv", papers: [P.KY],
  explanation: R`SMC $X$ ↔ 心为长度范畴的有界 t-结构，心 $=\mathrm{Filt}(X)$，$X$ 恰是心的单对象。` },
{ source: "t-str", target: "co-t", type: "equiv", papers: [P.Bondarko, P.KY, P.AH],
  explanation: R`同一 silting 同时决定一个 t-结构与一个余 t-结构：二者“相邻”（Bondarko），aisle 共享 $\mathcal D^{\le0}=\mathcal A$。` },
{ source: "two-term-silting", target: "co-t", type: "equiv", papers: [P.IJY, P.PZ],
  explanation: R`IJY：二项 silting ↔ 中间余 t-结构 $\mathcal A\supseteq\mathcal A'\supseteq\mathcal A[1]$；PZ 再对应扩展余心中的完全余挠对。` },
// brick / semibrick
{ source: "semibrick", target: "stt", type: "equiv", papers: [P.Asai],
  explanation: R`Asai：$M\mapsto\mathrm{ind}(M/\mathrm{rad}_{\mathrm{End}M}M)$ 给出 $\text{s}\tau\text{-tilt}\,A\cong$ 左有限 semibrick。` },
{ source: "semibrick", target: "smc", type: "equiv", papers: [P.Asai],
  explanation: R`Asai：semibrick ↔ 二项 SMC（每个 SMC 落在 $\mathrm{mod}A\cup\mathrm{mod}A[1]$）；与 KY 对应相容。` },
{ source: "brick", target: "semibrick", type: "construct", papers: [P.Asai],
  explanation: R`semibrick = 两两 Hom 正交的 brick 集；单个 brick 即长度 1 的 semibrick。` },
{ source: "brick", target: "tau-rigid", type: "equiv", papers: [P.DIJ],
  explanation: R`DIJ brick–τ-rigid 对应：不可分解 τ-rigid $M\mapsto M/\mathrm{rad}_{\mathrm{End}M}M$，τ-tilting 有限时为双射。` },
{ source: "tau-finite", target: "tors", type: "equiv", papers: [P.DIJ],
  explanation: R`DIJ：$A$ τ-tilting 有限 ⇔ 所有挠类都函子有限 ⇔ $\mathrm{tors}A=\text{f-tors}A$。` },
{ source: "tau-finite", target: "brick", type: "equiv", papers: [P.DIJ],
  explanation: R`DIJ：τ-tilting 有限 ⇔ brick 只有有限多个。用于判定：找到无穷多个 brick 即知 τ-tilting 无限。` },
// g-向量与稳定性
{ source: "g-vector", target: "stt", type: "construct", papers: [P.AIR, P.DIJ],
  explanation: R`AIR：τ-rigid 对由 g-向量决定；support τ-tilting 的 g-向量组成 $\mathbb Z^n$ 的基。DIJ：其锥组成单纯扇。` },
{ source: "g-vector", target: "wall-chamber", type: "equiv", papers: [P.BST],
  explanation: R`BST：墙–房结构的房恰为 g-向量锥（的对偶）内部，故房 ↔ support τ-tilting 模。` },
{ source: "wall-chamber", target: "mgs", type: "tool", papers: [P.BST],
  explanation: R`每个极大绿序列由一条穿过墙–房结构的 D-generic 路径诱导；路径依次穿越的墙由 brick 标记。` },
{ source: "mgs", target: "hasse", type: "equiv", papers: [P.BST, P.Treffinger],
  explanation: R`极大绿序列 = $\text{s}\tau\text{-tilt}A$ 的 Hasse 箭图中从 $A$ 到 $0$ 的有限极大链。` },
// 格与 wide
{ source: "wide", target: "tors", type: "equiv", papers: [P.IT, P.MS],
  explanation: R`IT（遗传）、Marks–Šťovíček（一般）：$\mathcal W\mapsto\mathsf T(\mathcal W)$，反向 $\mathcal T\mapsto\{X\in\mathcal T\mid\forall(g:Y\to X),Y\in\mathcal T\Rightarrow\ker g\in\mathcal T\}$；有限表示型时双射。` },
{ source: "wide", target: "semibrick", type: "equiv", papers: [P.Asai],
  explanation: R`Ringel：wide 子范畴 ↔ semibrick，$\mathcal W\mapsto$ $\mathcal W$ 的单对象，逆为 $\mathrm{Filt}$。` },
{ source: "lattice", target: "tors", type: "construct", papers: [P.DIRRT, P.Thomas],
  explanation: R`DIRRT 研究 $\mathrm{tors}A$ 作为完备格的结构：完全半分配、同余一致，Hasse 箭图 = 挠类的覆盖关系。` },
{ source: "lattice", target: "brick", type: "tool", papers: [P.DIRRT, P.Asai, P.Thomas],
  explanation: R`brick labelling：Hasse 箭头 $\mathcal T\to\mathcal U$ 标记 $\mathcal T\cap\mathcal U^{\perp}$ 中唯一的 brick；完全交不可约元 ↔ brick。` },
{ source: "lattice", target: "wide", type: "equiv", papers: [P.AP],
  explanation: R`Asai–Pfeifer：wide 区间 $[\mathcal U,\mathcal T]$（$\mathcal U^\perp\cap\mathcal T$ 为 wide）同构于 $\mathrm{tors}(\mathcal U^\perp\cap\mathcal T)$。` },
{ source: "lattice", target: "tau-reduction", type: "generalize", papers: [P.AP],
  explanation: R`Jasso 约化给出区间 $[\mathrm{Fac}U,{}^\perp\tau U]\cong\mathrm{tors}C$；AP 把它推广到任意 wide 区间。` },
{ source: "hasse", target: "lattice", type: "apply", papers: [P.DIRRT, P.AIR],
  explanation: R`$\text{s}\tau\text{-tilt}A$ 的 Hasse 箭图与 $\text{f-tors}A$ 的覆盖关系一致；τ-tilting 有限时 $\mathrm{tors}A$ 是有限格。` },
// 约化
{ source: "silting-reduction", target: "tau-reduction", type: "generalize", papers: [P.Jasso, P.IYred],
  explanation: R`Jasso 约化是 silting 约化在二项区间上的影子：对应于 $\mathcal T/\mathrm{thick}P$ 中的二项 silting。` },
{ source: "silting-reduction", target: "cy-reduction", type: "construct", papers: [P.IYred],
  explanation: R`Iyama–Yang：Amiot–Guo–Keller cluster 范畴构造把 silting 约化交换为 CY 约化（Iyama–Yoshino）。` },
{ source: "cy-reduction", target: "2cy-cto", type: "tool", papers: [P.IYred],
  explanation: R`Iyama–Yoshino 约化：含刚性 $P$ 的 cluster-tilting ↔ 子商 $\mathcal Z/[P]$ 中的 cluster-tilting。` },
{ source: "smc-reduction", target: "silting-reduction", type: "tool", papers: [P.Jin],
  explanation: R`Jin 的 SMC 约化是 silting 约化的“单对象侧”类比，在 KY 对应下两者相容。` },
{ source: "smc-reduction", target: "sms", type: "generalize", papers: [P.Jin, P.CSP],
  explanation: R`CSP 的 SMS 约化（负 CY 范畴）被 Jin 证明是 SMC 约化在 cluster 范畴中的影子。` },
{ source: "tau-exc", target: "stt", type: "equiv", papers: [P.BM],
  explanation: R`Buan–Marsh：长度 $t$ 的带符号 τ-例外序列 ↔ 有 $t$ 个直和项的有序 support τ-rigid 对。` },
{ source: "tau-exc", target: "tau-reduction", type: "tool", papers: [P.BM, P.Jasso],
  explanation: R`τ-例外序列的递归定义在 τ-垂直范畴 $J(X)\simeq\mathrm{mod}C$ 中进行，即反复使用 Jasso 约化。` },
// 负 CY
{ source: "sms", target: "smc", type: "equiv", papers: [P.SPP, P.IyamaJin],
  explanation: R`$D^b(kQ)\to\mathcal C_{-w}(kQ)$ 把基本区域中的 SMC 送到 $w$-SMS，并给出双射（SPP 任意无圈，IJ Dynkin）。` },
{ source: "sms", target: "noncrossing", type: "equiv", papers: [P.IyamaJin, P.SPP],
  explanation: R`$w$-SMS 个数 = 正 Fuss–Catalan 数 $C^+_w(W)$（Iyama–Jin）；双射到正 $w$-非交叉划分（SPP）。` },
{ source: "noncrossing", target: "wide", type: "equiv", papers: [P.IT],
  explanation: R`Ingalls–Thomas：$NC(W)$ ↔ $kQ$ 的 f.g. wide 子范畴，$\mathcal W\mapsto$ 单对象对应的反射之积。` },
{ source: "noncrossing", target: "2cy-cto", type: "equiv", papers: [P.IT],
  explanation: R`IT 通过 wide ↔ cluster-tilting 解释 Reading 的非交叉划分–cluster 双射，并推广到仿射型。` },
// silting-discrete / 连通
{ source: "silting-discrete", target: "silting-connected", type: "apply", papers: [P.AM, P.Aihara],
  explanation: R`Aihara–Mizuno：silting-discrete ⇒ 任意 silting 都能由迭代二项 mutation 达到，故 silting-connected。` },
{ source: "silting-discrete", target: "tau-finite", type: "tool", papers: [P.AM],
  explanation: R`判据：silting-discrete ⇔ 所有 $\mathrm{End}(S)$（$S$ silting）都 τ-tilting 有限，即区间 $[S,S[1]]$ 有限。` },
{ source: "mutation", target: "silting-connected", type: "counter", papers: [P.Dugas, P.AI],
  explanation: R`AI 问迭代 mutation 是否传递；Dugas 构造代数使 silting 箭图有无穷多连通分支，答案否定。` },
{ source: "silting-discrete", target: "preproj", type: "apply", papers: [P.AM],
  explanation: R`Dynkin 型预投射代数是 silting-discrete；倾斜复形由辫群元素分类。` },
{ source: "lattice", target: "preproj", type: "apply", papers: [P.DIRRT],
  explanation: R`$\mathrm{tors}\,\Pi\cong W$ 弱序，代数商 ↔ Cambrian 格等格同余。` },
{ source: "silting-discrete", target: "recollement", type: "tool", papers: [P.AihHonma],
  explanation: R`Aihara–Honma：silting-discrete 性经全三角子范畴、同调满同态（recollement 的一端）继承。` },
// 粘合
{ source: "recollement", target: "gluing", type: "construct", papers: [P.LV, P.LVY, P.SZ],
  explanation: R`recollement 的六个函子提供粘合公式：由两端的 t-结构 / silting / 挠对构造中间的。` },
{ source: "gluing", target: "silting", type: "construct", papers: [P.LVY, P.SZ, P.Bonometti],
  explanation: R`LVY 经余 t-结构粘合 silting 并判定何时是 tilting；SZ、Bonometti 处理带余积的非紧情形。` },
{ source: "gluing", target: "t-str", type: "construct", papers: [P.LV],
  explanation: R`BBD 粘合；Liu–Vitória 对分段遗传代数给出有界 t-结构可粘合的充要条件。` },
{ source: "gluing", target: "co-t", type: "tool", papers: [P.LVY, P.Bonometti],
  explanation: R`silting 的粘合通过 silting ↔ 余 t-结构 转化为余 t-结构的粘合完成。` },
{ source: "gluing", target: "stt", type: "construct", papers: [P.MXZ, P.Zladder],
  explanation: R`Ma–Xie–Zhao 沿模范畴 recollement 粘合 support τ-tilting 模；Zhang 用高度 2 对称 ladder 给出显式公式。` },
{ source: "gluing", target: "tors", type: "construct", papers: [P.MaHuang, P.HHZ],
  explanation: R`阿贝尔（Ma–Huang）与外三角（HHZ）recollement 中，两端挠对粘合为中间挠对。` },
{ source: "gluing", target: "smc", type: "construct", papers: [P.SZsmc],
  explanation: R`Sun–Zhang 粘合 SMC，与 t-结构、silting 的粘合相容，保偏序、与 mutation 交换。` },
{ source: "gluing", target: "cosilting", type: "construct", papers: [P.SZcosilt],
  explanation: R`Sun–Zhang 粘合纯内射 cosilting 对象，与 cosilting mutation 相容。` },
{ source: "gluing", target: "semibrick", type: "construct", papers: [P.Zbrick],
  explanation: R`Zhang 粘合 semibrick，再经 Asai 双射得到 τ-tilting 有限代数上的 support τ-tilting 模。` },
{ source: "ladder", target: "recollement", type: "construct", papers: [P.AKLY],
  explanation: R`ladder 是 recollement 的上下延伸；其高度决定 recollement 在不同导出层次之间的提升与限制。` },
{ source: "ladder", target: "gluing", type: "tool", papers: [P.Zladder],
  explanation: R`高度 2 的对称 ladder 让粘合公式对称且显式，Zhang 借此粘合 support τ-tilting 模。` },
{ source: "recollement", target: "tilting-cx", type: "construct", papers: [P.AKL],
  explanation: R`AKL：由 recollement 构造倾斜对象；反之由 pd ≤ 1 的倾斜模构造 recollement。` },
{ source: "extensions", target: "gluing", type: "tool", papers: [P.MXZ, P.Zladder, P.GHtri],
  explanation: R`三角矩阵代数天然给出模范畴的 recollement，许多扩张结果可视为粘合的特例。` },
// 大 silting
{ source: "large-silting", target: "stt", type: "generalize", papers: [P.AMV],
  explanation: R`AMV：有限维代数上 f.g. silting 模恰为 support τ-tilting 模。` },
{ source: "large-silting", target: "tilting-mod", type: "generalize", papers: [P.AMV, P.AH],
  explanation: R`silting 模同时推广（无限生成的）大倾斜模。` },
{ source: "large-silting", target: "two-term-silting", type: "equiv", papers: [P.AMV],
  explanation: R`AMV：silting 模 ↔ 二项 silting 复形（大）的等价类，经投射表现 $\sigma$。` },
{ source: "large-silting", target: "t-str", type: "equiv", papers: [P.NSZ, P.MZ, P.AH],
  explanation: R`NSZ：partial silting 集 ↔ 由余心生成、心有生成元的 t-结构；MZ 研究紧生成 t-结构与有界 t-结构的提升与限制。` },
{ source: "cosilting", target: "large-silting", type: "equiv", papers: [P.AH],
  explanation: R`对偶关系：cosilting 对应心为 Grothendieck 范畴的 t-结构，silting 对应心有投射生成元的。` },
// 群、覆盖、扩张
{ source: "group-action", target: "stt", type: "construct", papers: [P.ZH, P.KKKMM, P.BMM],
  explanation: R`限制–诱导函子在 $\Lambda$ 与 $\Lambda*G$（或分次代数的 $A_1$ 与 $A$）之间传递 support τ-tilting 模，保偏序。` },
{ source: "group-action", target: "silting-discrete", type: "apply", papers: [P.KKKMM],
  explanation: R`KKKMM：silting 的 G-稳定版同构使 τ-tilting 有限性、silting-discrete 性在斜群代数扩张下传递。` },
{ source: "galois-cover", target: "tau-rigid", type: "construct", papers: [P.PPW],
  explanation: R`push-down 函子把 $(G,\tau_B)$-rigid 对象送到 $\tau_A$-rigid 模，与 mutation 交换。` },
{ source: "galois-cover", target: "group-action", type: "tool", papers: [P.PPW, P.KKKMM],
  explanation: R`Galois 覆盖与斜群代数是同一群作用现象的两面（Cibils–Marcos 对偶），G-等变的 τ-tilting 在两边平行出现。` },
{ source: "extensions", target: "stt", type: "construct", papers: [P.Suarez, P.GaoXie, P.GHtri, P.GHsplit, P.LZtriv, P.LZgor],
  explanation: R`一点扩张、三角矩阵环、平凡扩张、分裂幂零扩张等构造下，给出 support τ-tilting 模的扩张/限制判据与计数下界。` },
{ source: "extensions", target: "tau-finite", type: "apply", papers: [P.MW, P.LZgor],
  explanation: R`张量积与 $T_n(\Lambda)$：Miyamoto–Wang 判定 $A\otimes B$ 有限表示型；Li–Zhang 证明 $T_n(\Lambda)$ CM-τ-tilting 有限 ⇒ $\Lambda$ 也是。` },
// gentle
{ source: "gentle-tau", target: "stt", type: "apply", papers: [P.PPP, P.BS],
  explanation: R`gentle / string 代数上 support τ-tilting 模有组合（non-kissing walk）与几何（曲面弧）分类。` },
{ source: "gentle-tau", target: "tau-finite", type: "apply", papers: [P.Plamondon],
  explanation: R`Plamondon：gentle 代数 τ-tilting 有限 ⇔ 有限表示型；证明用 band 构造无穷多 brick（DIJ 判据）。` },
{ source: "gentle-tau", target: "g-vector", type: "apply", papers: [P.PPP],
  explanation: R`PPP：gentle 代数的 g-向量扇是 non-kissing associahedron 的法扇。` },
{ source: "gentle-tau", target: "lattice", type: "apply", papers: [P.PPP],
  explanation: R`有限 gentle 代数的 flip 图是同余一致格（biclosed sets 的格商）的 Hasse 图。` },
// dg 与 Verdier
{ source: "cy-dg", target: "silting", type: "generalize", papers: [P.HI],
  explanation: R`$-\otimes^{\mathbb L}_A\Pi$ 把 $A$ 上的 $d$-silting 嵌入 CY 完备化 $\Pi$ 上的 silting，Hasse 箭图为全子箭图。` },
{ source: "cy-dg", target: "2cy-cto", type: "construct", papers: [P.HI, P.IYred],
  explanation: R`$\text{silt}\,\Pi\to d\text{-ctilt}\,\mathcal C(\Pi)$（Amiot–Guo–Keller cluster 范畴），$d=2$ 时即 cluster-tilting。` },
{ source: "verdier", target: "silting-reduction", type: "tool", papers: [P.IYquot, P.IYred],
  explanation: R`Verdier 商的内部实现 $\mathcal T/\mathcal S\simeq\mathcal Z/[\mathcal P]$ 是 silting 约化方法的推广。` },
{ source: "extri", target: "co-t", type: "equiv", papers: [P.PZ],
  explanation: R`PZ：中间余 t-结构 ↔ 扩展余心（外三角范畴）中的完全余挠对，余 t-结构版 HRS 倾斜。` },
{ source: "extri", target: "gluing", type: "tool", papers: [P.HHZ],
  explanation: R`HHZ 在外三角 recollement 中粘合挠对，统一阿贝尔与三角两种情形。` },
{ source: "extri", target: "smc-reduction", type: "tool", papers: [P.Jin],
  explanation: R`SMC 约化中约化后的范畴需借助外三角结构描述。` },
];

window.KG_GRAPHS = window.KG_GRAPHS || {};
window.KG_GRAPHS["tau-tilting"] = {
  title: "τ-tilting 与 silting",
  description: "support τ-tilting、silting、t-结构/余 t-结构、约化与粘合",
  folder: "τ-tilting 与 silting",
  nodes, edges,
};
})();
