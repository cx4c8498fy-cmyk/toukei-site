---
title: 変数変換と条件付き分布
description: 1変数・2変数の変数変換、ヤコビアン、比、逆関数法、順序統計量、条件付き分布とベイズの定理を復習する。
order: 3
---

## 変数変換

:::question[連続変数の1変数変換で密度を求める2つの方法を述べよ]

### 方法1　分布関数を求めて微分する

$g(X)\le y$ となる $X$ の範囲を求め、その範囲で密度 $f_X$ を積分する。

$$
\begin{aligned}
F_Y(y)&=P(g(X)\le y)\\
      &=\int_{\{x:\,g(x)\le y\}} f_X(x)\,dx.
\end{aligned}
$$

この分布関数を微分して密度を得る。

$$
f_Y(y)=F_Y'(y).
$$

### 方法2　逆関数の微分を使う

$g$ が支持域で狭義単調かつ微分可能で、逆関数を $h=g^{-1}$ とすると、

$$
f_Y(y)=f_X(h(y))\,|h'(y)|.
$$

単調な枝が複数ある場合は、$g(x)=y$ を満たす各枝の逆像 $x$ について、密度の寄与を足す。式は各逆像で $g'(x)\ne0$ となる $y$ に対して用いる。

$$
f_Y(y)=\sum_{x:\,g(x)=y}\frac{f_X(x)}{|g'(x)|}.
$$

:::

:::question[2変数の変換でヤコビアンを用いて同時密度を求める手順を述べよ]

逆変換 $x=x(u,v),\,y=y(u,v)$ と変換後の支持域を求める。支持域内では、

$$
\begin{aligned}
J&=\left|\frac{\partial(x,y)}{\partial(u,v)}\right|,\\
f_{U,V}(u,v)&=f_{X,Y}(x,y)\,J.
\end{aligned}
$$

ヤコビ行列の行に元の変数、列に変換後の変数を置く。支持域外の密度は $0$ である。

:::

:::question[$U=X/Y$ の密度を求めるための補助変数を答えよ]

$V=Y$ と置く。逆変換は $x=uv,\,y=v$ であり、ヤコビアンの絶対値は $|v|$ となる。

$$
f_U(u)=\int |v| f_{X,Y}(uv,v)\,dv.
$$

積分範囲は $(uv,v)$ が元の支持域に入る $v$ の範囲である。

:::

:::question[逆関数法と確率積分変換のそれぞれについて、変換前後の分布を述べよ]

**逆関数法**　$U\sim\operatorname{Unif}(0,1)$ のとき、次の変換で分布関数が $F$ である変数 $X$ を得る。

$$
X=F^{-1}(U).
$$

**確率積分変換**　$X$ の分布関数 $F$ が連続なら、

$$
F(X)\sim\operatorname{Unif}(0,1).
$$

:::

:::question[独立同分布標本 $n$ 個の第 $k$ 順序統計量の密度を答えよ]

標本の密度を $f$、分布関数を $F$ とし、$p=F(x)$ とおく。

$$
\begin{aligned}
f_{X_{(k)}}(x)
 &=n\binom{n-1}{k-1} f(x)\\
 &\quad{}\times p^{k-1}(1-p)^{n-k}.
\end{aligned}
$$

1個を $x$ 付近に置き、残りのうち $k-1$ 個を左、$n-k$ 個を右に置く組合せを数える。

:::

## 条件付き分布とベイズの定理

:::question[二変量正規分布における $Y\mid X=x$ の分布を答えよ]

相関を $\rho$ とすると、$Y\mid X=x$ は次の平均と分散を持つ正規分布に従う。

$$
\begin{aligned}
m(x)&=\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(x-\mu_X),\\
v&=\sigma_Y^2(1-\rho^2),\\
Y\mid X=x&\sim N(m(x),v).
\end{aligned}
$$

:::

:::question[二変量正規分布で $X$ の平均が $0$ のとき、$E(Y\mid X\ge0)$ を求めよ]

$k=\rho\sigma_Y/\sigma_X$、$A=\{X\ge0\}$ とおき、$E(Y\mid X)=\mu_Y+kX$ を $A$ の下で平均する。

$$
\begin{aligned}
E(Y\mid A)
 &=\mu_Y+k E(X\mid A)\\
 &=\mu_Y+\rho\sigma_Y\sqrt{\frac{2}{\pi}}.
\end{aligned}
$$

最後の等号は $E(X\mid X\ge0)=\sigma_X\sqrt{2/\pi}$ による。

:::

:::question[連続変数の値を観測した場合と、範囲を観測した場合の事後確率をそれぞれ表現せよ]

所属 $G=g$ の事前確率を $w_g$ とする。$X=x$ を観測した場合は、各群の密度 $f_g(x)$ を使う。

$$
\begin{aligned}
&P(G=g\mid X=x)\\
&\quad=\frac{w_g f_g(x)}{\sum_h w_h f_h(x)}.
\end{aligned}
$$

$X\in A$ を観測した場合は、各群で $A$ に入る確率 $q_g=P(X\in A\mid G=g)$ を使う。

$$
P(G=g\mid X\in A)
=\frac{w_g q_g}{\sum_h w_h q_h}.
$$

:::
