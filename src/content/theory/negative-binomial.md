---
title: "負の二項分布｜ポアソン・ガンマ混合とモーメント法"
description: "統計検定1級対策。ポアソン分布の率をガンマ分布で混合し、負の二項分布の確率質量関数、平均・分散、推定量を導きます。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-10'
topic: probability
tags: ["負の二項分布", "ポアソン分布", "ガンマ分布", "混合分布", "モーメント法"]
---

## ポアソンの率にガンマ分布を置く

$X\mid\Lambda=\lambda\sim\operatorname{Po}(\lambda)$、$\Lambda\sim\operatorname{Ga}(\alpha,\beta)$ とします。$\beta$ は率です。条件付き確率とガンマ密度の積を積分すると、
$$
P(X=x)=
\frac{\Gamma(x+\alpha)}{\Gamma(\alpha)x!}
\left(\frac{\beta}{\beta+1}\right)^\alpha
\left(\frac1{\beta+1}\right)^x
$$
となります。これは負の二項分布です。積分では形状 $x+\alpha$、率 $\beta+1$ のガンマ積分が現れます。

## 平均・分散と過分散

全期待値から $E(X)=E(\Lambda)=\alpha/\beta$ です。全分散では $E\{\operatorname{Var}(X\mid\Lambda)\}=E(\Lambda)$ と $\operatorname{Var}\{E(X\mid\Lambda)\}=\operatorname{Var}(\Lambda)$ を足します。率のばらつきが加わるので分散は平均より大きくなります。

## ガンマ積分に直す途中式

条件付き確率に $\lambda$ のガンマ密度を掛けると、指数の部分が $e^{-(\beta+1)\lambda}$、べきの部分が $\lambda^{x+\alpha-1}$ にまとまります。$u=(\beta+1)\lambda$ と置換すると

$$
\int_0^\infty \lambda^{x+\alpha-1}e^{-(\beta+1)\lambda}\,d\lambda
=\frac{\Gamma(x+\alpha)}{(\beta+1)^{x+\alpha}}.
$$

ここで積分前の係数 $\beta^\alpha/\{\Gamma(\alpha)x!\}$ を掛け直すと、上の確率質量関数になります。混合は、各観測で異なりうる率をその分布で平均する操作です。

## 平均4・分散6ならどのような率の混合か

平均 $m=4$、分散 $v=6$ の回数データを考えます。ガンマ混合モデルでは $v-m=\alpha/\beta^2$ なので、$m/(v-m)=2$ が率 $\beta$、$m\beta=8$ が形状 $\alpha$ です。このとき0件の確率は $(2/3)^8\approx0.0390$ です。平均4のポアソン分布では $e^{-4}\approx0.0183$ になります。平均だけを合わせると、0件の頻度が異なることが分かります。

標本平均と、分母を標本数とした標本分散を $m,v$ に入れるとモーメント推定です。$v\le m$ になったときは、この連立式から正で有限な形状・率を得られるかを確かめます。
