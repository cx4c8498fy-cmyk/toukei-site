---
title: 逆関数法・モンテカルロ法の演習｜指数分布と重要度サンプリング
description: 統計検定1級のオリジナル演習。逆関数法で指数乱数を作り、区間に入る割合と重要度サンプリングで得た推定量の分散・必要標本数を比較する。
publishedDate: '2026-11-30'
updatedDate: '2026-12-12'
topic: probability
level: advanced
tags: [逆関数法, モンテカルロ法, 重要度サンプリング, 変数変換, 指数分布]
related:
  - section: theory
    id: inverse-transform-monte-carlo
  - section: theory
    id: importance-sampling
---

## 問題文

$X$ の確率密度を $f(x)=e^{-x}$（$x>0$）とする。

1. 一様分布 $\operatorname{Unif}(0,1)$ から抽出した乱数列 $\{U_i\}$ を使い、密度 $f$ に従う乱数を生成する方法を説明せよ。
2. 密度 $f$ に従う独立な乱数を $n_1$ 個作る。$0\le X\le1$ を満たす個数を $M$、$\theta_1=M/n_1$ とするとき、$\theta_1$ の期待値と分散を求めよ。
3. $g(x)=2/(x+1)^2$（$0<x<1$）に従う乱数 $X_i$ を $n_2$ 個作り、$\theta_2=n_2^{-1}\sum_{i=1}^{n_2}f(X_i)/g(X_i)$ とする。$\theta_2$ の期待値と分散を求めよ。
4. $n_1=10000$ のとき、$\theta_2$ の分散が $\theta_1$ よりも小さくなる $n_2$ の条件を求めよ。

## ヒント

:::hint

(1) では累積分布関数の逆関数を求めます。(2) の $M$ は二項分布です。(3) では重み $f(X_i)/g(X_i)$ の二乗の期待値を計算してから、平均の分散に直します。

:::

## 解答・詳細解説

::::solution

**(1) 逆関数法**

目標とする分布の累積分布関数を $F$ とする。$x\le0$ では $F(x)=0$ であり、$x>0$ では

$$
F(x)=\int_0^x e^{-t}\,dt=[-e^{-t}]_0^x=1-e^{-x}
$$

である。$0<u<1$ に対して、

$$
u=1-e^{-x}\iff e^{-x}=1-u\iff x=-\log(1-u).
$$

したがって $F^{-1}(u)=-\log(1-u)$ である。$X_i=F^{-1}(U_i)$ とおく。$F$ は $x>0$ で狭義増加なので、その範囲の $x$ について、

$$
\begin{aligned}
P(X_i\le x)
&=P(F^{-1}(U_i)\le x)\\
&=P(U_i\le F(x))\\
&=F(x)\qquad (U_i\sim\operatorname{Unif}(0,1)).
\end{aligned}
$$

$x\le0$ では $X_i=-\log(1-U_i)>0$ なので、$P(X_i\le x)=0=F(x)$ である。よって、各 $U_i$ に $X_i=-\log(1-U_i)$ を適用すれば、密度 $f$ に従う乱数が得られる。

:::supplement

$F$ は最初に定めた**目標の分布関数**である。変換してできた乱数をいったん $Y=F^{-1}(U)$ と書くと、示すべきことは「$Y$ の分布関数 $F_Y$ が $F$ に一致する」ことだと分かる。事象を $U\le F(y)$ に書き換えて一様分布の確率を計算すると、$F_Y(y)=P(Y\le y)=F(y)$ が得られる。 [逆関数法と確率積分変換](/theory/inverse-transform-monte-carlo/)

:::

**(2) 区間に入る割合**

1個の乱数が区間 $[0,1]$ に入る確率を $p$ とおく。

$$
p=P(0\le X\le1)=\int_0^1 e^{-x}\,dx=[-e^{-x}]_0^1=1-e^{-1}.
$$

