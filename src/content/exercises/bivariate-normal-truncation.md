---
title: 二変量正規分布の演習｜条件付き分布と切断時の期待値・分散
description: 統計検定1級のオリジナル演習。二変量正規分布で X=x または X が母平均を超える場合の条件付き分布・期待値・分散を求める。ヒントと途中式付き。
publishedDate: '2026-11-30'
updatedDate: '2026-12-12'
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

::::solution

**(1) $X=x$ のときの $Y$ の分布**

共分散行列は正定値とする。標準化して、

$$
\begin{aligned}
W&=\frac{X-\mu_x}{\sigma_x},\qquad
Z=\frac{Y-\mu_y}{\sigma_y},\\
\rho&=\frac{\sigma_{xy}}{\sigma_x\sigma_y}
\end{aligned}
$$

とおく。$(W,Z)$ は各成分の平均が $0$、分散が $1$、相関係数が $\rho$ の二変量正規分布に従う。その同時密度は

$$
\begin{aligned}
f_{W,Z}(w,z)
&=\frac{1}{2\pi\sqrt{1-\rho^2}}\\
&\quad{}\times\exp\!\left\{-\frac{w^2-2\rho wz+z^2}{2(1-\rho^2)}\right\}
\end{aligned}
$$

である。一方、$W$ の周辺密度は標準正規密度

$$
f_W(w)=\frac{1}{\sqrt{2\pi}}\exp\!\left(-\frac{w^2}{2}\right)
$$

である。同時密度を周辺密度で割ると、

$$
\begin{aligned}
f_{Z\mid W}(z\mid w)
&=\frac{f_{W,Z}(w,z)}{f_W(w)}\\
&=\frac{1/(2\pi\sqrt{1-\rho^2})}{1/\sqrt{2\pi}}\\
&\quad{}\times
\frac{\exp\!\left\{-\frac{w^2-2\rho wz+z^2}{2(1-\rho^2)}\right\}}
{\exp(-w^2/2)}\\
&=\frac{1}{\sqrt{2\pi}\sqrt{1-\rho^2}}\\
&\quad{}\times\exp\!\left\{
-\frac{w^2-2\rho wz+z^2}{2(1-\rho^2)}+\frac{w^2}{2}
\right\}.
\end{aligned}
$$

指数部を通分し、$z$ について平方完成する。

$$
\begin{aligned}
&-\frac{w^2-2\rho wz+z^2}{2(1-\rho^2)}+\frac{w^2}{2}\\
&=-\frac{w^2-2\rho wz+z^2-(1-\rho^2)w^2}{2(1-\rho^2)}\\
&=-\frac{z^2-2\rho wz+\rho^2w^2}{2(1-\rho^2)}\\
&=-\frac{(z-\rho w)^2}{2(1-\rho^2)}.
\end{aligned}
$$

したがって、

$$
f_{Z\mid W}(z\mid w)=
\frac{1}{\sqrt{2\pi(1-\rho^2)}}
\exp\!\left\{-\frac{(z-\rho w)^2}{2(1-\rho^2)}\right\}.
$$

これは平均 $\rho w$、分散 $1-\rho^2$ の正規密度であるから、$Z\mid W=w\sim N(\rho w,1-\rho^2)$ である。

$X=x$ を与えると $W=w=(x-\mu_x)/\sigma_x$ である。$Y=\mu_y+\sigma_y Z$ より、

$$
Y\mid X=x\sim N\!\left(\mu_y+\sigma_y\rho w,\ \sigma_y^2(1-\rho^2)\right).
$$

ここに $\rho=\sigma_{xy}/(\sigma_x\sigma_y)$ と $w=(x-\mu_x)/\sigma_x$ を代入すると、

$$
\begin{aligned}
\mu_y+\sigma_y\rho w
&=\mu_y+\sigma_y\frac{\sigma_{xy}}{\sigma_x\sigma_y}
\frac{x-\mu_x}{\sigma_x}\\
&=\mu_y+\frac{\sigma_{xy}}{\sigma_x^2}(x-\mu_x),\\
\sigma_y^2(1-\rho^2)
&=\sigma_y^2\left(1-\frac{\sigma_{xy}^2}{\sigma_x^2\sigma_y^2}\right)\\
&=\sigma_y^2-\frac{\sigma_{xy}^2}{\sigma_x^2}.
\end{aligned}
$$

よって、

