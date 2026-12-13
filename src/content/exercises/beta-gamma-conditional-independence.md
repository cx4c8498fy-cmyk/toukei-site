---
title: ベータ分布と独立性の演習｜ガンマ分布の和・比と条件付き共分散
description: 統計検定1級のオリジナル演習。同じ率のガンマ変数の和と比を変数変換し、ベータ分布のモーメント、条件付き密度、条件付き共分散を求める。
publishedDate: '2026-11-30'
updatedDate: '2026-12-14'
topic: probability
level: advanced
tags: [ベータ分布, ガンマ分布, 変数変換, 独立性, ヤコビアン]
related:
  - section: theory
    id: beta-gamma-independence
  - section: theory
    id: random-variable-transformation
---

## 問題文

独立な確率変数 $U\sim\operatorname{Ga}(\alpha,\gamma)$、$V\sim\operatorname{Ga}(\beta,\gamma)$ について、

$$
X=\frac{U}{U+V},\qquad Y=U+V
$$

とする。ガンマ分布の第2引数 $\gamma$ は率を表す。

1. $(X,Y)$ の同時確率密度と、それぞれの周辺分布を求めよ。
2. $E[U]=\alpha/\gamma$、$\operatorname{Var}(U)=\alpha/\gamma^2$ を利用して、$E[X]$ と $\operatorname{Var}(X)$ を求めよ。
3. $Y=y$ を与えたときの $U$ の条件付き密度、期待値、分散を求めよ。
4. $Y=y$ を与えたとき、$U,V$ は条件付き独立か。条件付き共分散を求めて答えよ。

## ヒント

:::hint

逆変換は $U=XY$、$V=(1-X)Y$ です。同時密度を $x$ の部分と $y$ の部分に分けると、その後のモーメントも積から求められます。(4) では和が固定されていることを使います。

:::

## 解答・詳細解説

::::solution

**(1) 同時密度・周辺分布・独立性**

$U,V$ は独立で、形状母数がそれぞれ $\alpha,\beta$、率がともに $\gamma$ のガンマ分布に従う。したがって、$u>0,\ v>0$ における同時密度は、

$$
\begin{aligned}
f_{U,V}(u,v)
&=f_U(u)f_V(v)\\
&=\frac{\gamma^{\alpha+\beta}}{\Gamma(\alpha)\Gamma(\beta)}
  u^{\alpha-1}v^{\beta-1}e^{-\gamma(u+v)} .
\end{aligned}
$$

$X=U/(U+V)$、$Y=U+V$ より逆変換は $u=xy$、$v=(1-x)y$ である。$u,v>0$ に対応する範囲は $0<x<1,\ y>0$ である。この範囲で逆変換のヤコビアンの絶対値は、

$$
\begin{aligned}
\left|\frac{\partial(u,v)}{\partial(x,y)}\right|
&=\left|\det\begin{pmatrix}y&x\\-y&1-x\end{pmatrix}\right|\\
&=\lvert y(1-x)+xy\rvert=y .
\end{aligned}
$$

よって、変数変換後の同時密度は、

$$
\begin{aligned}
f_{X,Y}(x,y)
&=f_{U,V}\bigl(xy,(1-x)y\bigr)\,y\\
&=\frac{\gamma^{\alpha+\beta}}{\Gamma(\alpha)\Gamma(\beta)}
  (xy)^{\alpha-1}\{(1-x)y\}^{\beta-1}e^{-\gamma y}\,y\\
&=\frac{\gamma^{\alpha+\beta}}{\Gamma(\alpha)\Gamma(\beta)}
  x^{\alpha-1}(1-x)^{\beta-1}y^{\alpha+\beta-1}e^{-\gamma y}.
\end{aligned}
$$

これは $0<x<1,\ y>0$ での式であり、範囲の外では密度は $0$ である。$\Gamma(\alpha+\beta)$ を使って定数を分けると、

$$
\begin{aligned}
f_{X,Y}(x,y)
&=\frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}
   x^{\alpha-1}(1-x)^{\beta-1}\\
&\quad{}\times
  \frac{\gamma^{\alpha+\beta}}{\Gamma(\alpha+\beta)}
  y^{\alpha+\beta-1}e^{-\gamma y}.
\end{aligned}
$$

第1の因子は $0<x<1$ で積分が $1$ になる $\operatorname{Beta}(\alpha,\beta)$ の密度、第2の因子は $y>0$ で積分が $1$ になる $\operatorname{Ga}(\alpha+\beta,\gamma)$ の密度である。支持域も $(0,1)\times(0,\infty)$ という直積なので、片方の変数について積分するともう片方の因子がそのまま周辺密度になる。したがって、

$$
X\sim\operatorname{Beta}(\alpha,\beta),\qquad
Y\sim\operatorname{Ga}(\alpha+\beta,\gamma)
$$

であり、$f_{X,Y}(x,y)=f_X(x)f_Y(y)$ から $X,Y$ は独立である。

**(2) $X$ の期待値と分散**

逆変換より $U=XY$ である。(1) の独立性から、

$$
E[U]=E[XY]=E[X]E[Y].
$$

ガンマ分布の期待値は $E[U]=\alpha/\gamma$、$E[Y]=(\alpha+\beta)/\gamma$ なので、

$$
E[X]=\frac{E[U]}{E[Y]}
=\frac{\alpha/\gamma}{(\alpha+\beta)/\gamma}
=\boxed{\frac{\alpha}{\alpha+\beta}} .
$$

分散を求めるには $E[X^2]$ が必要である。$U^2=X^2Y^2$ と独立性から $E[U^2]=E[X^2]E[Y^2]$ である。ガンマ分布の分散と平均を使って、二次モーメントを計算すると、

