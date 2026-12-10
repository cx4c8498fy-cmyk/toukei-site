---
title: "二項分布と超幾何分布の演習｜復元・非復元抽出とポアソン近似"
description: "統計検定1級のオリジナル演習。復元抽出と非復元抽出を比べ、二項分布・超幾何分布の平均と分散、ポアソン近似の条件を整理する。ヒント・詳細解答付き。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-11'
topic: probability
tags: ["二項分布", "超幾何分布", "ポアソン分布", "有限母集団修正"]
level: standard
related:
  - section: theory
    id: binomial-hypergeometric
---

## 問題文

ある袋には $N$ 個の玉が入っており、そのうち $M$ 個は赤玉である。この袋から $n$ 個の玉を抽出方法 $A$ により取り出したときの、赤玉の個数を $X$ とする。

まず、抽出方法 $A$ が復元抽出の場合を考える。

**(1)** 赤玉の個数 $X$ が従う分布を答えよ

**(2)** $X$ の期待値と分散を導出せよ

**(3)** $n$ が非常に大きい時、$X$ がポアソン分布に従うことを示せ

**(4)** ポアソン分布の期待値と分散を導出せよ

次に、抽出方法 $A$ が非復元抽出の場合を考える。

**(5)** 赤球の個数 $X$ が従う分布を答えよ

**(6)** $X$ の期待値と分散を導出せよ。また、（２）の分散と比較し、その大小の理由を説明せよ

## ヒント

:::hint

各回に赤玉を引いたかを指示変数にします。非復元抽出では異なる回の共分散が残ります。

:::

## 解答・詳細解説

:::solution

**(1) 復元抽出での分布**

$p=M/N$ とおき、第 $i$ 回で赤を引いたことの指示変数を $I_i$ とする。$I_i$ は独立な $\operatorname{Bernoulli}(p)$ 変数であるから、

$$
X=\sum_{i=1}^n I_i\sim\operatorname{Bin}(n,p),\qquad
P(X=k)=\binom nk p^k(1-p)^{n-k}.
$$

**(2) 復元抽出での期待値・分散**

$$
E[X]=\sum_{i=1}^n E[I_i]=np,\qquad
\operatorname{Var}(X)=\sum_{i=1}^n\operatorname{Var}(I_i)=np(1-p).
$$

**(3) ポアソン極限**

$n$ が大きいことだけではポアソン極限は導けない。$p=p_n\to0$、$np_n\to\lambda$ を仮定すれば、固定した整数 $k\ge0$ に対して、
$$
\begin{aligned}
\binom nk p_n^k
 &=\frac{(np_n)^k}{k!}\prod_{j=0}^{k-1}(1-j/n)
   \longrightarrow \frac{\lambda^k}{k!},\\
(n-k)\log(1-p_n)&\longrightarrow -\lambda,\\
P(X=k)&\longrightarrow e^{-\lambda}\frac{\lambda^k}{k!}.
\end{aligned}
$$

**(4) ポアソン分布の期待値・分散**

$Y\sim\operatorname{Po}(\lambda)$ とおくと、

$$
\begin{aligned}
E[Y]&=\sum_{k=1}^{\infty}ke^{-\lambda}\frac{\lambda^k}{k!}
 =\lambda e^{-\lambda}\sum_{j=0}^{\infty}\frac{\lambda^j}{j!}=\lambda,\\
E[Y(Y-1)]&=\sum_{k=2}^{\infty}k(k-1)e^{-\lambda}\frac{\lambda^k}{k!}
 =\lambda^2,\\
\operatorname{Var}(Y)&=E[Y(Y-1)]+E[Y]-E[Y]^2=\lambda.
\end{aligned}
$$

**(5) 非復元抽出**

$P(X=k)=\binom Mk\binom{N-M}{n-k}/\binom Nn$ である。取り得る $k$ は $\max(0,n-N+M)$ から $\min(n,M)$ までである。

**(6) 非復元抽出の分散**

各回の周辺確率は $p$ なので、平均は $np$ である。異なる2回について
$$
E(I_iI_j)=\frac{M(M-1)}{N(N-1)},\qquad
\operatorname{Cov}(I_i,I_j)=-\frac{p(1-p)}{N-1}.
$$
したがって分散は $np(1-p)-n(n-1)p(1-p)/(N-1)=np(1-p)(N-n)/(N-1)$ である。赤玉を引くと次に引ける赤玉が減るので、共分散が負になり分散が小さくなる。

:::

:::supplement

原稿の (3) はポアソン近似を指している。$n$ が大きいことだけでは、$p=M/N$ を固定したままポアソン極限にはならない。

:::
