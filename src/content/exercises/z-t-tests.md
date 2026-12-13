---
title: "Z検定とt検定の演習｜独立2標本・対応のある標本とt分布の導出"
description: "統計検定1級のオリジナル演習。母分散の既知・未知と標本の対応を見分け、2つの平均の検定や t 分布の確率密度を導く。ヒント・詳細解答付き。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-13'
topic: testing
tags: ["Z検定", "t検定", "プール分散", "対応のある標本", "カイ二乗分布"]
level: advanced
related:
  - section: theory
    id: z-t-tests
---

## 問題文

確率変数 $X$ と $Y$ は、二変量正規分布 $N_2(\mu_x,\mu_y,\sigma_x^2,\sigma_y^2,\sigma_{xy})$ に従う。

$X,Y$ の標本の大きさを $n_x,n_y$、標本平均を $\bar{X},\bar{Y}$、標本不偏分散を $S_x^2,S_y^2$ とする。ここで、母平均 $\mu_x,\mu_y$ は未知であり、帰無仮説 $H_0:\mu_x=\mu_y$ を考える。

**(1)** $\sigma_{xy}=0$ で、$X$ と $Y$ の分散を既知とする。帰無仮説 $H_0$ の検定を示せ。

**(2)** $\sigma_{xy}=0$ で、$X$ と $Y$ の分散を未知とする。$X$ と $Y$ についての等分散仮定の下で、帰無仮説 $H_0$ の検定を示せ。

**(3)** $n_x=n_y=n$ で、$(X_i,Y_i)$ を対応のある標本とする。

$X$ と $Y$ の分散および共分散が既知のとき、帰無仮説 $H_0$ の検定を示せ。

**(4)** $Z\sim N(0,1),\quad W\sim\chi^2(n)$ のとき、$Z$ と $W$ が独立ならば、$T=\frac{Z}{\sqrt{W/n}}$ は $t(n)$ に従う。

これを利用して、（２）の検定を導出せよ。ただし、標本平均と標本分散が独立であることは証明なしに用いてもよい。

**(5)** $t(n)$ の確率密度関数を求めよ。

## ヒント

:::hint

まず平均差の分散を書きます。対応のある標本は、各組で差を取ると整理できます。(4) では標本平均とプール分散の独立性を、(5) では独立な2変数の変数変換を使います。

:::

## 解答・詳細解説

::::solution

有意水準を $\alpha$ とする。$z_{\alpha/2}$ と $t_{\alpha/2,\nu}$ は、それぞれ標準正規分布と自由度 $\nu$ の $t$ 分布の上側確率が $\alpha/2$ となる点とする。

**(1) 分散既知の独立2標本**

$\sigma_{xy}=0$ の二変量正規分布では $X$ と $Y$ は独立である。独立な2標本から得た標本平均について、帰無仮説 $H_0:\mu_x=\mu_y$ の下で、

$$
\begin{aligned}
E[\bar X-\bar Y]&=\mu_x-\mu_y=0,\\
V[\bar X-\bar Y]&=V[\bar X]+V[\bar Y]\\
&=\frac{\sigma_x^2}{n_x}+\frac{\sigma_y^2}{n_y}.
\end{aligned}
$$

標本平均はそれぞれ正規分布に従い、独立な正規変数の差も正規分布に従うので、

$$
\bar X-\bar Y\sim N\!\left(0,\frac{\sigma_x^2}{n_x}
                             +\frac{\sigma_y^2}{n_y}\right).
$$

したがって、標準化した検定統計量は

$$
Z=\frac{\bar X-\bar Y}{\sqrt{\sigma_x^2/n_x+\sigma_y^2/n_y}}
\sim N(0,1).
$$

よって、有意水準 $\alpha$ の両側検定では $|Z|>z_{\alpha/2}$ のとき、$H_0$ を棄却する。

:::supplement

両側検定では、平均差が正に大きい場合と負に大きい場合の両方を棄却域に入れる。標準正規分布は $0$ を中心に対称なので、左右の裾に $\alpha/2$ ずつ割り当てると、帰無仮説の下で棄却する確率が $\alpha$ になる。

:::

**(2) 分散未知・等分散の独立2標本**

両群に共通する母分散を $\sigma^2$ とする。その推定に用いるプールされた不偏分散は、

$$
S_p^2=\frac{(n_x-1)S_x^2+(n_y-1)S_y^2}{n_x+n_y-2}
$$

