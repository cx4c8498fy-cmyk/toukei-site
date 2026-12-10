---
title: "統計検定1級 2026年 統計数理 問1の解説｜位置母数をもつ指数分布と最尤推定"
description: "標本最小値の分布、拡大率、位置母数と率の最尤推定量、一致性と漸近正規性を小問ごとに解説する。"
publishedDate: '2026-12-02'
updatedDate: '2026-12-11'
year: 2026
subject: 統計数理
question: 1
level: advanced
topic: estimation
tags: ["指数分布", "順序統計量", "最尤推定", "デルタ法"]
related:
  - { section: theory, id: order-statistics }
---

> 問題文は公式の問題冊子、または[統計検定の2026年実施試験ページ](https://www.toukei-kentei.jp/info/past/pbt2026)の「問題」欄を参照。公式の略解は同じページの「正解（略解）」欄にある。

## （1）累積分布関数

位置母数 $\theta$ を引くと $X_i-\theta$ は率 $\lambda$ の指数分布である。密度を $\theta$ から $x$ まで積分すると $F_X(x)=1-e^{-\lambda(x-\theta)}$（$x\ge\theta$）となり、$x<\theta$ では $F_X(x)=0$ である。

## （2）標本最小値の生存確率

$Y_n=\min_iX_i$ とおく。$Y_n$ が $\theta+t$ を超えるには、全標本が $\theta+t$ を超える必要がある。独立性から、$t\ge0$ で

$$
P(Y_n>\theta+t)
=\prod_{i=1}^n P(X_i>\theta+t)=e^{-n\lambda t}.
$$

つまり $Y_n-\theta\sim\operatorname{Exp}(n\lambda)$ である。

## （3）標本最小値の確率収束

$Y_n\ge\theta$ が確率1で成り立つため、任意の $\varepsilon>0$ に対し $P(|Y_n-\theta|>\varepsilon)=e^{-n\lambda\varepsilon}\to0$。したがって $Y_n\xrightarrow{p}\theta$ である。

## （4）拡大率と極限分布

$Z_n=\gamma_n(Y_n-\theta)$ の生存関数は $z\ge0$ で

$$
P(Z_n>z)=\exp\!\left(-\frac{n}{\gamma_n}\lambda z\right)
$$

である。$\frac{n}{\gamma_n}\to c$、$0<c<\infty$ なら、各 $z\ge0$ で右辺は $e^{-c\lambda z}$ に収束し、$Z_n\xrightarrow{d}\operatorname{Exp}(c\lambda)$ となる。$\gamma_n=n$ なら、すべての $n$ で同じ率 $\lambda$ の指数分布が得られる。

必要性も生存関数から示せる。連続な極限分布が得られるなら、その分布関数 $G$ に対して $0<G(z_0)<1$ となる $z_0>0$ が取れる。$P(Z_n>z_0)\to1-G(z_0)$ の両辺の対数を取ると、$n/\gamma_n$ が正の有限値に収束すると分かる。$n/\gamma_n\to\infty$ なら $Z_n$ は0に集中し、$n/\gamma_n\to0$ なら任意の有限な $z$ を超える確率が1に近づく。

## （5）位置母数と率の最尤推定量

位置母数は標本最小値以下である必要がある。この範囲で対数尤度を書くと

$$
\ell(\theta,\lambda)=n\log\lambda-\lambda\sum_{i=1}^n X_i+n\lambda\theta.
$$

$\lambda>0$ を固定すれば $\theta$ に関して単調増加するので、端点 $Y_n$ が $\widehat\theta_n$ である。$\theta=Y_n$ を代入し、$\lambda$ で微分すると $n/\lambda-\sum_i(X_i-Y_n)$。これを0とおく。二階微分が $-n/\lambda^2<0$ なので、$n\ge2$ では確率1で

$$
\widehat\lambda_n=\frac{1}{\bar X_n-Y_n}
$$

を得る。$n=1$ では $\theta=Y_n$ のとき尤度を $\lambda$ によって上限なく大きくできるため、以下は $n\ge2$ とする。

## （6-1）率の最尤推定量の一致性

大数の法則により $\bar X_n\xrightarrow{p}\theta+1/\lambda$、最小値は $Y_n\xrightarrow{p}\theta$ である。その差は正の定数 $1/\lambda$ に確率収束するため、逆数を取る連続写像により $\widehat\lambda_n\xrightarrow{p}\lambda$ となる。

## （6-2）最小値の誤差を平方根の尺度で見る

$\sqrt n(Y_n-\theta)$ が $\varepsilon>0$ を超える確率は $e^{-\lambda\varepsilon\sqrt n}\to0$ である。したがって $\sqrt n(Y_n-\theta)\xrightarrow{p}0$。

## （6-3）標本平均と最小値の差の漸近分布

$\operatorname{Var}(X_i)=1/\lambda^2$ なので、中心極限定理から $\sqrt n(\bar X_n-\theta-1/\lambda)\xrightarrow{d}N(0,1/\lambda^2)$ である。（6-2）で最小値の誤差が $\sqrt n$ の尺度では0に確率収束すると分かっているので、スラツキーの定理から

$$
\begin{aligned}
\sqrt n\left(\bar X_n-Y_n-\frac1\lambda\right)
&=\sqrt n\left(\bar X_n-\theta-\frac1\lambda\right)
 -\sqrt n(Y_n-\theta)\\
&\xrightarrow{d}N(0,1/\lambda^2).
\end{aligned}
$$

## （6-4）デルタ法による率の最尤推定量の漸近分布

$g(u)=1/u$ の $u=1/\lambda$ における微分は $-\lambda^2$ である。デルタ法で極限分散に $(-\lambda^2)^2$ を掛け、$\sqrt n(\widehat\lambda_n-\lambda)\xrightarrow{d}N(0,\lambda^2)$ を得る。最小値の誤差は $1/n$ の尺度、標本平均の誤差は $1/\sqrt n$ の尺度で考えると、どちらが極限分布に残るかを判断できる。

[「2026年 統計数理」の総評・難易度一覧へ戻る](/past-exams/2026-mathematical-statistics/)
