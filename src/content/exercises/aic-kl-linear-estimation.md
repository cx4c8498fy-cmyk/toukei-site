---
title: "AICとKLダイバージェンスの演習｜線形回帰のモデル選択とBLUE"
description: "統計検定1級のオリジナル演習。分散既知の線形回帰で、ラグランジュの未定乗数法によるBLUE、KLダイバージェンスとAICの比較を解説する。ヒント・詳細解答付き。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-13'
topic: regression
tags: ["AIC", "KLダイバージェンス", "最良線形不偏推定量", "ラグランジュの未定乗数法", "単回帰"]
level: advanced
related:
  - section: theory
    id: aic-kl-linear-estimation
---

## 問題文

ある測定値 $Y_i$ と、既知の説明変数 $x_i$ の関係を調べたい。観測値は、

$$
Y_i=\alpha+\beta x_i+\varepsilon_i,\quad \varepsilon_i\overset{\mathrm{iid}}{\sim}N(0,\sigma^2)\quad(i=1,\ldots,n)
$$

に従うとする。ただし、$\sigma^2$ は既知とする。また、計算を簡単にするため、

$\sum_{i=1}^n x_i=0,\quad S_x=\sum_{i=1}^n x_i^2>0$を仮定する。

ここで2つのモデルを考える。

$$
M_0:Y_i=a+\varepsilon_i
$$

$$
M_1:Y_i=a+bx_i+\varepsilon_i
$$

**(1)** モデル $M_1$ の最小二乗推定量 $\hat a,\hat b$ を求めよ

**(2)** $\beta$ の線形推定量 $T=\sum_{i=1}^n w_iY_i$ を考える（重み $w_i$ は観測値に依存しない定数）。$T$ が $\beta$ のBLUE（最良線形不偏推定量）となるような重み $w_i$ を求めよ。

**(3)** 真の分布 $N(\alpha+\beta x_i,\sigma^2)$ の密度を $f_i$、モデルで用いる分布 $N(a+bx_i,\sigma^2)$ の密度を $q_i$ とする。

観測値 $i$ のKLダイバージェンスを足し合わせた値、$D=\sum_{i=1}^n\mathrm{KL}(f_i\Vert q_i)$を計算せよ。

**(4)** AICを用いて、$M_0$ より $M_1$ を選ぶ条件を、$\hat b,S_x,\sigma^2$ で表せ。

## ヒント

:::hint

説明変数の合計が0なので交差項が消えます。AIC の当てはまりの改善を、パラメータを1つ増やす罰則と比べます。

:::

## 解答・詳細解説

::::solution

**(1) 最小二乗推定**

$M_1$ の残差平方和を

$$
S(a,b)=\sum_{i=1}^n(Y_i-a-bx_i)^2
$$

とする。$a,b$ についてそれぞれ偏微分すると、

$$
\begin{aligned}
\frac{\partial S}{\partial a}
&=-2\sum_{i=1}^n(Y_i-a-bx_i),\\
\frac{\partial S}{\partial b}
&=-2\sum_{i=1}^nx_i(Y_i-a-bx_i)
\end{aligned}
$$

となる。両方を $0$ とおき、正規方程式を得る。

$$
\begin{cases}
\displaystyle \sum_{i=1}^nY_i-na-b\sum_{i=1}^nx_i=0,\\[4pt]
\displaystyle \sum_{i=1}^nx_iY_i-a\sum_{i=1}^nx_i-b\sum_{i=1}^nx_i^2=0.
\end{cases}
$$

$\sum_i x_i=0$、$\sum_i x_i^2=S_x$ なので、

$$
\begin{cases}
\displaystyle n a=\sum_{i=1}^nY_i,\\[4pt]
\displaystyle S_x b=\sum_{i=1}^nx_iY_i .
\end{cases}
$$

$S(a,b)$ の二階微分から作るヘッセ行列は $2\operatorname{diag}(n,S_x)$ であり、$n>0$、$S_x>0$ より正定値である。したがって、この方程式の解が残差平方和を最小にし、

$$
\boxed{\hat a=\bar Y,\qquad \hat b=\frac{\sum_{i=1}^nx_iY_i}{S_x}}
$$

である。

**(2) 最良線形不偏推定量**

$T=\sum_{i=1}^n w_iY_i$ の期待値は、

