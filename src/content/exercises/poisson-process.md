---
title: "ポアソン過程の演習｜到着台数・待ち時間と到着率の推定"
description: "統計検定1級のオリジナル演習。到着台数のポアソン分布と待ち時間の指数・ガンマ分布の関係を使い、到着率を推定する。ヒント・詳細解答付き。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-11'
topic: probability
tags: ["ポアソン過程", "ポアソン分布", "指数分布", "ガンマ分布", "信頼区間"]
level: standard
related:
  - section: theory
    id: poisson-process
---

## 問題文

ある交差点は、単位時間あたり平均で $\lambda$ 台の車が通過する。

時間 $t$ の間に到着する車の台数 $N(t)$ を考えるとき、以下の問に答えよ。

**(1)** これがポアソン過程と見做せる理由を説明し、$N(t)$ が従う分布を示せ

**(2)** 観測し始めてから最初に車が到着するまでの時間 $T_1$ が指数分布 $\mathrm{Ex}(\lambda)$ に従うことを示せ

**(3)** 観測し始めてから $r$ 回車が到着するまでの時間 $T_r$ がガンマ分布 $\mathrm{Ga}(r,\lambda)$ に従うことを示せ

$\lambda$ を推定するために、時間 $T$ の間に通過する車の台数を観測したところ、$N(T)$ 台の車が観測された。

**(4)** 観測値 $N(T)$ による $\lambda$ の最尤推定量を求めよ

**(5)** $N(T)$ の分散として上問の最尤推定量を用いることで、正規近似を用いて $\lambda$ の $95\%$ 信頼区間を求めよ

## ヒント

:::hint

最初の到着が時刻を過ぎることは、それまでの到着が0回であることと同じです。

:::

## 解答・詳細解説

::::solution

**(1) 到着数の分布**

一定の到着率で別々の時間区間の到着が独立と近似でき、短い区間に複数台が到着する確率が無視できるなら、ポアソン過程でモデル化できる。$t$ を $m$ 分割したとき、各小区間の到着確率を $\lambda t/m$ とすれば、二項分布のポアソン極限から $N(t)\sim\operatorname{Po}(\lambda t)$ である。平均到着数だけでは過程は決まらない。

**(2) 最初の到着までの分布**

$$
P(T_1>t)=P(N(t)=0)=e^{-\lambda t}\quad(t\ge0).
$$

$T_1$ は率 $\lambda$ の指数分布に従う。

**(3) $r$ 台目の到着までの分布**

$T_0=0$、$W_i=T_i-T_{i-1}$ とする。$W_i$ は独立で率 $\lambda$ の指数分布に従うので、$s<\lambda$ のとき

$$
M_{T_r}(s)=\prod_{i=1}^r M_{W_i}(s)
=\left(\frac{\lambda}{\lambda-s}\right)^r.
$$

これは形状 $r$、率 $\lambda$ のガンマ分布の積率母関数である。

:::alternative

**(3) 到着回数の確率を微分する。**

$$
P(T_r>t)=P(N(t)<r)
=e^{-\lambda t}\sum_{k=0}^{r-1}\frac{(\lambda t)^k}{k!}.
$$

積の微分を使い、和の添字を1つずらすと、

$$
\begin{aligned}
f_{T_r}(t)
 &=-\frac{d}{dt}P(T_r>t)\\
 &=\lambda e^{-\lambda t}
 \left(\sum_{k=0}^{r-1}\frac{(\lambda t)^k}{k!}
       -\sum_{k=0}^{r-2}\frac{(\lambda t)^k}{k!}\right)\\
 &=\frac{\lambda^r t^{r-1}e^{-\lambda t}}{(r-1)!}\quad(t>0).
\end{aligned}
$$

:::

**(4) 到着率の最尤推定**

$k=N(T)>0$ のとき、

$$
\ell(\lambda)=k\log\lambda-\lambda T+\mathrm{const.},\qquad
\ell'(\lambda)=k/\lambda-T=0
\ \Longrightarrow\ \hat\lambda=k/T.
$$

$\ell''(\lambda)=-k/\lambda^2<0$ より最尤推定量は $N(T)/T$ である。

:::supplement

$k=0$ では $\ell(\lambda)$ が減少する。率を0まで許せば、尤度の最大値は境界 $\lambda=0$ で達する。

:::

**(5) 正規近似による信頼区間**

$N(T)$ の分散 $\lambda T$ に $\hat\lambda$ を代入すると $\hat\lambda T=N(T)$ である。このプラグイン分散から、正規近似の95%信頼区間は
$$
\left[\frac{k-1.96\sqrt{k}}T,\;\frac{k+1.96\sqrt{k}}T\right].
$$
これは観測数が十分多いときの近似である。

::::

:::supplement

到着台数の分散は率 $\lambda$ に観測時間 $T$ を掛けた値である。率の推定量を台数の分散にそのまま代入しない点に注意する。

:::
