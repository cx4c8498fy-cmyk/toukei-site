---
title: 回帰分析とモデル選択
description: 線形単回帰・重回帰の係数、ロジスティック回帰、AIC、KLダイバージェンスを復習する一問一答である。
order: 7
---

:::question[線形単回帰 $y=ax+b$ の最小二乗推定量を答えよ]

$x_i$ の平方和 $\sum_i(x_i-\bar x)^2$ が正なら、傾きと切片の推定値は

$$
\begin{aligned}
\hat a&=\frac{\sum_i(x_i-\bar x)(y_i-\bar y)}
               {\sum_i(x_i-\bar x)^2},\\
\hat b&=\bar y-\hat a\bar x.
\end{aligned}
$$

相関係数 $r$ と標準偏差 $s_x,s_y$ を使えるとき、傾きは $r\,s_y/s_x$ とも表せる。

:::

:::question[重回帰の最小二乗推定量が満たす正規方程式を答えよ]

デザイン行列を $X$ とすると、正規方程式は

$$
X^\top X\hat\beta=X^\top y.
$$

残差が $X$ の各列に直交することを表す。$X$ が列フルランクなら、

$$
\hat\beta=(X^\top X)^{-1}X^\top y.
$$

:::

:::question[ロジスティック回帰で線形予測子に等しくなる確率の変換を答えよ]

確率 $p$ を対数オッズに変換する。線形予測子を $\eta=\beta_0+\beta^\top x$ とすると、

$$
\log\frac{p}{1-p}=\eta,
\qquad
p=\frac{1}{1+e^{-\eta}}.
$$

他の変数を固定して第 $j$ 説明変数を1単位増やすと、オッズは $e^{\beta_j}$ 倍になる。

:::

:::question[AIC の定義と、AIC によるモデルの選び方を述べよ]

$$
\mathrm{AIC}=-2\log L(\hat\theta)+2k.
$$

$L(\hat\theta)$ は最大尤度、$k$ は自由パラメータ数である。同じデータに当てはめたモデルのうち、AIC が小さいモデルを選ぶ。

:::

:::question[KLダイバージェンスを密度関数の積分の形で表現せよ]

$$
D_{\mathrm{KL}}(p\Vert q)=\int p(x)\log\frac{p(x)}{q(x)}\,dx.
$$

離散分布では対応する和をとる。$p$ と $q$ を交換すると一般に値が変わる。

:::
