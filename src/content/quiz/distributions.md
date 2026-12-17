---
title: 確率分布
description: 正規分布、t分布、ガンマ分布、ポアソン分布、負の二項分布、超幾何分布の公式を復習する一問一答である。
order: 2
---

## 正規分布と $t$ 分布

:::question[$X\sim N(\mu,\sigma^2)$ を標準化した変数と、その分布を答えよ]

$\sigma>0$ のとき、

$$
Z=\frac{X-\mu}{\sigma}\sim N(0,1).
$$

:::

:::question[偏差値の定義を述べよ]

得点 $x$ を、集団の平均点 $\mu$ と標準偏差 $\sigma>0$ を用いて、平均 $50$、標準偏差 $10$ の尺度に換算した値である。

$$
\text{偏差値}=50+10\frac{x-\mu}{\sigma}.
$$

:::

:::question[正規分布の再生性を示せ]

$X_i\sim N(\mu_i,\sigma_i^2)$ が互いに独立であるとし、その和を $S$ とする。独立性より、和の積率母関数は各変数の積率母関数の積になる。

$$
\begin{aligned}
M_S(t)
 &=\prod_{i=1}^n e^{\mu_i t+\sigma_i^2t^2/2}\\
 &=\exp\!\left(t\mu_S+\frac{t^2}{2}\sigma_S^2\right).
\end{aligned}
$$

$\mu_S=\sum_i\mu_i$、$\sigma_S^2=\sum_i\sigma_i^2$ である。積率母関数の一意性より、

$$
S\sim N(\mu_S,\sigma_S^2).
$$

:::

:::question[標準正規変数 $Z$ について、$E(Z\mid Z\ge c)$ を求めよ]

標準正規分布の密度を $\phi$、分布関数を $\Phi$ とする。$\phi'(z)=-z\phi(z)$ より、

$$
\begin{aligned}
E(Z\mid Z\ge c)
 &=\frac{\displaystyle\int_c^\infty z\phi(z)\,dz}{1-\Phi(c)}\\
 &=\frac{[-\phi(z)]_c^\infty}{1-\Phi(c)}\\
 &=\frac{\phi(c)}{1-\Phi(c)}.
\end{aligned}
$$

:::

:::question[$W\sim F(1,\nu)$ のとき、$\sqrt W$ の分布を答えよ]

$T\sim t(\nu)$ とすると、

$$
T^2\sim F(1,\nu),
\qquad
\sqrt W\overset{d}{=}|T|.
$$

:::

## ガンマ分布と指数分布

:::question[ガンマ分布の密度関数を答えよ]

形状を $\alpha>0$、率を $\beta>0$ とすると、$x>0$ での密度関数は

$$
f_X(x)=\frac{\beta^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\beta x}.
$$

$x\le0$ での密度は $0$ である。正規化定数はガンマ関数の定義から導ける。積分を $I$ とし、$u=\beta x$ と置くと、

$$
\begin{aligned}
 I&=\int_0^\infty x^{\alpha-1}e^{-\beta x}\,dx\\
 &=\frac{1}{\beta^\alpha}\int_0^\infty u^{\alpha-1}e^{-u}\,du\\
 &=\frac{\Gamma(\alpha)}{\beta^\alpha}.
\end{aligned}
$$

:::

:::question[形状 $\alpha$、率 $\beta$ のガンマ分布の期待値と分散を答えよ]

密度にそれぞれ $x$、$x^2$ を掛けて積分し、$u=\beta x$ と置く。$\Gamma(\alpha+1)=\alpha\Gamma(\alpha)$ より、

$$
\begin{aligned}
E(X)&=\frac{\Gamma(\alpha+1)}{\beta\Gamma(\alpha)}
      =\frac{\alpha}{\beta},\\
E(X^2)&=\frac{\Gamma(\alpha+2)}{\beta^2\Gamma(\alpha)}
       =\frac{\alpha(\alpha+1)}{\beta^2}.
\end{aligned}
$$

