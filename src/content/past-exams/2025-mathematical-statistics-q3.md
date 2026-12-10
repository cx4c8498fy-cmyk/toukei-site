---
title: "統計検定1級 2025年 統計数理 問3の解説｜単回帰と相関係数の分布"
description: "回帰係数の最尤推定、回帰平方和、正規分布とカイ二乗分布、相関係数の密度の導出を解説します。"
publishedDate: '2026-12-02'
updatedDate: '2026-12-10'
year: 2025
subject: 統計数理
question: 3
level: advanced
topic: regression
tags: ["単回帰", "最尤推定", "相関係数", "変数変換"]
related:
  - { section: theory, id: simple-linear-regression }
  - { section: theory, id: random-variable-transformation }
---

> 問題文は[統計検定の公式過去問題ページ](https://www.toukei-kentei.jp/preparation/kakomon/)で参照してください。公式の略解も同じページから確認できます。

## （1）切片と傾きの最尤推定

正規誤差のモデルでは、切片 $\alpha$ と傾き $\beta$ の最尤推定は残差平方和の最小化に帰着します。切片の正規方程式から $\widehat\alpha=\bar Y-\widehat\beta\bar x$。これを残差平方和に代入して傾きで微分すると

$$
\widehat\beta=\frac{S_{xY}}{S_{xx}},\qquad
\widehat\alpha=\bar Y-\widehat\beta\bar x.
$$

## （2）回帰平方和の計算

当てはめ値を中心化すると $\widehat Y_i-\bar Y=\widehat\beta(x_i-\bar x)$ なので、回帰平方和は $\widehat\beta^2 S_{xx}=S_{xY}^2/S_{xx}$ です。これを残差平方和 $S_e$ と足すと全平方和 $S_{YY}$ になります。

## （3）傾きを標準化した統計量の分布

$S_{xY}=\beta S_{xx}+\sum_i(x_i-\bar x)\varepsilon_i$ で、誤差の線形結合の分散は $\sigma^2S_{xx}$ です。したがって

$$
W=\frac{S_{xY}}{\sigma\sqrt{S_{xx}}}
\sim N\!\left(\frac{\beta\sqrt{S_{xx}}}{\sigma},1\right).
$$

## （4）残差平方和のカイ二乗分布

残差は、誤差ベクトルを切片と説明変数が張る空間に直交する方向へ射影したものです。残差空間は $n-2$ 次元で、その空間の正規直交基底で見た標準化残差平方和は独立な標準正規変数の二乗和です。よって $Z=S_e/\sigma^2\sim\chi^2_{n-2}$。傾きの誤差は説明変数方向の成分なので、正規性により残差成分と独立です。

## （5）相関係数の密度を変数変換で求める

平方和の分解を $\sigma^2$ で割ると $S_{YY}/\sigma^2=Z+W^2$ となり、

$$
r_{xY}=\frac{W}{\sqrt{Z+W^2}}
$$

を得ます。$\beta=0$ の下で、$\nu=n-2>0$ とおくと $T=W/\sqrt{Z/\nu}\sim t_\nu$ です。変換と逆変換は

$$
r=\frac{T}{\sqrt{T^2+\nu}},\qquad
t(r)=\frac{\sqrt{\nu}\,r}{\sqrt{1-r^2}},\qquad
\frac{dt}{dr}=\frac{\sqrt{\nu}}{(1-r^2)^{3/2}}.
$$

$t$ 密度の $1+t^2/\nu$ に $(1-r^2)^{-1}$ を代入し、逆変換の微分の絶対値を掛けます。指数は $(\nu+1)/2-3/2=(n-4)/2$ となり、

$$
f_r(r)=
\frac{\Gamma((n-1)/2)}{\sqrt{\pi}\,\Gamma((n-2)/2)}
(1-r^2)^{(n-4)/2},\qquad -1<r<1
$$

です。時間が限られる場合も、平方和の分解から $r_{xY}$ を $W,Z$ で表すところまでは先に書けます。

### 別解と検算

$\beta=0$ では $W^2\sim\chi^2_1$ と $Z\sim\chi^2_{n-2}$ が独立です。どちらも同じ率のガンマ分布なので、[和と比の変数変換](/theory/beta-gamma-independence/)を使って $r_{xY}^2=W^2/(W^2+Z)\sim\operatorname{Beta}(1/2,(n-2)/2)$ と求められます。中心正規変数 $W$ の符号は $|W|$ や $Z$ と独立で、正負は同じ確率です。よって $r>0$ と $r<0$ のそれぞれに半分ずつを割り当て、二乗の微分 $2|r|$ を掛けると、上の密度に戻ります。

$n=4$ のとき密度の指数は0で、定数は $1/2$ です。したがってこの場合は $(-1,1)$ の一様分布になります。

[「2025年 統計数理」の総評・難易度一覧へ戻る](/past-exams/2025-mathematical-statistics/)
