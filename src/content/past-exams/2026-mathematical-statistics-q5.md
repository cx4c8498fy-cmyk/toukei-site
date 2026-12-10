---
title: "統計検定1級 2026年 統計数理 問5の解説｜多変量正規分布のKL情報量と共分散行列の推定"
description: "二次形式の期待値とKL情報量をトレースで表し、非負性と共分散行列の最尤推定量を導きます。"
publishedDate: '2026-12-02'
updatedDate: '2026-12-10'
year: 2026
subject: 統計数理
question: 5
level: advanced
topic: multivariate
tags: ["多変量正規分布", "KL情報量", "共分散行列", "最尤推定"]
related:
  - { section: theory, id: aic-kl-linear-estimation }
  - { section: theory, id: bivariate-normal-conditional }
---

> 問題文は公式の問題冊子、または[統計検定の2026年実施試験ページ](https://www.toukei-kentei.jp/info/past/pbt2026)の「問題」欄で参照してください。公式の略解は同じページの「正解（略解）」欄にあります。

## （1）二次形式の期待値をトレースで表す

$X$ が平均0、共分散行列 $\Sigma$ の確率ベクトルなら $E[XX^\top]=\Sigma$ です。スカラーである $X^\top MX$ をトレースに入れ、積の順序を巡回させると

$$
E[X^\top MX]
=E[\operatorname{tr}(MXX^\top)]
=\operatorname{tr}(M\Sigma)
$$

となります。成分で確認する場合は、$E[X_iX_j]=\Sigma_{ij}$ を $\sum_{i,j}M_{ij}E[X_iX_j]$ に代入します。

## （2）多変量正規分布のKL情報量を求める

次に、$N_p(0,A)$ と $N_p(0,B)$ の密度の比 $\log(f_A(X)/f_B(X))$ を、$N_p(0,A)$ の下で平均して $D(A\Vert B)$ を求めます。対数密度比の二次形式の行列は $B^{-1}-A^{-1}$ なので、上の結果から

$$
\begin{aligned}
D(A\Vert B)
 &=\frac12\left\{\log|B|-\log|A|
        +\operatorname{tr}((B^{-1}-A^{-1})A)\right\}\\
 &=\frac12\left\{\operatorname{tr}(B^{-1}A)
              -\log|B^{-1}A|-p\right\}.
\end{aligned}
$$

第1引数の分布で期待値を取るため、トレースの右側に $A$ が現れます。

## （3）固有値から非負性と等号条件を示す

$C=B^{-1/2}AB^{-1/2}$ は対称正定値で、$B^{-1}A$ と相似です。したがって、トレースと行列式を $C$ の固有値 $\lambda_1,\ldots,\lambda_p>0$ で書けます。

$$
D(A\Vert B)=\frac12\sum_{j=1}^p(\lambda_j-\log\lambda_j-1)\ge0.
$$

各項の関数 $h(t)=t-\log t-1$ は $h'(t)=1-1/t$ で、$t=1$ で最小値0を取ります。和が0になるのは全固有値が1のときです。$C$ は対称なので、そのとき $C=I_p$、すなわち $A=B$ です。

## （4）対数尤度をKL情報量で書き換える

平均ベクトルが0と既知のモデルで、$S_n=n^{-1}\sum_iX_iX_i^\top$ とおきます。標本について二次形式を足し上げてトレースにまとめると、対数尤度は

$$
\ell(\Sigma)
=-\frac n2\left\{p\log(2\pi)+\log|\Sigma|
                 +\operatorname{tr}(\Sigma^{-1}S_n)\right\}
$$

です。$S_n$ が正定値の下で、（2）の式に $A=S_n,\ B=\Sigma$ を代入します。$nD(S_n\Vert\Sigma)$ を $\ell(\Sigma)$ に加えると、$\log|\Sigma|$ と $\operatorname{tr}(\Sigma^{-1}S_n)$ が打ち消し合い、

$$
\begin{aligned}
\ell(\Sigma)&=d_n-nD(S_n\Vert\Sigma),\\
d_n&=-\frac n2\left\{p\log(2\pi)+\log|S_n|+p\right\}.
\end{aligned}
$$

$d_n$ はデータが決まれば定数です。

## （5）共分散行列の最尤推定量

（3）の非負性から $\ell(\Sigma)\le d_n$ であり、等号が成り立つのは $\Sigma=S_n$ のときです。したがって $\widehat\Sigma_n=S_n$。平均が既知の0なので、ここでは標本平均を引かずに $X_iX_i^\top$ を平均します。

### 1次元に戻して式の向きを確かめる

$A=4$、$B=1$ を1次元の分散と見なすと、（2）の式は $D(4\Vert1)=(4-\log4-1)/2\approx0.807$ です。逆向きでは分散の比が $1/4$ になり、$D(1\Vert4)\approx0.318$。どちらも正で、値は方向によって異なります。（4）では $D(S_n\Vert\Sigma)$ の順に取ると、尤度に含まれる $\operatorname{tr}(\Sigma^{-1}S_n)$ が相殺されます。

[「2026年 統計数理」の総評・難易度一覧へ戻る](/past-exams/2026-mathematical-statistics/)