$$
Y\mid X=x\sim N\!\left(
\mu_y+\frac{\sigma_{xy}}{\sigma_x^2}(x-\mu_x),
\ \sigma_y^2-\frac{\sigma_{xy}^2}{\sigma_x^2}
\right).
$$

:::alternative

**(1) 標準化せずに同時密度を割る。**

$u=x-\mu_x$、$v=y-\mu_y$、$\Delta=\sigma_x^2\sigma_y^2-\sigma_{xy}^2$ とおく。二変量正規分布の同時密度と $X$ の周辺密度は

$$
\begin{aligned}
f_{X,Y}(x,y)
&=\frac{1}{2\pi\sqrt{\Delta}}\\
&\quad{}\times\exp\!\left\{
-\frac{\sigma_y^2u^2-2\sigma_{xy}uv+\sigma_x^2v^2}{2\Delta}\right\},\\
f_X(x)&=\frac{1}{\sqrt{2\pi}\sigma_x}
\exp\!\left(-\frac{u^2}{2\sigma_x^2}\right).
\end{aligned}
$$

同時密度を周辺密度で割ると、

$$
\begin{aligned}
f_{Y\mid X}(y\mid x)
&=\frac{f_{X,Y}(x,y)}{f_X(x)}\\
&=\frac{\sigma_x}{\sqrt{2\pi\Delta}}\\
&\quad{}\times\exp\!\left\{
-\frac{\sigma_y^2u^2-2\sigma_{xy}uv+\sigma_x^2v^2}{2\Delta}
+\frac{u^2}{2\sigma_x^2}
\right\}.
\end{aligned}
$$

指数部を通分する。$\sigma_y^2-\Delta/\sigma_x^2=\sigma_{xy}^2/\sigma_x^2$ より、分子は

$$
\begin{aligned}
&\sigma_y^2u^2-2\sigma_{xy}uv+\sigma_x^2v^2
-\frac{\Delta}{\sigma_x^2}u^2\\
&=\sigma_x^2v^2-2\sigma_{xy}uv+\frac{\sigma_{xy}^2}{\sigma_x^2}u^2\\
&=\sigma_x^2\left(v-\frac{\sigma_{xy}}{\sigma_x^2}u\right)^2
\end{aligned}
$$

となる。定数も $\sigma_x/\sqrt{2\pi\Delta}=1/\sqrt{2\pi(\Delta/\sigma_x^2)}$ なので、

$$
f_{Y\mid X}(y\mid x)
=\frac{1}{\sqrt{2\pi(\Delta/\sigma_x^2)}}\,
\exp\!\left\{-\frac{\left(v-\frac{\sigma_{xy}}{\sigma_x^2}u\right)^2}
{2(\Delta/\sigma_x^2)}\right\}.
$$

$u=x-\mu_x$ と $v=y-\mu_y$ を戻すと、平均は $\mu_y+\frac{\sigma_{xy}}{\sigma_x^2}(x-\mu_x)$、分散は $\Delta/\sigma_x^2=\sigma_y^2-\sigma_{xy}^2/\sigma_x^2$ である。

:::

:::supplement

標準化を使うと、指数部の平方完成に現れる係数が $\rho$ にまとまる。条件付き平均は $x$ によって変わるが、条件付き分散には $x$ が入らない。この違いを（3）で使う。

:::

**(2) $X$ の条件付き期待値と分散**

$A=\{X>\mu_x\}$ とし、（1）と同じ $W=(X-\mu_x)/\sigma_x$ を用いる。$A=\{W>0\}$ なので、

$$
E[X\mid A]=\mu_x+\sigma_x E[W\mid W>0].
$$

標準正規密度を $\phi(w)=\frac{1}{\sqrt{2\pi}}e^{-w^2/2}$ とする。対称性から $P(W>0)=1/2$ であり、$\phi'(w)=-w\phi(w)$ である。したがって、

$$
\begin{aligned}
E[W\mid W>0]
&=\frac{\int_0^\infty w\phi(w)\,dw}{P(W>0)}\\
&=2\int_0^\infty w\phi(w)\,dw\\
&=-2\int_0^\infty \phi'(w)\,dw\\
&=-2[\phi(w)]_0^\infty
=2\phi(0)=\sqrt{\frac{2}{\pi}}.
\end{aligned}
$$

よって $E[X\mid A]=\mu_x+\sigma_x\sqrt{2/\pi}$ である。

分散を求めるため、次に条件付き二次モーメントを計算する。$w^2\phi(w)$ は偶関数であるから、

