---
title: "AICとKLダイバージェンスの演習｜線形回帰のモデル選択とBLUE"
description: "統計検定1級のオリジナル演習。分散既知の線形回帰で、ラグランジュの未定乗数法によるBLUE、KLダイバージェンスとAICの比較を解説する。ヒント・詳細解答付き。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-11'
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

:::solution

**(1) 最小二乗推定**

$\sum_i x_i=0$ なので、切片は $\hat a=\bar Y$、傾きは $\hat b=\sum_i x_iY_i/S_x$ である。

**(2) 最良線形不偏推定量**

$E(T)=\alpha\sum_iw_i+\beta\sum_iw_ix_i$ から、$\sum_iw_i=0,\,\sum_iw_ix_i=1$ が必要である。分散 $\sigma^2\sum_iw_i^2$ をこの制約下で最小化する。ラグランジュの未定乗数を使うと、停留条件の形は $w_i=u+v x_i$ である。$\sum_i x_i=0$ を代入すると $u=0$、$vS_x=1$ なので、$w_i=x_i/S_x$ である。目的関数は厳密凸なので、これは最小値を与える。

**(3) KLダイバージェンスの和**

平均差を $d_i=(\alpha-a)+(\beta-b)x_i$ とすると、正規密度の対数比を真の分布で平均して $\mathrm{KL}(f_i\Vert q_i)=d_i^2/(2\sigma^2)$ である。平方を展開して交差項を消すと、
$$
D=\frac{n(\alpha-a)^2+S_x(\beta-b)^2}{2\sigma^2}
$$
である。

**(4) モデル選択**

切片の推定値は両モデルで $\bar Y$ である。$M_0$ の残差は $Y_i-\bar Y$、$M_1$ の残差は $Y_i-\bar Y-\hat b x_i$ なので、残差平方和の差は

$$
\begin{aligned}
RSS_0-RSS_1
&=2\hat b\sum_i x_i(Y_i-\bar Y)-\hat b^2S_x\\
&=\hat b^2 S_x .
\end{aligned}
$$

最後の変形では $\sum_i x_i=0$ と（1）の $\hat b S_x=\sum_i x_iY_i$ を使った。分散は既知で、その差を $\sigma^2$ で割った値が $-2$ 倍対数尤度の減少に当たる。$M_1$ の自由パラメータは1個多く罰則が2増えるため、
$$
\mathrm{AIC}_1-\mathrm{AIC}_0=2-\hat b^2S_x/\sigma^2.
$$
$\hat b^2S_x/\sigma^2>2$ なら $M_1$ を選ぶ。

:::

:::supplement

中心化により、切片と傾きの計算でも KL の展開でも交差項が消える。AIC の比較は、小さい方を選ぶように差の符号を確認する。

:::