である。$\bar X-\bar Y$ の標準誤差 $\sigma\sqrt{1/n_x+1/n_y}$ に含まれる $\sigma$ を $S_p=\sqrt{S_p^2}$ で推定し、

$$
T=\frac{\bar X-\bar Y}{S_p\sqrt{1/n_x+1/n_y}}
$$

とおく。(4) で示すように、帰無仮説 $H_0:\mu_x=\mu_y$ の下では $T\sim t_\nu$、$\nu=n_x+n_y-2$ である。よって、有意水準 $\alpha$ の両側検定では $|T|>t_{\alpha/2,\nu}$ のとき、$H_0$ を棄却する。

**(3) 対応のある標本で分散・共分散が既知**

各組で $D_i=X_i-Y_i$ とおく。差の標本平均は、

$$
\bar D=\frac1n\sum_{i=1}^n D_i
=\frac1n\sum_{i=1}^n X_i-\frac1n\sum_{i=1}^n Y_i
=\bar X-\bar Y
$$

である。帰無仮説 $H_0:\mu_x=\mu_y$ の下で、

$$
\begin{aligned}
E[\bar D]&=\mu_x-\mu_y=0,\\
V[D_i]&=V[X_i]+V[Y_i]-2\operatorname{Cov}(X_i,Y_i)\\
&=\sigma_x^2+\sigma_y^2-2\sigma_{xy}.
\end{aligned}
$$

組どうしは独立なので、$\sigma_D^2=\sigma_x^2+\sigma_y^2-2\sigma_{xy}$ とおくと、

$$
V[\bar D]=\frac1{n^2}\sum_{i=1}^n V[D_i]=\frac{\sigma_D^2}{n}.
$$

$D_i$ は二変量正規分布に従う $(X_i,Y_i)$ の線形結合なので正規分布に従う。その平均も正規分布に従うから、$\bar D\sim N(0,\sigma_D^2/n)$ である。$\sigma_D^2>0$ のもとで標準化すると、

$$
\begin{aligned}
Z&=\frac{\bar D}{\sqrt{\sigma_D^2/n}}\\
 &=\frac{\bar X-\bar Y}{\sqrt{(\sigma_x^2+\sigma_y^2-2\sigma_{xy})/n}}
 \sim N(0,1).
\end{aligned}
$$

よって、有意水準 $\alpha$ の両側検定では $|Z|>z_{\alpha/2}$ のとき、$H_0$ を棄却する。

:::supplement

同じ人について前後を測る場合、前の値が大きい人ほど後の値も大きい傾向があれば、組内の共分散 $\sigma_{xy}$ は正になる。差の分散には $-2\sigma_{xy}$ が入るため、対応を使うことでこの傾向を標準誤差に反映できる。

:::

**(4) プールした $t$ 検定の導出**

共通の母分散を $\sigma^2$ とする。(1) の分散式で $\sigma_x^2=\sigma_y^2=\sigma^2$ とおくと、帰無仮説 $H_0:\mu_x=\mu_y$ の下で、

$$
\bar X-\bar Y\sim N\!\left(0,\sigma^2\left(\frac1{n_x}+\frac1{n_y}\right)\right).
$$

よって、

$$
Z=\frac{\bar X-\bar Y}{\sigma\sqrt{1/n_x+1/n_y}}\sim N(0,1).
$$

一方、正規母集団から取った標本の不偏分散について、

$$
W_x=\frac{(n_x-1)S_x^2}{\sigma^2}\sim\chi^2_{n_x-1},
\qquad
W_y=\frac{(n_y-1)S_y^2}{\sigma^2}\sim\chi^2_{n_y-1}
$$

が成り立つ。両標本は独立なので $W_x$ と $W_y$ も独立である。カイ二乗分布の再生性から、

$$
W=W_x+W_y
=\frac{(n_x-1)S_x^2+(n_y-1)S_y^2}{\sigma^2}
\sim\chi^2_{\nu},
\qquad \nu=n_x+n_y-2 .
$$

各群で標本平均と不偏分散は独立であり、さらに群どうしも独立である。したがって、標本平均だけで決まる $Z$ と、不偏分散だけで決まる $W$ は独立である。$t$ 分布の定義より、$T=Z/\sqrt{W/\nu}\sim t_\nu$ である。

ここで、

$$
\sqrt{\frac{W}{\nu}}
=\frac1{\sigma}\sqrt{\frac{(n_x-1)S_x^2+(n_y-1)S_y^2}{\nu}}
=\frac{S_p}{\sigma}
$$

