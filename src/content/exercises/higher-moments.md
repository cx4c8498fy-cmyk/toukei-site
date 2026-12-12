---
title: "高次モーメントの演習｜標本平均の歪度・尖度と二乗の推定"
description: "統計検定1級のオリジナル演習。標本平均の歪度・尖度を中心化した独立変数の和から導き、正規母平均の二乗の推定精度を確認する。ヒント・詳細解答付き。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-12'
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

::::solution

**(1) 標本平均の歪度**

$Z_i=X_i-\mu$ とおくと、$E[Z_i]=0$ であり、

$$
\begin{aligned}
E[\bar X]&=\mu,\\
\bar X-\mu&=\frac{1}{n}\sum_{i=1}^n Z_i,\\
E[(\bar X-\mu)^3]
&=\frac{1}{n^3}E\!\left[\left(\sum_{i=1}^n Z_i\right)^3\right].
\end{aligned}
$$

三乗を展開すると、同じ添字の三乗 $Z_i^3$ のほかに、$Z_i^2Z_j$（$i\ne j$）と、添字がすべて異なる $Z_iZ_jZ_k$ が現れる。独立性より、

$$
\begin{aligned}
E[Z_i^2Z_j]&=E[Z_i^2]E[Z_j]=0,\\
E[Z_iZ_jZ_k]&=E[Z_i]E[Z_j]E[Z_k]=0 .
\end{aligned}
$$

よって、$E[Z_i^3]=\gamma_1\sigma^3$ を用いると、

$$
\begin{aligned}
E[(\bar X-\mu)^3]
&=\frac{1}{n^3}\sum_{i=1}^n E[Z_i^3]\\
&=\frac{n\gamma_1\sigma^3}{n^3}\\
&=\frac{\gamma_1\sigma^3}{n^2}.
\end{aligned}
$$

一方、独立性より、

$$
\begin{aligned}
V[\bar X]&=\frac{1}{n^2}\sum_{i=1}^n V[X_i]=\frac{\sigma^2}{n},\\
\sqrt{V[\bar X]}&=\frac{\sigma}{\sqrt n}.
\end{aligned}
$$

したがって、標本平均の歪度は

$$
\begin{aligned}
\gamma_{1,\bar X}
&=\frac{E[(\bar X-\mu)^3]}{(\sqrt{V[\bar X]})^3}\\
&=\frac{\gamma_1\sigma^3/n^2}{(\sigma/\sqrt n)^3}\\
&=\boxed{\frac{\gamma_1}{\sqrt n}} .
\end{aligned}
$$

**(2) 標本平均の尖度**

標本平均の尖度は

$$
\gamma_{2,\bar X}
=\frac{E[(\bar X-\mu)^4]}{(V[\bar X])^2}
$$

である。(1) と同様に $Z_i=X_i-\mu$ とおくと、

$$
(\bar X-\mu)^4=\frac{1}{n^4}\left(\sum_{i=1}^n Z_i\right)^4 .
$$

独立性と $E[Z_i]=0$ より、1回だけ現れる添字を含む項の期待値は $0$ である。残るのは $Z_i^4$ と、$i<j$ に対する $Z_i^2Z_j^2$ である。後者は4つの位置から $Z_i$ を置く2つを選べるため、各組につき $\binom42=6$ 回現れる。

$$
\begin{aligned}
E[(\bar X-\mu)^4]
&=\frac{1}{n^4}\left(\sum_{i=1}^n E[Z_i^4]
  +6\sum_{i<j} E[Z_i^2]E[Z_j^2]\right)\\
&=\frac{1}{n^4}\left(n\gamma_2\sigma^4
  +6\binom n2\sigma^4\right)\\
&=\frac{\sigma^4}{n^4}\{n\gamma_2+3n(n-1)\}.
\end{aligned}
$$

ここで $E[Z_i^4]=\gamma_2\sigma^4$、$E[Z_i^2]=\sigma^2$ を用いた。また、

$$
(V[\bar X])^2=\left(\frac{\sigma^2}{n}\right)^2
=\frac{\sigma^4}{n^2}
$$

なので、

$$
\begin{aligned}
\gamma_{2,\bar X}
&=\frac{\sigma^4\{n\gamma_2+3n(n-1)\}/n^4}{\sigma^4/n^2}\\
&=\frac{\gamma_2+3(n-1)}{n}\\
&=\boxed{3+\frac{\gamma_2-3}{n}} .
\end{aligned}
$$

:::supplement

正規分布の尖度 $3$ を基準に、尖度から $3$ を引いた値を**超過尖度**という。上の式より、標本平均の超過尖度は母集団の超過尖度の $1/n$ 倍である。