$n_1$ 個の乱数は独立なので、区間に入る個数は $M\sim\operatorname{Bin}(n_1,p)$ である。したがって $E[M]=n_1p$、$\operatorname{Var}(M)=n_1p(1-p)$ である。$\theta_1=M/n_1$ より、

$$
\begin{aligned}
E[\theta_1]
&=\frac{E[M]}{n_1}=\frac{n_1p}{n_1}=1-e^{-1}\simeq0.632121,\\
\operatorname{Var}(\theta_1)
&=\frac{\operatorname{Var}(M)}{n_1^2}
=\frac{n_1p(1-p)}{n_1^2}\\
&=\frac{(1-e^{-1})e^{-1}}{n_1}
\simeq\frac{0.232544}{n_1}.
\end{aligned}
$$

**(3) 重要度サンプリング**

$X_1,\ldots,X_{n_2}$ は密度 $g$ から独立に生成するとする。$W_i=f(X_i)/g(X_i)$ とおくと、

$$
\theta_2=\frac{1}{n_2}\sum_{i=1}^{n_2}W_i.
$$

$W_i$ は同じ分布に従うため、期待値の線形性より $E[\theta_2]=n_2^{-1}\sum_{i=1}^{n_2}E[W_i]=E[W_1]$ である。$X_1$ の密度は $g$ なので、

$$
\begin{aligned}
E[W_1]
&=\int_0^1 \frac{f(x)}{g(x)}g(x)\,dx
=\int_0^1 f(x)\,dx\\
&=1-e^{-1}\simeq0.632121.
\end{aligned}
$$

次に、重みの二乗の期待値を計算する。$f(x)=e^{-x}$、$g(x)=2/(x+1)^2$ を代入し、$y=x+1$ と置換すると、

$$
\begin{aligned}
E[W_1^2]
&=\int_0^1\left\{\frac{f(x)}{g(x)}\right\}^2g(x)\,dx
=\int_0^1\frac{f(x)^2}{g(x)}\,dx\\
&=\int_0^1\frac{e^{-2x}}{2/(x+1)^2}\,dx
=\frac12\int_0^1(x+1)^2e^{-2x}\,dx\\
&=\frac12\int_1^2 y^2e^{-2(y-1)}\,dy.
\end{aligned}
$$

$e^{-2(y-1)}$ の原始関数は $-\tfrac12 e^{-2(y-1)}$ である。$y^2$ を微分するように部分積分すると、

$$
\begin{aligned}
\int_1^2 y^2e^{-2(y-1)}\,dy
&=\left[-\frac{y^2}{2}e^{-2(y-1)}\right]_1^2\\
&\quad{}+\int_1^2 ye^{-2(y-1)}\,dy.
\end{aligned}
$$

残った積分にもう一度部分積分を適用する。

$$
\begin{aligned}
\int_1^2 ye^{-2(y-1)}\,dy
&=\left[-\frac{y}{2}e^{-2(y-1)}\right]_1^2
+\frac12\int_1^2 e^{-2(y-1)}\,dy\\
&=\left[-\frac{y}{2}e^{-2(y-1)}\right]_1^2
+\left[-\frac14 e^{-2(y-1)}\right]_1^2.
\end{aligned}
$$

したがって、

$$
\begin{aligned}
E[W_1^2]
&=\left[-\frac{2y^2+2y+1}{8}e^{-2(y-1)}\right]_1^2\\
&=-\frac{13}{8}e^{-2}+\frac58
=\frac{5-13e^{-2}}8.
\end{aligned}
$$

$W_i$ は独立であるから、

$$
\begin{aligned}
\operatorname{Var}(\theta_2)
&=\frac{1}{n_2^2}\sum_{i=1}^{n_2}\operatorname{Var}(W_i)\\
&=\frac{1}{n_2}\operatorname{Var}(W_1)
=\frac{1}{n_2}\{E[W_1^2]-E[W_1]^2\}\\
&=\frac{1}{n_2}\left\{\frac{5-13e^{-2}}8-(1-e^{-1})^2\right\}\\
&\simeq\frac{0.00550376}{n_2}.
\end{aligned}
$$

