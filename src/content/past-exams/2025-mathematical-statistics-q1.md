---
title: "統計検定1級 2025年 統計数理 問1の解説｜ヒストグラムの最尤推定とAIC"
description: "区分一定の密度の制約、ラグランジュの未定乗数法、AICの計算を小問ごとに解説する。"
publishedDate: '2026-12-02'
updatedDate: '2026-12-11'
year: 2025
subject: 統計数理
question: 1
level: advanced
topic: estimation
tags: ["最尤推定", "AIC", "ラグランジュの未定乗数法"]
related:
  - { section: theory, id: aic-kl-linear-estimation }
---

> 問題文は[統計検定の公式過去問題ページ](https://www.toukei-kentei.jp/preparation/kakomon/)を参照。公式の略解も同じページから確認できる。

## （1）密度の高さに対する制約

各区間の幅が $1/m$ なので、高さ $\theta_j$ に対応する確率は $p_j=\theta_j/m$ である。確率が非負で、全区間の確率を足すと1になることから、

$$
\theta_j\ge 0,\qquad \sum_{j=1}^{m}\theta_j=m
$$

を得る。

## （2）区間別度数で表す尤度

$I_j$ を第 $j$ 区間、$N_j=\sum_{i=1}^n\mathbf 1_{\{X_i\in I_j\}}$ をその度数とする。観測値の独立性から

$$
L(\boldsymbol\theta)=\prod_{i=1}^n f_{\boldsymbol\theta}(X_i)
=\prod_{i=1}^n\prod_{j=1}^m\theta_j^{\mathbf 1_{\{X_i\in I_j\}}}
=\prod_{j=1}^m\theta_j^{N_j}.
$$

:::alternative

固定した $m$ では、度数 $(N_1,\ldots,N_m)$ は区間確率 $p_j=\theta_j/m$ の多項分布に従う。観測した度数に対する尤度は

$$
L_{\mathrm{counts}}(\boldsymbol\theta)
=\frac{n!}{\prod_{j=1}^m N_j!}\prod_{j=1}^m
\left(\frac{\theta_j}{m}\right)^{N_j}
=\frac{n!}{m^n\prod_{j=1}^m N_j!}\prod_{j=1}^m\theta_j^{N_j}.
$$

前の係数は $\boldsymbol\theta$ に依存しないので、$L_{\mathrm{counts}}$ と $L$ は固定した $m$ で同じ最大化点を与える。

:::

## （3）制約付きの最尤推定

$N_j>0$ の区間について、$\sum_j\theta_j=m$ の制約を対数尤度に組み込む。

$$
\begin{aligned}
\mathcal L(\boldsymbol\theta,\eta)
  &=\sum_j N_j\log\theta_j-\eta\left(\sum_j\theta_j-m\right),\\
\frac{\partial\mathcal L}{\partial\theta_j}
  &=\frac{N_j}{\theta_j}-\eta.
\end{aligned}
$$

各微分を0とおくと $\theta_j=N_j/\eta$ となり、足し合わせて $n/\eta=m$ を得る。対数尤度は正の度数をもつ区間の高さについて凹なので、この解が最大値を与える。度数が0の区間に正の確率を割り当てると、度数が正の区間に使える確率の合計が減るため、その高さは0が最適である。したがって全区間で

$$
\widehat\theta_j=\frac{mN_j}{n}
$$

である。

## （4）AICの導出と自由パラメータ数

高さは $m$ 個あるが、和の制約が1本あるので、モデルの自由パラメータは $m-1$ 個である。ここでは各 $m$ を、元の観測値に対する密度モデルの尤度で比較する。

$$
\begin{aligned}
\ell(\widehat{\boldsymbol\theta})
  &=n\log m+\sum_jN_j\log N_j-n\log n,\\
\operatorname{AIC}(f_m)
  &=-2\ell(\widehat{\boldsymbol\theta})+2(m-1).
\end{aligned}
$$

## （5）観測データから選ばれる区間数

公式問題の観測値を区間ごとに集計し、$0\log0=0$ として（4）に代入する。

$$
\operatorname{AIC}(f_3)\simeq-0.87
<\operatorname{AIC}(f_4)\simeq1.50
<\operatorname{AIC}(f_2)=2.00.
$$

AICを最小とする区間数は $\boxed{m=3}$ である。

:::supplement

度数0の区間があっても、AICの罰則項にはモデル全体の自由パラメータ数 $m-1$ を用いる。

:::

[「2025年 統計数理」の総評・難易度一覧へ戻る](/past-exams/2025-mathematical-statistics/)