なので、$Z$ と $W$ の定義を代入すると、

$$
\begin{aligned}
T
&=\frac{\dfrac{\bar X-\bar Y}{\sigma\sqrt{1/n_x+1/n_y}}}
        {\dfrac{S_p}{\sigma}}\\
&=\frac{\bar X-\bar Y}{S_p\sqrt{1/n_x+1/n_y}} .
\end{aligned}
$$

これは (2) の検定統計量であり、$H_0$ の下で自由度 $n_x+n_y-2$ の $t$ 分布に従うことが示された。したがって、両側検定の棄却域は $|T|>t_{\alpha/2,n_x+n_y-2}$ である。

**(5) $t$ 分布の確率密度関数**

自由度を $\nu$ と書く。互いに独立な $Z\sim N(0,1)$ と $W\sim\chi^2_\nu$ に対して、$T=Z/\sqrt{W/\nu}$ は $t_\nu$ に従う。$U=W$ とおくと、変換と逆変換は

$$
\begin{cases}
T=Z/\sqrt{W/\nu},\\
U=W
\end{cases}
\quad\Longleftrightarrow\quad
\begin{cases}
Z=T\sqrt{U/\nu},\\
W=U
\end{cases}
$$

である。$u>0$ で逆変換のヤコビアンの絶対値は、

$$
\left|\frac{\partial(z,w)}{\partial(t,u)}\right|
=\begin{vmatrix}
\sqrt{u/\nu} & \dfrac{t}{2\sqrt{\nu u}}\\
0 & 1
\end{vmatrix}
=\sqrt{\frac u\nu}.
$$

$Z$ と $W$ の独立性より $f_{Z,W}(z,w)=f_Z(z)f_W(w)$ である。したがって、$(T,U)$ の同時密度は、

$$
f_{T,U}(t,u)
=f_Z\!\left(t\sqrt{u/\nu}\right)f_W(u)\sqrt{u/\nu}
\qquad(t\in\mathbb R,\ u>0)
$$

である。ここに

$$
\begin{aligned}
f_Z(z)&=\frac{1}{\sqrt{2\pi}}e^{-z^2/2}\qquad(z\in\mathbb R),\\
f_W(w)&=\frac{w^{\nu/2-1}e^{-w/2}}{2^{\nu/2}\Gamma(\nu/2)}
        \qquad(w>0)
\end{aligned}
$$

を代入すると、

$$
\begin{aligned}
f_{T,U}(t,u)
&=\frac{e^{-t^2u/(2\nu)}}{\sqrt{2\pi}}\,
  \frac{u^{\nu/2-1}e^{-u/2}}{2^{\nu/2}\Gamma(\nu/2)}
  \sqrt{\frac{u}{\nu}}\\
&=\frac{u^{(\nu+1)/2-1}\exp\!\left(-\dfrac{1+t^2/\nu}{2}u\right)}
        {\sqrt{2\pi\nu}\,2^{\nu/2}\Gamma(\nu/2)} .
\end{aligned}
$$

$u>0$ で積分して $T$ の周辺密度を求める。$a=(\nu+1)/2$、$b=(1+t^2/\nu)/2>0$ とおくと、ガンマ関数の定義と置換 $s=bu$ より、

$$
\int_0^\infty u^{a-1}e^{-bu}\,du
=b^{-a}\int_0^\infty s^{a-1}e^{-s}\,ds
=b^{-a}\Gamma(a).
$$

よって、

$$
\begin{aligned}
f_T(t)
&=\int_0^\infty f_{T,U}(t,u)\,du\\
&=\frac{\Gamma((\nu+1)/2)}{\sqrt{2\pi\nu}\,2^{\nu/2}\Gamma(\nu/2)}
  \left(\frac{2}{1+t^2/\nu}\right)^{(\nu+1)/2}\\
&=\boxed{\frac{\Gamma((\nu+1)/2)}{\sqrt{\nu\pi}\,\Gamma(\nu/2)}
  \left(1+\frac{t^2}{\nu}\right)^{-(\nu+1)/2}}
 \qquad(t\in\mathbb R).
\end{aligned}
$$

:::supplement

$U=W$ としたのは、比 $T$ を作る前の $W$ を残しておけば、$(T,U)$ から元の $(Z,W)$ を一意に復元できるからである。同時密度が求まったら、$U$ が取り得る範囲で積分し、$T$ だけの密度を取り出す。 [変数変換の理論解説](/theory/random-variable-transformation/)

:::

::::
