---
title: 二変量正規分布の演習｜条件付き分布と切断時の期待値・分散
description: 統計検定1級のオリジナル演習。二変量正規分布で X=x または X が母平均を超える場合の条件付き分布・期待値・分散を求めます。ヒントと途中式付き。
publishedDate: '2026-11-30'
topic: probability
level: advanced
tags: [二変量正規分布, 条件付き分布, 切断正規分布, 全分散の公式]
related:
  - section: theory
    id: bivariate-normal-conditional
---

## 問題文

$(X,Y)$ は、平均 $\mu_x,\mu_y$、分散 $\sigma_x^2,\sigma_y^2$、共分散 $\sigma_{xy}$ の二変量正規分布に従う。

1. $X=x$ が与えられたとき、$Y$ の条件付き分布を求めよ。
2. $X>\mu_x$ が与えられたとき、$X$ の条件付き期待値と分散を求めよ。
3. $X>\mu_x$ が与えられたとき、$Y$ の条件付き期待値と分散を求めよ。

## ヒント

:::hint

1. 両変数を標準化し、同時密度を $X$ 側の周辺密度で割って平方完成する。
2. 標準正規密度の微分と、$z^2\phi(z)$ の対称性を使う。
3. $X=x$ のときの $Y$ の平均と分散を、$X>\mu_x$ の下で全期待値・全分散に入れる。

:::

## 解答・詳細解説

:::solution

**(1) $X=x$ のときの $Y$ の分布**

$W=(X-\mu_x)/\sigma_x$、$Z=(Y-\mu_y)/\sigma_y$、$\rho=\sigma_{xy}/(\sigma_x\sigma_y)$ とおきます。原稿の密度による導出では、共分散行列が正定値の場合を扱います。標準化後の同時密度を $f_W(w)$ で割ります。

$$
\begin{aligned}
f_{Z\mid W}(z\mid w)
&=\frac{1}{\sqrt{2\pi(1-\rho^2)}}\\
&\quad\times\exp\left\{
-\frac{w^2-2\rho wz+z^2}{2(1-\rho^2)}+\frac{w^2}{2}
\right\}\\
&=\frac{\exp\{-(z-\rho w)^2/[2(1-\rho^2)]\}}
{\sqrt{2\pi(1-\rho^2)}} .
\end{aligned}
$$

$Z\mid W=w\sim N(\rho w,1-\rho^2)$ です。$Y=\mu_y+\sigma_y Z$ に戻すと、

$$
Y\mid X=x\sim N\!\left(
\mu_y+\frac{\sigma_{xy}}{\sigma_x^2}(x-\mu_x),
\ \sigma_y^2-\frac{\sigma_{xy}^2}{\sigma_x^2}
\right).
$$

**(2) $X$ の条件付き期待値と分散**

$A=\{X>\mu_x\}$ は $\{W>0\}$ と同じ事象です。$P(W>0)=1/2$、$\phi'(w)=-w\phi(w)$ なので、

$$
\begin{aligned}
E[W\mid W>0]&=-2[\phi(w)]_0^\infty=\sqrt{2/\pi},\\
E[W^2\mid W>0]&=2\int_0^\infty w^2\phi(w)\,dw=1.
\end{aligned}
$$

第2式は対称性から従います。部分積分でも $2\int_0^\infty w^2\phi(w)\,dw=-2[w\phi(w)]_0^\infty+2\int_0^\infty\phi(w)\,dw=1$ と確認できます。$X=\mu_x+\sigma_xW$ より、

$$
\begin{aligned}
E[X\mid A]&=\mu_x+\sigma_x\sqrt{2/\pi},\\
\operatorname{Var}(X\mid A)&=\sigma_x^2(1-2/\pi).
\end{aligned}
$$

**(3) $Y$ の条件付き期待値と分散**

$a=\sigma_{xy}/\sigma_x^2$、$v=\sigma_y^2-\sigma_{xy}^2/\sigma_x^2$ とおきます。(1) より $E[Y\mid X]=\mu_y+a(X-\mu_x)$、$\operatorname{Var}(Y\mid X)=v$ です。(2) を用いると、

$$
\begin{aligned}
E[Y\mid A]
 &=\mu_y+aE[X-\mu_x\mid A]
 =\mu_y+\frac{\sigma_{xy}}{\sigma_x}\sqrt{2/\pi},\\
\operatorname{Var}(Y\mid A)
 &=v+a^2\operatorname{Var}(X\mid A)\\
 &=\sigma_y^2-\frac{2}{\pi}\frac{\sigma_{xy}^2}{\sigma_x^2}.
\end{aligned}
$$

別解として、$E[Y^2\mid X]=v+\{\mu_y+a(X-\mu_x)\}^2$ を $A$ の下で平均できます。$E[(X-\mu_x)^2\mid A]=\sigma_x^2$ より $E[Y^2\mid A]=\mu_y^2+\sigma_y^2+2\mu_y(\sigma_{xy}/\sigma_x)\sqrt{2/\pi}$ です。ここから $E[Y\mid A]^2$ を引いても同じ分散になります。

:::

## 解法のポイント

$X=x$ では条件付き分布を求め、$X>\mu_x$ では条件を満たす $X$ の範囲で平均します。後者では、$X$ によって $Y$ の条件付き平均が変わる分も分散に加わります。
