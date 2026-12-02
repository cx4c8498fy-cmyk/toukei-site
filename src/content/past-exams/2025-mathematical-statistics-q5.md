---
title: "統計検定1級 2025年 統計数理 問5の解説｜ポアソン分布の和と対数正規分布の積"
description: "離散分布の畳み込みと積率母関数、対数正規分布の積の密度と最尤推定を解説します。"
publishedDate: '2026-12-02'
year: 2025
subject: 統計数理
question: 5
level: advanced
topic: probability
tags: ["ポアソン分布", "対数正規分布", "畳み込み", "最尤推定"]
related:
  - { section: theory, id: poisson-process }
  - { section: theory, id: random-variable-transformation }
---

> 問題文は[統計検定の公式過去問題ページ](https://www.toukei-kentei.jp/preparation/kakomon/)で参照してください。公式の略解も同じページから確認できます。

## （1-1）ポアソン分布の和を畳み込みで求める

独立なポアソン変数の和を $Z=X_1+X_2$ とすると、$Z=z$ となる組は $(k,z-k)$ に分けられます。各組の確率を足すと

$$
\begin{aligned}
P(Z=z)
&=\sum_{k=0}^z P(X_1=k)P(X_2=z-k)\\
&=\frac{e^{-(\lambda_1+\lambda_2)}}{z!}
  \sum_{k=0}^z\binom zk\lambda_1^k\lambda_2^{z-k}\\
&=\frac{e^{-(\lambda_1+\lambda_2)}(\lambda_1+\lambda_2)^z}{z!}.
\end{aligned}
$$

最後の和は二項定理です。したがって $Z\sim\operatorname{Poisson}(\lambda_1+\lambda_2)$。

## （1-2）積率母関数から和の各成分の分布を求める

積率母関数でも同じ加法性が得られます。独立同分布の $n$ 個の和の積率母関数は、各成分の積率母関数 $M(t)$ の $n$ 乗です。和が $\operatorname{Poisson}(\lambda)$ となるには

$$
M(t)^n=\exp\!\big(\lambda(e^t-1)\big)
$$

が必要です。$M(t)>0$ なので正の $n$ 乗根を取ると、$\exp\!\big((\lambda/n)(e^t-1)\big)$ が得られます。これは $\operatorname{Poisson}(\lambda/n)$ の積率母関数であり、原点近傍で分布を一意に定めます。

## （2-1）対数正規変数の積の密度

独立な対数正規変数 $X_1,X_2$ の積に対数を取ると、正規変数 $\log X_1,\log X_2$ の和になります。平均と分散はいずれも加算されるので、以下では $m=\mu_1+\mu_2,\ v=\sigma_1^2+\sigma_2^2$ とおきます。$z>0$ に対して積の密度は

$$
f_Z(z)=\frac{1}{z\sqrt{2\pi v}}\exp\!\left(-\frac{(\log z-m)^2}{2v}\right).
$$

$1/z$ は対数変換の微分です。

## （2-2）積を構成する各成分の密度

同様に、積の対数を $N(\mu,\sigma^2)$ にしたければ、独立な各成分の対数を $N(\mu/n,\sigma^2/n)$ とします。対数正規分布の密度は、上の式の $m,v$ にそれぞれ $\mu/n,\sigma^2/n$ を入れれば得られます。

## （2-3）平均と分散の最尤推定

$Y=\log X\sim N(\mu,\sigma^2)$ の積率母関数を $t=1,2$ で評価すれば、$E[X]=E[e^Y]$ と $E[X^2]=E[e^{2Y}]$ が得られます。よって

$$
E[X]=e^{\mu+\sigma^2/2},\qquad
\operatorname{Var}(X)=(e^{\sigma^2}-1)e^{2\mu+\sigma^2}.
$$

対数正規モデルの尤度に現れる $\prod_i 1/X_i$ はパラメータに依存しないため、$\log X_i$ を正規標本として最尤推定できます。

$$
\widehat\mu=\frac1n\sum_i\log X_i,\qquad
\widehat{\sigma^2}=\frac1n\sum_i(\log X_i-\widehat\mu)^2.
$$

最尤推定量の不変性により、上の平均・分散の式の $\mu,\sigma^2$ にこれらを代入したものが、平均と分散の最尤推定量です。分散推定式の分母は $n$ です。

[「2025年 統計数理」の総評・難易度一覧へ戻る](/past-exams/2025-mathematical-statistics/)
