---
title: ベータ分布とガンマ分布の関係｜和と比の独立性
description: 統計検定1級で使うベータ・ガンマ分布の関係を解説。同じ率の独立なガンマ変数の和と比が独立になる理由と、ベータ分布の平均・分散の求め方を整理する。
publishedDate: '2026-11-30'
updatedDate: '2026-12-11'
topic: probability
tags: [ベータ分布, ガンマ分布, 変数変換, 独立性, ヤコビアン]
related:
  - section: theory
    id: random-variable-transformation
---

## ガンマ変数の和と比

共通の率 $\gamma$ を持つ独立なガンマ変数 $U,V$ を考える。形状母数をそれぞれ $\alpha,\beta$ とし、$X=U/(U+V)$、$Y=U+V$ とおく。

逆変換は $u=xy$、$v=(1-x)y$ で、$0<x<1$、$y>0$ となる。ヤコビアンの絶対値は $y$ である。変換後の指数因子は $e^{-\gamma y}$ にまとまり、べきの部分は $x^{\alpha-1}(1-x)^{\beta-1}y^{\alpha+\beta-1}$ に分かれる。支持域も直積なので、$X$ と $Y$ は独立である。

$$
X\sim \operatorname{Beta}(\alpha,\beta),\qquad
Y\sim \operatorname{Ga}(\alpha+\beta,\gamma).
$$

## ベータ分布の平均と分散

$U=XY$ と独立性から、$E[X]=E[U]/E[Y]$、$E[X^2]=E[U^2]/E[Y^2]$ が得られる。ガンマ分布のモーメントを使うと、

$$
\begin{aligned}
E[X]&=\frac{\alpha}{\alpha+\beta},\\
\operatorname{Var}(X)&=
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

出典：[ベータ分布と独立性の元記事（note）](https://note.com/world_statistics/n/n9bf101fefcc7)
