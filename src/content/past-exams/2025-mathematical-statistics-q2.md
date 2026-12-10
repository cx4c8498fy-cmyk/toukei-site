---
title: "統計検定1級 2025年 統計数理 問2の解説｜標本最小値の十分性と漸近信頼区間"
description: "半コーシー型の密度の正規化、最小値の十分性の反証、指数分布への収束と漸近信頼区間を解説する。"
publishedDate: '2026-12-02'
updatedDate: '2026-12-11'
year: 2025
subject: 統計数理
question: 2
level: advanced
topic: estimation
tags: ["十分統計量", "順序統計量", "漸近信頼区間"]
related:
  - { section: theory, id: order-statistics }
---

> 問題文は[統計検定の公式過去問題ページ](https://www.toukei-kentei.jp/preparation/kakomon/)を参照。公式の略解も同じページから確認できる。

## （1）密度の正規化定数

$u=x-\theta$ と置くと、密度を積分した値は $C\int_0^\infty(1+u^2)^{-1}du=C\pi/2$ である。したがって $C=2/\pi$ である。

## （2）尤度の計算と十分性の反証

標本最小値を $\widehat\theta_n=X_{(1)}$ と書けば、標本の尤度は

$$
L(\theta;\boldsymbol x)
=C^n\mathbf 1\{\theta<x_{(1)}\}
 \prod_{i=1}^n\frac{1}{1+(x_i-\theta)^2}.
$$

指示関数の部分は最小値だけで決まる。十分性を判定するには、積の部分にある他の観測値の影響も調べる。もし最小値が十分なら、同じ最小値をもつ標本の尤度比は、両方の尤度が正となる範囲で $\theta$ に依存しない。

最小値 $a$ を共通にしたまま、ある1成分だけをそれぞれ $a$ より大きい異なる値 $b$、$c$ にした標本を比べると、尤度比は

$$
\frac{1+(c-\theta)^2}{1+(b-\theta)^2},\qquad \theta<a
$$

である。$b\ne c$ のとき分子と分母の二次式は比例しない。この比は $\theta$ に依存するため、$\widehat\theta_n$ は十分統計量ではない。

:::supplement

十分性を否定するときは、統計量が同じ値をとる標本の組を選び、尤度比がパラメータに依存するかを調べる。

:::

## （3）標本最小値から作る統計量の分布関数

$T_n=n(\widehat\theta_n-\theta)$ とする。最小値が $\theta+x/n$ を超えるには、全観測値がそこを超える必要がある。独立性と1標本の密度の積分から、$x>0$ で

$$
P(T_n>x)
=\left[P\!\left(X_1>\theta+\frac{x}{n}\right)\right]^n
=\left(1-\frac{2}{\pi}\arctan\frac{x}{n}\right)^n.
$$

分布関数はこの値を1から引いたもので、$x\le 0$ では0である。

## （4）指数分布への収束

（3）の生存確率 $(1-a_n)^n$ について、$a_n=(2/\pi)\arctan(x/n)$ とすると $na_n\to 2x/\pi$ である。また $\log(1-a_n)=-a_n+o(a_n)$ なので、$n\log(1-a_n)\to-2x/\pi$。よって

$$
T_n\xrightarrow{d}\operatorname{Exp}(2/\pi)
$$

となる。$\operatorname{Exp}(2/\pi)$ の引数は率である。端点を推定するときに $n$ 倍が現れるのは、$x/n$ ほどの短い区間に入る確率が $1/n$ 程度だからである。

## （5）指数分布の分位点で作る信頼区間

極限分布の $p$ 分位点は $q_p=-(\pi/2)\log(1-p)$ である。両裾に $\alpha/2$ ずつ配分し、$q_{\alpha/2}\le n(\widehat\theta_n-\theta)\le q_{1-\alpha/2}$ を $\theta$ について解く。これで

$$
\begin{aligned}
I_\alpha
&=\left[\widehat\theta_n-\frac{q_{1-\alpha/2}}{n},\
        \widehat\theta_n-\frac{q_{\alpha/2}}{n}\right]\\
&=\left[\widehat\theta_n+\frac{\pi}{2n}\log\frac{\alpha}{2},\
        \widehat\theta_n+\frac{\pi}{2n}\log\left(1-\frac{\alpha}{2}\right)\right]
\end{aligned}
$$

を得る。漸近被覆確率は $1-\alpha$ である。$\widehat\theta_n$ が真の端点以上になる構造のため、区間は推定値の左側にできる。

[「2025年 統計数理」の総評・難易度一覧へ戻る](/past-exams/2025-mathematical-statistics/)