$$
\begin{aligned}
E[T]
&=\sum_{i=1}^nw_iE[Y_i]\\
&=\sum_{i=1}^nw_i(\alpha+\beta x_i)\\
&=\alpha\sum_{i=1}^nw_i+\beta\sum_{i=1}^nw_ix_i .
\end{aligned}
$$

すべての $\alpha,\beta$ に対して $E[T]=\beta$ が成り立つ条件は、

$$
\sum_{i=1}^n w_i=0,\qquad \sum_{i=1}^n w_ix_i=1
$$

である。一方、$Y_i$ は互いに独立で $V[Y_i]=\sigma^2$ なので、

$$
V[T]=\sum_{i=1}^nw_i^2 V[Y_i]=\sigma^2\sum_{i=1}^nw_i^2 .
$$

したがって、二つの制約を満たす重みのうち $\sum_i w_i^2$ を最小にするものを求める。ラグランジュ関数を

$$
\mathcal L(w,\lambda,\eta)
=\sum_iw_i^2-\lambda\sum_iw_i
-\eta\left(\sum_iw_ix_i-1\right)
$$

とおく。各 $w_i$ についての停留条件は、

$$
\frac{\partial\mathcal L}{\partial w_i}
=2w_i-\lambda-\eta x_i=0
\quad\Longleftrightarrow\quad
w_i=\frac{\lambda+\eta x_i}{2}
$$

である。これを順に制約式へ代入する。第1の制約から、

$$
0=\sum_iw_i=\frac{n\lambda}{2}+\frac{\eta}{2}\sum_ix_i
=\frac{n\lambda}{2}
$$

なので $\lambda=0$ である。第2の制約から、

$$
1=\sum_iw_ix_i
=\frac{\eta}{2}\sum_ix_i^2
=\frac{\eta S_x}{2}
$$

なので $\eta=2/S_x$ である。したがって、$w_i=x_i/S_x$ を得る。目的関数 $\sum_i w_i^2$ は厳密に凸で、制約は線形であるから、この停留解が一意に分散を最小にする。よって $\beta$ の BLUE は、

$$
\boxed{T=\sum_{i=1}^n\frac{x_i}{S_x}Y_i
        =\frac{\sum_{i=1}^n x_iY_i}{S_x}} .
$$

このときの分散は $V[T]=\sigma^2\sum_i x_i^2/S_x^2=\sigma^2/S_x$ である。

:::supplement

ここで得た BLUE は (1) の最小二乗推定量 $\hat b$ と一致する。固定したデザイン行列の列が線形独立で、誤差の平均が $0$、分散が共通で互いに無相関なら、ガウス＝マルコフの定理により、最小二乗推定量は最良線形不偏推定量となる。本問では $\sum_i x_i=0$ と $S_x>0$ により、切片と傾きに対応する列は線形独立である。 [コーシー・シュワルツの不等式を使う別解](/theory/aic-kl-linear-estimation/)

:::

**(3) KLダイバージェンスの和**

真の平均を $\mu_i=\alpha+\beta x_i$、候補モデルの平均を $\nu_i=a+bx_i$ とおく。密度はそれぞれ、

$$
\begin{aligned}
f_i(y)&=\frac{1}{\sqrt{2\pi\sigma^2}}
 \exp\!\left(-\frac{(y-\mu_i)^2}{2\sigma^2}\right),\\
q_i(y)&=\frac{1}{\sqrt{2\pi\sigma^2}}
 \exp\!\left(-\frac{(y-\nu_i)^2}{2\sigma^2}\right).
\end{aligned}
$$

対数密度の差では共通の項が消えるので、

$$
\begin{aligned}
\mathrm{KL}(f_i\Vert q_i)
&=E_{f_i}\!\left[\log\frac{f_i(Y_i)}{q_i(Y_i)}\right]\\
&=E_{f_i}[\log f_i(Y_i)]-E_{f_i}[\log q_i(Y_i)]\\
&=\frac{1}{2\sigma^2}
 E_{f_i}\!\left[(Y_i-\nu_i)^2-(Y_i-\mu_i)^2\right].
\end{aligned}
$$

真の分布では $E_{f_i}[Y_i-\mu_i]=0$、$E_{f_i}[(Y_i-\mu_i)^2]=\sigma^2$ である。$Y_i-\nu_i=(Y_i-\mu_i)+(\mu_i-\nu_i)$ と分けると、

