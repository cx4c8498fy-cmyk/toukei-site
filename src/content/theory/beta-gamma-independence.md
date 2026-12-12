---
title: ベータ分布とガンマ分布の関係｜和と比の独立性
description: 統計検定1級で使うベータ・ガンマ分布の関係を解説。同じ率の独立なガンマ変数の和と比が独立になる理由と、ベータ分布の平均・分散の求め方を整理する。
publishedDate: '2026-11-30'
updatedDate: '2026-12-12'
topic: probability
tags: [ベータ分布, ガンマ分布, 変数変換, 独立性, ヤコビアン]
related:
  - section: theory
    id: random-variable-transformation
---

## ガンマ分布は正の量、ベータ分布は割合を表す

ガンマ分布は $0$ より大きい値を取り、一定の率で起きる到着の待ち時間などを表す。形状 $a>0$、率 $\gamma>0$ のガンマ分布の密度は、

$$
f(u)=\frac{\gamma^a}{\Gamma(a)}u^{a-1}e^{-\gamma u}
\quad (u>0)
$$

である。置換 $t=\gamma u$ により、密度の積分は $\Gamma(a)/\Gamma(a)=1$ になる。平均と分散は次のように求める。

$$
\begin{aligned}
E[U^j]&=\frac{\Gamma(a+j)}{\gamma^j\Gamma(a)}
\quad (j=1,2),\\
E[U]&=\frac{a}{\gamma},\qquad
E[U^2]=\frac{a(a+1)}{\gamma^2},\\
\operatorname{Var}(U)&=\frac{a(a+1)-a^2}{\gamma^2}=\frac{a}{\gamma^2}.
\end{aligned}
$$

最初の等号は、密度に $u^j$ を掛けてから同じ置換を行うと、べきが $t^{a+j-1}$ になることによる。形状 $1$ のガンマ分布は指数分布であり、形状が正整数なら、その回数の到着までの待ち時間を表す。 [ポアソン過程と待ち時間](/theory/poisson-process/)

ベータ分布は $0$ から $1$ の間の値を取り、確率や割合などを表す。形状母数が $\alpha,\beta>0$ の密度は、

$$
f_X(x)=\frac{x^{\alpha-1}(1-x)^{\beta-1}}{B(\alpha,\beta)}
\quad(0<x<1)
$$

である。分母の $B(\alpha,\beta)$ は分子を $0$ から $1$ まで積分した値であり、$B(\alpha,\beta)=\Gamma(\alpha)\Gamma(\beta)/\Gamma(\alpha+\beta)$ である。次節の和と比の変換で、この関係も得られる。

<figure>
  <img src="/images/beta-gamma-shapes.png" alt="上はベータ分布。形状がともに1なら一様で、形状の組が2と5、5と2では山が左右に寄る。下は率2のガンマ分布で、形状1では0付近が高く、形状2や4では山が右に移る。" width="900" height="800" loading="lazy" />
  <figcaption>ベータ分布では2つの形状が区間内での集中の仕方を決める。ガンマ分布では率を固定して形状を増やすと、待ち時間の平均が大きくなる。</figcaption>
</figure>

例えば成功確率 $p$ の事前分布を $\operatorname{Beta}(1,1)$ として、成功3回と失敗1回を観測する。密度に尤度 $p^3(1-p)$ を掛けると $\operatorname{Beta}(4,2)$ の形になり、正規化して事後分布を得られる。

## ガンマ変数の和と比

共通の率 $\gamma$ を持つ独立なガンマ変数 $U,V$ を考える。形状母数をそれぞれ $\alpha,\beta$ とし、$X=U/(U+V)$、$Y=U+V$ とおく。

逆変換は $u=xy$、$v=(1-x)y$ で、$0<x<1$、$y>0$ となる。ヤコビアンは

$$
\left|\frac{\partial(u,v)}{\partial(x,y)}\right|
=\left|\det\begin{pmatrix}y&x\\-y&1-x\end{pmatrix}\right|
=y
$$

である。独立な元の密度の積に代入すると、指数因子は $e^{-\gamma y}$ に、べきの部分は $x^{\alpha-1}(1-x)^{\beta-1}y^{\alpha+\beta-1}$ にまとまる。定数も分けると、

$$
\begin{aligned}
f_{X,Y}(x,y)
&=\frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}
  x^{\alpha-1}(1-x)^{\beta-1}\\
&\quad{}\times
  \frac{\gamma^{\alpha+\beta}}{\Gamma(\alpha+\beta)}
  y^{\alpha+\beta-1}e^{-\gamma y}.
\end{aligned}
$$

$y$ に関する因子はガンマ密度で積分が $1$ になる。したがって $x$ の因子も積分が $1$ になり、ベータ関数の公式が得られる。支持域も直積なので、$X$ と $Y$ は独立である。

$$
X\sim \operatorname{Beta}(\alpha,\beta),\qquad
Y\sim \operatorname{Ga}(\alpha+\beta,\gamma).
$$

## ベータ分布の平均と分散

$U=XY$ と独立性から、$E[X]=E[U]/E[Y]$、$E[X^2]=E[U^2]/E[Y^2]$ が得られる。先ほどのガンマ分布のモーメントを使うと、

$$
\begin{aligned}
E[X]&=\frac{\alpha/\gamma}{(\alpha+\beta)/\gamma}
=\frac{\alpha}{\alpha+\beta},\\
E[X^2]&=\frac{\alpha(\alpha+1)/\gamma^2}
 {(\alpha+\beta)(\alpha+\beta+1)/\gamma^2},\\
\operatorname{Var}(X)&=
E[X^2]-E[X]^2=
\frac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}.
\end{aligned}
$$

:::alternative

ベータ密度を直接積分する。

$$
E[X]=\frac{1}{B(\alpha,\beta)}
\int_0^1 x^{\alpha}(1-x)^{\beta-1}\,dx
=\frac{B(\alpha+1,\beta)}{B(\alpha,\beta)}
=\frac{\alpha}{\alpha+\beta}.
$$

:::

## 和を固定するときの条件付き独立性

$Y=y>0$ の下では、$X$ の分布は変わらず、$U=yX$ となる。一方、$V=y-U$ なので、$\operatorname{Cov}(U,V\mid Y=y)=-\operatorname{Var}(U\mid Y=y)<0$ である。もともとの $U,V$ の独立性と、和を固定したときの条件付き独立性は区別する。

出典：[ベータ分布と独立性（note）](https://note.com/world_statistics/n/n9bf101fefcc7)
