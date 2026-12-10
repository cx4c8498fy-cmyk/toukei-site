---
title: 正規混合分布とベイズの定理｜事後確率と切断正規の平均
description: 統計検定1級対策。正規混合分布の平均・分散、点の観測と閾値超過での事後確率、切断正規分布の条件付き期待値を整理する。
publishedDate: '2026-11-30'
updatedDate: '2026-12-11'
topic: probability
tags: [正規混合分布, ベイズの定理, 切断正規分布, 二変量正規分布]
related:
  - section: theory
    id: bivariate-normal-conditional
---

## 混合分布の平均と分散

所属集団を $G$、事前の割合を $w_g=P(G=g)$ とする。$S\mid G=g$ の平均と分散を $m_g,v_g$ とすると、全期待値と全分散から、

$$
\begin{aligned}
m=E[S]&=\sum_gw_gm_g,\\
\operatorname{Var}(S)&=\sum_gw_gv_g+\sum_gw_g(m_g-m)^2 .
\end{aligned}
$$

分散の第1項が集団内、第2項が集団間の変動である。

## 観測条件に応じたベイズ更新

連続変数の値 $S=s$ が観測されたときは、各集団での密度 $f_g(s)$ を使う。集合 $A$ に入ったことだけが観測された場合は、各集団での確率 $P(S\in A\mid G=g)$ を使う。

$$
\begin{aligned}
P(G=g\mid S=s)&=\frac{w_g f_g(s)}{\sum_h w_h f_h(s)},\\
P(G=g\mid S\in A)&=
\frac{w_gP(S\in A\mid G=g)}{\sum_h w_hP(S\in A\mid G=h)} .
\end{aligned}
$$

点での式は、$s$ の小さな近傍で条件づけたベイズの式から、近傍の幅を分子・分母で消すと得られる。閾値超過では密度の代わりに右側確率を使う。

## 閾値で切断された正規分布

$S\mid G=g\sim N(m_g,s_g^2)$ とする。事象 $S\ge c$ で条件づけると、$a_g=(c-m_g)/s_g$、$L_g=\phi(a_g)/(1-\Phi(a_g))$ を用いて、

$$
\begin{aligned}
E[S\mid S\ge c,G=g]&=m_g+s_gL_g,\\
\operatorname{Var}(S\mid S\ge c,G=g)
&=s_g^2(1+a_gL_g-L_g^2).
\end{aligned}
$$

標準正規密度の微分 $\phi'(z)=-z\phi(z)$ から、一次モーメントの積分は $\phi(a_g)$ になる。二次モーメントは部分積分で求められる。両方を右側確率で割ると切断後のモーメントが得られる。

所属を問わず切断後の平均や分散を求めるときは、切断後の集団別モーメントを、更新した集団割合で混合する。
