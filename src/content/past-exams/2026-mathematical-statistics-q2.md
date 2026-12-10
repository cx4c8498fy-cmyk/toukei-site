---
title: "統計検定1級 2026年 統計数理 問2の解説｜重回帰で説明変数を省いたときの推定と予測"
description: "単回帰の傾きのバイアス、重回帰との平均二乗誤差の比較、予測バイアスが0になる条件を解説する。"
publishedDate: '2026-12-02'
updatedDate: '2026-12-11'
year: 2026
subject: 統計数理
question: 2
level: advanced
topic: regression
tags: ["重回帰", "平均二乗誤差", "予測"]
related:
  - { section: theory, id: multiple-linear-regression }
---

> 問題文は公式の問題冊子、または[統計検定の2026年実施試験ページ](https://www.toukei-kentei.jp/info/past/pbt2026)の「問題」欄を参照。公式の略解は同じページの「正解（略解）」欄にある。

## （1）第2変数の効果がない場合の傾きの期待値

$u_i=x_{i1}-\bar x_1$、$v_i=x_{i2}-\bar x_2$ とおき、$a_{11}=\sum_i u_i^2$、$a_{12}=\sum_i u_iv_i$、$a_{22}=\sum_i v_i^2$ とする。2変数を含む真のモデルを中心化すると、応答の偏差は

$$
Y_i-\bar Y=\beta_1u_i+\beta_2v_i+\varepsilon_i-\bar\varepsilon
$$

である。この式を第1変数だけで回帰したときの傾きに代入し、$\sum_i u_i=0$ を使うと

$$
\begin{aligned}
\widetilde\beta_1
 &=\frac{\sum_i u_i(Y_i-\bar Y)}{a_{11}}\\
 &=\beta_1+\frac{a_{12}}{a_{11}}\beta_2
          +\frac{1}{a_{11}}\sum_i u_i\varepsilon_i.
\end{aligned}
$$

誤差項の平均は0である。$\beta_2=0$ を代入すると $E[\widetilde\beta_1]=\beta_1$ となる。

## （2）第2変数を省いたことによる傾きのバイアス

（1）で展開した式の期待値を取ると、一般に $E[\widetilde\beta_1]=\beta_1+(a_{12}/a_{11})\beta_2$ である。傾きのバイアスは $(a_{12}/a_{11})\beta_2$ である。省いた変数の影響は、2つの説明変数が標本内で連動する分だけ、第1変数の傾きに現れる。

## （3）単回帰の傾きの平均二乗誤差

誤差が独立で共通の分散 $\sigma^2$ をもつため、$\sum_i u_i\varepsilon_i$ の分散は $\sigma^2a_{11}$ である。ゆえに単回帰の傾きの平均二乗誤差は

$$
\operatorname{MSE}(\widetilde\beta_1)
=\frac{\sigma^2}{a_{11}}
 +\frac{a_{12}^2}{a_{11}^2}\beta_2^2.
$$

## （4）重回帰と単回帰の平均二乗誤差の比較

ここで $D=a_{11}a_{22}-a_{12}^2>0$ とする。重回帰の中心化した正規方程式を解くと、重回帰の傾きの誤差は

$$
\widehat\beta_1-\beta_1
=\frac{a_{22}\sum_i u_i\varepsilon_i-a_{12}\sum_i v_i\varepsilon_i}{D}.
$$

平均は0で、分散は $\sigma^2a_{22}/D$ である。ここで $\sum_i u_i\varepsilon_i$ と $\sum_i v_i\varepsilon_i$ の共分散が $\sigma^2a_{12}$ になることを使う。2つのMSEの差は

$$
\operatorname{MSE}(\widehat\beta_1)
-\operatorname{MSE}(\widetilde\beta_1)
=\frac{a_{12}^2}{a_{11}^2}
  \left(\frac{\sigma^2a_{11}}D-\beta_2^2\right).
$$

$a_{12}\ne0$ の下で単回帰のMSEが小さくなる範囲は $\left|\beta_2\right|<\sqrt{\sigma^2a_{11}/D}$ である。$\beta_0,\beta_1$ は任意である。$a_{12}=0$ ならMSEの差は0である。

:::supplement

$|\beta_2|$ が上の閾値を下回ると、説明変数を省くことで生じるバイアスの二乗よりも、分散の減少幅が大きい。

:::

## （5）予測バイアスが0になる条件

新しい点での単回帰による予測値は $\widehat Y^*=\bar Y+\widetilde\beta_1(x_1^*-\bar x_1)$ である。$E[\bar Y]=\beta_0+\beta_1\bar x_1+\beta_2\bar x_2$ と（2）の期待値を入れ、真の応答の期待値を引くと

$$
E[\widehat Y^*-Y^*]
=\beta_2\left\{\frac{a_{12}}{a_{11}}(x_1^*-\bar x_1)
                 -(x_2^*-\bar x_2)\right\}.
$$

どの $\beta_2$ に対してもこれが0になる条件は

$$
x_2^*=\bar x_2+\frac{a_{12}}{a_{11}}(x_1^*-\bar x_1).
$$

右辺は、標本の第2説明変数を第1説明変数で回帰した直線である。この直線上では、第2変数の影響が切片と傾きに吸収され、平均の予測にずれが出ない。

[「2026年 統計数理」の総評・難易度一覧へ戻る](/past-exams/2026-mathematical-statistics/)
