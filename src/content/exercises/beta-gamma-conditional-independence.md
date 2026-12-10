---
title: ベータ分布と独立性の演習｜ガンマ分布の和・比と条件付き共分散
description: 統計検定1級のオリジナル演習。同じ率のガンマ変数の和と比を変数変換し、ベータ分布のモーメント、条件付き密度、条件付き共分散を求める。
publishedDate: '2026-11-30'
updatedDate: '2026-12-11'
topic: probability
level: advanced
tags: [ベータ分布, ガンマ分布, 変数変換, 独立性, ヤコビアン]
related:
  - section: theory
    id: beta-gamma-independence
  - section: theory
    id: random-variable-transformation
---

## 問題文

独立な確率変数 $U\sim\operatorname{Ga}(\alpha,\gamma)$、$V\sim\operatorname{Ga}(\beta,\gamma)$ について、

$$
X=\frac{U}{U+V},\qquad Y=U+V
$$

とする。ガンマ分布の第2引数 $\gamma$ は率を表す。

1. $(X,Y)$ の同時確率密度と、それぞれの周辺分布を求めよ。
2. $E[U]=\alpha/\gamma$、$\operatorname{Var}(U)=\alpha/\gamma^2$ を利用して、$E[X]$ と $\operatorname{Var}(X)$ を求めよ。
3. $Y=y$ を与えたときの $U$ の条件付き密度、期待値、分散を求めよ。
4. $Y=y$ を与えたとき、$U,V$ は条件付き独立か。条件付き共分散を求めて答えよ。

## ヒント

:::hint

逆変換は $U=XY$、$V=(1-X)Y$ です。同時密度を $x$ の部分と $y$ の部分に分けると、その後のモーメントも積から求められます。(4) では和が固定されていることを使います。

:::

## 解答・詳細解説

:::solution

**(1) 同時密度と周辺分布**

独立性から、$u,v>0$ の範囲で、

$$
f_{U,V}(u,v)
=\frac{\gamma^{\alpha+\beta}u^{\alpha-1}v^{\beta-1}}
{\Gamma(\alpha)\Gamma(\beta)}e^{-\gamma(u+v)}.
$$

$(u,v)=(xy,(1-x)y)$ のヤコビアンの絶対値は $|y(1-x)+xy|=y$ である。$0<x<1,\ y>0$ の範囲での同時密度は、

$$
\begin{aligned}
f_{X,Y}(x,y)
&=\frac{\gamma^{\alpha+\beta}}
{\Gamma(\alpha)\Gamma(\beta)}
 x^{\alpha-1}(1-x)^{\beta-1}y^{\alpha+\beta-1}e^{-\gamma y}\\
&=\frac{x^{\alpha-1}(1-x)^{\beta-1}}{B(\alpha,\beta)}
 \cdot
 \frac{\gamma^{\alpha+\beta}y^{\alpha+\beta-1}e^{-\gamma y}}
 {\Gamma(\alpha+\beta)} .
\end{aligned}
$$

領域外では0である。2つの因子はそれぞれベータ密度とガンマ密度なので、$X\sim\operatorname{Beta}(\alpha,\beta)$、$Y\sim\operatorname{Ga}(\alpha+\beta,\gamma)$ であり、$X,Y$ は独立である。

**(2) $X$ の平均と分散**

$U=XY$ より $E[X]=E[U]/E[Y]=\alpha/(\alpha+\beta)$ である。同様に二乗の期待値も分解できる。

$$
\begin{aligned}
E[U^2]&=\frac{\alpha(\alpha+1)}{\gamma^2},\\
E[Y^2]&=\frac{(\alpha+\beta)(\alpha+\beta+1)}{\gamma^2},\\
E[X^2]&=\frac{\alpha(\alpha+1)}
 {(\alpha+\beta)(\alpha+\beta+1)},\\
\operatorname{Var}(X)&=
 \frac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)} .
\end{aligned}
$$

**(3) $Y=y$ の下での $U$ の分布**

$y>0$ で $U=yX$ である。独立性から $Y=y$ の下でも $X$ の分布はベータ分布なので、$0<u<y$ で、

$$
f_{U\mid Y}(u\mid y)
=\frac{1}{y}f_X(u/y)
=\frac{u^{\alpha-1}(y-u)^{\beta-1}}{B(\alpha,\beta)y^{\alpha+\beta-1}}.
$$

支持域の外では0である。条件付き期待値と分散は次のとおりである。

$$
\begin{aligned}
E[U\mid Y=y]&=\frac{\alpha y}{\alpha+\beta},\\
\operatorname{Var}(U\mid Y=y)
 &=\frac{\alpha\beta y^2}{(\alpha+\beta)^2(\alpha+\beta+1)} .
\end{aligned}
$$

**(4) $U,V$ の条件付き共分散**

$Y=y$ の下では $V=y-U$ なので、

$$
\begin{aligned}
\operatorname{Cov}(U,V\mid Y=y)
&=-\operatorname{Var}(U\mid Y=y)\\
&=-\frac{\alpha\beta y^2}{(\alpha+\beta)^2(\alpha+\beta+1)}<0.
\end{aligned}
$$

したがって、$U,V$ は $Y=y$ の下では条件付き独立ではない。

:::

:::supplement

変数変換では支持域を先に確定する。和と比の独立性が得られると、モーメントと条件付き密度の両方に使える。

:::

出典：[ベータ分布と独立性の元記事（note）](https://note.com/world_statistics/n/n9bf101fefcc7)