:::supplement

積分する因子を $e^{-2(y-1)}$ に取ると、多項式の次数が $2$、$1$、$0$ の順に下がる。各回で、指数関数を積分したときの係数 $-1/2$ と境界項を残して足し合わせれば、定積分の値を整理できる。 [部分積分を繰り返す計算例](https://examist.jp/mathematics/integration/syunkanbubunsekibun/)

:::

**(4) 必要な乱数の個数**

（2）に $n_1=10000$ を代入すると、

$$
\operatorname{Var}(\theta_1)
=\frac{(1-e^{-1})e^{-1}}{10000}\simeq\frac{0.232544}{10000}.
$$

（3）の分散と比較する。分散の係数を丸める前の式で不等式を立てると、

$$
\frac{(5-13e^{-2})/8-(1-e^{-1})^2}{n_2}
<\frac{(1-e^{-1})e^{-1}}{10000}.
$$

両辺に $10000n_2$ を掛け、正の数 $(1-e^{-1})e^{-1}$ で割ると、

$$
n_2>10000\,
\frac{(5-13e^{-2})/8-(1-e^{-1})^2}{(1-e^{-1})e^{-1}}
\simeq236.6761.
$$

したがって、条件は $n_2\ge237$ である。

:::supplement

必要な乱数の個数を求めるときは、分散の係数を丸める前に不等式を解く。係数を途中で丸めると、境界に近い整数で判定が変わることがある。

:::

:::supplement

**この問題の示唆**

（2）では、乱数が $[0,1]$ に入ったかどうかを $0$ または $1$ で記録する。（3）では、積分したい区間から乱数を生成して、密度の違いを重み $f(X_i)/g(X_i)$ で補正する。どちらの方法でも期待値は $p=1-e^{-1}$ である。

同じ個数の乱数を使ったとき、この問題の $g$ を用いた推定量の分散は、区間に入る割合を用いた推定量の分散の $0.00550376/0.232544\simeq0.0237$ 倍である。乱数の個数に加え、求めたい量に関係する領域をどの分布でサンプリングするかも、推定効率を決める。分散の改善幅は $g$ の選び方に依存する。 [重要度サンプリングの理論](/theory/importance-sampling/)

:::

:::supplement

**一様分布との両方向の変換**

分布関数を使って一様分布に変換する。

$F$ は $X$ の連続な分布関数で、$X$ が値をとる区間の内部で狭義増加とする。$Y=F(X)$ とおくと、$0<y<1$ について、

$$
\begin{aligned}
P(Y\le y)
&=P(F(X)\le y)\\
&=P(X\le F^{-1}(y))\\
&=F(F^{-1}(y))=y.
\end{aligned}
$$

よって $Y\sim\operatorname{Unif}(0,1)$ である。この向きの変換を確率積分変換という。

次に、逆関数を使って一様分布から乱数を生成する。

$Y\sim\operatorname{Unif}(0,1)$ とし、$G$ は対象の区間で連続かつ狭義増加で、値域が $(0,1)$ である関数とする。$X=G^{-1}(Y)$ とおくと、その区間内の $x$ について、

$$
\begin{aligned}
P(X\le x)
&=P(G^{-1}(Y)\le x)\\
&=P(Y\le G(x))\\
&=F_Y(G(x))=G(x).
\end{aligned}
$$

したがって、$G$ はその区間における $X$ の分布関数である。目標の分布関数が $F$ なら $G=F$ を用いる。この向きが乱数生成の逆関数法である。 [両方向の変換と一様分布の図](/theory/inverse-transform-monte-carlo/)

:::

::::

出典：[逆関数法・モンテカルロ法（note）](https://note.com/world_statistics/n/n1dd668249e96)
