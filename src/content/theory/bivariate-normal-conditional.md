---
title: 二変量正規分布の条件付き分布と期待値・分散
description: 統計検定1級対策。二変量正規分布の条件付き正規分布を平方完成で導き、切断正規分布と全分散の公式で条件付きモーメントを求める方法を解説する。
publishedDate: '2026-11-30'
updatedDate: '2026-12-12'
topic: probability
tags: [二変量正規分布, 条件付き分布, 切断正規分布, 全分散の公式]
featured: true
---

## 二変量正規分布とは

二変量正規分布は、2つの変数の任意の線形結合が正規分布（分散が $0$ の場合は定数）になる同時分布である。例えば身長と腕の長さを一緒にモデル化し、ある身長の人の腕の長さの平均とばらつきを求めるとき、身長を固定した条件付き分布を使う。共分散行列が正則なら、同時密度の等高線は楕円になる。

## 二変量正規分布の条件付き分布

$X,Y$ の平均を $\mu_x,\mu_y$、分散を $\sigma_x^2,\sigma_y^2$、共分散を $\sigma_{xy}$ とする。分散は正で、相関係数 $\rho=\sigma_{xy}/(\sigma_x\sigma_y)$ は $\lvert\rho\rvert<1$ とする。$X=x$ を与えたときの $Y$ の平均と分散は、

$$
\begin{aligned}
m(x)&=\mu_y+\frac{\sigma_{xy}}{\sigma_x^2}(x-\mu_x),\\
v&=\sigma_y^2-\frac{\sigma_{xy}^2}{\sigma_x^2},\\
Y\mid X=x&\sim N\bigl(m(x),v\bigr).
\end{aligned}
$$

である。平均は $x$ の一次式となる。分散は $x$ によらず $v=\sigma_y^2(1-\rho^2)$ であり、$|\rho|$ が大きいほど $X$ を知ったあとのばらつきが小さくなる。

<figure>
  <img src="/images/bivariate-normal-conditional-shapes.png" alt="平均0、分散1、相関0.8の二変量正規分布。Yの周辺密度に比べ、Xをマイナス1または1に固定した条件付き密度は狭く、中心はそれぞれマイナス0.8と0.8に移る。" width="900" height="500" loading="lazy" />
  <figcaption>各成分の平均が0、分散が1、相関が0.8の場合。条件付き分散は0.36で共通し、条件付き平均は X の値で動く。</figcaption>
</figure>

### 標準化と平方完成

$W=(X-\mu_x)/\sigma_x$、$Z=(Y-\mu_y)/\sigma_y$ とする。同時密度と $W$ の周辺密度は、

$$
\begin{aligned}
f_{W,Z}(w,z)&=\frac{1}{2\pi\sqrt{1-\rho^2}}
\exp\!\left(-\frac{w^2-2\rho wz+z^2}{2(1-\rho^2)}\right),\\
f_W(w)&=\frac{1}{\sqrt{2\pi}}e^{-w^2/2}.
\end{aligned}
$$

$f_{Z\mid W}(z\mid w)=f_{W,Z}(w,z)/f_W(w)$ として、指数部を通分する。

$$
\begin{aligned}
&-\frac{w^2-2\rho wz+z^2}{2(1-\rho^2)}+\frac{w^2}{2}\\
&=-\frac{z^2-2\rho wz+\rho^2w^2}{2(1-\rho^2)}
=-\frac{(z-\rho w)^2}{2(1-\rho^2)}.
\end{aligned}
$$

正規化定数は $1/\sqrt{2\pi(1-\rho^2)}$ である。したがって $Z\mid W=w$ の平均は $\rho w$、分散は $1-\rho^2$ である。尺度を元に戻すと $m(x)$ と $v$ が得られる。

## 区間で条件づけるときの全期待値・全分散

$A$ を $X$ だけで決まる確率正の事象とする。$X$ の値を固定したときの平均 $m(X)$ と分散 $v$ を使うと、

$$
\begin{aligned}
E[Y\mid A]&=E[m(X)\mid A],\\
\operatorname{Var}(Y\mid A)&=v+\operatorname{Var}(m(X)\mid A).
\end{aligned}
$$

たとえば $A=\{X>\mu_x\}$ のとき、$W$ は正の半分に切断される。標準正規密度を $\phi$ とすると、$\phi'(w)=-w\phi(w)$ より $E[W\mid W>0]=2\phi(0)=\sqrt{2/\pi}$ である。$w^2\phi(w)$ は偶関数なので $E[W^2\mid W>0]=1$ となる。

$X=\mu_x+\sigma_x W$ に戻すと、$E[X\mid A]=\mu_x+\sigma_x\sqrt{2/\pi}$、$\operatorname{Var}(X\mid A)=\sigma_x^2(1-2/\pi)$ である。したがって、

$$
\begin{aligned}
E[Y\mid A]&=\mu_y+\frac{\sigma_{xy}}{\sigma_x}\sqrt{\frac2\pi},\\
\operatorname{Var}(Y\mid A)
&=v+\left(\frac{\sigma_{xy}}{\sigma_x^2}\right)^2
     \sigma_x^2\left(1-\frac2\pi\right)\\
&=\sigma_y^2-\frac2\pi\frac{\sigma_{xy}^2}{\sigma_x^2}.
\end{aligned}
$$

区間条件では、その範囲内で $X$ が変わるため、条件付き平均のばらつきも残る。 [二変量正規分布の演習](/exercises/bivariate-normal-truncation/)