:::

**(3) $\theta=\mu^2$ の最尤推定量**

正規標本の対数尤度を $\ell(\mu,\sigma^2)$ とする。任意の $\sigma^2>0$ に対して、

$$
\begin{aligned}
\frac{\partial\ell}{\partial\mu}
&=\frac{1}{\sigma^2}\sum_{i=1}^n (X_i-\mu)
=\frac{n}{\sigma^2}(\bar X-\mu),\\
\frac{\partial^2\ell}{\partial\mu^2}
&=-\frac{n}{\sigma^2}<0 .
\end{aligned}
$$

よって $\hat\mu=\bar X$ で対数尤度が最大となる。最尤推定量の不変性より、

$$
\boxed{\hat\theta=\hat\mu^2=\bar X^2} .
$$

**(4) $\hat\theta$ の期待値・分散、不偏性と一致性**

$E[\bar X]=\mu$、$V[\bar X]=\sigma^2/n$ より、

$$
\begin{aligned}
E[\hat\theta]=E[\bar X^2]
&=V[\bar X]+\{E[\bar X]\}^2\\
&=\boxed{\mu^2+\frac{\sigma^2}{n}},\\
E[\hat\theta]-\theta&=\frac{\sigma^2}{n}>0 .
\end{aligned}
$$

したがって、$\hat\theta$ は正の偏りをもつ。

次に、$V[\hat\theta]=E[\bar X^4]-\{E[\bar X^2]\}^2$ を計算する。$A=\bar X-\mu$ とおくと、$E[A]=0$ より、

$$
\begin{aligned}
E[\bar X^4]
&=E[(A+\mu)^4]\\
&=E[A^4]+4\mu E[A^3]+6\mu^2 E[A^2]\\
&\quad+4\mu^3 E[A]+\mu^4\\
&=E[A^4]+4\mu E[A^3]+6\mu^2 E[A^2]+\mu^4 .
\end{aligned}
$$

(1)、(2) の結果を用いると、

$$
\begin{aligned}
E[A^2]&=\frac{\sigma^2}{n},\\
E[A^3]&=\frac{\gamma_1\sigma^3}{n^2},\\
E[A^4]&=\frac{\sigma^4}{n^2}\left(3+\frac{\gamma_2-3}{n}\right).
\end{aligned}
$$

よって、

$$
\begin{aligned}
E[\bar X^4]
&=\mu^4+\frac{6\mu^2\sigma^2}{n}
  +\frac{4\mu\gamma_1\sigma^3}{n^2}\\
&\quad+\frac{\sigma^4}{n^2}
       \left(3+\frac{\gamma_2-3}{n}\right),\\[3pt]
\{E[\bar X^2]\}^2
&=\left(\mu^2+\frac{\sigma^2}{n}\right)^2\\
&=\mu^4+\frac{2\mu^2\sigma^2}{n}+\frac{\sigma^4}{n^2}.
\end{aligned}
$$

差を取ると、

$$
\begin{aligned}
V[\hat\theta]
&=\frac{4\mu^2\sigma^2}{n}
  +\frac{4\mu\gamma_1\sigma^3}{n^2}\\
&\quad+\frac{2\sigma^4}{n^2}
  +\frac{(\gamma_2-3)\sigma^4}{n^3}.
\end{aligned}
$$

(3) 以降は正規標本なので $\gamma_1=0$、$\gamma_2=3$ である。したがって、この設問での分散は

$$
\boxed{V[\hat\theta]=\frac{4\mu^2\sigma^2}{n}+\frac{2\sigma^4}{n^2}} .
$$

$n\to\infty$ のとき $E[\hat\theta]\to\theta$、$V[\hat\theta]\to0$ である。よって任意の $\varepsilon>0$ に対し、マルコフの不等式より、

$$
\begin{aligned}
P(|\hat\theta-\theta|\ge\varepsilon)
&\le\frac{E[(\hat\theta-\theta)^2]}{\varepsilon^2}\\
&=\frac{V[\hat\theta]+(E[\hat\theta]-\theta)^2}{\varepsilon^2}\\
&\longrightarrow0 .
\end{aligned}
$$

よって、$\hat\theta=\bar X^2$ は $\theta=\mu^2$ の一致推定量である。

:::alternative

一致性は、大数の法則と連続写像定理からも示せる。$x\mapsto x^2$ は連続なので、

$$
\bar X\xrightarrow{p}\mu
\quad\Longrightarrow\quad
\hat\theta=\bar X^2\xrightarrow{p}\mu^2=\theta .
$$

:::

::::
