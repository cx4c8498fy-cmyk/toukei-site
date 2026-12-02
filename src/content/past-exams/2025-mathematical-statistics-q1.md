---
title: "統計検定1級 2025年 統計数理 問1の解説｜ヒストグラムの最尤推定とAIC"
description: "区分一定の密度の制約、ラグランジュの未定乗数法、AICの計算を小問ごとに解説します。"
publishedDate: '2026-12-02'
year: 2025
subject: 統計数理
question: 1
level: advanced
topic: estimation
tags: ["最尤推定", "AIC", "ラグランジュの未定乗数法"]
related:
  - { section: theory, id: aic-kl-linear-estimation }
---

> 問題文は[統計検定の公式過去問題ページ](https://www.toukei-kentei.jp/preparation/kakomon/)で参照してください。公式の略解も同じページから確認できます。

## （1）密度の高さに対する制約

各区間の幅が $1/m$ なので、高さ $\theta_j$ に対応する確率は $p_j=\theta_j/m$ です。確率が非負で、全区間の確率を足すと1になることから、

$$
\theta_j\ge 0,\qquad \sum_{j=1}^{m}\theta_j=m
$$

を得ます。

## （2）区間別度数で表す尤度

独立な観測値の密度を掛け、同じ区間の因子をまとめると、尤度は $L(\boldsymbol\theta)=\prod_{j=1}^m\theta_j^{N_j}$ です。区間別度数を多項分布として扱っても、固定した $m$ での推定には同じ結果が得られます。その場合は確率に $p_j=\theta_j/m$ を使います。

## （3）制約付きの最尤推定

$N_j>0$ の区間について、$\sum_j\theta_j=m$ の制約を対数尤度に組み込みます。

$$
\begin{aligned}
\mathcal L(\boldsymbol\theta,\eta)
  &=\sum_j N_j\log\theta_j-\eta\left(\sum_j\theta_j-m\right),\\
\frac{\partial\mathcal L}{\partial\theta_j}
  &=\frac{N_j}{\theta_j}-\eta.
\end{aligned}
$$

各微分を0とおくと $\theta_j=N_j/\eta$ となり、足し合わせて $n/\eta=m$ を得ます。対数尤度は正の度数をもつ区間の高さについて凹なので、この解が最大値を与えます。度数が0の区間に正の確率を割り当てると、度数が正の区間に使える確率の合計が減るため、その高さは0が最適です。したがって全区間で

$$
\widehat\theta_j=\frac{mN_j}{n}
$$

です。各区間の推定確率を観測割合 $N_j/n$ と置けば、そこから推定した高さも同じになります。

## （4）AICの導出と自由パラメータ数

高さは $m$ 個ありますが、和の制約が1本あるので、モデルの自由パラメータは $m-1$ 個です。ここでは各 $m$ を、元の観測値に対する密度モデルの尤度で比較します。

$$
\begin{aligned}
\ell(\widehat{\boldsymbol\theta})
  &=n\log m+\sum_jN_j\log N_j-n\log n,\\
\operatorname{AIC}(f_m)
  &=-2\ell(\widehat{\boldsymbol\theta})+2(m-1).
\end{aligned}
$$

## （5）観測データから選ばれる区間数

空の区間は $0\log0=0$ と扱います。公式問題の観測値を区間ごとに集計して代入すると、AICは $m=2$ で $2.00$、$m=3$ で約 $-0.87$、$m=4$ で約 $1.50$ です。最小となる $\boxed{m=3}$ を選びます。計算を復習するときは、空の区間があっても、AICのペナルティにはモデル全体の $m-1$ を使う点を確認しましょう。

[「2025年 統計数理」の総評・難易度一覧へ戻る](/past-exams/2025-mathematical-statistics/)
