---
title: 推定と漸近理論
description: 十分統計量、不偏分散、フィッシャー情報量、クラメール・ラオの下限、デルタ法を復習する一問一答です。
order: 4
---

:::question[フィッシャー・ネイマンの分解定理とは？]

同時密度または確率質量関数が $f_\theta(x)=g_\theta(T(x))h(x)$ と分解でき、$h$ が $\theta$ に依存しなければ、$T(X)$ は $\theta$ の十分統計量です。通常の支配測度を持つモデルでは逆も成り立ちます。

:::

:::question[不偏分散の分母が $n-1$ になる理由は？]

$\sum_i(X_i-\bar X)^2=\sum_i(X_i-\mu)^2-n(\bar X-\mu)^2$ です。独立同分布なら右辺の期待値は $n\sigma^2-\sigma^2=(n-1)\sigma^2$ なので、$n-1$ で割ります。

:::

:::question[不偏分散の一致性はどう示す？]

有限の二次モーメントがある独立同分布標本では、$S^2=\frac{n}{n-1}(\overline{X^2}-\bar X^2)$ と書けます。大数の法則により $\overline{X^2}\to E(X^2)$、$\bar X\to E(X)$ なので、$S^2$ は $\sigma^2$ に確率収束します。

:::

:::question[フィッシャー情報量とは？]

スコア $U_\theta=\partial\log f_\theta(X)/\partial\theta$ に対し、$I(\theta)=E_\theta(U_\theta^2)$ です。正則条件のもとでスコアの平均は $0$ で、$I(\theta)=-E_\theta(\partial^2\log f_\theta(X)/\partial\theta^2)$ も成り立ちます。

:::

:::question[クラメール・ラオの下限は何を表す？]

正則条件下で、$\theta$ の不偏推定量の分散は $1/I_n(\theta)$ 以上です。$I_n$ は標本全体の情報量で、独立同分布なら1観測あたりの情報量の $n$ 倍です。

:::

:::question[1変数のデルタ法では、変換後の漸近分散をどう求める？]

$\sqrt n(T_n-\theta)\Rightarrow N(0,v)$ で $g$ が $\theta$ で微分可能なら、一次近似より $\sqrt n\{g(T_n)-g(\theta)\}\Rightarrow N(0,g'(\theta)^2v)$ です。$g'(\theta)=0$ では一次の極限が退化します。

:::