$$
\begin{aligned}
E_{f_i}[(Y_i-\nu_i)^2]
&=E_{f_i}[(Y_i-\mu_i)^2]\\
&\quad+2(\mu_i-\nu_i)E_{f_i}[Y_i-\mu_i]+(\mu_i-\nu_i)^2\\
&=\sigma^2+(\mu_i-\nu_i)^2 .
\end{aligned}
$$

したがって、

$$
\mathrm{KL}(f_i\Vert q_i)
=\frac{(\mu_i-\nu_i)^2}{2\sigma^2}
=\frac{\{(\alpha-a)+(\beta-b)x_i\}^2}{2\sigma^2}.
$$

これを足し合わせ、$\sum_i x_i=0$ と $\sum_i x_i^2=S_x$ を用いる。

$$
\begin{aligned}
2\sigma^2 D
&=\sum_{i=1}^n\{(\alpha-a)+(\beta-b)x_i\}^2\\
&=n(\alpha-a)^2+2(\alpha-a)(\beta-b)\sum_{i=1}^nx_i\\
&\quad+(\beta-b)^2\sum_{i=1}^nx_i^2\\
&=n(\alpha-a)^2+S_x(\beta-b)^2 .
\end{aligned}
$$

よって、

$$
\boxed{D=\frac{n(\alpha-a)^2+S_x(\beta-b)^2}{2\sigma^2}} .
$$

:::supplement

説明変数を中心化したため、切片のずれと傾きのずれは別々の二乗項として $D$ に加わる。候補モデルの係数を真の係数に近づければ、対応する項が小さくなる。特に同じ傾きのずれでも、説明変数のばらつき $S_x$ が大きければ、KLダイバージェンスへの寄与は大きい。

:::

**(4) AICによるモデル選択**

既知分散 $\sigma^2$ のもとで、$M_1$ の尤度は独立性より、

$$
L(a,b)=(2\pi\sigma^2)^{-n/2}
 \exp\!\left\{-\frac{1}{2\sigma^2}\sum_{i=1}^n(Y_i-a-bx_i)^2\right\}
$$

である。$M_0$ ではこの式で $b=0$ とする。両モデルで対数尤度を最大にすることは、残差平方和を最小にすることと同じである。(1) の切片の正規方程式は $b$ に依存しないので、どちらのモデルでも切片の推定値は $\hat a=\bar Y$ である。

$M_0,M_1$ の最小残差平方和をそれぞれ $SSE_0,SSE_1$ とすると、モデル $M_j$ の最大対数尤度は

$$
\log L_{j,\max}=-\frac n2\log(2\pi\sigma^2)-\frac{SSE_j}{2\sigma^2}
\qquad(j=0,1)
$$

となる。$\mathrm{AIC}=-2\log L_{\max}+2k$ における $k$ は推定するパラメータ数である。分散は既知なので、$M_0$ は切片だけで $k=1$、$M_1$ は切片と傾きで $k=2$ である。よって、

$$
\begin{aligned}
\mathrm{AIC}_0&=n\log(2\pi\sigma^2)+\frac{SSE_0}{\sigma^2}+2,\\
\mathrm{AIC}_1&=n\log(2\pi\sigma^2)+\frac{SSE_1}{\sigma^2}+4 .
\end{aligned}
$$

$M_1$ の AIC が小さくなる条件は、

$$
\begin{aligned}
\mathrm{AIC}_1<\mathrm{AIC}_0
&\Longleftrightarrow \frac{SSE_1}{\sigma^2}+4
                       <\frac{SSE_0}{\sigma^2}+2\\
&\Longleftrightarrow \frac{SSE_0-SSE_1}{\sigma^2}>2 .
\end{aligned}
$$

残差平方和の差を展開すると、

$$
\begin{aligned}
SSE_0-SSE_1
&=\sum_i(Y_i-\hat a)^2-\sum_i(Y_i-\hat a-\hat b x_i)^2\\
&=2\hat b\sum_i x_i(Y_i-\hat a)-\hat b^2S_x\\
&=2\hat b\sum_i x_iY_i-\hat b^2S_x\\
&=2\hat b^2 S_x-\hat b^2 S_x=\hat b^2 S_x .
\end{aligned}
$$

ここでは $\sum_i x_i=0$ と、(1) の $\sum_i x_iY_i=\hat b S_x$ を用いた。したがって、

$$
\boxed{\frac{\hat b^2 S_x}{\sigma^2}>2}
$$

のとき、AIC によって $M_0$ より $M_1$ を選ぶ。比がちょうど $2$ のときは、両モデルの AIC は同じ値になる。

::::
