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

## 正規混合分布とは

**正規混合分布**は、複数の正規分布を一定の割合で混合した分布である。集団 $g$ の平均を $m_g$、標準偏差を $s_g>0$ とすると、集団の正規密度は $f_g(s)=\phi((s-m_g)/s_g)/s_g$ である。ここで $\phi$ は標準正規分布の密度である。全体の密度は、混合割合 $w_g$ を使った各正規密度の重み付き和になる。

$$
f_S(s)=\sum_g w_g f_g(s),
\qquad w_g\ge0,\quad \sum_g w_g=1 .
$$

例えば、各集団で得点が正規分布に従うとき、クラス全体から1人を無作為に選んだときの得点が正規混合分布に従う。理系が全体の $1/3$、文系が $2/3$ なら、理系の得点密度に $1/3$、文系の得点密度に $2/3$ を掛けて足す。

この分布から1つの値を得る手順として、まず確率 $w_g$ で所属集団 $G=g$ を選び、次にその集団の正規分布に従って $S$ を生成することもできる。全確率の公式を用いると、任意の区間 $A$ について、

$$
\begin{aligned}
P(S\in A)
&=\sum_g w_g P(S\in A\mid G=g)\\
&=\int_A \sum_g w_g f_g(s)\,ds .
\end{aligned}
$$

これが定義の密度から求めた区間確率に等しいため、同じ分布になる。

## 正規混合分布の概形

下図は、$N(-2,1)$ と $N(2,1)$ を半分ずつ混合した例である。各点で2本の破線の高さを足すと、混合密度を示す実線の高さになる。

<figure>
  <img src="/images/normal-mixture-shape.png" alt="平均がマイナス2と2、分散がどちらも1の正規分布を半分ずつ混合した密度。集団別の重み付き密度を足すと左右に山があり、その間の0付近は低くなる。" width="900" height="500" loading="lazy" />
  <figcaption>各成分は釣鐘形だが、平均が離れているため、混合密度には左右に2つの山が現れる。</figcaption>
</figure>

成分の平均が互いに近い場合には、混合密度の山が1つになることもある。概形は、成分の平均の間隔に加え、各成分の分散と混合割合にも左右される。

## 混合分布の平均と分散

$S\mid G=g$ の平均と分散を $m_g,v_g$ とすると、全期待値と全分散から、

$$
\begin{aligned}
m=E[S]&=\sum_gw_gm_g,\\
\operatorname{Var}(S)&=\sum_gw_gv_g+\sum_gw_g(m_g-m)^2 .
\end{aligned}
$$

分散の第1項が集団内、第2項が集団間の変動である。

上の図の例では、混合分布の平均は $\tfrac12(-2)+\tfrac12(2)=0$ である。各成分の分散は $1$ だが、平均の違いによる変動が加わるため、混合分布の分散は

$$
\operatorname{Var}(S)
=\bigl(\tfrac12\cdot1+\tfrac12\cdot1\bigr)
+\bigl(\tfrac12(-2-0)^2+\tfrac12(2-0)^2\bigr)
=1+4=5
$$

となる。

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
