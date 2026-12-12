---
title: "推定量の性質の演習｜正規母分散の最尤・不偏・一致・有効性"
description: "統計検定1級のオリジナル演習。正規母分散の推定量を比べ、不偏性・一致性・有効性の違いとデルタ法による漸近分散を整理する。ヒント・詳細解答付き。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-12'
topic: estimation
tags: ["最尤推定", "不偏分散", "クラメール・ラオの下限", "デルタ法"]
level: advanced
related:
  - section: theory
    id: normal-variance-estimation
---

## 問題文

$X_1,\ldots,X_n$ を、母平均 $\mu$ と母分散 $\sigma^2$ が未知の正規分布 $N(\mu,\sigma^2)$ からの無作為標本とする。$n\ge2$ とし、標本平均を $\bar X$、標本から計算する分散を $S^2=\frac{1}{n-1}\sum_{i=1}^n(X_i-\bar X)^2$ とする。

**(1)** $S^2$ は母分散 $\sigma^2$ の最尤推定量か。

**(2)** $S^2$ は母分散 $\sigma^2$ の不偏推定量か。

**(3)** $S^2$ は母分散 $\sigma^2$ の一致推定量か。

以下では、母平均 $\mu=0$ を既知とする。各観測値について $Y_i=|X_i|$ とし、$\bar Y=\frac1n\sum_{i=1}^n Y_i$ とする。

**(4)** $\bar Y$ の期待値を求め、$\bar Y$ を用いて母分散 $\sigma^2$ のモーメント推定量 $S_0^2$ を求めよ。

**(5)** $S^2$ と $S_0^2$ は、それぞれ母分散 $\sigma^2$ の有効推定量か。

**(6)** $S_0^2$ の $S^2$ に対する漸近相対効率を求めよ。

## ヒント

:::hint

$S^2$ の分散はカイ二乗分布を使うと求められます。$Y_i$ の分散を求めるときは $Y_i^2=X_i^2$ を使います。(6) では $\bar Y$ を二乗する変換にデルタ法を使います。

:::

## 解答・詳細解説

::::solution

**(1) 最尤推定量**

観測値を $x_1,\ldots,x_n$、その平均を $\bar x$ とする。$v=\sigma^2$ とおくと、独立性より尤度は

$$
L(\mu,v)
=\left(\frac{1}{\sqrt{2\pi v}}\right)^n
 \exp\!\left(-\frac{\sum_{i=1}^n(x_i-\mu)^2}{2v}\right)
$$

である。したがって、対数尤度 $\ell=\log L$ とその偏微分は

$$
\begin{aligned}
\ell(\mu,v)
&=-\frac n2\log(2\pi v)-\frac{1}{2v}\sum_{i=1}^n(x_i-\mu)^2,\\
\frac{\partial\ell}{\partial\mu}
&=\frac{1}{v}\sum_{i=1}^n(x_i-\mu)
 =\frac{n}{v}(\bar x-\mu),\\
\frac{\partial\ell}{\partial v}
&=-\frac{n}{2v}+\frac{1}{2v^2}\sum_{i=1}^n(x_i-\mu)^2 .
\end{aligned}
$$

任意の $v>0$ について $\partial^2\ell/\partial\mu^2=-n/v<0$ であるから、$\partial\ell/\partial\mu=0$ を満たす $\mu=\bar x$ が対数尤度を最大にする。$Q_x=\sum_{i=1}^n(x_i-\bar x)^2$ とすると、

$$
\frac{\partial\ell}{\partial v}(\bar x,v)=\frac{Q_x-nv}{2v^2}.
$$

$Q_x>0$ は確率 $1$ で成り立つ。右辺は $v<Q_x/n$ で正、$v>Q_x/n$ で負なので、$\partial\ell/\partial v=0$ となる $v=Q_x/n$ で対数尤度が最大となる。よって最尤推定量は

$$
\hat\mu=\bar X,\qquad
\widehat{\sigma^2}_{\mathrm{ML}}
=\frac{1}{n}\sum_{i=1}^n(X_i-\bar X)^2
=\frac{n-1}{n}S^2.
$$

したがって、$S^2$ は母分散の最尤推定量ではない。

**(2) 不偏性**

$X_i-\bar X=(X_i-\mu)+(\mu-\bar X)$ を用いて偏差平方和を展開する。

$$
\begin{aligned}
\sum_{i=1}^n(X_i-\bar X)^2
&=\sum_{i=1}^n\{(X_i-\mu)+(\mu-\bar X)\}^2\\
&=\sum_{i=1}^n(X_i-\mu)^2+n(\mu-\bar X)^2\\
&\quad+2(\mu-\bar X)\sum_{i=1}^n(X_i-\mu)\\
&=\sum_{i=1}^n(X_i-\mu)^2+n(\mu-\bar X)^2\\
&\quad+2(\mu-\bar X)n(\bar X-\mu)\\
&=\sum_{i=1}^n(X_i-\mu)^2-n(\bar X-\mu)^2 .
\end{aligned}
$$