$$
\begin{aligned}
\operatorname{Var}(X)
 &= E(X^2)-\{E(X)\}^2\\
 &= \frac{\alpha}{\beta^2}.
\end{aligned}
$$

:::

:::question[同じ率の独立な指数変数の和の分布を、2通りの方法で示せ]

率 $\lambda$ の独立な指数変数 $r$ 個の和を $S_r$ とする。

**積率母関数**　各指数変数の積率母関数を掛ける。

$$
M_{S_r}(t)=\left(\frac{\lambda}{\lambda-t}\right)^r
\qquad(t<\lambda).
$$

形状 $r$、率 $\lambda$ のガンマ分布の積率母関数に一致する。

**畳み込み**　$S_1$ は形状 $1$ のガンマ分布である。$S_k$ が形状 $k$、率 $\lambda$ のガンマ分布なら、$x>0$ で

$$
\begin{aligned}
f_{S_{k+1}}(x)
 &=\frac{\lambda^{k+1}e^{-\lambda x}}{\Gamma(k)}
   \int_0^x u^{k-1}\,du\\
 &=\frac{\lambda^{k+1}}{\Gamma(k+1)}x^k e^{-\lambda x}.
\end{aligned}
$$

したがって、$S_r$ は形状 $r$、率 $\lambda$ のガンマ分布に従う。

:::

## 離散分布

:::question[ポアソン分布の確率質量関数を、二項分布からの極限の形で表現せよ]

$p_n=\lambda/n$ と置き、非負整数 $k$ を固定する。

$$
\lim_{n\to\infty}\binom nk p_n^k(1-p_n)^{n-k}
=e^{-\lambda}\frac{\lambda^k}{k!}.
$$

:::

:::question[ポアソン分布の平均と分散を求めよ]

$X\sim\operatorname{Po}(\lambda)$ について、指数級数を用いると、

$$
\begin{aligned}
E(X)&=\lambda,\\
E\{X(X-1)\}&=\lambda^2,\\
E(X^2)&=\lambda^2+\lambda.
\end{aligned}
$$

$$
\begin{aligned}
\operatorname{Var}(X)
 &=E(X^2)-\{E(X)\}^2\\
 &=\lambda^2+\lambda-\lambda^2=\lambda.
\end{aligned}
$$

:::

:::question[ポアソン分布の率をガンマ分布で混合した周辺確率を積分で表現し、分布名を答えよ]

$\Lambda\sim\operatorname{Ga}(\alpha,\beta)$（率 $\beta$）、$X\mid\Lambda=\lambda\sim\operatorname{Po}(\lambda)$ とする。$q_k(\lambda)=P(X=k\mid\Lambda=\lambda)$ とおく。

$$
\begin{aligned}
P(X=k)
 &=\int_0^\infty q_k(\lambda)f_\Lambda(\lambda)\,d\lambda\\
 &=\frac{\Gamma(k+\alpha)}{k!\,\Gamma(\alpha)}p^\alpha(1-p)^k.
\end{aligned}
$$

形状 $\alpha$、成功確率 $p=\beta/(\beta+1)$ の負の二項分布である。

:::

:::question[成功 $r$ 回までの失敗数が従う負の二項分布の確率質量関数を答えよ]

成功確率を $p$、失敗数を $X$ とする。

$$
\begin{aligned}
P(X=k)
 &=\binom{k+r-1}{k}\\
 &\quad{}\times p^r(1-p)^k.
\end{aligned}
$$

$k=0,1,\ldots$ である。最後の試行を成功に固定し、その前の $k+r-1$ 回のうち $k$ 回を失敗に割り当てる。

:::

:::question[超幾何分布の確率質量関数を答えよ]

$N$ 個の玉のうち $M$ 個が赤玉であるとする。非復元で $n$ 個選ぶとき、赤玉の個数 $X$ の確率質量関数は

$$
P(X=k)=\frac{\binom Mk\binom{N-M}{n-k}}{\binom Nn}.
$$

取り得る整数 $k$ の範囲は $\max(0,n-(N-M))\le k\le\min(n,M)$ で、範囲外の確率は $0$ である。

:::