$$
\begin{aligned}
E[W^2\mid W>0]
&=\frac{\int_0^\infty w^2\phi(w)\,dw}{P(W>0)}\\
&=2\int_0^\infty w^2\phi(w)\,dw\\
&=\int_{-\infty}^{\infty} w^2\phi(w)\,dw\\
&=E[W^2]=\operatorname{Var}(W)+E[W]^2=1.
\end{aligned}
$$

したがって、

$$
\begin{aligned}
\operatorname{Var}(W\mid W>0)
&=E[W^2\mid W>0]-E[W\mid W>0]^2\\
&=1-\frac{2}{\pi},\\
\operatorname{Var}(X\mid A)
&=\sigma_x^2\operatorname{Var}(W\mid W>0)
=\sigma_x^2\left(1-\frac{2}{\pi}\right).
\end{aligned}
$$

:::supplement

$w\phi(w)=-\phi'(w)$ を使うと、積分が密度の端点の計算になる。ここでは $\phi(w)\to0$（$w\to\infty$）と $\phi(0)=1/\sqrt{2\pi}$ を使った。

:::

:::alternative

**(2) 一次モーメントを置換積分で求める。**

$t=w^2/2$ とおくと $dt=w\,dw$ である。標準正規密度を明記して代入すると、

$$
\begin{aligned}
E[W\mid W>0]
&=\frac{2}{\sqrt{2\pi}}\int_0^\infty w e^{-w^2/2}\,dw\\
&=\frac{2}{\sqrt{2\pi}}\int_0^\infty e^{-t}\,dt\\
&=\frac{2}{\sqrt{2\pi}}[-e^{-t}]_0^\infty
=\sqrt{\frac{2}{\pi}}.
\end{aligned}
$$

したがって、$E[X\mid A]=\mu_x+\sigma_x\sqrt{2/\pi}$ である。

:::

:::alternative

**(2) 二次モーメントを部分積分で求める。**

微分の関係 $\frac{d}{dw}(-e^{-w^2/2})=w e^{-w^2/2}$ を使うと、

$$
\begin{aligned}
E[W^2\mid W>0]
&=\frac{\int_0^\infty \frac{1}{\sqrt{2\pi}}w^2e^{-w^2/2}\,dw}{1/2}\\
&=\sqrt{\frac{2}{\pi}}\int_0^\infty
w\frac{d}{dw}\left(-e^{-w^2/2}\right)\,dw\\
&=\sqrt{\frac{2}{\pi}}\left(
[-w e^{-w^2/2}]_0^\infty+\int_0^\infty e^{-w^2/2}\,dw
\right).
\end{aligned}
$$

境界項は両端で $0$ である。また、$\int_0^\infty \phi(w)\,dw=1/2$ なので、残る積分は $\sqrt{2\pi}/2$ である。よって

$$
E[W^2\mid W>0]=\sqrt{\frac{2}{\pi}}\frac{\sqrt{2\pi}}{2}=1.
$$

これを $E[W\mid W>0]=\sqrt{2/\pi}$ と合わせると、$\operatorname{Var}(X\mid A)=\sigma_x^2(1-2/\pi)$ を得る。

:::

**(3) $Y$ の条件付き期待値と分散**

$a=\sigma_{xy}/\sigma_x^2$、$\tau^2=\sigma_y^2-\sigma_{xy}^2/\sigma_x^2$ とおく。（1）より、

$$
E[Y\mid X]=\mu_y+a(X-\mu_x),\qquad
\operatorname{Var}(Y\mid X)=\tau^2
$$

である。$A=\{X>\mu_x\}$ は $X$ の値で決まる事象なので、全期待値の公式を $A$ の下で適用できる。（2）の $E[X\mid A]=\mu_x+\sigma_x\sqrt{2/\pi}$ を用いると、

$$
\begin{aligned}
E[Y\mid A]
&=E[E[Y\mid X]\mid A]\\
&=E[\mu_y+a(X-\mu_x)\mid A]\\
&=\mu_y+a\{E[X\mid A]-\mu_x\}\\
&=\mu_y+\frac{\sigma_{xy}}{\sigma_x^2}\sigma_x\sqrt{\frac{2}{\pi}}\\
&=\mu_y+\frac{\sigma_{xy}}{\sigma_x}\sqrt{\frac{2}{\pi}}.
\end{aligned}
$$

次に全分散の公式を $A$ の下で適用する。

