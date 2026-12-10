---
title: 二変量正規分布の条件付き分布と期待値・分散
description: 統計検定1級対策。二変量正規分布の条件付き正規分布を平方完成で導き、切断正規分布と全分散の公式で条件付きモーメントを求める方法を解説する。
publishedDate: '2026-11-30'
updatedDate: '2026-12-11'
topic: probability
tags: [二変量正規分布, 条件付き分布, 切断正規分布, 全分散の公式]
featured: true
---

## 二変量正規分布の条件付き分布

$X,Y$ の平均を $\mu_x,\mu_y$、分散を $\sigma_x^2,\sigma_y^2$、共分散を $\sigma_{xy}$ とする。分散は正で、相関係数 $\rho=\sigma_{xy}/(\sigma_x\sigma_y)$ は $\lvert\rho\rvert<1$ とする。二変量正規分布では、$X=x$ を与えたときの $Y$ も正規分布である。

$$
\begin{aligned}
m(x)&=\mu_y+\frac{\sigma_{xy}}{\sigma_x^2}(x-\mu_x),\\
v&=\sigma_y^2-\frac{\sigma_{xy}^2}{\sigma_x^2},\\
Y\mid X=x&\sim N\bigl(m(x),v\bigr).
\end{aligned}
$$

### 標準化と平方完成

$W=(X-\mu_x)/\sigma_x$、$Z=(Y-\mu_y)/\sigma_y$ とする。$f_{Z\mid W}(z\mid w)=f_{W,Z}(w,z)/f_W(w)$ に標準化後の密度を代入する。指数部は次のように整理できる。

$$
-\frac{w^2-2\rho wz+z^2}{2(1-\rho^2)}+\frac{w^2}{2}
=-\frac{(z-\rho w)^2}{2(1-\rho^2)}.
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

この2つの積分から $X$ の条件付き平均・分散を得たら、それを全期待値・全分散に代入して $Y$ の条件付き平均・分散を求められる。
