---
title: 重要度サンプリング｜モンテカルロ推定の期待値と分散
description: 統計検定1級対策。指示変数を使うモンテカルロ法と重要度サンプリングを比べ、重み付き推定量の期待値・分散と必要乱数の個数を求める。
publishedDate: '2026-12-12'
topic: probability
tags: [モンテカルロ法, 重要度サンプリング, 不偏推定, 分散]
related:
  - section: theory
    id: inverse-transform-monte-carlo
  - section: exercises
    id: monte-carlo-importance-sampling
---

重要度サンプリングは、積分したい領域に合わせて乱数を生成する分布を選び、密度の違いを重みで補正する方法である。密度 $f$ に従う確率変数が区間 $I$ に入る確率

$$
p=\int_I f(x)\,dx
$$

を、2つのモンテカルロ推定量で求める。

## 区間に入った割合で推定する

密度 $f$ から $n$ 個の乱数 $X_1,\ldots,X_n$ を独立に生成する。$B_i=\mathbf 1_{\{X_i\in I\}}$ とおくと、$B_i$ は成功確率 $p$ のベルヌーイ変数である。区間に入った割合 $\widehat p=\frac1n\sum_{i=1}^n B_i$ の期待値と分散は、

$$
\begin{aligned}
E[\widehat p]&=\frac1n\sum_{i=1}^n E[B_i]=p,\\
\operatorname{Var}(\widehat p)
&=\frac{1}{n^2}\sum_{i=1}^n\operatorname{Var}(B_i)
=\frac{p(1-p)}{n}.
\end{aligned}
$$

## 重要度サンプリングで重みの平均を取る

$I$ 上に支持を持つ密度 $g$ を用意し、$I$ 内で $f$ が正のほとんど至るところで $g>0$ とする。$g$ から独立に生成した $Y_1,\ldots,Y_n$ について、$W_i=f(Y_i)/g(Y_i)$ を重みとし、その平均を $\widehat p_g=\frac1n\sum_{i=1}^n W_i$ とする。

$Y_i$ の密度は $g$ なので、期待値では重みの分母と密度が打ち消し合う。

$$
\begin{aligned}
E_g[W_i]
&=\int_I \frac{f(y)}{g(y)}g(y)\,dy
=\int_I f(y)\,dy=p,\\
E_g[\widehat p_g]&=\frac1n\sum_{i=1}^n E_g[W_i]=p.
\end{aligned}
$$

したがって、生成に用いる密度を $f$ から $g$ に変えても、重みを付ければ同じ確率 $p$ を不偏に推定できる。

## 分散を比べて乱数の個数を決める

重みの二乗の期待値が有限なら、

$$
E_g[W_i^2]=\int_I \left\{\frac{f(y)}{g(y)}\right\}^2g(y)\,dy
=\int_I\frac{f(y)^2}{g(y)}\,dy.
$$

$W_i$ の独立性を使うと、

$$
\begin{aligned}
\operatorname{Var}_g(\widehat p_g)
&=\frac{1}{n^2}\sum_{i=1}^n\operatorname{Var}_g(W_i)\\
&=\frac{1}{n}\{E_g[W_1^2]-E_g[W_1]^2\}\\
&=\frac{1}{n}\left\{\int_I\frac{f(y)^2}{g(y)}\,dy-p^2\right\}.
\end{aligned}
$$

期待値はどちらの推定量も $p$ であり、分散の係数は $g$ の選び方によって変わる。必要な標本数を比較するときは、2つの分散の正確な式で不等式を立て、最後に整数の条件に直す。

演習では、指数分布の区間確率を2通りの方法で推定し、分散を小さくするには何個の乱数が必要かを求める。 [逆関数法・モンテカルロ法の演習](/exercises/monte-carlo-importance-sampling/)

出典：[逆関数法・モンテカルロ法（note）](https://note.com/world_statistics/n/n1dd668249e96)