$$
\begin{aligned}
\operatorname{Var}(Y\mid A)
&=E[\operatorname{Var}(Y\mid X)\mid A]\\
&\quad{}+\operatorname{Var}(E[Y\mid X]\mid A)\\
&=\tau^2+\operatorname{Var}(\mu_y+a(X-\mu_x)\mid A)\\
&=\tau^2+a^2\operatorname{Var}(X\mid A).
\end{aligned}
$$

（2）の分散 $\operatorname{Var}(X\mid A)=\sigma_x^2(1-2/\pi)$ を代入すると、

$$
\begin{aligned}
\operatorname{Var}(Y\mid A)
&=\sigma_y^2-\frac{\sigma_{xy}^2}{\sigma_x^2}\\
&\quad{}+\left(\frac{\sigma_{xy}}{\sigma_x^2}\right)^2
\sigma_x^2\left(1-\frac{2}{\pi}\right)\\
&=\sigma_y^2-\frac{\sigma_{xy}^2}{\sigma_x^2}
+\frac{\sigma_{xy}^2}{\sigma_x^2}
-\frac{2}{\pi}\frac{\sigma_{xy}^2}{\sigma_x^2}\\
&=\sigma_y^2-\frac{2}{\pi}\frac{\sigma_{xy}^2}{\sigma_x^2}.
\end{aligned}
$$

:::alternative

**(3) 条件付き二次モーメントから分散を求める。**

（2）から、中心 $\mu_x$ のまわりの一次・二次モーメントは

$$
\begin{aligned}
E[X-\mu_x\mid A]&=\sigma_x\sqrt{\frac{2}{\pi}},\\
E[(X-\mu_x)^2\mid A]&=\sigma_x^2 E[W^2\mid W>0]=\sigma_x^2.
\end{aligned}
$$

である。全期待値の公式と $E[Y^2\mid X]=\operatorname{Var}(Y\mid X)+E[Y\mid X]^2$ から、

$$
\begin{aligned}
E[Y^2\mid A]
&=E[E[Y^2\mid X]\mid A]\\
&=E[\operatorname{Var}(Y\mid X)+\{E[Y\mid X]\}^2\mid A]\\
&=\tau^2+E[\{\mu_y+a(X-\mu_x)\}^2\mid A]\\
&=\tau^2+\mu_y^2+2\mu_y aE[X-\mu_x\mid A]\\
&\quad{}+a^2E[(X-\mu_x)^2\mid A]\\
&=\tau^2+\mu_y^2+2\mu_y a\sigma_x\sqrt{\frac{2}{\pi}}
+a^2\sigma_x^2.
\end{aligned}
$$

$\tau^2$ と $a$ を戻すと、

$$
\begin{aligned}
E[Y^2\mid A]
&=\sigma_y^2-\frac{\sigma_{xy}^2}{\sigma_x^2}+\mu_y^2\\
&\quad{}+2\mu_y\frac{\sigma_{xy}}{\sigma_x}\sqrt{\frac{2}{\pi}}
+\frac{\sigma_{xy}^2}{\sigma_x^2}\\
&=\mu_y^2+\sigma_y^2
+2\mu_y\frac{\sigma_{xy}}{\sigma_x}\sqrt{\frac{2}{\pi}}.
\end{aligned}
$$

条件付き期待値の二乗は、

$$
\begin{aligned}
E[Y\mid A]^2
&=\left(\mu_y+\frac{\sigma_{xy}}{\sigma_x}\sqrt{\frac{2}{\pi}}\right)^2\\
&=\mu_y^2+2\mu_y\frac{\sigma_{xy}}{\sigma_x}\sqrt{\frac{2}{\pi}}
+\frac{2}{\pi}\frac{\sigma_{xy}^2}{\sigma_x^2}.
\end{aligned}
$$

したがって、$\mu_y^2$ と交差項が打ち消し合い、

$$
\begin{aligned}
\operatorname{Var}(Y\mid A)
&=E[Y^2\mid A]-E[Y\mid A]^2\\
&=\sigma_y^2-\frac{2}{\pi}\frac{\sigma_{xy}^2}{\sigma_x^2}.
\end{aligned}
$$

:::

:::supplement

$X>\mu_x$ の下でも、$X$ は複数の値をとる。全分散の第1項は、各 $X=x$ における $Y$ のばらつきの平均である。第2項は、条件を満たす範囲で $X$ が変わることによる $Y$ の条件付き平均のばらつきである。

:::

::::