$$
\begin{aligned}
E[U^2]
&=\operatorname{Var}(U)+E[U]^2\\
&=\frac{\alpha}{\gamma^2}+\frac{\alpha^2}{\gamma^2}
 =\frac{\alpha(\alpha+1)}{\gamma^2},\\[3pt]
E[Y^2]
&=\operatorname{Var}(Y)+E[Y]^2\\
&=\frac{\alpha+\beta}{\gamma^2}
  +\frac{(\alpha+\beta)^2}{\gamma^2}\\
&=\frac{(\alpha+\beta)(\alpha+\beta+1)}{\gamma^2}.
\end{aligned}
$$

したがって、

$$
E[X^2]=\frac{E[U^2]}{E[Y^2]}
=\frac{\alpha(\alpha+1)}{(\alpha+\beta)(\alpha+\beta+1)} .
$$

よって、$\operatorname{Var}(X)=E[X^2]-E[X]^2$ より、

$$
\begin{aligned}
\operatorname{Var}(X)
&=\frac{\alpha(\alpha+1)}{(\alpha+\beta)(\alpha+\beta+1)}
  -\frac{\alpha^2}{(\alpha+\beta)^2}\\
&=\frac{\alpha\{(\alpha+1)(\alpha+\beta)
                -\alpha(\alpha+\beta+1)\}}
        {(\alpha+\beta)^2(\alpha+\beta+1)}\\
&=\boxed{\frac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}}.
\end{aligned}
$$

:::alternative

**ベータ密度を積分して期待値を求める方法**

$X\sim\operatorname{Beta}(\alpha,\beta)$ の密度を積分する。定数を $C=\Gamma(\alpha+\beta)/\{\Gamma(\alpha)\Gamma(\beta)\}$ とすると、

$$
\begin{aligned}
E[X]
&=\int_0^1 x f_X(x)\,dx\\
&=C\int_0^1 x^\alpha(1-x)^{\beta-1}\,dx\\
&=C B(\alpha+1,\beta)\\
&=C\frac{\Gamma(\alpha+1)\Gamma(\beta)}
           {\Gamma(\alpha+\beta+1)}\\
&=\frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}
   \frac{\alpha\Gamma(\alpha)\Gamma(\beta)}
        {(\alpha+\beta)\Gamma(\alpha+\beta)}\\
&=\frac{\alpha}{\alpha+\beta}.
\end{aligned}
$$

最後の変形には $\Gamma(t+1)=t\Gamma(t)$ を用いた。

:::

**(3) $Y=y$ の下での $U$ の条件付き密度・期待値・分散**

$y>0$ では $f_Y(y)>0$ である。(1) の独立性により、

$$
f_{X\mid Y}(x\mid y)=\frac{f_{X,Y}(x,y)}{f_Y(y)}=f_X(x).
$$

したがって、$X\mid Y=y$ は $\operatorname{Beta}(\alpha,\beta)$ に従う。$Y=y$ の下で $U=yX$ なので、逆変換は $x=u/y$、その微分は $1/y$ である。$0<x<1$ に対応する $0<u<y$ で条件付き密度は、

$$
\begin{aligned}
f_{U\mid Y}(u\mid y)
&=f_X\!\left(\frac uy\right)\frac1y\\
&=\frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}
  \left(\frac uy\right)^{\alpha-1}
  \left(1-\frac uy\right)^{\beta-1}\frac1y\\
&=\frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}
  \frac{u^{\alpha-1}(y-u)^{\beta-1}}{y^{\alpha+\beta-1}} .
\end{aligned}
$$

$y>0$ を固定したとき、$u$ が $(0,y)$ の外にあれば密度は $0$ である。

$U=yX$ と (2) の結果を用いると、条件付き期待値と分散は、

$$
\begin{aligned}
E[U\mid Y=y]
&=y E[X\mid Y=y]=y E[X]\\
&=\frac{\alpha y}{\alpha+\beta},\\[3pt]
\operatorname{Var}(U\mid Y=y)
&=y^2\operatorname{Var}(X\mid Y=y)
 =y^2\operatorname{Var}(X)\\
&=\frac{\alpha\beta y^2}{(\alpha+\beta)^2(\alpha+\beta+1)}.
\end{aligned}
$$

**(4) $U,V$ の条件付き共分散**

$Y=U+V$ であるから、$Y=y$ の下で $V=y-U$ である。$y$ は固定されているため $\operatorname{Cov}(U,y\mid Y=y)=0$ となる。したがって、

$$
\begin{aligned}
\operatorname{Cov}(U,V\mid Y=y)
&=\operatorname{Cov}(U,y-U\mid Y=y)\\
&=\operatorname{Cov}(U,y\mid Y=y)
 -\operatorname{Cov}(U,U\mid Y=y)\\
&=-\operatorname{Var}(U\mid Y=y)\\
&=-\frac{\alpha\beta y^2}{(\alpha+\beta)^2(\alpha+\beta+1)} .
\end{aligned}
$$

$\alpha,\beta>0$、$y>0$ なので、この条件付き共分散は負である。条件付きで独立なら共分散は $0$ になるため、$U,V$ は $Y=y$ の下では条件付き独立ではない。

:::supplement

和が $y$ に固定されると、$U$ が大きくなった分だけ $V$ が小さくなる。和 $Y$ によって総量を固定しても、その内訳である割合 $X$ の分布は (1) の独立性により変わらない。一方、その総量を分け合う $U,V$ には負の共分散が生じる。

:::

::::

出典：[ベータ分布と独立性（note）](https://note.com/world_statistics/n/n9bf101fefcc7)
