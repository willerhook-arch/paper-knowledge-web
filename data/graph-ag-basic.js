// 代数几何基础知识网数据：簇、概形、层、上同调、Riemann–Roch
// 结构同 graph-tau-tilting.js：nodes [{id,label,intro,papers,alsoIn}]，edges [{source,target,type,explanation,papers}]
(function () {
const R = String.raw;
const P = {
  H: "Hartshorne - Algebraic Geometry",
  Fu: "Fu - Algebraic Geometry",
  Dol: "Dolgachev - Introduction to Algebraic Geometry",
  GW: "Görtz-Wedhorn - Algebraic Geometry I- Schemes",
  EH: "Eisenbud-Harris - The Geometry of Schemes",
  Harris: "Harris - Algebraic Geometry- A First Course",
  MO: "Mumford-Oda - Algebraic Geometry II",
  Serre: "Serre - Coherent Algebraic Sheaves (FAC)",
  Oss: "Osserman - A Concise Introduction to Algebraic Varieties",
  Cut: "Cutkosky - Introduction to Algebraic Geometry",
  Milne: "Milne - Algebraic Geometry (notes)",
  Gath: "Gathmann - Algebraic Geometry (notes 2002-2003)",
  Hd1: "Harder - Lectures on Algebraic Geometry I",
  Hd2: "Harder - Lectures on Algebraic Geometry II",
  Bosch: "Bosch - Algebraic Geometry and Commutative Algebra",
  Perrin: "Perrin - Algebraic Geometry- An Introduction",
};

const nodes = [
// —— 经典簇 ——
{ id: "affine-var", label: "仿射簇与零点定理", papers: [P.H, P.Dol, P.Oss, P.Milne, P.Gath, P.Perrin],
  intro: R`**定义** $k=\bar k$。$Z(T)=\{x\in\mathbb A^n\mid f(x)=0,\ \forall f\in T\}$ 为代数集，Zariski 拓扑以代数集为闭集；不可约代数集为仿射簇，坐标环 $A(Y)=k[x_1,\dots,x_n]/I(Y)$。

**Hilbert 零点定理** $I(Z(\mathfrak a))=\sqrt{\mathfrak a}$。于是 代数集 ↔ 根理想，仿射簇 ↔ 素理想，点 ↔ 极大理想；仿射簇范畴 $\simeq$ 有限生成整 $k$-代数范畴$^{op}$。` },

{ id: "proj-var", label: "射影簇", papers: [P.H, P.Dol, P.Harris, P.Oss, P.Milne, P.Gath, P.Perrin],
  intro: R`**定义** $\mathbb P^n$ 中齐次理想的零点集为射影代数集，不可约者为射影簇；齐次坐标环 $S(Y)=k[x_0,\dots,x_n]/I(Y)$。射影零点定理：不含无关理想 $(x_0,\dots,x_n)$ 的齐次根理想 ↔ 射影代数集。

**事实** $\mathbb P^n$ 由仿射开集 $U_i=\{x_i\ne0\}\cong\mathbb A^n$ 覆盖；射影簇是完备的（态射的像是闭的）。` },

{ id: "dimension", label: "维数", papers: [P.H, P.Dol, P.Harris, P.Cut, P.Milne, P.Perrin],
  intro: R`**定义** $\dim X$ = 不可约闭子集链的最大长度。仿射簇 $\dim Y=\dim A(Y)$（Krull 维数）$=\mathrm{trdeg}_kK(Y)$。

**定理** (Krull) $\mathbb A^n$ 中超曲面维数 $n-1$；射影簇与超曲面之交每个分支维数 $\ge\dim Y-1$；Hilbert 多项式 $P_Y(m)$ 的次数 $=\dim Y$，首项系数 $\deg Y/(\dim Y)!$。` },

{ id: "smooth", label: "非奇异性与切空间", papers: [P.H, P.Dol, P.EH, P.Harris, P.Oss, P.Cut, P.Milne, P.Perrin],
  intro: R`**定义** 仿射簇 $Y=Z(f_1,\dots,f_t)\subset\mathbb A^n$ 在 $P$ 处非奇异：Jacobi 矩阵 $(\partial f_i/\partial x_j)(P)$ 的秩 $=n-\dim Y$。

**定理** $P$ 非奇异 $\iff$ 局部环 $\mathcal O_{P}$ 为正则局部环：$\dim_k\mathfrak m/\mathfrak m^2=\dim\mathcal O_P$（Zariski 切空间）。奇点集是真闭子集；曲线的非奇异点 ↔ 离散赋值环。` },

{ id: "bezout", label: "Bézout 定理与相交重数", papers: [P.H, P.Dol, P.Harris, P.Perrin],
  intro: R`**定理**（Bézout）$Y\subset\mathbb P^n$ 为 $r$ 维射影簇，$H$ 为不含 $Y$ 的 $d$ 次超曲面，$Y\cap H=Z_1\cup\cdots\cup Z_s$，则
$$\textstyle\sum_j i(Y,H;Z_j)\,\deg Z_j=(\deg Y)(\deg H).$$
特例：两条平面曲线（次数 $d,e$、无公共分支）计重数恰交于 $de$ 点。` },

{ id: "blowup", label: "爆破与双有理映射", papers: [P.H, P.Dol, P.EH, P.Harris, P.Cut],
  intro: R`**定义** 有理映射 $\varphi:X\dashrightarrow Y$ 是定义在稠密开集上的态射等价类；双有理 $\iff$ 函数域同构 $K(X)\cong K(Y)$。$\mathbb A^n$ 在原点的爆破 $\mathrm{Bl}_0\mathbb A^n=\{(x,\ell)\mid x\in\ell\}\subset\mathbb A^n\times\mathbb P^{n-1}$；一般地 $\mathrm{Bl}_Z X=\mathrm{Proj}\bigoplus_d\mathcal I^d$。

**事实** 例外除子 $E\cong\mathbb P(N_{Z/X})$；平面曲线的奇点可经有限次爆破消解。` },

// —— 层与概形 ——
{ id: "sheaf", label: "层与层化", papers: [P.H, P.Fu, P.Serre, P.Hd1],
  intro: R`**定义** 拓扑空间 $X$ 上的预层 $\mathcal F$：$U\mapsto\mathcal F(U)$ 及限制映射；**层**：再满足局部性与粘合公理（等价于 $\mathcal F(U)\to\prod\mathcal F(U_i)\rightrightarrows\prod\mathcal F(U_i\cap U_j)$ 为等化子）。茎 $\mathcal F_x=\varinjlim_{U\ni x}\mathcal F(U)$。

**事实** 层化 $\mathcal F\mapsto\mathcal F^+$ 是遗忘函子的左伴随；$X$ 上 Abel 群层构成有足够内射对象的 Abel 范畴；$f_*\dashv f^{-1}$。` },

{ id: "spec", label: "仿射概形 Spec A", papers: [P.H, P.Fu, P.GW, P.EH, P.Bosch],
  intro: R`**定义** 交换环 $A$：$\mathrm{Spec}\,A$ = 素理想集，闭集 $V(\mathfrak a)$，基本开集 $D(f)$；结构层 $\mathcal O(D(f))=A_f$，茎 $\mathcal O_{\mathfrak p}=A_{\mathfrak p}$。

**定理** $(\mathrm{Spec}\,A,\mathcal O)$ 是局部环化空间，且 $\mathrm{Hom}_{\mathrm{LRS}}(X,\mathrm{Spec}\,A)\cong\mathrm{Hom}(A,\Gamma(X,\mathcal O_X))$；故 仿射概形范畴 $\simeq$ 交换环范畴$^{op}$。` },

{ id: "scheme", label: "概形", papers: [P.H, P.Fu, P.GW, P.EH, P.MO, P.Gath, P.Hd2, P.Bosch],
  intro: R`**定义** 概形：局部同构于仿射概形的局部环化空间 $(X,\mathcal O_X)$；态射为局部环化空间态射。性质：Noether、整、既约、有限型、正规等均可局部（对仿射开覆盖）验证。

**事实** 纤维积 $X\times_SY$ 存在（局部为 $A\otimes_RB$）；纤维 $X_y=X\times_Y\mathrm{Spec}\,k(y)$；$k$ 上有限型整分离概形 ↔ 簇（加上一般点）。` },

{ id: "proper", label: "分离与真态射", papers: [P.H, P.Fu, P.GW, P.Milne, P.Bosch],
  intro: R`**定义** $f:X\to Y$ **分离**：对角 $\Delta:X\to X\times_YX$ 为闭浸入；**真**：分离、有限型且万有闭。

**赋值判别法** $f$ 分离（真）$\iff$ 对任意赋值环 $R\subset K$，$\mathrm{Spec}\,K\to X$ 到 $\mathrm{Spec}\,R\to Y$ 的提升至多一个（恰一个）。**例** 射影态射是真的。Fu 的教材对真态射证明有限性、形式函数等主要定理。` },

{ id: "proj", label: "Proj 与射影态射", papers: [P.H, P.Fu, P.GW, P.MO, P.Bosch],
  intro: R`**定义** 分次环 $S=\bigoplus_{d\ge0}S_d$：$\mathrm{Proj}\,S$ = 不含 $S_+$ 的齐次素理想，$D_+(f)\cong\mathrm{Spec}\,S_{(f)}$。$\mathbb P^n_A=\mathrm{Proj}\,A[x_0,\dots,x_n]$。$f:X\to Y$ 射影：经闭浸入 $X\hookrightarrow\mathbb P^n_Y$ 分解。

**事实** 分次模 $M\mapsto\widetilde M$ 给出 $\mathrm{Proj}\,S$ 上的拟凝聚层，$\mathcal O(n)=\widetilde{S(n)}$；$\mathrm{Proj}$ 上每个凝聚层都形如 $\widetilde M$（Serre）。` },

{ id: "qcoh", label: "拟凝聚层与凝聚层", papers: [P.H, P.Fu, P.GW, P.Serre],
  intro: R`**定义** $\mathcal O_X$-模 $\mathcal F$ 拟凝聚：局部形如 $\widetilde M$；凝聚：再要求 $M$ 有限生成（$X$ Noether）。

**定理** $\mathrm{QCoh}(\mathrm{Spec}\,A)\simeq\mathrm{Mod}\,A$，$\mathrm{Coh}\simeq\mathrm{mod}\,A$；拟凝聚层在核、余核、扩张、$f^*$ 下封闭，$f_*$ 在 $f$ 拟紧分离时保持拟凝聚；闭子概形 ↔ 拟凝聚理想层。` },

{ id: "divisor", label: "除子与 Picard 群", papers: [P.H, P.Fu, P.Oss, P.Cut, P.Gath],
  intro: R`**定义** Weil 除子：余维 1 整闭子概形的自由 Abel 群，$\mathrm{Cl}\,X$ = 模主除子；Cartier 除子：$\Gamma(X,\mathcal K^*/\mathcal O^*)$。$\mathrm{Pic}\,X$ = 可逆层同构类群 $\cong H^1(X,\mathcal O_X^*)$。

**定理** $X$ Noether 整分离局部可分解（如非奇异）时 $\mathrm{Cl}\,X\cong\mathrm{CaCl}\,X\cong\mathrm{Pic}\,X$；$\mathrm{Pic}\,\mathbb P^n\cong\mathbb Z$；曲线上有次数映射 $\deg:\mathrm{Pic}\,X\to\mathbb Z$。` },

{ id: "line-bundle", label: "线丛、丰沛与射影嵌入", papers: [P.H, P.Dol, P.GW, P.MO, P.Gath],
  intro: R`**定义** 可逆层 $\mathcal L$ 由整体截面生成时给出 $\varphi_{\mathcal L}:X\to\mathbb P^n$，$\varphi^*\mathcal O(1)=\mathcal L$。$\mathcal L$ **极丰沛**：$\varphi$ 为浸入；**丰沛**：某 $\mathcal L^{\otimes m}$ 极丰沛（$\iff$ 对任意凝聚 $\mathcal F$，$\mathcal F\otimes\mathcal L^n$ 对 $n\gg0$ 整体生成）。

**判别** 曲线上 $\deg D\ge2g+1\Rightarrow$ 极丰沛；Nakai–Moishezon（曲面）：$D^2>0$ 且 $D\cdot C>0$ 对所有曲线 $C$。` },

{ id: "differentials", label: "微分层与典范层", papers: [P.H, P.Fu],
  intro: R`**定义** 相对微分层 $\Omega_{X/Y}=\Delta^*(\mathcal I/\mathcal I^2)$，$\mathcal I$ 为对角理想；$X$ 光滑 $n$ 维时 $\Omega_X$ 局部自由秩 $n$，典范层 $\omega_X=\wedge^n\Omega_X$。

**正合列** $f^*\Omega_Y\to\Omega_X\to\Omega_{X/Y}\to0$；闭浸入 $Y\subset X$：$\mathcal I/\mathcal I^2\to\Omega_X|_Y\to\Omega_Y\to0$（光滑时左正合）；附加公式 $\omega_Y\cong\omega_X\otimes\det N_{Y/X}$，$\omega_{\mathbb P^n}\cong\mathcal O(-n-1)$。` },

// —— 上同调 ——
{ id: "sheaf-coh", label: "层上同调（导出函子）", papers: [P.H, P.Fu, P.Serre, P.Gath, P.Hd1, P.Perrin],
  intro: R`**定义** $H^i(X,-)=R^i\Gamma(X,-)$：Abel 群层范畴中整体截面函子的右导出函子（用内射或松弛层分解）。

**定理**（Grothendieck 消失）$X$ 为 $n$ 维 Noether 拓扑空间 $\Rightarrow H^i(X,\mathcal F)=0$，$i>n$。（Serre 判别）$X$ Noether：$X$ 仿射 $\iff$ 对所有拟凝聚 $\mathcal F$ 有 $H^{i>0}(X,\mathcal F)=0$。` },

{ id: "cech", label: "Čech 上同调", papers: [P.H, P.Fu, P.MO, P.Serre, P.Hd1],
  intro: R`**定义** 开覆盖 $\mathfrak U=\{U_i\}$：$\check C^p(\mathfrak U,\mathcal F)=\prod_{i_0<\cdots<i_p}\mathcal F(U_{i_0\cdots i_p})$，带交错和微分。

**定理** $X$ Noether 分离、$\mathfrak U$ 为仿射开覆盖、$\mathcal F$ 拟凝聚 $\Rightarrow\check H^p(\mathfrak U,\mathcal F)\cong H^p(X,\mathcal F)$。这是计算 $\mathbb P^n$ 上同调、$\mathrm{Pic}=H^1(\mathcal O^*)$ 的实际工具。` },

{ id: "coh-pn", label: "射影空间的上同调与 Serre 定理", papers: [P.H, P.Fu, P.MO, P.Serre, P.Hd2],
  intro: R`**定理** $X=\mathbb P^r_A$：$\bigoplus_nH^0(X,\mathcal O(n))\cong A[x_0,\dots,x_r]$；$H^i(X,\mathcal O(n))=0$（$0<i<r$）；$H^r(X,\mathcal O(-r-1))\cong A$，且 $H^0(\mathcal O(n))\times H^r(\mathcal O(-n-r-1))\to A$ 完全配对。

**Serre** $X$ 射影于 Noether 环 $A$、$\mathcal F$ 凝聚：(a) $H^i(X,\mathcal F)$ 为有限生成 $A$-模；(b) 存在 $n_0$ 使 $H^{i>0}(X,\mathcal F(n))=0$，$n\ge n_0$。` },

{ id: "serre-duality", label: "Serre 对偶", papers: [P.H, P.Fu, P.MO, P.Hd1, P.Hd2],
  intro: R`**定理** $X$ 为域 $k$ 上 $n$ 维射影 Cohen–Macaulay 概形，有对偶层 $\omega_X^\circ$ 使对局部自由 $\mathcal F$：
$$H^i(X,\mathcal F)\cong H^{n-i}(X,\mathcal F^\vee\otimes\omega_X^\circ)^\vee.$$
$X$ 光滑时 $\omega^\circ_X=\omega_X$。一般形式：$\mathrm{Ext}^i(\mathcal F,\omega^\circ)\cong H^{n-i}(X,\mathcal F)^\vee$；相对版本为 Grothendieck 对偶 $Rf_*R\mathcal Hom(\mathcal F,f^!\mathcal G)\cong R\mathcal Hom(Rf_*\mathcal F,\mathcal G)$。` },

{ id: "euler-char", label: "Euler 示性数与 Hilbert 多项式", papers: [P.H, P.Fu, P.EH, P.Serre],
  intro: R`**定义** 射影 $X$ 上凝聚层 $\chi(\mathcal F)=\sum_i(-1)^i\dim_kH^i(X,\mathcal F)$；它在短正合列中可加。算术亏格 $p_a(X)=(-1)^{\dim X}(\chi(\mathcal O_X)-1)$。

**定理** $n\mapsto\chi(\mathcal F(n))$ 是 $n$ 的多项式，且 $n\gg0$ 时等于 $\dim H^0(\mathcal F(n))$ —— 即 Hilbert 多项式 $P_{\mathcal F}$；平坦族中 $\chi$ 与 Hilbert 多项式局部常值。` },

{ id: "flat", label: "平坦性与半连续定理", papers: [P.H, P.Fu, P.GW, P.EH, P.MO, P.Bosch],
  intro: R`**定义** $f:X\to Y$ 平坦：每个 $\mathcal O_{X,x}$ 是平坦 $\mathcal O_{Y,f(x)}$-模；光滑 = 平坦 + 纤维几何正则。

**定理**（半连续性）$f$ 射影、$\mathcal F$ 凝聚且在 $Y$ 上平坦，则 $y\mapsto\dim H^i(X_y,\mathcal F_y)$ 上半连续，$\chi(\mathcal F_y)$ 局部常值；若 $Y$ 整、$\dim H^i(X_y,\mathcal F_y)$ 常值，则 $R^if_*\mathcal F$ 局部自由且与基变换交换（Grauert）。` },

{ id: "direct-image", label: "高阶直像与谱序列", papers: [P.Fu, P.H, P.Hd1],
  intro: R`**定义** $R^if_*\mathcal F$ = $U\mapsto H^i(f^{-1}U,\mathcal F)$ 的层化；$Y$ 仿射、$f$ 拟紧分离时 $R^if_*\mathcal F=\widetilde{H^i(X,\mathcal F)}$。

**Leray 谱序列** $E_2^{pq}=H^p(Y,R^qf_*\mathcal F)\Rightarrow H^{p+q}(X,\mathcal F)$；Grothendieck 复合函子谱序列是其一般形式（Fu 的教材着重使用）。**有限性** $f$ 真、$\mathcal F$ 凝聚 $\Rightarrow R^if_*\mathcal F$ 凝聚（EGA III）。` },

{ id: "formal-fn", label: "形式函数定理与 Zariski 主定理", papers: [P.H, P.Fu, P.Cut],
  intro: R`**定理**（形式函数）$f:X\to Y$ 真（射影）、$Y$ Noether、$\mathcal F$ 凝聚、$y\in Y$：
$$(R^if_*\mathcal F)^\wedge_y\cong\varprojlim_nH^i(X_n,\mathcal F_n),\quad X_n=X\times_Y\mathrm{Spec}\,\mathcal O_y/\mathfrak m_y^n.$$
**推论** Zariski 主定理：$f$ 双有理射影、$Y$ 正规 $\Rightarrow$ 纤维连通；Stein 分解 $f=g\circ f'$，$f'_*\mathcal O=\mathcal O$ 纤维连通，$g$ 有限。` },

// —— Riemann–Roch ——
{ id: "rr-curve", label: "曲线的 Riemann–Roch", papers: [P.H, P.Dol, P.Oss, P.Gath, P.Hd1, P.Hd2, P.Perrin],
  intro: R`**定理** $X$ 为代数闭域上的非奇异射影曲线，亏格 $g=\dim H^0(\omega_X)=\dim H^1(\mathcal O_X)$，$D$ 为除子，$\ell(D)=\dim H^0(\mathcal O(D))$，$K$ 为典范除子：
$$\ell(D)-\ell(K-D)=\deg D+1-g.$$
**证明** 对 $D$ 加减点用 $\chi$ 的可加性得 $\chi(\mathcal O(D))=\deg D+1-g$，再由 Serre 对偶 $H^1(\mathcal O(D))\cong H^0(\mathcal O(K-D))^\vee$。推论：$\deg K=2g-2$。` },

{ id: "hurwitz", label: "Hurwitz 公式", papers: [P.H],
  intro: R`**定理** $f:X\to Y$ 为非奇异射影曲线间的 $n$ 次有限可分态射，则 $K_X\sim f^*K_Y+R$，
$$2g(X)-2=n\,(2g(Y)-2)+\deg R,$$
驯顺分歧时 $\deg R=\sum_P(e_P-1)$。**应用** Lüroth 定理（$\mathbb P^1$ 的子域都是有理的）；椭圆曲线的同源、超椭圆曲线的亏格计算。` },

{ id: "curve-class", label: "曲线：嵌入与分类", papers: [P.H, P.Dol, P.Hd2, P.Perrin],
  intro: R`**结论** 每条曲线可嵌入 $\mathbb P^3$，并可双有理投影为只有结点的平面曲线；平面 $d$ 次光滑曲线亏格 $g=(d-1)(d-2)/2$。$g=0$：$\cong\mathbb P^1$；$g=1$：椭圆曲线（群律、$j$-不变量）；$g\ge2$ 非超椭圆时典范映射是嵌入。` },

{ id: "intersection", label: "曲面的相交理论", papers: [P.H, P.Cut, P.Gath],
  intro: R`**定理** 非奇异射影曲面 $X$ 上存在唯一对称双线性 $\mathrm{Pic}\,X\times\mathrm{Pic}\,X\to\mathbb Z$，满足：横截相交的曲线 $C\cdot D=\#(C\cap D)$。$C\cdot D=\deg(\mathcal O(D)|_C)$。

**性质** 附加公式 $2p_a(C)-2=C\cdot(C+K)$；Hodge 指标定理：$H$ 丰沛、$D\cdot H=0$、$D\not\equiv0\Rightarrow D^2<0$；爆破 $\pi:\tilde X\to X$ 时 $E^2=-1$，$K_{\tilde X}=\pi^*K_X+E$。` },

{ id: "rr-surface", label: "曲面的 Riemann–Roch", papers: [P.H, P.Gath],
  intro: R`**定理** 非奇异射影曲面 $X$ 上除子 $D$：
$$\chi(\mathcal O(D))=\tfrac12D\cdot(D-K)+1+p_a,\qquad 1+p_a=\chi(\mathcal O_X).$$
**Noether 公式** $12\chi(\mathcal O_X)=K^2+c_2(X)$。高维推广为 Hirzebruch–Riemann–Roch：$\chi(X,\mathcal F)=\int_X\mathrm{ch}(\mathcal F)\,\mathrm{td}(T_X)$（附录 A）。` },

{ id: "derived-coh", label: "凝聚层的导出范畴", papers: [P.H, P.Fu], alsoIn: ["ag:fm-flop", "derived:dg-enh"],
  intro: R`**定义** $D^b(\mathrm{Coh}\,X)$：凝聚层有界复形模去拟同构；$Rf_*$、$Lf^*$、$\otimes^{\mathbb L}$、$R\mathcal Hom$ 在其上良定义（$f$ 真时 $Rf_*$ 保持 $D^b_{coh}$）。

**意义** Serre / Grothendieck 对偶、Fourier–Mukai 变换都在此层面表述；Bondal–Orlov：$K_X$ 或 $-K_X$ 丰沛时由 $D^b(X)$ 重建 $X$ —— 这是"前沿"图中 flop 与导出等价的出发点。` },
];

const edges = [
// 簇
{ source: "affine-var", target: "proj-var", type: "generalize", papers: [P.H],
  explanation: R`射影簇由仿射簇 $U_i\cong\mathbb A^n$ 粘合而成；齐次化/去齐次化在两者的理想之间来回转换。` },
{ source: "affine-var", target: "dimension", type: "tool", papers: [P.H],
  explanation: R`零点定理把几何维数化为代数维数：$\dim Y=\dim A(Y)=\mathrm{trdeg}\,K(Y)$。` },
{ source: "dimension", target: "smooth", type: "tool", papers: [P.H],
  explanation: R`非奇异的定义要比较 Jacobi 矩阵秩与维数，正则局部环的定义 $\dim\mathfrak m/\mathfrak m^2=\dim\mathcal O_P$ 同样依赖维数。` },
{ source: "proj-var", target: "bezout", type: "apply", papers: [P.H, P.Dol],
  explanation: R`Bézout 定理是射影簇上的计数：用 Hilbert 多项式的首项系数定义次数并证明乘法公式。` },
{ source: "dimension", target: "bezout", type: "tool", papers: [P.H],
  explanation: R`Hilbert 多项式的次数是维数、首项系数给出次数；Bézout 通过比较 $Y$ 与 $Y\cap H$ 的 Hilbert 多项式得到。` },
{ source: "smooth", target: "blowup", type: "apply", papers: [P.H, P.Dol],
  explanation: R`爆破用于消解奇点：平面曲线奇点在有限次爆破后变为非奇异（重数严格下降）。` },
{ source: "proj-var", target: "blowup", type: "construct", papers: [P.H],
  explanation: R`爆破是 $\mathbb A^n\times\mathbb P^{n-1}$ 中的闭子簇（一般地是 $\mathrm{Proj}$ of Rees 代数），因此射影态射。` },

// 概形化
{ source: "affine-var", target: "spec", type: "generalize", papers: [P.H, P.Fu],
  explanation: R`仿射簇只看极大理想、只用 $k=\bar k$ 上的约化代数；$\mathrm{Spec}\,A$ 允许所有素理想（一般点）、幂零元和任意环。` },
{ source: "sheaf", target: "spec", type: "tool", papers: [P.H],
  explanation: R`$\mathrm{Spec}\,A$ 的结构层由层的粘合公理构造（在基本开集上 $\mathcal O(D(f))=A_f$）。` },
{ source: "spec", target: "scheme", type: "construct", papers: [P.H, P.Fu],
  explanation: R`概形 = 由仿射概形粘合的局部环化空间。` },
{ source: "proj-var", target: "proj", type: "generalize", papers: [P.H],
  explanation: R`$\mathrm{Proj}$ 把射影簇的齐次坐标环构造推广到任意分次环，得到射影概形与 $\mathbb P^n_Y$。` },
{ source: "scheme", target: "proj", type: "construct", papers: [P.H],
  explanation: R`$\mathrm{Proj}\,S$ 由仿射概形 $\mathrm{Spec}\,S_{(f)}$ 粘合而成。` },
{ source: "scheme", target: "proper", type: "construct", papers: [P.H, P.Fu],
  explanation: R`分离/真是概形态射的性质，是 Hausdorff/紧性的代数类比，用纤维积中的对角定义。` },
{ source: "proj", target: "proper", type: "apply", papers: [P.H],
  explanation: R`射影态射是真的（由赋值判别法验证）；反过来真不一定射影（Hironaka/Nagata 例子）。` },
{ source: "scheme", target: "qcoh", type: "construct", papers: [P.H, P.Fu],
  explanation: R`拟凝聚层是概形上"局部为模 $\widetilde M$"的 $\mathcal O_X$-模，把交换代数的模论粘合到整体。` },
{ source: "sheaf", target: "qcoh", type: "generalize", papers: [P.H],
  explanation: R`$\mathcal O_X$-模层的特殊类：局部由模给出，从而可用交换代数计算。` },
{ source: "proj", target: "qcoh", type: "equiv", papers: [P.H],
  explanation: R`$\mathrm{Proj}\,S$ 上：分次模 $M\mapsto\widetilde M$，$\mathcal F\mapsto\Gamma_*(\mathcal F)=\bigoplus_n\Gamma(\mathcal F(n))$；凝聚层 ↔ 有限生成分次模模去有限长（Serre）。` },
{ source: "qcoh", target: "divisor", type: "construct", papers: [P.H],
  explanation: R`Cartier 除子 $D$ 给出可逆层 $\mathcal O(D)\subset\mathcal K$，从而 $\mathrm{CaCl}\,X\hookrightarrow\mathrm{Pic}\,X$。` },
{ source: "divisor", target: "line-bundle", type: "equiv", papers: [P.H],
  explanation: R`除子类 ↔ 可逆层同构类；线性系 $|D|$ ↔ $H^0(\mathcal O(D))$ 的射影化，给出到 $\mathbb P^n$ 的映射。` },
{ source: "proj", target: "line-bundle", type: "tool", papers: [P.H],
  explanation: R`到 $\mathbb P^n_Y$ 的态射 ↔ 线丛 $\mathcal L$ 及 $n+1$ 个生成截面；$\mathcal O(1)$ 的拉回就是极丰沛线丛。` },
{ source: "smooth", target: "differentials", type: "equiv", papers: [P.H],
  explanation: R`$X$ 非奇异 $\iff\Omega_{X/k}$ 局部自由且秩 $=\dim X$（$k$ 完美）。` },
{ source: "differentials", target: "divisor", type: "construct", papers: [P.H],
  explanation: R`典范层 $\omega_X=\wedge^n\Omega_X$ 给出典范除子类 $K_X\in\mathrm{Pic}\,X$。` },
{ source: "blowup", target: "proj", type: "tool", papers: [P.H],
  explanation: R`一般爆破定义为 $\mathrm{Bl}_ZX=\mathrm{Proj}\bigoplus_d\mathcal I_Z^d$，泛性质：使 $\mathcal I_Z$ 的逆像成为可逆层的最小态射。` },

// 上同调
{ source: "sheaf", target: "sheaf-coh", type: "construct", papers: [P.H, P.Fu],
  explanation: R`层范畴有足够内射对象，$\Gamma$ 左正合，于是有右导出函子 $H^i=R^i\Gamma$，度量层化/粘合的障碍。` },
{ source: "sheaf-coh", target: "cech", type: "equiv", papers: [P.H],
  explanation: R`Noether 分离概形、仿射开覆盖、拟凝聚层时 Čech 上同调 = 导出函子上同调（因仿射上高阶上同调消失）。` },
{ source: "qcoh", target: "sheaf-coh", type: "apply", papers: [P.H],
  explanation: R`Serre 判别：仿射 $\iff$ 拟凝聚层的高阶上同调全消失。上同调因此度量"非仿射性"。` },
{ source: "cech", target: "coh-pn", type: "tool", papers: [P.H],
  explanation: R`用标准仿射覆盖 $\{U_i\}$ 的 Čech 复形（Laurent 多项式的分次片）直接计算 $H^i(\mathbb P^r,\mathcal O(n))$。` },
{ source: "coh-pn", target: "serre-duality", type: "construct", papers: [P.H],
  explanation: R`先在 $\mathbb P^n$ 上由 $H^n(\mathcal O(-n-1))\cong k$ 及完全配对得对偶，再对射影 CM 概形 $X\hookrightarrow\mathbb P^N$ 用 $\omega_X^\circ=\mathcal Ext^{N-n}(\mathcal O_X,\omega_{\mathbb P})$ 下降。` },
{ source: "coh-pn", target: "euler-char", type: "construct", papers: [P.H],
  explanation: R`Serre 的有限性与消失定理保证 $\chi(\mathcal F(n))$ 有定义，且对 $n\gg0$ 等于 $\dim H^0(\mathcal F(n))$，故为多项式。` },
{ source: "euler-char", target: "dimension", type: "equiv", papers: [P.H],
  explanation: R`Hilbert 多项式的次数恰为维数：上同调版本的 Hilbert 多项式与经典定义一致。` },
{ source: "line-bundle", target: "coh-pn", type: "tool", papers: [P.H],
  explanation: R`丰沛性的上同调刻画（Serre）：$\mathcal L$ 丰沛 $\iff$ 对任意凝聚 $\mathcal F$，$H^{i>0}(\mathcal F\otimes\mathcal L^n)=0$（$n\gg0$）。` },
{ source: "differentials", target: "serre-duality", type: "tool", papers: [P.H],
  explanation: R`$X$ 光滑时对偶层就是典范层 $\omega_X=\wedge^n\Omega_X$，这是 Serre 对偶能用于具体计算的原因。` },
{ source: "sheaf-coh", target: "direct-image", type: "generalize", papers: [P.Fu, P.H],
  explanation: R`$H^i(X,-)$ 是 $f:X\to\mathrm{Spec}\,k$ 的 $R^if_*$；高阶直像是上同调的相对版本，由 Leray 谱序列联系。` },
{ source: "direct-image", target: "flat", type: "tool", papers: [P.H, P.Fu],
  explanation: R`半连续性定理通过 $Rf_*\mathcal F$ 局部由有限秩自由模复形计算（Grothendieck 复形）得到。` },
{ source: "euler-char", target: "flat", type: "equiv", papers: [P.H],
  explanation: R`对射影态射，$\mathcal F$ 平坦 $\iff$ 纤维的 Hilbert 多项式局部常值（Y 整时）。` },
{ source: "proper", target: "direct-image", type: "apply", papers: [P.Fu],
  explanation: R`真态射下凝聚层的高阶直像是凝聚的（Fu 对一般真态射证明，Hartshorne 只证射影情形）。` },
{ source: "direct-image", target: "formal-fn", type: "construct", papers: [P.H, P.Fu],
  explanation: R`形式函数定理计算 $R^if_*\mathcal F$ 在一点处的完备化，从而推出 Zariski 主定理与 Stein 分解。` },
{ source: "formal-fn", target: "blowup", type: "apply", papers: [P.H],
  explanation: R`Zariski 主定理：正规簇的双有理射影态射（如爆破）纤维连通。` },

// RR
{ source: "euler-char", target: "rr-curve", type: "tool", papers: [P.H],
  explanation: R`对 $D$ 逐点归纳：$0\to\mathcal O(D)\to\mathcal O(D+P)\to k(P)\to0$ 说明 $\chi(\mathcal O(D))-\deg D$ 为常数 $1-g$。` },
{ source: "serre-duality", target: "rr-curve", type: "tool", papers: [P.H],
  explanation: R`把 $h^1(\mathcal O(D))$ 改写成 $\ell(K-D)$，Riemann–Roch 由此取得经典形式。` },
{ source: "divisor", target: "rr-curve", type: "apply", papers: [P.H, P.Dol],
  explanation: R`Riemann–Roch 计算除子 $D$ 的完全线性系维数 $\ell(D)=h^0(\mathcal O(D))$。` },
{ source: "rr-curve", target: "hurwitz", type: "apply", papers: [P.H],
  explanation: R`比较 $f^*\omega_Y\to\omega_X$ 的余核（分歧除子）的次数，并用 $\deg K=2g-2$（由 Riemann–Roch）。` },
{ source: "differentials", target: "hurwitz", type: "tool", papers: [P.H],
  explanation: R`Hurwitz 公式来自正合列 $0\to f^*\Omega_Y\to\Omega_X\to\Omega_{X/Y}\to0$，$\Omega_{X/Y}$ 的长度即分歧除子次数。` },
{ source: "rr-curve", target: "curve-class", type: "apply", papers: [P.H, P.Dol],
  explanation: R`由 Riemann–Roch 判定线丛的极丰沛性（$\deg\ge2g+1$），得到嵌入 $\mathbb P^3$、典范嵌入及低亏格分类。` },
{ source: "line-bundle", target: "curve-class", type: "tool", papers: [P.H],
  explanation: R`曲线的射影嵌入由极丰沛线丛给出；典范线丛 $\omega_X$ 是否极丰沛区分超椭圆与否。` },
{ source: "divisor", target: "intersection", type: "construct", papers: [P.H],
  explanation: R`相交配对定义在除子类群（$\mathrm{Pic}$）上，由横截相交的点数唯一扩张。` },
{ source: "bezout", target: "intersection", type: "generalize", papers: [P.H],
  explanation: R`$\mathbb P^2$ 上 $C\cdot D=\deg C\cdot\deg D$ 即 Bézout；曲面相交理论把它推广到任意非奇异射影曲面。` },
{ source: "intersection", target: "rr-surface", type: "tool", papers: [P.H],
  explanation: R`曲面 RR 的右边用相交数表达，证明时把 $D$ 写成两条非奇异曲线之差并对曲线用 RR。` },
{ source: "rr-curve", target: "rr-surface", type: "generalize", papers: [P.H],
  explanation: R`曲面 Riemann–Roch 是曲线版本的二维推广，其高维统一形式为 Hirzebruch–Riemann–Roch。` },
{ source: "serre-duality", target: "rr-surface", type: "tool", papers: [P.H],
  explanation: R`用 Serre 对偶 $h^2(\mathcal O(D))=h^0(\mathcal O(K-D))$ 得到 $\ell(D)\ge\frac12D(D-K)+1+p_a-\ell(K-D)$ 等应用。` },
{ source: "blowup", target: "intersection", type: "apply", papers: [P.H],
  explanation: R`爆破的例外曲线 $E\cong\mathbb P^1$，$E^2=-1$；Castelnuovo 判别：$(-1)$-曲线可吹下。` },

// 导出
{ source: "sheaf-coh", target: "derived-coh", type: "generalize", papers: [P.H, P.Fu],
  explanation: R`把上同调群升级为复形 $R\Gamma(X,\mathcal F)$；导出范畴保留了谱序列与对偶的全部信息。` },
{ source: "serre-duality", target: "derived-coh", type: "generalize", papers: [P.H],
  explanation: R`Serre 对偶在导出范畴中表述为 Serre 函子 $S_X=-\otimes\omega_X[n]$：$\mathrm{Hom}(A,B)\cong\mathrm{Hom}(B,S_XA)^\vee$。` },
{ source: "direct-image", target: "derived-coh", type: "construct", papers: [P.Fu],
  explanation: R`$Rf_*$、$Lf^*$ 作为导出函子在 $D^b_{coh}$ 上定义，Fourier–Mukai 变换就是由它们与 $\otimes^{\mathbb L}$ 复合而成。` },
];

window.KG_GRAPHS = window.KG_GRAPHS || {};
window.KG_GRAPHS["ag-basic"] = {
  title: "代数几何基础",
  description: "代数簇、概形、层与凝聚层、层上同调、Serre 对偶、曲线与曲面的 Riemann–Roch",
  folder: "代数几何基础",
  hubs: ["proj-var", "scheme", "sheaf-coh", "rr-curve"],
  nodes, edges,
};
})();