$E[X_i]=E[\bar X]=\mu$ であり、独立性より $V[\bar X]=\sigma^2/n$ である。したがって、

$$
\begin{aligned}
E[S^2]
&=\frac{1}{n-1}E\!\left[\sum_{i=1}^n(X_i-\bar X)^2\right]\\
&=\frac{1}{n-1}\left\{
 \sum_{i=1}^n E[(X_i-\mu)^2]-nE[(\bar X-\mu)^2]
 \right\}\\
&=\frac{1}{n-1}\left(n\sigma^2-n\frac{\sigma^2}{n}\right)\\
&=\sigma^2 .
\end{aligned}
$$

よって $S^2$ は $\sigma^2$ の不偏推定量である。

:::supplement

期待値を取った式の第1項は、母分散 $E[(X_i-\mu)^2]=\sigma^2$ の $n$ 個分である。第2項にある $E[(\bar X-\mu)^2]$ は、$\mu=E[\bar X]$ が成り立つため、標本平均の分散に等しい。

:::

**(3) 一致性**

正規標本の偏差平方和について、

$$
U=\frac{(n-1)S^2}{\sigma^2}
 =\frac{\sum_{i=1}^n(X_i-\bar X)^2}{\sigma^2}
 \sim\chi^2_{n-1}
$$

であり、$V[U]=2(n-1)$ である。よって、

$$
V[S^2]
=\left(\frac{\sigma^2}{n-1}\right)^2V[U]
=\frac{2\sigma^4}{n-1}.
$$

(2) より $E[S^2]=\sigma^2$ なので、任意の $\varepsilon>0$ について、チェビシェフの不等式から、

$$
\begin{aligned}
P(|S^2-\sigma^2|\ge\varepsilon)
&\le \frac{V[S^2]}{\varepsilon^2}\\
&=\frac{2\sigma^4}{(n-1)\varepsilon^2}
\longrightarrow0\quad(n\to\infty).
\end{aligned}
$$

よって $S^2$ は $\sigma^2$ の一致推定量である。

**(4) $\bar Y$ の期待値とモーメント推定量**

$X\sim N(0,\sigma^2)$ とし、$f_X$ をその密度とする。$|x|f_X(x)$ は偶関数であるから、

$$
\begin{aligned}
E[|X|]
&=\int_{-\infty}^{\infty}|x|f_X(x)\,dx\\
&=\frac{2}{\sqrt{2\pi}\,\sigma}
  \int_0^\infty x\exp\!\left(-\frac{x^2}{2\sigma^2}\right)\,dx\\
&=\frac{2}{\sqrt{2\pi}\,\sigma}
  \left[-\sigma^2\exp\!\left(-\frac{x^2}{2\sigma^2}\right)\right]_0^\infty\\
&=\sigma\sqrt{\frac{2}{\pi}} .
\end{aligned}
$$

したがって、

$$
E[\bar Y]=\frac{1}{n}\sum_{i=1}^n E[Y_i]=\sigma\sqrt{\frac2\pi}.
$$

モーメント方程式 $\bar Y=\sigma\sqrt{2/\pi}$ を $\sigma$ について解き、二乗すると、

$$
\boxed{S_0^2=\frac{\pi}{2}\bar Y^2}.
$$

:::alternative

対称性から $E[|X|]=2\int_0^\infty xf_X(x)\,dx$ であり、条件付き期待値の定義より、

$$
\int_0^\infty xf_X(x)\,dx=P(X>0)E[X\mid X>0].
$$

$P(X>0)=1/2$ と、標準化した $Z=X/\sigma$ に対する $E[Z\mid Z>0]=\sqrt{2/\pi}$ を使うと、

$$
\begin{aligned}
E[|X|]
&=2\cdot\frac12 E[X\mid X>0]\\
&=\sigma E[Z\mid Z>0]\\
&=\sigma\sqrt{\frac2\pi}.
\end{aligned}
$$

この値を同じモーメント方程式に代入すると $S_0^2=(\pi/2)\bar Y^2$ を得る。 [標準正規分布の上半分の条件付き期待値](/exercises/bivariate-normal-truncation/)

:::

**(5-1) $S_0^2$ の有効性**

$Y_i^2=X_i^2$ と (4) より、

$$
\begin{aligned}
V[Y_i]
&=E[Y_i^2]-\{E[Y_i]\}^2\\
&=E[X_i^2]-\left(\sigma\sqrt{\frac2\pi}\right)^2\\
&=\sigma^2\left(1-\frac2\pi\right),\\
V[\bar Y]
&=\frac{V[Y_i]}{n}
=\frac{\sigma^2}{n}\left(1-\frac2\pi\right).
\end{aligned}
$$

よって、

$$
\begin{aligned}
E[S_0^2]
&=\frac{\pi}{2}E[\bar Y^2]\\
&=\frac{\pi}{2}\bigl(V[\bar Y]+\{E[\bar Y]\}^2\bigr)\\
&=\frac{\pi}{2}\left\{\frac{\sigma^2}{n}\left(1-\frac2\pi\right)
                 +\frac{2\sigma^2}{\pi}\right\}\\
