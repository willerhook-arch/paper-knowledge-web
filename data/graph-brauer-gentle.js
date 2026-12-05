// Brauer 图代数与 gentle 代数（含分次代数）知识网数据
// 结构同 graph-tau-tilting.js：nodes [{id,label,intro,papers,alsoIn}]，edges [{source,target,type,explanation,papers}]
(function () {
const R = String.raw;
const P = {
  AZ: "AZ - On stably biserial algebras and the Auslander-Reiten conjecture for special biserial algebras",
  CRZ: "CRZ - Geometric model for weighted projective lines of type (p,q)",
  Duffield: "Duffield - Tame and Wild Symmetric Special Multiserial Algebras",
  GLYZ: "GLYZ - On simple-minded systems over representation-finite self-injective algebras",
  GS: "GS - Almost gentle algebras and their trivial extensions",
  GSS: "GSS - Group actions and coverings of Brauer graph algebras",
  GSST: "GSST - The Ext algebra of a Brauer graph algebra",
  SZstab: "SZ - Stable endomorphism algebras of modules over special biserial algebras",
  SchrollBGA: "Schroll - Brauer graph algebras",
  SchrollTE: "Schroll - Trivial extensions of gentle algebras and Brauer graph algebras",
  ZhangI: "Zhang - A construction of simple-minded systems over domestic Brauer graph algebras I- the 2-domestic case",
  ZhangII: "Zhang - A construction of simple-minded systems over domestic Brauer graph algebras II- the 1-domestic case",
  ZhangRed: "Zhang - On reduction and gluing technique of simple-minded systems over self-injective algebras",
  Zvonareva: "Zvonareva - Derived equivalences of Brauer graph algebras",
  AG: "AG - Combinatorial derived invariants for gentle algebras",
  OPS: "OPS - A geometric model for the derived category of gentle algebras",
  Opper: "Opper - Autoequivalences of Fukaya categories of surfaces and graded gentle algebras",
  GGgr: "GG - Graded Artin algebras",
  GGrep: "GG - Representation theory of graded Artin algebras",
  PPP: "PPP - Non-kissing complexes and tau-tilting for gentle algebras",
  Plamondon: "Plamondon - tau-tilting finite gentle algebras are representation-finite",
  BS: "BS - A geometric model for the module category of a string algebra",
  BD: "BD - Tilting on non-commutative rational projective curves",
  BW: "BW - Fukaya categories of orbifold surfaces in representation theory",
};

const nodes = [
{ id: "bga", label: "Brauer 图代数", papers: [P.SchrollBGA, P.SchrollTE, P.AZ, P.Zvonareva, P.GSS, P.GSST],
  intro: R`**定义** Brauer 图 $G$：有限图，每个顶点带循环序（ribbon 结构）与重数 $m(v)\ge1$。Brauer 图代数 $\Lambda_G=kQ_G/I_G$：箭图 $Q_G$ 的顶点 = $G$ 的边，箭头由各顶点处边的循环序给出；关系为同一条边两端的 special cycle 相等、以及 $\alpha\beta=0$（不连续的路径）。

**基本事实** $\Lambda_G$ 是有限维对称特殊双列代数；反之（Schroll；Roggenkamp）每个对称特殊双列代数都是 Brauer 图代数。tame，且有限表示型 $\iff$ $G$ 是至多一个重数 $>1$ 顶点的树（Brauer 树代数）。` },

{ id: "brauer-graph", label: "Brauer 图 / ribbon graph", papers: [P.SchrollBGA, P.Zvonareva, P.GSS],
  intro: R`**内容** Brauer 图 = 带重数的 ribbon graph；ribbon graph 嵌入一个定向闭曲面 $\Sigma_G$，面数、亏格、边界分支是组合不变量。

**作用** 代数的不可分解模（string/band 模）、AR 箭图、导出等价的判定都可从 ribbon graph 读出；Kauer move（沿边滑动）给出导出等价的 Brauer 图。` },

{ id: "special-biserial", label: "特殊双列代数", papers: [P.AZ, P.SZstab, P.SchrollTE],
  intro: R`**定义** $A=kQ/I$ 称为特殊双列，若每个顶点至多两进两出箭头，且对每个箭头 $\alpha$，至多一个箭头 $\beta$ 使 $\alpha\beta\notin I$、至多一个 $\gamma$ 使 $\gamma\alpha\notin I$。string 代数 = 关系由路径生成的特殊双列代数。

**事实** 不可分解模全是 string 模与 band 模（Butler–Ringel, Wald–Waschbüsch），因而 tame。对称特殊双列 = Brauer 图代数；特殊双列代数满足 AR 猜想（AZ）。` },

{ id: "gentle", label: "gentle 代数", papers: [P.SZstab, P.AG, P.OPS, P.SchrollTE, P.PPP],
  intro: R`**定义** 特殊双列代数 $kQ/I$ 称为 gentle，若 $I$ 由长度 2 的路径生成，且对每个箭头 $\alpha$，恰有至多一个 $\beta$ 使 $\alpha\beta\in I$、至多一个 $\beta'$ 使 $\alpha\beta'\notin I$（入方向同理）。

**基本定理** gentle 代数 Gorenstein；导出等价封闭（Schröer–Zimmermann）；导出范畴由曲面上的分次曲线描述（OPS），其平凡扩张是 Brauer 图代数（Schroll）。` },

{ id: "trivext", label: "平凡扩张 / admissible cut", papers: [P.SchrollTE, P.GS],
  intro: R`**定义** $T(A)=A\ltimes DA$，乘法 $(a,f)(b,g)=(ab,ag+fb)$，总是对称代数。Brauer 图代数的 admissible cut：在每个 special cycle 中删去恰好一个箭头所得的商代数。

**Schroll 定理** gentle 代数 $A$ 的平凡扩张 $T(A)$ 是 Brauer 图代数（显式给出 Brauer 图）；反之重数为 1 的 Brauer 图代数的 admissible cut 是 gentle 代数，且平凡扩张还原原代数。` },

{ id: "brauer-config", label: "Brauer configuration 代数", papers: [P.GS, P.Duffield],
  intro: R`**定义**（Green–Schroll）Brauer configuration：用“多边形”（超边）代替边的 Brauer 图推广；对应代数 = 对称特殊多列代数（每个箭头后至多一个非零延续，但可以多于两个分支）。

**事实** 对称特殊多列代数恰是 Brauer configuration 代数；重数恒为 1 时它们是 almost gentle 代数的平凡扩张（GS）；tame/wild 由 configuration 的组合决定（Duffield）。` },

{ id: "almost-gentle", label: "almost gentle 代数", papers: [P.GS],
  intro: R`**定义** 特殊多列代数 $kQ/I$，$I$ 由长度 2 的路径生成（去掉 gentle 中“至多一个”关系的对称限制）。

**GS 定理** almost gentle 代数的平凡扩张是 Brauer configuration 代数；每个 almost gentle 代数是唯一 Brauer configuration 代数的 admissible cut。整体维数无限 $\iff$ 存在所有长度 2 子路径都是关系的有向圈；不必 Gorenstein。` },

{ id: "tame-wild", label: "tame / wild 分类", papers: [P.Duffield, P.SchrollBGA],
  intro: R`**背景** Drozd 二分：有限维代数要么 tame（每维不可分解模由有限个单参数族给出），要么 wild。

**Duffield 定理** 对称特殊多列代数 tame/wild 的完整分类：特殊双列（Brauer 图代数）总 tame；四列只有一个 tame；$n>4$ 列全 wild；三列情形与 clannish / skewed-gentle 代数相关。` },

{ id: "surface-model", label: "曲面几何模型", papers: [P.OPS, P.BS, P.CRZ, P.Opper],
  intro: R`**思想** 用带标记点的定向曲面 $(S,M)$ 与其剖分编码代数：弧 / 闭曲线（带分次、局部系统）↔ 不可分解对象，交点 ↔ 态射基，交叉消解 ↔ 映射锥，沿边界旋转 ↔ AR 平移。

**实例** gentle 代数导出范畴（OPS），string 代数模范畴（Baur–Simões），加权射影线 $\mathrm{coh}\,\mathbb X(p,q)$ 的环面模型（CRZ），曲面 Fukaya 范畴（HKK, Opper）。` },

{ id: "derived-eq-bga", label: "Brauer 图代数的导出等价", papers: [P.Zvonareva, P.AZ, P.SchrollBGA],
  intro: R`**定理**（Antipov–Zvonareva）与 Brauer 图代数导出等价的代数仍是 Brauer 图代数（导出封闭）。

**分类**（Opper–Zvonareva）两 Brauer 图代数导出等价 $\iff$ ribbon graph 的顶点数、边数、面数、重数多重集相同，且（同为 / 同非）二部图；Kauer move 由 Okuyama–Rickard 倾斜复形实现。` },

{ id: "ag-invariant", label: "AG 不变量", papers: [P.AG, P.OPS],
  intro: R`**定义**（Avella-Alaminos–Geiss）由 gentle 箭图的“permitted / forbidden thread”交替算法得到函数 $\varphi_A:\mathbb N^2\to\mathbb N$，$\varphi_A(n,m)$ 计数某类 $(n,m)$-圈。

**定理** $A\simeq_{\mathrm{der}}B\Rightarrow\varphi_A=\varphi_B$；箭头个数是导出不变量；至多一个圈时 $\varphi$ 是完全不变量。几何上：$\varphi_A$ 记录 OPS 曲面的边界分支（标记点数与绕数）。` },

{ id: "stable-eq", label: "稳定等价与 stably biserial", papers: [P.AZ],
  intro: R`**定义** 自入射代数 $A,B$ 稳定等价：$\underline{\mathrm{mod}}\,A\simeq\underline{\mathrm{mod}}\,B$。stably biserial：稳定范畴中“双列”的类比条件。

**AZ 定理** 与自入射特殊双列代数稳定等价的自入射代数（rad²≠0 Nakayama 除外）是 stably biserial；char $\ne2$ 时对称 stably biserial = Brauer 图代数。这是证明 Brauer 图代数导出封闭的第一步。` },

{ id: "ar-conj", label: "Auslander–Reiten 猜想", papers: [P.AZ, P.ZhangI, P.ZhangRed, P.GLYZ],
  intro: R`**猜想** 稳定等价的 Artin 代数有相同个数的非投射单模。

**已知** 特殊双列代数成立（AZ）；对自入射代数，若 SMS 的基数恒为非投射单模个数，则猜想成立（Koenig–Liu），由此 domestic Brauer 图代数等给出新证明（Zhang）。` },

{ id: "sms", label: "simple-minded system", papers: [P.GLYZ, P.ZhangI, P.ZhangII, P.ZhangRed], alsoIn: ["tau-tilting", "derived:neg-cy"],
  intro: R`**定义**（Koenig–Liu）稳定范畴 $\underline{\mathrm{mod}}\,A$ 中对象族 $\mathcal S$：两两 Hom 正交 brick，且扩张闭包 $\mathrm{Filt}(\mathcal S)=\underline{\mathrm{mod}}\,A$。单模集是典型例；稳定等价保持 SMS。

**结果** RFS 代数：$\mathcal S$ 是 SMS $\iff$ 正交 + 个数 = 单模数 + Nakayama 稳定（GLYZ）；domestic Brauer 图代数：SMS $\iff$ 极大正交系且每个 Euclidean 分支至少一个对象（Zhang）。` },

{ id: "domestic", label: "domestic Brauer 图代数", papers: [P.ZhangI, P.ZhangII],
  intro: R`**定义** 代数 domestic：每维不可分解模只需有限个单参数族且个数一致有界。Brauer 图代数中 domestic $\iff$ Brauer 图恰有一个圈（1-domestic：奇圈；2-domestic：偶圈）、重数全 1，或少数例外。

**Zhang** 2-domestic 情形构造全部 SMS；1-domestic 用稠密覆盖函子 $\underline{\mathrm{mod}}\,C\to\underline{\mathrm{mod}}\,A$ 归结到 2-domestic。` },

{ id: "sms-reduction", label: "SMS 约化与粘合", papers: [P.ZhangRed],
  intro: R`**Zhang 定理** 自入射 $A$，$\mathcal S'$ 为 Nakayama 稳定的单模子集，$\mathcal D={}^{\perp}\mathcal S'^{\perp}\subseteq\underline{\mathrm{mod}}\,A$ 带新的三角结构，且 $\mathcal D\simeq\underline{\mathrm{mod}}\,eAe$；含 $\mathcal S'$ 的 SMS ↔ $\underline{\mathrm{mod}}\,eAe$ 的 SMS。

沿 SMS 子集给出的稳定范畴 recollement，可由两端的 SMS 粘出中间的 SMS。` },

{ id: "self-injective", label: "自入射代数与稳定范畴", papers: [P.GLYZ, P.AZ, P.ZhangRed],
  intro: R`**内容** 自入射代数 $A$ 的稳定范畴 $\underline{\mathrm{mod}}\,A$ 是三角范畴（Happel），$[1]=\Omega^{-1}$，Serre 函子 $\nu\Omega$（$\nu$ 为 Nakayama 函子）；对称代数时 $\underline{\mathrm{mod}}\,A$ 是 $(-1)$-CY。

**相关** 有限表示型自入射（RFS）代数由 Riedtmann 分类为 $\mathbb ZΔ/G$ 型；SMS 在其中对应 Riedtmann configuration。` },

{ id: "covering", label: "覆盖与群作用", papers: [P.GSS, P.ZhangII, P.GGrep],
  intro: R`**内容** Galois 覆盖 $F:\tilde A\to A$（$G$ 自由作用），push-down 函子 $F_\lambda$ 联系两边模范畴；$G$-分次模 ≃ 覆盖代数的模（Green 对应）。

**GSS 定理** Brauer 图层面的覆盖理论：每个 Brauer 图有一塔覆盖，顶端 Brauer 图重数恒 1、无环无重边；分类哪些覆盖仍是 Brauer 图代数。` },

{ id: "graded", label: "分次 Artin 代数", papers: [P.GGgr, P.GGrep],
  intro: R`**定义** $\Lambda=\bigoplus_{i\in\mathbb Z}\Lambda_i$ 为 Artin 代数且分次相容；模可分次 = 同构于某分次模的忘却。

**Gordon–Green 定理** 可分次模的直和项可分次（单模、投射、内射都可分次）；不可分解模的分次在平移意义下唯一；AR 箭图中含一个可分次模的分支全可分次；$\mathrm{mod}_{gr}\Lambda$ 有限型 $\iff$ $\Lambda$ 有限表示型。` },

{ id: "ext-koszul", label: "Ext 代数与 Koszul 性", papers: [P.GSST],
  intro: R`**定义** $E(\Lambda)=\mathrm{Ext}^*_\Lambda(\Lambda_0,\Lambda_0)$（$\Lambda_0=\Lambda/\mathrm{rad}$）；$\Lambda$ Koszul 若 $E(\Lambda)$ 生成于 0、1 次；$d$-Koszul、$\mathcal K_2$ 为推广。

**GSST 定理** Brauer 图无截断边时 $E(\Lambda)$ 有限生成于 0、1、2 次；完整刻画 Koszul、$d$-Koszul、$\mathcal K_2$ 的 Brauer 图代数（证明用覆盖化为重数 1 情形）。` },

{ id: "fukaya-surface", label: "曲面的部分卷绕 Fukaya 范畴", papers: [P.Opper, P.OPS, P.BW], alsoIn: ["derived"],
  intro: R`**内容**（Haiden–Katzarkov–Kontsevich）带 stops 与线场 $\eta$ 的曲面 $S$ 的部分卷绕 Fukaya 范畴 $\mathcal W(S)$；形式生成元的端代数是分次 gentle 代数，故 $\mathcal W(S)\simeq\mathrm{perf}(A)$。

**Opper 定理** 计算 $\mathrm{DPic}$：几何化同态 $\mathrm{DPic}(A)\to\mathrm{MCG}(S,\eta)$ 并确定其核；带装饰曲面是完全导出不变量。` },

{ id: "derived-pic", label: "导出 Picard 群", papers: [P.Opper],
  intro: R`**定义** $\mathrm{DPic}(A)$：$D^b(A)$ 的标准（双模给出的）自等价群，模去自然同构。

**结果**（Opper）分次 gentle 代数 / 曲面 Fukaya 范畴的 $\mathrm{DPic}$ 是分次映射类群的扩张，核由 $H^1$ 型数据给出；由此得到节点曲线（交换与非交换）的导出 Picard 群。` },

{ id: "wpl", label: "加权射影线 (p,q)", papers: [P.CRZ], alsoIn: ["ag"],
  intro: R`**设定** Geigle–Lenzing 加权射影线 $\mathbb X(p,q)$，$\mathrm{coh}\,\mathbb X$ 是遗传范畴，导出等价于 $\tilde A_{p,q}$ 型典范代数。

**CRZ 定理** 边界带标记点的环面 $A_{p,q}$ 给出几何模型：不可分解层 ↔ 有向曲线，$\dim\mathrm{Ext}^1$ = 正交叉数，倾斜层 ↔ 三角剖分，flip ↔ 倾斜变换；$\mathrm{Aut}(\mathrm{coh}\,\mathbb X)\cong$ 标记环面的映射类群。` },

{ id: "gentle-tau", label: "gentle 代数的 τ-tilting", papers: [P.PPP, P.Plamondon, P.BS], alsoIn: ["tau-tilting"],
  intro: R`**PPP** gentle 箭图的 support τ-tilting 复形 = blossoming 箭图上 walk 的 non-kissing 复形；g-向量扇是 non-kissing associahedron 的法扇。

**Plamondon** gentle 代数 τ-tilting 有限 $\iff$ 有限表示型。**Baur–Simões** 曲面弧给出 string 代数 support τ-tilting 模的分类。` },

{ id: "nodal", label: "结点曲线的 gentle 倾斜代数", papers: [P.BD, P.OPS], alsoIn: ["ag"],
  intro: R`**Burban–Drozd** 只有结点 / 尖点的有理射影曲线 $X$，Auslander 序层 $\mathcal A_X$ 的导出范畴有倾斜复形，$D^-(\mathrm{Coh}X)\hookrightarrow D^-(\mathrm{mod}\,\Lambda)$，$\mathrm{gl.dim}\,\Lambda=2$；Kodaira 圈时 $\Lambda$ 是 gentle 代数。

与 OPS / Lekili–Polishchuk：gentle 代数导出范畴 ≃ 节点 stacky 曲线的导出范畴（同调镜像对称）。` },
];

const edges = [
{ source: "bga", target: "special-biserial", type: "equiv", papers: [P.SchrollTE, P.AZ],
  explanation: R`Brauer 图代数类 = 对称特殊双列代数类（Schroll 2015；char $\ne2$ 时也 = 对称 stably biserial，AZ）。` },
{ source: "bga", target: "brauer-graph", type: "construct", papers: [P.SchrollBGA],
  explanation: R`代数由 Brauer 图（ribbon graph + 重数）构造：边 → 顶点，顶点处循环序 → 箭头，special cycle → 关系。` },
{ source: "gentle", target: "special-biserial", type: "generalize", papers: [P.SZstab],
  explanation: R`特殊双列代数推广 gentle 代数；gentle = 关系由长度 2 路径生成且满足对称“至多一个”条件的特殊双列代数。` },
{ source: "gentle", target: "trivext", type: "construct", papers: [P.SchrollTE],
  explanation: R`对 gentle 代数取平凡扩张 $T(A)=A\ltimes DA$ 得到 Brauer 图代数。` },
{ source: "trivext", target: "bga", type: "equiv", papers: [P.SchrollTE],
  explanation: R`Schroll：gentle 代数的平凡扩张 ↔ 重数 1 的 Brauer 图代数，逆操作为 admissible cut。` },
{ source: "brauer-config", target: "bga", type: "generalize", papers: [P.GS, P.Duffield],
  explanation: R`Brauer configuration 代数（对称特殊多列）推广 Brauer 图代数（对称特殊双列）：边换成超边。` },
{ source: "almost-gentle", target: "gentle", type: "generalize", papers: [P.GS],
  explanation: R`almost gentle 代数推广 gentle 代数（特殊多列 + 二次单项关系）。` },
{ source: "almost-gentle", target: "brauer-config", type: "equiv", papers: [P.GS],
  explanation: R`GS：almost gentle 代数的平凡扩张 ↔ 重数 1 的 Brauer configuration 代数，推广 gentle ↔ Brauer 图代数。` },
{ source: "almost-gentle", target: "trivext", type: "tool", papers: [P.GS],
  explanation: R`同样用平凡扩张 / admissible cut 往返；用极大路径给出 $A$ 与 $T(A)$ 的维数公式。` },
{ source: "tame-wild", target: "brauer-config", type: "apply", papers: [P.Duffield],
  explanation: R`Duffield 用 Brauer configuration 的组合数据完整判定对称特殊多列代数 tame 或 wild。` },
{ source: "tame-wild", target: "special-biserial", type: "apply", papers: [P.SchrollBGA],
  explanation: R`string / band 模分类 ⇒ 特殊双列代数（含 Brauer 图代数、gentle 代数）都是 tame。` },
{ source: "gentle", target: "surface-model", type: "equiv", papers: [P.OPS],
  explanation: R`OPS：gentle 代数 ↔ 带标记点曲面的剖分；导出范畴的不可分解对象 ↔ 分次曲线，态射 ↔ 交点。` },
{ source: "brauer-graph", target: "surface-model", type: "construct", papers: [P.SchrollBGA, P.Zvonareva],
  explanation: R`ribbon graph 嵌入曲面 $\Sigma_G$；Brauer 图代数的导出不变量（亏格、面数）来自这个曲面。` },
{ source: "derived-eq-bga", target: "bga", type: "apply", papers: [P.Zvonareva, P.AZ],
  explanation: R`Brauer 图代数类导出封闭，且导出等价由 ribbon graph 的曲面数据完全分类。` },
{ source: "derived-eq-bga", target: "brauer-graph", type: "tool", papers: [P.Zvonareva, P.SchrollBGA],
  explanation: R`Kauer move（Brauer 图的边滑动）实现导出等价；分类不变量是 ribbon graph 的顶点、边、面、重数与二部性。` },
{ source: "stable-eq", target: "derived-eq-bga", type: "tool", papers: [P.AZ, P.Zvonareva],
  explanation: R`导出等价 ⇒ 稳定等价（Rickard）；AZ 先证稳定等价下保持 stably biserial，再得导出封闭。` },
{ source: "stable-eq", target: "special-biserial", type: "apply", papers: [P.AZ],
  explanation: R`与自入射特殊双列代数稳定等价的代数是 stably biserial。` },
{ source: "ag-invariant", target: "gentle", type: "construct", papers: [P.AG],
  explanation: R`AG 不变量 $\varphi_A$ 直接从 gentle 箭图组合地计算，是导出不变量。` },
{ source: "ag-invariant", target: "surface-model", type: "equiv", papers: [P.OPS],
  explanation: R`OPS：$\varphi_A$ 恰记录曲面的边界分支（每个分支的标记点数与绕数）。` },
{ source: "gentle", target: "derived-eq-bga", type: "apply", papers: [P.SZstab, P.SchrollTE],
  explanation: R`gentle 代数导出封闭（Schröer–Zimmermann）是 Brauer 图代数导出封闭的“非对称”对应；平凡扩张把两者联系起来。` },
{ source: "special-biserial", target: "gentle", type: "construct", papers: [P.SZstab],
  explanation: R`Schröer–Zimmermann：特殊双列代数上无自扩张模的稳定自同态代数是 gentle 代数。` },
{ source: "ar-conj", target: "special-biserial", type: "apply", papers: [P.AZ],
  explanation: R`AZ 证明特殊双列代数满足 AR 猜想。` },
{ source: "sms", target: "ar-conj", type: "tool", papers: [P.ZhangI, P.ZhangRed, P.GLYZ],
  explanation: R`若所有 SMS 的基数都等于非投射单模个数，则 AR 猜想成立；Zhang 由此给出 domestic Brauer 图代数的新证明。` },
{ source: "sms", target: "self-injective", type: "construct", papers: [P.GLYZ, P.ZhangRed],
  explanation: R`SMS 定义在自入射代数的稳定范畴中，推广单模集；RFS 代数时有简洁判据（GLYZ）。` },
{ source: "domestic", target: "sms", type: "apply", papers: [P.ZhangI, P.ZhangII],
  explanation: R`domestic Brauer 图代数上构造全部 SMS：极大正交系且每个 Euclidean 分支至少一个对象。` },
{ source: "domestic", target: "bga", type: "apply", papers: [P.ZhangI],
  explanation: R`domestic 类由 Brauer 图的形状（恰一个圈、重数 1）刻画。` },
{ source: "covering", target: "domestic", type: "tool", papers: [P.ZhangII],
  explanation: R`1-domestic 情形用稠密覆盖函子归结到 2-domestic：φ-稳定 SMS ↔ SMS。` },
{ source: "sms-reduction", target: "sms", type: "construct", papers: [P.ZhangRed],
  explanation: R`约化：含 Nakayama 稳定单模子集的 SMS ↔ $\underline{\mathrm{mod}}\,eAe$ 的 SMS；粘合：沿 recollement 由两端粘出 SMS。` },
{ source: "sms-reduction", target: "self-injective", type: "tool", papers: [P.ZhangRed],
  explanation: R`约化后的范畴 $\,{}^{\perp}\mathcal S'^{\perp}$ 重新得到三角结构并等价于 $\underline{\mathrm{mod}}\,eAe$。` },
{ source: "bga", target: "self-injective", type: "apply", papers: [P.SchrollBGA],
  explanation: R`Brauer 图代数是对称代数，故其稳定范畴是 $(-1)$-CY 三角范畴，SMS 理论适用。` },
{ source: "covering", target: "bga", type: "construct", papers: [P.GSS],
  explanation: R`GSS 在 Brauer 图层面建立覆盖理论：每个 Brauer 图被重数 1、无环无重边的 Brauer 图塔覆盖。` },
{ source: "covering", target: "ext-koszul", type: "tool", papers: [P.GSST, P.GSS],
  explanation: R`GSST 用 GSS 的覆盖把 Ext 代数的计算化为重数 1 的简单情形。` },
{ source: "ext-koszul", target: "bga", type: "apply", papers: [P.GSST],
  explanation: R`确定 Brauer 图代数 Ext 代数的生成次数，刻画 Koszul、$d$-Koszul、$\mathcal K_2$ 的 Brauer 图代数。` },
{ source: "graded", target: "covering", type: "equiv", papers: [P.GGrep],
  explanation: R`$G$-分次模 ≃ 对应 Galois 覆盖的模；Gordon–Green 的可分次性结果是覆盖理论“push-down 保持不可分解”的分次版本。` },
{ source: "graded", target: "ext-koszul", type: "tool", papers: [P.GGgr, P.GSST],
  explanation: R`Koszul 性依赖路径长度分次；可分次模理论保证单模、投射消解可齐次地取。` },
{ source: "fukaya-surface", target: "gentle", type: "equiv", papers: [P.Opper, P.OPS],
  explanation: R`HKK：部分卷绕 Fukaya 范畴 $\mathcal W(S)\simeq\mathrm{perf}$(分次 gentle 代数)；OPS 模型是其代数侧。` },
{ source: "fukaya-surface", target: "derived-pic", type: "construct", papers: [P.Opper],
  explanation: R`Opper 用映射类群在 $\mathcal W(S)$ 上的作用计算分次 gentle 代数的导出 Picard 群。` },
{ source: "derived-pic", target: "nodal", type: "apply", papers: [P.Opper, P.BD],
  explanation: R`结合 Burban–Drozd、Lekili–Polishchuk，得到节点曲线（交换与非交换）的导出 Picard 群。` },
{ source: "fukaya-surface", target: "surface-model", type: "generalize", papers: [P.OPS, P.Opper, P.BW],
  explanation: R`Fukaya 范畴是曲面模型的辛几何来源；orbifold 曲面推广到 skew-gentle 代数（Barmeier–Wang）。` },
{ source: "wpl", target: "surface-model", type: "apply", papers: [P.CRZ],
  explanation: R`CRZ 用带标记点的环面为 $\mathrm{coh}\,\mathbb X(p,q)$ 建立几何模型：层 ↔ 曲线，倾斜层 ↔ 三角剖分。` },
{ source: "gentle-tau", target: "gentle", type: "apply", papers: [P.PPP, P.Plamondon],
  explanation: R`τ-tilting 理论在 gentle 代数上的组合实现：non-kissing 复形；τ-有限 ⇔ 表示有限。` },
{ source: "gentle-tau", target: "surface-model", type: "apply", papers: [P.BS],
  explanation: R`Baur–Simões：带标签曲面剖分中的弧分类 string 代数的 support τ-tilting 模。` },
{ source: "nodal", target: "gentle", type: "construct", papers: [P.BD],
  explanation: R`Kodaira 射影直线圈的 Auslander 序层的倾斜代数是 gentle 代数。` },
{ source: "nodal", target: "fukaya-surface", type: "equiv", papers: [P.OPS, P.Opper],
  explanation: R`同调镜像对称：节点 stacky 曲线的导出范畴 ≃ 对应曲面的部分卷绕 Fukaya 范畴 ≃ gentle 代数的导出范畴。` },
];

window.KG_GRAPHS = window.KG_GRAPHS || {};
window.KG_GRAPHS["brauer-gentle"] = {
  title: "Brauer 图代数与 gentle 代数",
  description: "Brauer 图代数、gentle 代数、平凡扩张、曲面模型、SMS 与分次代数",
  nodes, edges,
};
})();
