---
title: "負の二項分布｜ポアソン・ガンマ混合とモーメント法"
description: "統計検定1級対策。ポアソン分布の率をガンマ分布で混合し、負の二項分布の確率質量関数、平均・分散、推定量を導きます。"
publishedDate: '2026-11-30'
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
