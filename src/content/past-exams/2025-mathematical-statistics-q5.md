---
title: "統計検定1級 2025年 統計数理 問5の解説｜ポアソン分布の和と対数正規分布の積"
description: "離散分布の畳み込みと積率母関数、対数正規分布の積の密度と最尤推定を解説する。"
publishedDate: '2026-12-02'
updatedDate: '2026-12-11'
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

> 問題文は[統計検定の公式過去問題ページ](https://www.toukei-kentei.jp/preparation/kakomon/)を参照。公式の略解も同じページから確認できる。

## （1-1）ポアソン分布の和を畳み込みで求める

独立なポアソン変数の和を $Z=X_1+X_2$ とすると、$Z=z$ となる組は $(k,z-k)$ に分けられる。各組の確率を足すと

$$
\begin{aligned}
P(Z=z)
&=\sum_{k=0}^z P(X_1=k)P(X_2=z-k)\\
&=\frac{e^{-(\lambda_1+\lambda_2)}}{z!}
  \sum_{k=0}^z\binom zk\lambda_1^k\lambda_2^{z-k}\\
&=\frac{e^{-(\lambda_1+\lambda_2)}(\lambda_1+\lambda_2)^z}{z!}.
\end{aligned}
$$

最後の和は二項定理である。したがって $Z\sim\operatorname{Poisson}(\lambda_1+\lambda_2)$。

## （1-2）積率母関数から和の各成分の分布を求める

各成分の積率母関数を $M(t)$ とする。独立性と和の分布から、

$$
M(t)^n=\exp\!\big(\lambda(e^t-1)\big)
\quad\Longrightarrow\quad
M(t)=\exp\!\left\{\frac{\lambda}{n}(e^t-1)\right\}.
$$

$M(t)>0$ なので正の $n$ 乗根を取った。これは $\operatorname{Poisson}(\lambda/n)$ の積率母関数であり、原点近傍で分布を一意に定める。

## （2-1）対数正規変数の積の密度

独立な対数正規変数 $X_1,X_2$ の積に対数を取ると、正規変数 $\log X_1,\log X_2$ の和になる。平均と分散はいずれも加算されるので、以下では $m=\mu_1+\mu_2,\ v=\sigma_1^2+\sigma_2^2$ とおく。$z>0$ に対して積の密度は

$$
f_Z(z)=\frac{1}{z\sqrt{2\pi v}}\exp\!\left(-\frac{(\log z-m)^2}{2v}\right).
$$

$1/z$ は対数変換の微分である。

## （2-2）積を構成する各成分の密度

$\log X_i\sim N(\mu/n,\sigma^2/n)$ とすれば、独立性より

$$
\log\!\left(\prod_{i=1}^n X_i\right)=\sum_{i=1}^n\log X_i
\sim N\!\left(n\frac{\mu}{n},n\frac{\sigma^2}{n}\right)=N(\mu,\sigma^2).
$$

各成分の密度は

$$
f_{X_i}(x)=\frac{1}{x\sqrt{2\pi\sigma^2/n}}
\exp\!\left\{-\frac{(\log x-\mu/n)^2}{2\sigma^2/n}\right\}
\qquad(x>0)
$$

であり、$x\le0$ では0である。

## （2-3）平均と分散の最尤推定

$Y=\log X\sim N(\mu,\sigma^2)$ の積率母関数は $M_Y(t)=e^{\mu t+\sigma^2 t^2/2}$ である。したがって

$$
\begin{aligned}
E[X]&=M_Y(1)=e^{\mu+\sigma^2/2},\\
\operatorname{Var}(X)&=M_Y(2)-M_Y(1)^2
=e^{2\mu+2\sigma^2}-e^{2\mu+\sigma^2}
=(e^{\sigma^2}-1)e^{2\mu+\sigma^2}.
\end{aligned}
$$

対数正規モデルの尤度に現れる $\prod_i 1/X_i$ はパラメータに依存しないため、$\log X_i$ を正規標本として最尤推定できる。

$$
\widehat\mu=\frac1n\sum_i\log X_i,\qquad
\widehat{\sigma^2}=\frac1n\sum_i(\log X_i-\widehat\mu)^2.
$$

最尤推定量の不変性より、

$$
\widehat{E[X]}=\exp\!\left(\widehat\mu+\frac{\widehat{\sigma^2}}2\right),\qquad
\widehat{\operatorname{Var}(X)}
=\big\{\exp(\widehat{\sigma^2})-1\big\}
\exp\!\left(2\widehat\mu+\widehat{\sigma^2}\right).
$$

[「2025年 統計数理」の総評・難易度一覧へ戻る](/past-exams/2025-mathematical-statistics/)
