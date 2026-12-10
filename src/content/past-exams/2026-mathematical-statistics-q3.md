---
title: "統計検定1級 2026年 統計数理 問3の解説｜ポアソン分布の最尤推定とゼロ確率"
description: "ポアソン分布の最尤推定とデルタ法を確認し、ゼロ確率の2つの推定量の不偏性・漸近有効性を比較する。"
publishedDate: '2026-12-02'
updatedDate: '2026-12-11'
year: 2026
subject: 統計数理
question: 3
level: advanced
topic: estimation
tags: ["ポアソン分布", "最尤推定", "デルタ法", "漸近有効性"]
related:
  - { section: theory, id: poisson-process }
---

> 問題文は公式の問題冊子、または[統計検定の2026年実施試験ページ](https://www.toukei-kentei.jp/info/past/pbt2026)の「問題」欄を参照。公式の略解は同じページの「正解（略解）」欄にある。

## （1）率の最尤推定量

$S_n=\sum_i X_i$ とおく。$S_n>0$ に対して、

$$
\ell(\lambda)=-n\lambda+S_n\log\lambda-\sum_i\log(X_i!),\qquad
\ell'(\lambda)=-n+\frac{S_n}{\lambda},\qquad
\ell''(\lambda)=-\frac{S_n}{\lambda^2}<0.
$$

よって $\ell'(\lambda)=0$ の解 $\widehat\lambda_n=S_n/n=\bar X_n$ が最尤推定量である。$S_n=0$ では $\ell'(\lambda)=-n<0$ なので、$\lambda\downarrow0$ で尤度は上限に近づく。$\lambda=0$ を含める場合は $\widehat\lambda_n=0$ である。

## （2）最尤推定量の有限標本分布

独立なポアソン変数の和には加法性があるため、$S_n\sim\operatorname{Poisson}(n\lambda)$ である。したがって $\widehat\lambda_n$ の取りうる値は $0,1/n,2/n,\ldots$ で、

$$
P\!\left(\widehat\lambda_n=\frac{k}{n}\right)
=e^{-n\lambda}\frac{(n\lambda)^k}{k!},\qquad k=0,1,2,\ldots
$$

となる。

## （3）最尤推定量の極限分布

平均と分散がともに $\lambda$ なので、中心極限定理から $\sqrt n(\widehat\lambda_n-\lambda)\xrightarrow{d}N(0,\lambda)$ である。

## （4）デルタ法で求めるゼロ確率の極限分布

ここで $\theta=P(X_i=0)=e^{-\lambda}$、$T_n=e^{-\widehat\lambda_n}$ とおく。$g(\lambda)=e^{-\lambda}$ の微分は $-e^{-\lambda}$ なので、デルタ法から

$$
\sqrt n(T_n-\theta)\xrightarrow{d}N(0,\lambda e^{-2\lambda})
$$

を得る。

## （5-1）代入推定量の一致性・上方バイアス・漸近有効性

大数の法則と指数関数の連続性から $T_n\xrightarrow{p}\theta$ である。有限標本の期待値は、$S_n$ の積率母関数を $-1/n$ で評価すると

$$
E[T_n]=E[e^{-S_n/n}]=\exp\!\{n\lambda(e^{-1/n}-1)\}.
$$

$e^{-1/n}>1-1/n$ より、$\lambda>0$ のとき $E[T_n]-\theta=\exp\{n\lambda(e^{-1/n}-1)\}-e^{-\lambda}>0$ である。また、

$$
I_n(\lambda)
=n\operatorname{Var}\!\left(-1+\frac{X_i}{\lambda}\right)
=\frac n\lambda,\qquad
\frac{(d\theta/d\lambda)^2}{I_n(\lambda)}
=\frac{\lambda e^{-2\lambda}}{n}.
$$

（4）の $\sqrt n$ スケールの極限分散はクラメール・ラオ下限の $1/n$ の係数に一致する。したがって $T_n$ は漸近有効である。

## （5-2）ゼロの割合を使う推定量の性質

ゼロの割合 $U_n=n^{-1}\sum_i\mathbf 1\{X_i=0\}$ を考える。各指示変数は独立なベルヌーイ変数で、成功確率は $\theta$ である。そのため $E[U_n]=\theta$、$\operatorname{Var}(U_n)=\theta(1-\theta)/n$ であり、大数の法則から一致性も得られる。中心極限定理により $\sqrt n(U_n-\theta)\xrightarrow{d}N(0,\theta(1-\theta))$ である。

この極限分散と（5-1）のクラメール・ラオ下限の $1/n$ の係数を比較すると、差は $\theta(1-\theta)-\lambda e^{-2\lambda}=e^{-2\lambda}(e^\lambda-1-\lambda)>0$ である。したがって $U_n$ は不偏かつ一致性があるが、漸近有効ではない。

## （5-3）2つの推定量の比較

| 性質 | $T_n=e^{-\bar X_n}$ | $U_n$（ゼロの割合） |
| --- | --- | --- |
| 一致性 | あり | あり |
| 不偏性 | 上方バイアスあり | 不偏 |
| $\sqrt n$ スケールの極限分散 | $\lambda e^{-2\lambda}$ | $e^{-\lambda}(1-e^{-\lambda})$ |
| 漸近有効性 | あり | なし |

不偏性を重視するなら $U_n$、漸近分散を重視するなら $T_n$ を選ぶ。$T_n$ と $U_n$ の極限分散の比は $\lambda/(e^\lambda-1)<1$ である。

:::supplement

有限標本の平均二乗誤差にはバイアスも含まれる。$T_n$ については $\operatorname{MSE}(T_n)=\operatorname{Var}(T_n)+(E[T_n]-\theta)^2$ で比較する。

:::

[「2026年 統計数理」の総評・難易度一覧へ戻る](/past-exams/2026-mathematical-statistics/)
