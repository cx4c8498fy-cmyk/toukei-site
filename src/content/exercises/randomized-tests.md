---
title: "確率化検定の演習｜幾何分布の最強力検定と無記憶性"
description: "統計検定1級のオリジナル演習。離散分布で有意水準を合わせるために、尤度比と境界での棄却確率を使う手順を解説する。ヒント・詳細解答付き。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-12'
topic: testing
tags: ["確率化検定", "ネイマン・ピアソンの補題", "幾何分布", "指数分布", "無記憶性"]
level: advanced
related:
  - section: theory
    id: randomized-tests
---

## 問題文

成功確率が $p$ である独立なベルヌーイ試行を、初めて成功するまで繰り返す。成功までの試行回数を $X$ とすると、$X$ は次の幾何分布に従う。

$$
P(X=k)=p(1-p)^{k-1}\quad(k=1,2,\ldots)
$$

**(1)** 非負整数 $m$ に対して、$P(X>m)$ を求めよ。

**(2)** 非負整数 $m,n$ に対して、次の等式が成り立つことを示せ。

$$
P(X>m+n\mid X>m)=P(X>n)
$$

**(3)** 次の単純仮説を考える。

$$
H_0:p=\frac12,\qquad H_1:p=\frac14
$$

３−１）有意水準 $\alpha=\frac38$ の非確率化検定における最強力検定を構成し、その検出力を求めよ。

３−２）有意水準 $\alpha=\frac38$ の確率化検定における最強力検定を構成し、その検出力を求めよ。

**(4)** $X_N$ が成功確率 $p_N=\frac{\lambda}{N}$（$\lambda>0$、$N>\lambda$） の幾何分布に従うとする。

$N\to\infty$ のとき、$Y=\frac{X_N}{N}$ が指数分布に分布収束することを示せ。

**(5)** $s,t\ge0$ に対して、次の等式が成り立つことを示せ。

$$
P(Y>s+t\mid Y>s)=P(Y>t)
$$

## ヒント

:::hint

仮説ごとの幾何分布の右側確率を出します。非確率化と確率化で、境界点を棄却できる割合の違いを考えます。

:::

## 解答・詳細解説

::::solution

**（１）**

幾何分布

$$
P(X=k)=p(1-p)^{k-1}\quad(k=1,2,\ldots)
$$

において、$X>m$ とは、最初の $m$ 回の試行がすべて失敗することを意味する。
1回の試行で失敗する確率は $1-p$ であり、各試行は独立なので、

$$
P(X>m)=(1-p)^m
$$

:::alternative

$P(X\le m)=P(X=1)+\cdots+P(X=m)$ は、初項 $p$、公比 $(1-p)$ の等比数列の和なので、計算すると $1-(1-p)^m$ となることからも計算できる。

