---
title: "負の二項分布の演習｜ポアソン・ガンマ混合とモーメント法"
description: "統計検定1級のオリジナル演習。ポアソン分布の率をガンマ分布で混合し、負の二項分布の確率質量関数、平均・分散、推定量を導く。ヒント・詳細解答付き。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-11'
topic: probability
tags: ["負の二項分布", "ポアソン分布", "ガンマ分布", "混合分布", "モーメント法"]
level: advanced
related:
  - section: theory
    id: negative-binomial
---

## 問題文

確率変数 $X$ はポアソン分布 $\mathrm{Po}(\lambda)$ に従い、確率変数 $Y$ は形状 $\alpha$、率 $\beta$ のガンマ分布 $\mathrm{Ga}(\alpha,\beta)$ に従う。

**(1)** $X$ の確率質量関数 $f(x)$ を答え、期待値と分散を求めよ

**(2)** $Y$ の確率密度関数 $g(y)$ を答え、期待値と分散を求めよ

**(3)** $X$ が従うポアソン分布のパラメータ $\lambda$ がガンマ分布 $\mathrm{Ga}(\alpha,\beta)$ に従うとき、確率変数 $X$ が従う確率質量関数 $h(x)$ を求めよ

**(4)** 上のとき、$X$ の期待値と分散を求めよ

**(5)** $X_1,\ldots,X_n$ は確率質量関数 $h(x)$ に従う互いに独立な確率変数とする。これを用いて、パラメータ $\alpha,\beta$ の推定量 $\hat{\alpha},\hat{\beta}$ をモーメント法により求めよ

## ヒント

:::hint

混合の確率は条件付き確率をガンマ密度で平均します。分散には全分散の公式を使います。

:::

## 解答・詳細解説

:::solution

**(1) ポアソン分布**

$P(X=x)=e^{-\lambda}\lambda^x/x!$（$x=0,1,\ldots$）である。和の添字をずらして $E(X)=\lambda$、$E\{X(X-1)\}=\lambda^2$ を得るので、分散は $\lambda$ である。

**(2) ガンマ分布**

密度は $y>0$ で $g(y)=\beta^\alpha y^{\alpha-1}e^{-\beta y}/\Gamma(\alpha)$、それ以外で0である。$u=\beta y$ と置換すると、

$$
\begin{aligned}
E[Y^j]&=\frac{1}{\beta^j\Gamma(\alpha)}
\int_0^\infty u^{\alpha+j-1}e^{-u}\,du
=\frac{\Gamma(\alpha+j)}{\beta^j\Gamma(\alpha)},\\
E[Y]&=\frac{\alpha}{\beta},\qquad
\operatorname{Var}(Y)=\frac{\alpha(\alpha+1)-\alpha^2}{\beta^2}
=\frac{\alpha}{\beta^2}.
\end{aligned}
$$

**(3) 混合後の確率質量関数**

$$
\begin{aligned}
h(x)&=\frac{\beta^\alpha}{x!\Gamma(\alpha)}
\int_0^\infty \lambda^{x+\alpha-1}e^{-(\beta+1)\lambda}\,d\lambda\\
&=\frac{\Gamma(x+\alpha)}{\Gamma(\alpha)x!}
\frac{\beta^\alpha}{(\beta+1)^{x+\alpha}},\qquad x=0,1,\ldots .
\end{aligned}
$$
$\beta/(\beta+1)$ を成功確率の形にすると負の二項分布の式になる。

**(4) 混合後の平均と分散**

$$
E(X)=\alpha/\beta,\qquad
\operatorname{Var}(X)=\alpha/\beta+\alpha/\beta^2
=\alpha(\beta+1)/\beta^2.
$$
第2項は条件付き平均 $\Lambda$ 自体のばらつきである。

**(5) モーメント推定**

$M_2=n^{-1}\sum_i(X_i-\bar X)^2$ とする。$\bar X=\alpha/\beta$、$M_2=\alpha/\beta+\alpha/\beta^2$ を連立し、
$$
\hat\alpha=\frac{\bar X^2}{M_2-\bar X},\qquad
\hat\beta=\frac{\bar X}{M_2-\bar X}
$$
を得る。有限の正の推定値が得られるのは $\bar X>0$ かつ $M_2>\bar X$ の場合である。

:::

:::supplement

ガンマ分布の第2引数が率か尺度かを先に確認する。ポアソン・ガンマ混合では、分散に「率の分散」が加わる。

:::
