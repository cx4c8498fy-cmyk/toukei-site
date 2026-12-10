---
title: "統計検定1級 2026年 統計数理 問4の解説｜幾何分布の十分統計量とベイズ予測"
description: "ベータ共役事前分布を使った更新、事後期待値、ベータ関数を使う事後予測を小問ごとに解説する。"
publishedDate: '2026-12-02'
updatedDate: '2026-12-11'
year: 2026
subject: 統計数理
question: 4
level: advanced
topic: estimation
tags: ["幾何分布", "十分統計量", "ベイズ推定", "事後予測分布"]
related:
  - { section: theory, id: negative-binomial }
  - { section: theory, id: beta-gamma-independence }
---

> 問題文は公式の問題冊子、または[統計検定の2026年実施試験ページ](https://www.toukei-kentei.jp/info/past/pbt2026)の「問題」欄を参照。公式の略解は同じページの「正解（略解）」欄にある。

## （1）幾何分布の十分統計量

幾何分布の観測値は初成功までの失敗回数で、0から始まる。独立な標本の確率質量を掛けると、$S_n=\sum_iX_i$ を使って $\theta^n(1-\theta)^{S_n}$ と書ける。標本に依存する部分が $S_n$ に集約されるので、因子分解定理から $S_n$ は $\theta$ の十分統計量である。

## （2）幾何分布の期待値

等比級数の微分公式 $\sum_{x=0}^\infty xq^x=q/(1-q)^2$ に $q=1-\theta$ を入れると、

$$
E[X_1\mid\theta]
=\theta\frac{1-\theta}{\theta^2}=\frac{1-\theta}{\theta}.
$$

## （3）ベータ事前分布から事後分布へ

事前分布 $\operatorname{Beta}(\alpha,\beta)$ の密度は $\theta^{\alpha-1}(1-\theta)^{\beta-1}/B(\alpha,\beta)$。尤度を掛けると $\theta$ 側の指数に $n$、$1-\theta$ 側の指数に $S_n$ が加わる。したがって、事後分布は $\operatorname{Beta}(a,b)$、ただし $a=\alpha+n$、$b=\beta+S_n$ である。

## （4）成功確率の逆数の事後期待値

$\theta^{-1}$ を事後密度に掛けて積分すると、$\theta$ 側の指数が1下がる。$a>1$ の下で、

$$
E[\theta^{-1}\mid X_1,\ldots,X_n]
=\frac{B(a-1,b)}{B(a,b)}
=\frac{a+b-1}{a-1}
=\frac{\alpha+\beta+n+S_n-1}{\alpha+n-1}.
$$

## （5）新たな観測値の事後予測

新しい観測の右裾は、$\theta$ を固定すると $P(X_{n+1}\ge y\mid\theta)=(1-\theta)^y$（$y=0,1,2,\ldots$）である。事後予測では、これを $\theta$ の事後分布で平均する。

$$
\begin{aligned}
P(X_{n+1}\ge y\mid X_1,\ldots,X_n)
 &=\frac1{B(a,b)}\int_0^1
   \theta^{a-1}(1-\theta)^{b+y-1}\,d\theta\\
 &=\frac{B(a,b+y)}{B(a,b)}.
\end{aligned}
$$

この計算では事後密度の $1-\theta$ の指数が $y$ だけ増えるため、ベータ関数の第2引数が変わる。

## （6-1）一様事前分布での事前予測

一様事前分布での事前予測確率は $\int_0^1(1-\theta)^y\,d\theta=1/(y+1)$ である。

## （6-2）0が3回観測された後の事後予測

0が3回観測されると尤度は $\theta^3$ となり、事後分布は $\operatorname{Beta}(4,1)$、事後密度は $4\theta^3$ である。$A=\{X_1=X_2=X_3=0\}$ と書くと

$$
P(X_4\ge y\mid A)
=\frac{B(4,1+y)}{B(4,1)}
=\frac{24}{(y+1)(y+2)(y+3)(y+4)}.
$$

## （6-3）事前予測と事後予測の比較

$y=3$ では事前が $1/4$、事後が $1/35$ である。早い成功が続いたため、成功確率 $\theta$ の大きい方に事後分布の重みが移り、失敗回数が3以上になる予測確率が下がる。

## （6-4）右裾確率を5%以下にする最小値

事後の右裾確率は $y$ に関して単調減少し、$y=2$ では $1/15>0.05$、$y=3$ では $1/35<0.05$ である。したがって、右裾確率を0.05以下にする最小の非負整数は $y=3$ である。

[「2026年 統計数理」の総評・難易度一覧へ戻る](/past-exams/2026-mathematical-statistics/)