[等比数列の和の公式](https://manabitimes.jp/math/948)

:::

**（２）**

条件付き確率の定義より、

$$
\begin{aligned}
P(X>m+n\mid X>m)
&=\frac{P(X>m+n,\ X>m)}{P(X>m)}\\
&=\frac{P(X>m+n)}{P(X>m)}\\
&=\frac{(1-p)^{m+n}}{(1-p)^m}\\
&=(1-p)^n
\end{aligned}
$$

:::supplement

$X>m+n$ ならば必ず $X>m$ である

:::

一方、$P(X>n)=(1-p)^n$ なので、

$$
P(X>m+n\mid X>m)=P(X>n)
$$

:::supplement

これは、「すでに $m$ 回失敗した」という情報が、その後成功するまでの待ち時間の分布に影響しないことを意味する。この性質を幾何分布の無記憶性という。

:::

**（３）**

**３−１）非確率化検定**

:::supplement

$P_0(\text{棄却})\le\frac38$ のもとで検出力 $P_1(\text{棄却})$ を最大にする問題と捉えることができる。\
＊有意水準 $\frac38$ とは、サイズが $\frac38$ 以下の検定を指す。

:::

まず、$P_0(X=1)=\frac12\gt\frac38$ なので、$x=1$ を棄却域に含めることはできず、$\varphi(1)=0$
次に、$x=2$ を棄却域に入れるかどうかで場合分けする。

**i ）$x=2$ を棄却域に入れない場合**

$P_0(X\ge3)=\left(\frac12\right)^2=\frac14\le\frac38$ であり、$x\ge3$ をすべて棄却域に入れることができる。したがって検定関数は、

$$
\varphi(x)=\begin{cases}
1 & (x\ge3)\\
0 & (x=1,2)
\end{cases}
$$

このときの検出力は、

$$
P_1(X\ge3)=\left(\frac34\right)^2=\frac9{16}
$$

**ii ）$x=2$ を棄却域に入れる場合**

$P_0(X=2)=\frac14$ なので、残り使用できる確率は、$\frac38-\frac14=\frac18$

ここで、$P_0(X=3)=\frac18$

また、$P_0(X\ge4)=\left(\frac12\right)^3=\frac18$

よって $x=2$ に加えて、$x=3$ を入れる場合と $x\ge4$ を入れる場合を比較すればよい。

まず、棄却域を $x=2,3$ とすると、検出力は、

$$
\begin{aligned}
P_1(X=2)+P_1(X=3)
&=\frac14\frac34+\frac14\left(\frac34\right)^2\\
&=\frac{21}{64}
\end{aligned}
$$

一方、棄却域を $x=2$ または $x\ge4$ とすると、検出力は、

$$
\begin{aligned}
P_1(X=2)+P_1(X\ge4)
&=\frac3{16}+\left(\frac34\right)^3\\
&=\frac{39}{64}
\end{aligned}
$$

i ）ii ）より

$$
\frac{39}{64}\gt\frac9{16}\gt\frac{21}{64}
$$

で、検出力が最大となるのは、$x=2\quad\text{または}\quad x\ge4$ を棄却域とする場合である。

よって、最強力な非確率化検定の検定関数は、

$$
\varphi(x)=\begin{cases}
1 & (x=2\ \text{または}\ x\ge4)\\
0 & (x=1\ \text{または}\ x=3)
\end{cases}
$$

このときの検出力は、

$$
\frac{39}{64}\approx0.609
$$

**３−２）確率化検定**

観測値を $X=k$ とすると、$H_0$、$H_1$ のもとでの確率質量関数 $f_0(k)$、$f_1(k)$ について尤度比は

$$
\frac{f_1(k)}{f_0(k)}=\frac{\frac14\left(\frac34\right)^{k-1}}{\left(\frac12\right)^k}=\frac12\left(\frac32\right)^{k-1}
$$

これは $k$ の単調増加関数である。
したがってネイマン・ピアソンの考え方では、$X$ が大きいほど $H_1$ を支持する。

$$
\begin{aligned}
P_0(X\ge3)&=\left(\frac12\right)^2=\frac14<\frac38\\
P_0(X\ge2)&=\left(\frac12\right)^1=\frac12>\frac38
\end{aligned}
$$

境界である $X=2$ のとき確率 $\gamma$ で帰無仮説を棄却することで、サイズが有意水準 $3/8$ に一致するような $\gamma$ を計算する。

$$
\begin{aligned}
\frac14+\gamma P_0(X=2)&=\frac38\\
\frac14+\gamma\frac14&=\frac38
\end{aligned}
$$

より、$\gamma=\frac12$

したがって、検定関数は以下のようになる。

$$
\varphi(x)=\begin{cases}
1 & (x\ge3)\\
\frac12 & (x=2)\\
0 & (x=1)
\end{cases}
$$

この検定の検出力は、

$$
\begin{aligned}
P_1(X\ge3)+\frac12P_1(X=2)
&=\left(\frac34\right)^2+\frac12\left(\frac14\cdot\frac34\right)\\
&=\frac{21}{32}
\end{aligned}
$$

:::supplement

確率化を認めることで、尤度比の大きい順に棄却域を設定しながら有意水準をちょうど $3/8$ にできるため、非確率化検定より検出力が高くなる。

:::

**（４）**

$X_N$ は成功確率 $p_N=\frac{\lambda}{N}$ の幾何分布に従う。

$$
P(X_N>m)=\left(1-\frac{\lambda}{N}\right)^m
$$

$Y_N=\frac{X_N}{N}$ とおき、$y\ge0$ に対して生存関数を考える。

$$
\begin{aligned}
P(Y_N>y)&=P\left(\frac{X_N}{N}>y\right)\\
&=P(X_N>Ny)\\
&=P(X_N>\lfloor Ny\rfloor)\\
&=\left(1-\frac{\lambda}{N}\right)^{\lfloor Ny\rfloor}
\end{aligned}
$$

ここで、$\left(1-\frac{\lambda}{N}\right)^N\to e^{-\lambda}$ かつ、$\frac{\lfloor Ny\rfloor}{N}\to y$ なので、$\left(1-\frac{\lambda}{N}\right)^{\lfloor Ny\rfloor}\to e^{-\lambda y}$ となる。

したがって、$P(Y_N>y)\to e^{-\lambda y}$

$$
\therefore P(Y_N\le y)\to1-e^{-\lambda y}\quad(y\ge0)
$$

これはパラメータ $\lambda$ の指数分布の分布関数である。

:::supplement

連続密度関数の変数変換を行っても指数分布に一致するが、これは離散密度関数なので適用してはいけない。

:::

:::supplement

つまり、幾何分布は離散時間における待ち時間の分布であり、1回あたりの成功確率を小さくしながら時間の尺度を細かくしていくと、連続時間の待ち時間である指数分布へ収束する。

:::

**（５）**

指数分布の生存関数は、$P(Y>t)=e^{-\lambda t}$ である。

したがって、$s,t\ge0$ に対して、

$$
\begin{aligned}
P(Y>s+t\mid Y>s)
&=\frac{P(Y>s+t)}{P(Y>s)}\\
&=\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}\\
&=e^{-\lambda t}
\end{aligned}
$$

一方、$P(Y>t)=e^{-\lambda t}$ なので、

$$
P(Y>s+t\mid Y>s)=P(Y>t)
$$

:::supplement

したがって、指数分布も幾何分布と同様に無記憶性を持つ。\
幾何分布は離散時間における無記憶分布、指数分布は連続時間における無記憶分布と考えることができる。

:::

::::
