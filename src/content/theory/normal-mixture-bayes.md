---
title: 正規混合分布とベイズの定理｜事後確率と切断正規の平均
description: 統計検定1級対策。正規混合分布の平均・分散、点の観測と閾値超過での事後確率、切断正規分布の条件付き期待値を整理する。
publishedDate: '2026-11-30'
updatedDate: '2026-12-12'
topic: probability
tags: [正規混合分布, ベイズの定理, 切断正規分布, 二変量正規分布]
related:
  - section: theory
    id: bivariate-normal-conditional
---

## 混合分布の平均と分散

正規混合分布は、まず集団を1つ選び、その集団に対応する正規分布から値を1つ観測するモデルである。例えば、平均点やばらつきの異なる集団を合算した得点を考えるときに使う。所属集団を $G$、事前の割合を $w_g=P(G=g)$ とし、集団 $g$ の密度を $f_g(s)$ とする。ある区間に入る確率を集団別の確率の加重平均で求めれば、

$$
P(S\in A)=\sum_g w_gP(S\in A\mid G=g)
=\int_A \sum_g w_gf_g(s)\,ds
$$

なので、混合密度は $f_S(s)=\sum_g w_gf_g(s)$ になる。

$S\mid G=g$ の平均と分散を $m_g,v_g$ とすると、全期待値と全分散から、

$$
\begin{aligned}
m=E[S]&=\sum_gw_gm_g,\\
\operatorname{Var}(S)&=\sum_gw_gv_g+\sum_gw_g(m_g-m)^2 .
\end{aligned}
$$

分散の第1項が集団内、第2項が集団間の変動である。

<figure>
  <img src="/images/normal-mixture-shape.png" alt="平均がマイナス2と2、分散がどちらも1の正規分布を半分ずつ混合した密度。集団別の重み付き密度を足すと左右に山があり、その間の0付近は低くなる。" width="900" height="500" loading="lazy" />
  <figcaption>等しい割合で2集団を混合した例。全体平均は0、分散は集団内の1と集団間の4を足した5である。</figcaption>
</figure>

各集団は釣鐘形でも、全体には図のように複数の山が現れることがある。集団の平均が近い場合は、混合しても山が一つに見える場合がある。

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

標準化した $Z=(S-m_g)/s_g$ について $Z\ge a_g$ の下で考える。切断後は、右側の面積が $1$ となるように密度を $1-\Phi(a_g)$ で割る。標準正規密度の微分 $\phi'(z)=-z\phi(z)$ と部分積分から、

$$
\begin{aligned}
\int_{a_g}^{\infty}z\phi(z)\,dz
&=[-\phi(z)]_{a_g}^{\infty}=\phi(a_g),\\
\int_{a_g}^{\infty}z^2\phi(z)\,dz
&=[-z\phi(z)]_{a_g}^{\infty}
  +\int_{a_g}^{\infty}\phi(z)\,dz\\
&=a_g\phi(a_g)+1-\Phi(a_g).
\end{aligned}
$$

よって $E[Z\mid Z\ge a_g]=L_g$、$E[Z^2\mid Z\ge a_g]=1+a_gL_g$ である。二次モーメントから平均の二乗を引き、$S=m_g+s_gZ$ に戻すと、上の条件付き分散が得られる。例えば閾値が集団平均 $c=m_g$ なら、残った値の平均は集団平均より $s_g\sqrt{2/\pi}$ 高く、分散は $s_g^2(1-2/\pi)$ になる。

所属を問わず切断後の平均や分散を求めるときは、切断後の集団別モーメントを、更新した集団割合で混合する。
