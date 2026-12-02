---
title: "統計検定1級 2026年 統計数理 問3の解説｜ポアソン分布の最尤推定とゼロ確率"
description: "ポアソン分布の最尤推定とデルタ法を確認し、ゼロ確率の2つの推定量の不偏性・漸近有効性を比較します。"
publishedDate: '2026-12-02'
year: 2026
subject: 統計数理
question: 3
level: advanced
topic: estimation
tags: ["ポアソン分布", "最尤推定", "デルタ法", "漸近有効性"]
related:
  - { section: theory, id: poisson-process }
---

> 問題文は公式の問題冊子、または[統計検定の2026年実施試験ページ](https://www.toukei-kentei.jp/info/past/pbt2026)の「問題」欄で参照してください。公式の略解は同じページの「正解（略解）」欄にあります。

## （1）率の最尤推定量

$S_n=\sum_iX_i$ とおくと、$\lambda$ に依存する対数尤度は $-n\lambda+S_n\log\lambda$ です。$S_n>0$ のとき、微分 $-n+S_n/\lambda$ を0とおいて $\widehat\lambda_n=S_n/n=\bar X_n$ を得ます。$S_n=0$ なら、尤度は $\lambda\downarrow0$ で最大に近づきます。$\lambda=0$ を含める扱いでは、同じ式で $\widehat\lambda_n=0$ です。

## （2）最尤推定量の有限標本分布

独立なポアソン変数の和には加法性があるため、$S_n\sim\operatorname{Poisson}(n\lambda)$ です。したがって $\widehat\lambda_n$ の取りうる値は $0,1/n,2/n,\ldots$ で、

$$
P\!\left(\widehat\lambda_n=\frac{k}{n}\right)
=e^{-n\lambda}\frac{(n\lambda)^k}{k!},\qquad k=0,1,2,\ldots
$$

となります。

## （3）最尤推定量の極限分布

平均と分散がともに $\lambda$ なので、中心極限定理から $\sqrt n(\widehat\lambda_n-\lambda)\xrightarrow{d}N(0,\lambda)$ です。

## （4）デルタ法で求めるゼロ確率の極限分布

ここで $\theta=P(X_i=0)=e^{-\lambda}$、$T_n=e^{-\widehat\lambda_n}$ とおきます。$g(\lambda)=e^{-\lambda}$ の微分は $-e^{-\lambda}$ なので、デルタ法から

$$
\sqrt n(T_n-\theta)\xrightarrow{d}N(0,\lambda e^{-2\lambda})
$$

を得ます。

## （5-1）代入推定量の一致性・上方バイアス・漸近有効性

大数の法則と指数関数の連続性から $T_n\xrightarrow{p}\theta$ です。有限標本の期待値は、$S_n$ の積率母関数を $-1/n$ で評価すると

$$
E[T_n]=E[e^{-S_n/n}]=\exp\!\{n\lambda(e^{-1/n}-1)\}.
$$

$e^{-1/n}>1-1/n$ なので、$\lambda>0$ のときこの値は $e^{-\lambda}$ より大きくなります。一致性があっても、有限標本では上方バイアスが残ります。

1標本のスコアは $-1+X_i/\lambda$、その分散は $1/\lambda$ なので、$n$ 標本のフィッシャー情報量は $n/\lambda$ です。$\theta=e^{-\lambda}$ の不偏推定量に対するクラメール・ラオ下限は $(d\theta/d\lambda)^2/(n/\lambda)=\lambda e^{-2\lambda}/n$ です。$T_n$ の $\sqrt n$ スケールの極限分散はこの $1/n$ の係数に一致します。ポアソンモデルは $\lambda>0$ で正則であり、$T_n$ は漸近有効です。

## （5-2）ゼロの割合を使う推定量の性質

ゼロの割合 $U_n=n^{-1}\sum_i\mathbf 1\{X_i=0\}$ を考えます。各指示変数は独立なベルヌーイ変数で、成功確率は $\theta$ です。そのため $E[U_n]=\theta$、$\operatorname{Var}(U_n)=\theta(1-\theta)/n$ であり、大数の法則から一致性も得られます。中心極限定理により $\sqrt n(U_n-\theta)\xrightarrow{d}N(0,\theta(1-\theta))$ です。

この極限分散と（5-1）のクラメール・ラオ下限の $1/n$ の係数を比較すると、差は $\theta(1-\theta)-\lambda e^{-2\lambda}=e^{-2\lambda}(e^\lambda-1-\lambda)>0$ です。したがって $U_n$ は不偏かつ一致性がありますが、漸近有効ではありません。

## （5-3）2つの推定量の比較

| 性質 | $T_n=e^{-\bar X_n}$ | $U_n$（ゼロの割合） |
| --- | --- | --- |
| 一致性 | あり | あり |
| 不偏性 | 上方バイアスあり | 不偏 |
| $\sqrt n$ スケールの極限分散 | $\lambda e^{-2\lambda}$ | $e^{-\lambda}(1-e^{-\lambda})$ |
| 漸近有効性 | あり | なし |

不偏性を重視するなら $U_n$、漸近分散を重視するなら $T_n$ が優れています。$T_n$ の極限分散は $U_n$ の $\lambda/(e^\lambda-1)$ 倍で小さくなります。有限標本での平均二乗誤差を比べる場合は、$T_n$ のバイアスも含めて評価します。

[「2026年 統計数理」の総評・難易度一覧へ戻る](/past-exams/2026-mathematical-statistics/)