&=\sigma^2+\frac{\sigma^2}{n}\left(\frac{\pi}{2}-1\right)>\sigma^2 .
\end{aligned}
$$

$S_0^2$ は正の偏りをもつため、有効推定量ではない。

:::supplement

$Y_i^2=X_i^2$ は個々の観測値の二乗について成り立つ。平均を二乗して展開すると、$i\ne j$ の積も現れる。その積の期待値は $E[Y_iY_j]=\{E[Y_i]\}^2=2\sigma^2/\pi$、$E[X_iX_j]=0$ なので、$E[\bar Y^2]$ と $E[\bar X^2]$ は異なる。

:::

**(5-2) $S^2$ の有効性**

母平均 $0$ は既知である。$v=\sigma^2$ とおくと、(1) の対数尤度の微分は

$$
\frac{\partial\ell}{\partial v}
=-\frac{n}{2v}+\frac{1}{2v^2}\sum_{i=1}^n X_i^2
$$

である。$Z_i=X_i/\sigma$ とすれば $Z_i^2\sim\chi^2_1$ なので $V[Z_i^2]=2$ である。標本のフィッシャー情報量は

$$
\begin{aligned}
I_n(v)
&=V\!\left[\frac{\partial\ell}{\partial v}\right]\\
&=\frac{1}{4v^4}V\!\left[\sum_{i=1}^n X_i^2\right]\\
&=\frac{n}{4v^4}V[X_i^2]\\
&=\frac{n}{4v^2}V[Z_i^2]\\
&=\frac{n}{2v^2}=\frac{n}{2\sigma^4}.
\end{aligned}
$$

クラメール・ラオの下限は $1/I_n(v)=2\sigma^4/n$ である。(3) より、

$$
V[S^2]=\frac{2\sigma^4}{n-1}>\frac{2\sigma^4}{n}.
$$

したがって、$S^2$ は有効推定量ではない。

**(6) 漸近相対効率**

$m=E[Y_i]=\sigma\sqrt{2/\pi}$、$\tau^2=V[Y_i]=\sigma^2(1-2/\pi)$ とする。$V[\bar Y]=\tau^2/n$ であり、大数の法則と中心極限定理から、

$$
\bar Y\xrightarrow{p}m,\qquad
\sqrt n(\bar Y-m)\xrightarrow{d}N(0,\tau^2).
$$

$g(u)=(\pi/2)u^2$ とおくと、$S_0^2=g(\bar Y)$、$g(m)=\sigma^2$、$g'(m)=\pi m$ である。デルタ法により、

$$
\sqrt n(S_0^2-\sigma^2)
\xrightarrow{d}N\bigl(0,\{g'(m)\}^2\tau^2\bigr),
$$

$$
\begin{aligned}
\{g'(m)\}^2\tau^2
&=\pi^2\frac{2\sigma^2}{\pi}\cdot
   \sigma^2\left(1-\frac2\pi\right)\\
&=2(\pi-2)\sigma^4.
\end{aligned}
$$

一方、(3) の $U$ は独立な標準正規変数 $n-1$ 個の二乗和と同じ分布をもつ。各二乗の期待値は $1$、分散は $2$ なので、中心極限定理より、

$$
\begin{aligned}
\sqrt n(S^2-\sigma^2)
&=\sigma^2\sqrt{\frac{n}{n-1}}\frac{U-(n-1)}{\sqrt{n-1}}\\
&\xrightarrow{d}N(0,2\sigma^4).
\end{aligned}
$$

漸近相対効率は、基準とする $S^2$ の漸近分散を $S_0^2$ の漸近分散で割るので、

$$
\boxed{\operatorname{ARE}(S_0^2,S^2)
=\frac{2\sigma^4}{2(\pi-2)\sigma^4}
=\frac{1}{\pi-2}\approx0.876}.
$$

:::supplement

**デルタ法で分散を近似する考え方**

$S^2$ の分散は (3) で求めた。$S_0^2$ は標本平均 $\bar Y$ の変換なので、$\bar Y$ がその期待値 $m$ の近くに集まることを使って分散を近似できる。一般に、統計量 $T_n$ が $m$ の近くに集まるとき、微分可能な関数 $g$ を $m$ の周りで一次近似すると、

$$
g(T_n)\approx g(m)+g'(m)(T_n-m).
$$

定数項 $g(m)$ は分散に影響しないので、一次近似での分散は $\{g'(m)\}^2V[T_n]$ である。この問題の $T_n=\bar Y$ については、

$$
\{g'(m)\}^2V[\bar Y]
=(\pi m)^2\frac{\sigma^2}{n}\left(1-\frac2\pi\right)
=\frac{2(\pi-2)\sigma^4}{n}.
$$

この式の $1/n$ の係数が、$\sqrt n(S_0^2-\sigma^2)$ の極限正規分布の分散に当たる。

:::

::::
