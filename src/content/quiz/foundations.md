---
title: 期待値・分散と計算
description: 期待値、分散、共分散、チェビシェフの不等式や大数の弱法則を確認する統計検定1級の一問一答である。
order: 1
---

## 期待値とばらつき

:::question[連続確率変数の条件付き期待値 $E(X\mid X>t)$ を積分の形で表現せよ]

密度を $f_X$、分布関数を $F_X$ とする。$P(X>t)>0$ のとき、

$$
E(X\mid X>t)
=\frac{\displaystyle\int_t^\infty x f_X(x)\,dx}
       {1-F_X(t)}.
$$

:::

:::question[分散 $\operatorname{Var}(X)$ を期待値で表現せよ]

$\mu=E(X)$ とおく。

$$
\begin{aligned}
\operatorname{Var}(X)
 &= E((X-\mu)^2)\\
 &= E(X^2)-2\mu E(X)+\mu^2\\
 &= E(X^2)-\{E(X)\}^2.
\end{aligned}
$$

:::

:::question[共分散 $\operatorname{Cov}(X,Y)$ を期待値で表現せよ]

$A=X-E(X)$、$B=Y-E(Y)$ とおく。

$$
\begin{gathered}
\operatorname{Cov}(X,Y)=E(AB),\\
E(AB)=E(XY)-E(X)E(Y).
\end{gathered}
$$

:::

::::question[$\operatorname{Var}(X+Y)$ を展開せよ]

$$
\begin{aligned}
\operatorname{Var}(X+Y)
 &=\operatorname{Var}(X)+\operatorname{Var}(Y)\\
 &\quad +2\operatorname{Cov}(X,Y).
\end{aligned}
$$

共分散が $0$ のとき、和の分散は分散の和に等しい。

:::supplement

$Y=-X$ のとき、$\sigma_X^2=\operatorname{Var}(X)$ とおくと、$\operatorname{Var}(Y)=\sigma_X^2$、$\operatorname{Cov}(X,Y)=-\sigma_X^2$ となる。

$$
\begin{aligned}
\operatorname{Var}(X+Y)
 &=2\sigma_X^2-2\sigma_X^2\\
 &=0.
\end{aligned}
$$

:::

::::

:::question[分散 $\sigma^2$ の分布から独立に得た $n$ 個の観測値の標本平均 $\bar X$ の分散を答えよ]

独立性より共分散項は $0$ である。

$$
\begin{aligned}
\operatorname{Var}(\bar X)
 &=\frac{1}{n^2}\sum_{i=1}^n\operatorname{Var}(X_i)\\
 &=\frac{n\sigma^2}{n^2}=\frac{\sigma^2}{n}.
\end{aligned}
$$

:::

:::question[全分散の公式を答えよ]

$$
\begin{aligned}
\operatorname{Var}(Y)
 &=E\{\operatorname{Var}(Y\mid X)\}\\
 &\quad+\operatorname{Var}\{E(Y\mid X)\}.
\end{aligned}
$$

第1項は条件ごとの分散の平均、第2項は条件付き平均の分散である。

:::

## 不等式と収束

:::question[チェビシェフの不等式を述べよ]

平均 $\mu$、有限の分散 $\sigma^2$ を持つ $X$ に対し、任意の $\varepsilon>0$ について、

$$
P(|X-\mu|\ge\varepsilon)\le\frac{\sigma^2}{\varepsilon^2}.
$$

$(X-\mu)^2$ にマルコフの不等式を適用して得られる。

:::

:::question[有限の分散を仮定し、チェビシェフの不等式を用いて大数の弱法則を示せ]

平均 $\mu$、分散 $\sigma^2$ の独立同分布標本の標本平均を $\bar X$ とする。任意の $\varepsilon>0$ について、

$$
\begin{aligned}
P(|\bar X-\mu|\ge\varepsilon)
 &\le\frac{\sigma^2}{n\varepsilon^2}\\
 &\longrightarrow 0\quad(n\to\infty).
\end{aligned}
$$

よって $\bar X$ は $\mu$ に確率収束する。

:::

## 微分と積分

:::question[$xe^{x^2}$ の不定積分を求めよ]

$$
\int xe^{x^2}\,dx=\frac12 e^{x^2}+C.
$$

$(e^{x^2})'=2xe^{x^2}$ を用いる。

:::

:::question[$e^{-x^2}$ の実数全体での積分を求めよ]

標準正規密度の積分に $z=\sqrt 2 x$ を代入する。

$$
\begin{aligned}
1&=\int_{-\infty}^\infty\frac{e^{-z^2/2}}{\sqrt{2\pi}}\,dz\\
 &=\frac{1}{\sqrt\pi}\int_{-\infty}^\infty e^{-x^2}\,dx.
\end{aligned}
$$

したがって、積分値は $\sqrt\pi$ である。

:::

:::question[$\arctan x$ の導関数を求めよ]

$y=\arctan x$ とおき、$\tan y=x$ の両辺を $x$ で微分する。

$$
\sec^2 y\,\frac{dy}{dx}=1,
\qquad
\frac{dy}{dx}=\frac{1}{1+x^2}.
$$

:::
