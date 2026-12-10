---
title: "Z検定とt検定の演習｜独立2標本・対応のある標本とt分布の導出"
description: "統計検定1級のオリジナル演習。母分散の既知・未知と標本の対応を見分け、2つの平均の検定や t 分布の確率密度を導く。ヒント・詳細解答付き。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-11'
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

まず平均差の分散を書きます。独立・等分散の正規標本では、標本平均とプール分散の独立性を使います。

:::

## 解答・詳細解説

:::solution

$z_{\alpha/2},t_{\alpha/2,\nu}$ を、それぞれ標準正規分布と自由度 $\nu$ の $t$ 分布の上側 $\alpha/2$ 点とする。

**(1) 分散既知の独立2標本**

帰無仮説のもとで平均差は平均0、分散 $\sigma_X^2/n_X+\sigma_Y^2/n_Y$ の正規分布である。
$$
Z=\frac{\bar X-\bar Y}{\sqrt{\sigma_X^2/n_X+\sigma_Y^2/n_Y}}\sim N(0,1).
$$
$|Z|>z_{\alpha/2}$ で棄却する。

**(2) 分散未知・等分散の独立2標本**

$$
S_p^2=\frac{(n_X-1)S_X^2+(n_Y-1)S_Y^2}{n_X+n_Y-2},\qquad
T=\frac{\bar X-\bar Y}{S_p\sqrt{1/n_X+1/n_Y}} .
$$
帰無仮説のもとで $T\sim t_\nu$、$\nu=n_X+n_Y-2$ である。$|T|>t_{\alpha/2,\nu}$ で棄却する。

**(3) 対応のある標本で分散・共分散が既知**

$D_i=X_i-Y_i$ の分散は $\sigma_D^2=\sigma_X^2+\sigma_Y^2-2\sigma_{XY}$ である。$\sigma_D^2>0$ のとき $Z=\bar D/\sqrt{\sigma_D^2/n}$ を標準正規分布と比べ、$|Z|>z_{\alpha/2}$ で棄却する。

**(4) プールした $t$ 検定の導出**

帰無仮説の下で、共通分散を $\sigma^2$ とすると、

$$
\begin{aligned}
Z&=\frac{\bar X-\bar Y}{\sigma\sqrt{1/n_X+1/n_Y}}\sim N(0,1),\\
W_X&=\frac{(n_X-1)S_X^2}{\sigma^2}\sim\chi^2_{n_X-1},
\qquad W_Y=\frac{(n_Y-1)S_Y^2}{\sigma^2}\sim\chi^2_{n_Y-1}.
\end{aligned}
$$

標本の独立性より $W=W_X+W_Y\sim\chi^2_\nu$（$\nu=n_X+n_Y-2$）であり、$W/\nu=S_p^2/\sigma^2$ である。正規標本では各群の標本平均と残差平方和が独立なので、$Z$ と $W$ も独立である。よって

$$
\frac{Z}{\sqrt{W/\nu}}
=\frac{\bar X-\bar Y}{S_p\sqrt{1/n_X+1/n_Y}}\sim t_\nu.
$$

**(5) $t$ 分布の密度**

自由度を $\nu$ とおく。$(Z,W)=(t\sqrt{u/\nu},u)$ のヤコビアンの絶対値は $\sqrt{u/\nu}$ である。独立な密度の積に掛けて $u>0$ で積分すると、
$$
\begin{aligned}
f_T(t)
 &=\frac{\int_0^\infty u^{(\nu+1)/2-1}
   e^{-(1+t^2/\nu)u/2}\,du}
 {\sqrt{2\pi\nu}\,2^{\nu/2}\Gamma(\nu/2)}\\
 &=\frac{\Gamma((\nu+1)/2)}
 {\sqrt{\nu\pi}\,\Gamma(\nu/2)}
 (1+t^2/\nu)^{-(\nu+1)/2}.
\end{aligned}
$$
ここで $\int_0^\infty u^{a-1}e^{-bu}\,du=b^{-a}\Gamma(a)$ に $a=(\nu+1)/2$、$b=(1+t^2/\nu)/2$ を代入した。

:::

:::supplement

対応の有無、分散が既知か、共通分散を仮定できるかを先に確認する。独立2標本の等分散 $t$ 検定と、対応のある標本の検定では、分散の作り方が異なる。

:::
