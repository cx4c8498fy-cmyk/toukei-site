---
title: "高次モーメントの演習｜標本平均の歪度・尖度と二乗の推定"
description: "統計検定1級のオリジナル演習。標本平均の歪度・尖度を中心化した独立変数の和から導き、正規母平均の二乗の推定精度を確認する。ヒント・詳細解答付き。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-11'
topic: probability
tags: ["歪度", "尖度", "高次モーメント", "最尤推定"]
level: advanced
related:
  - section: theory
    id: higher-moments
---

## 問題文

平均 $\mu$，分散 $\sigma^2$，歪度 $\gamma_1$，尖度 $\gamma_2$ の確率分布がある。

歪度：$\frac{E[(X-\mu)^3]}{\sigma^3}$, 尖度：$\frac{E[(X-\mu)^4]}{\sigma^4}$

**(1)** これの無作為標本 $X_1,\ldots,X_n$ について，標本平均 $\bar X$ の歪度を求めよ

**(2)** これの無作為標本 $X_1,\ldots,X_n$ について，標本平均 $\bar X$ の尖度を求めよ

**(3)** 以下では、母集団分布を正規分布 $N(\mu,\sigma^2)$ とする。標本平均 $\bar X$ を用いて、$\theta=\mu^2$ の最尤推定量 $\hat{\theta}$ を求めよ

**(4)** $\hat{\theta}$ の期待値と分散を求め，不偏性と一致性を答えよ

## ヒント

:::hint

中心化した和の三乗・四乗を展開し、途中に1回だけ出てくる添字がある項の期待値を考えます。

:::

## 解答・詳細解説

:::solution

**(1) 標本平均の歪度**

$Z_i=X_i-\mu$ とおく。$E[Z_i]=0$ と独立性より、一度しか現れない添字を含む項の期待値は0である。したがって

$$
\begin{aligned}
E[(\bar X-\mu)^3]
 &=n^{-3}E\!\left[\left(\sum_i Z_i\right)^3\right]
 =n^{-3}\sum_i E[Z_i^3]=\frac{\gamma_1\sigma^3}{n^2},\\
\frac{E[(\bar X-\mu)^3]}{(\sigma/\sqrt n)^3}
 &=\frac{\gamma_1}{\sqrt n}.
\end{aligned}
$$

**(2) 標本平均の尖度**

四乗では、同じ添字の四乗が $n$ 個、異なる2添字の二乗の積が $6\binom n2$ 個ある。他の項は期待値が $0$ である。よって
$$
E\{(\bar X-\mu)^4\}
=\frac{n\gamma_2\sigma^4+3n(n-1)\sigma^4}{n^4}.
$$
$(\sigma^2/n)^2$ で割ると $3+(\gamma_2-3)/n$ である。

**(3) $\theta=\mu^2$ の最尤推定量**

正規母平均の最尤推定量は $\bar X$ である。最尤推定量の不変性により $\hat\theta=\bar X^2$ である。

**(4) $\bar X^2$ の期待値・分散**

$A=\bar X-\mu$、$\tau^2=\sigma^2/n$ とする。この設問は正規分布なので $E(A^3)=0$、$E(A^4)=3\tau^4$ である。$\bar X^2=\mu^2+2\mu A+A^2$ を用いると
$$
\begin{aligned}
E[\hat\theta]&=\mu^2+2\mu E[A]+E[A^2]=\mu^2+\tau^2,\\
\operatorname{Var}(\hat\theta)
 &=4\mu^2\tau^2+4\mu E[A^3]+E[A^4]-\tau^4\\
 &=4\mu^2\tau^2+2\tau^4.
\end{aligned}
$$

$E[\hat\theta]-\mu^2=\sigma^2/n>0$ なので不偏ではない。大数の法則と連続写像定理より $\bar X\xrightarrow{p}\mu\ \Longrightarrow\ \bar X^2\xrightarrow{p}\mu^2$ であり、一致性をもつ。

:::

:::supplement

尖度と超過尖度を区別する。（4）の1行目の分散式に、正規分布の歪度0と尖度3に対応する $E[A^3]=0$、$E[A^4]=3\tau^4$ を代入した。

:::
