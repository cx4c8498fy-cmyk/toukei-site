---
title: 推定と漸近理論
description: 十分統計量、不偏分散、フィッシャー情報量、クラメール・ラオの下限、デルタ法を復習する一問一答である。
order: 4
---

:::question[フィッシャー・ネイマンの分解定理を述べよ]

共通の支配測度を持つモデルでは、$T(X)$ が $\theta$ の十分統計量となるための必要十分条件は、同時密度または確率質量関数が次の形に分解できることである。

$$
f_\theta(x)=g_\theta(T(x))\,h(x).
$$

$h$ は $\theta$ に依存しない。

:::

:::question[不偏分散の分母が $n-1$ になる理由を示せ]

平均 $\mu$、分散 $\sigma^2$ の独立同分布標本について、平方和を分解する。

$$
\begin{aligned}
\sum_i(X_i-\bar X)^2
 &=\sum_i(X_i-\mu)^2\\
 &\quad-n(\bar X-\mu)^2.
\end{aligned}
$$

両辺の期待値をとると、

$$
\begin{aligned}
E\!\left[\sum_i(X_i-\bar X)^2\right]
 &=n\sigma^2-n\frac{\sigma^2}{n}\\
 &=(n-1)\sigma^2.
\end{aligned}
$$

よって平方和を $n-1$ で割ると、期待値は $\sigma^2$ になる。

:::

:::question[不偏分散が一致推定量であることを示せ]

独立同分布標本の二次モーメントが有限なら、大数の法則より、

$$
\begin{aligned}
\overline{X^2}&\xrightarrow{p} E(X^2),\\
\bar X&\xrightarrow{p}E(X).
\end{aligned}
$$

したがって、

$$
\begin{aligned}
S^2
 &=\frac{n}{n-1}\left(\overline{X^2}-\bar X^2\right)\\
 &\xrightarrow{p} E(X^2)-\{E(X)\}^2=\sigma^2.
\end{aligned}
$$

:::

:::question[フィッシャー情報量の定義と、正則条件のもとでの別表現を述べよ]

フィッシャー情報量はスコア $U_\theta$ の二乗の期待値である。

$$
\begin{aligned}
U_\theta&=\frac{\partial}{\partial\theta}\log f_\theta(X),\\
I(\theta)&=E_\theta(U_\theta^2).
\end{aligned}
$$

正則条件のもとで $E_\theta(U_\theta)=0$ となり、次の式も成り立つ。

$$
\begin{aligned}
I(\theta)&=\operatorname{Var}_\theta(U_\theta)\\
         &=-E_\theta\!\left[\frac{\partial^2}{\partial\theta^2}
             \log f_\theta(X)\right].
\end{aligned}
$$

:::

:::question[不偏推定量の分散に対するクラメール・ラオの下限を述べよ]

正則条件のもとで、$\theta$ の不偏推定量 $T$ の分散は

$$
\operatorname{Var}_\theta(T)\ge\frac{1}{I_n(\theta)}.
$$

$I_n$ は標本全体のフィッシャー情報量である。独立同分布標本なら、1観測あたりの情報量の $n$ 倍である。

:::

:::question[1変数のデルタ法を用いて、変換後の漸近分散を答えよ]

$\sqrt n(T_n-\theta)\xrightarrow{d}N(0,v)$ とし、$g$ は $\theta$ で微分可能とする。

$$
\begin{aligned}
A_n&=\sqrt n\{g(T_n)-g(\theta)\},\\
A_n&\xrightarrow{d}N\big(0,\{g'(\theta)\}^2v\big).
\end{aligned}
$$

$\sqrt n$ を掛けた変換後の極限分散は $\{g'(\theta)\}^2v$ である。$g'(\theta)=0$ では一次の極限が退化する。

:::
