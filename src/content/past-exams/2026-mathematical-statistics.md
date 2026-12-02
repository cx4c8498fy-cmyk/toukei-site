---
title: "統計検定1級 2026年 統計数理の過去問解説｜全5問の解答と途中式"
description: "2026年の統計検定1級「統計数理」全5問を独自解説。位置母数をもつ指数分布、重回帰、ポアソン分布の推定、幾何分布のベイズ推定、多変量正規分布のKL情報量を扱います。"
publishedDate: '2026-12-02'
year: 2026
subject: 統計数理
level: advanced
tags: ["統計検定1級", "最尤推定", "重回帰", "ポアソン分布", "ベイズ推定", "KL情報量"]
related:
  - { section: theory, id: order-statistics }
  - { section: theory, id: multiple-linear-regression }
  - { section: theory, id: poisson-process }
  - { section: theory, id: aic-kl-linear-estimation }
  - { section: past-exams, id: 2025-mathematical-statistics }
---

> 問題文は公式の問題冊子、または公開後に[統計検定の2026年実施試験ページ](https://www.toukei-kentei.jp/info/past/pbt2026)の「問題」欄で参照してください。この記事は「統計数理」全5問の独自解説です。公式の略解は同じページの「正解（略解）」欄にあります。

## 問1　位置母数をもつ指数分布と最尤推定

### （1）〜（3）標本最小値の分布と一致性

位置母数 $\theta$ を引くと $X_i-\theta$ は率 $\lambda$ の指数分布です。密度を $\theta$ から $x$ まで積分すると $F_X(x)=1-e^{-\lambda(x-\theta)}$（$x\ge\theta$）となり、$x<\theta$ では $F_X(x)=0$ です。

$Y_n=\min_iX_i$ とおきます。$Y_n$ が $\theta+t$ を超えるには、全標本が $\theta+t$ を超える必要があります。独立性から、$t\ge0$ で

$$
P(Y_n>\theta+t)
=\prod_{i=1}^n P(X_i>\theta+t)=e^{-n\lambda t}.
$$

つまり $Y_n-\theta\sim\operatorname{Exp}(n\lambda)$ です。$Y_n\ge\theta$ が確率1で成り立つため、任意の $\varepsilon>0$ に対し $P(|Y_n-\theta|>\varepsilon)=e^{-n\lambda\varepsilon}\to0$。したがって $Y_n\xrightarrow{p}\theta$ です。

### （4）拡大率と極限分布

$Z_n=\gamma_n(Y_n-\theta)$ の生存関数は $z\ge0$ で

$$
P(Z_n>z)=\exp\!\left(-\frac{n}{\gamma_n}\lambda z\right)
$$

です。$\frac{n}{\gamma_n}\to c$、$0<c<\infty$ なら、各 $z\ge0$ で右辺は $e^{-c\lambda z}$ に収束し、$Z_n\xrightarrow{d}\operatorname{Exp}(c\lambda)$ となります。$\gamma_n=n$ なら、すべての $n$ で同じ率 $\lambda$ の指数分布が得られます。

必要性も生存関数から示せます。連続な極限分布が得られるなら、その分布関数 $G$ に対して $0<G(z_0)<1$ となる $z_0>0$ が取れます。$P(Z_n>z_0)\to1-G(z_0)$ の両辺の対数を取ると、$n/\gamma_n$ が正の有限値に収束すると分かります。$n/\gamma_n\to\infty$ なら $Z_n$ は0に集中し、$n/\gamma_n\to0$ なら任意の有限な $z$ を超える確率が1に近づきます。

### （5）〜（6-1）支持の端点で尤度を最大化する

位置母数は標本最小値以下である必要があります。この範囲で対数尤度を書くと

$$
\ell(\theta,\lambda)=n\log\lambda-\lambda\sum_{i=1}^n X_i+n\lambda\theta.
$$

$\lambda>0$ を固定すれば $\theta$ に関して単調増加するので、端点 $Y_n$ が $\widehat\theta_n$ です。$\theta=Y_n$ を代入し、$\lambda$ で微分すると $n/\lambda-\sum_i(X_i-Y_n)$。これを0とおきます。二階微分が $-n/\lambda^2<0$ なので、$n\ge2$ では確率1で

$$
\widehat\lambda_n=\frac{1}{\bar X_n-Y_n}
$$

を得ます。$n=1$ では $\theta=Y_n$ のとき尤度を $\lambda$ によって上限なく大きくできるため、以下は $n\ge2$ とします。大数の法則により $\bar X_n\xrightarrow{p}\theta+1/\lambda$、最小値は $Y_n\xrightarrow{p}\theta$ です。その差は正の定数 $1/\lambda$ に確率収束するため、逆数を取る連続写像により $\widehat\lambda_n\xrightarrow{p}\lambda$ となります。

### （6-2）〜（6-4）中心極限定理とデルタ法

$\sqrt n(Y_n-\theta)$ が $\varepsilon>0$ を超える確率は $e^{-\lambda\varepsilon\sqrt n}\to0$ です。したがって $\sqrt n(Y_n-\theta)\xrightarrow{p}0$。一方で、$\operatorname{Var}(X_i)=1/\lambda^2$ なので、標本平均の中心極限定理とスラツキーの定理から

$$
\begin{aligned}
\sqrt n\left(\bar X_n-Y_n-\frac1\lambda\right)
&=\sqrt n\left(\bar X_n-\theta-\frac1\lambda\right)
 -\sqrt n(Y_n-\theta)\\
&\xrightarrow{d}N(0,1/\lambda^2).
\end{aligned}
$$

$g(u)=1/u$ の $u=1/\lambda$ における微分は $-\lambda^2$ です。デルタ法で極限分散に $(-\lambda^2)^2$ を掛け、$\sqrt n(\widehat\lambda_n-\lambda)\xrightarrow{d}N(0,\lambda^2)$ を得ます。最小値の誤差は $1/n$ の尺度、標本平均の誤差は $1/\sqrt n$ の尺度で考えると、どちらが極限分布に残るかを判断できます。

## 問2　重回帰で説明変数を省いたときの推定と予測

### （1）〜（2）単回帰の傾きに生じるバイアス

$u_i=x_{i1}-\bar x_1$、$v_i=x_{i2}-\bar x_2$ とおき、$a_{11}=\sum_i u_i^2$、$a_{12}=\sum_i u_iv_i$、$a_{22}=\sum_i v_i^2$ とします。2変数を含む真のモデルを中心化すると、応答の偏差は

$$
Y_i-\bar Y=\beta_1u_i+\beta_2v_i+\varepsilon_i-\bar\varepsilon
$$

です。この式を第1変数だけで回帰したときの傾きに代入し、$\sum_i u_i=0$ を使うと

$$
\begin{aligned}
\widetilde\beta_1
 &=\frac{\sum_i u_i(Y_i-\bar Y)}{a_{11}}\\
 &=\beta_1+\frac{a_{12}}{a_{11}}\beta_2
          +\frac{1}{a_{11}}\sum_i u_i\varepsilon_i.
\end{aligned}
$$

誤差項の平均は0です。（1）の $\beta_2=0$ では $E[\widetilde\beta_1]=\beta_1$。（2）では一般に $E[\widetilde\beta_1]=\beta_1+(a_{12}/a_{11})\beta_2$ です。省いた変数の影響は、2つの説明変数が標本内で連動する分だけ、第1変数の傾きに現れます。

### （3）〜（4）平均二乗誤差の比較

誤差が独立で共通の分散 $\sigma^2$ をもつため、$\sum_i u_i\varepsilon_i$ の分散は $\sigma^2a_{11}$ です。ゆえに単回帰の傾きの平均二乗誤差は

$$
\operatorname{MSE}(\widetilde\beta_1)
=\frac{\sigma^2}{a_{11}}
 +\frac{a_{12}^2}{a_{11}^2}\beta_2^2.
$$

ここで $D=a_{11}a_{22}-a_{12}^2>0$ とします。重回帰の中心化した正規方程式を解くと、重回帰の傾きの誤差は

$$
\widehat\beta_1-\beta_1
=\frac{a_{22}\sum_i u_i\varepsilon_i-a_{12}\sum_i v_i\varepsilon_i}{D}.
$$

平均は0で、分散は $\sigma^2a_{22}/D$ です。ここで $\sum_i u_i\varepsilon_i$ と $\sum_i v_i\varepsilon_i$ の共分散が $\sigma^2a_{12}$ になることを使います。2つのMSEの差は

$$
\operatorname{MSE}(\widehat\beta_1)
-\operatorname{MSE}(\widetilde\beta_1)
=\frac{a_{12}^2}{a_{11}^2}
  \left(\frac{\sigma^2a_{11}}D-\beta_2^2\right).
$$

$a_{12}\ne0$ の下で単回帰のMSEが小さくなる範囲は $\left|\beta_2\right|<\sqrt{\sigma^2a_{11}/D}$ です。$\beta_0,\beta_1$ は任意です。第2変数の効果が小さければ、それを省いて分散が下がる利点がバイアスの二乗を上回ります。なお $a_{12}=0$ なら、上の差は0になります。

### （5）傾きにバイアスがあっても予測が不偏になる点

新しい点での単回帰による予測値は $\widehat Y^*=\bar Y+\widetilde\beta_1(x_1^*-\bar x_1)$ です。$E[\bar Y]=\beta_0+\beta_1\bar x_1+\beta_2\bar x_2$ と（2）の期待値を入れ、真の応答の期待値を引くと

$$
E[\widehat Y^*-Y^*]
=\beta_2\left\{\frac{a_{12}}{a_{11}}(x_1^*-\bar x_1)
                 -(x_2^*-\bar x_2)\right\}.
$$

どの $\beta_2$ に対してもこれが0になる条件は

$$
x_2^*=\bar x_2+\frac{a_{12}}{a_{11}}(x_1^*-\bar x_1).
$$

右辺は、標本の第2説明変数を第1説明変数で回帰した直線です。この直線上では、第2変数の影響が切片と傾きに吸収され、平均の予測にずれが出ません。

## 問3　ポアソン分布の最尤推定とゼロ確率

### （1）〜（2）最尤推定量と有限標本分布

$S_n=\sum_iX_i$ とおくと、$\lambda$ に依存する対数尤度は $-n\lambda+S_n\log\lambda$ です。$S_n>0$ のとき、微分 $-n+S_n/\lambda$ を0とおいて $\widehat\lambda_n=S_n/n=\bar X_n$ を得ます。$S_n=0$ なら、尤度は $\lambda\downarrow0$ で最大に近づきます。$\lambda=0$ を含める扱いでは、同じ式で $\widehat\lambda_n=0$ です。

独立なポアソン変数の和には加法性があるため、$S_n\sim\operatorname{Poisson}(n\lambda)$ です。したがって $\widehat\lambda_n$ の取りうる値は $0,1/n,2/n,\ldots$ で、

$$
P\!\left(\widehat\lambda_n=\frac{k}{n}\right)
=e^{-n\lambda}\frac{(n\lambda)^k}{k!},\qquad k=0,1,2,\ldots
$$

となります。

### （3）〜（4）中心極限定理とゼロ確率への変換

平均と分散がともに $\lambda$ なので、中心極限定理から $\sqrt n(\widehat\lambda_n-\lambda)\xrightarrow{d}N(0,\lambda)$ です。ここで $\theta=P(X_i=0)=e^{-\lambda}$、$T_n=e^{-\widehat\lambda_n}$ とおきます。$g(\lambda)=e^{-\lambda}$ の微分は $-e^{-\lambda}$ なので、デルタ法から

$$
\sqrt n(T_n-\theta)\xrightarrow{d}N(0,\lambda e^{-2\lambda})
$$

を得ます。

### （5-1）代入推定量の一致性・上方バイアス・漸近有効性

大数の法則と指数関数の連続性から $T_n\xrightarrow{p}\theta$ です。有限標本の期待値は、$S_n$ の積率母関数を $-1/n$ で評価すると

$$
E[T_n]=E[e^{-S_n/n}]=\exp\!\{n\lambda(e^{-1/n}-1)\}.
$$

$e^{-1/n}>1-1/n$ なので、$\lambda>0$ のときこの値は $e^{-\lambda}$ より大きくなります。一致性があっても、有限標本では上方バイアスが残ります。

1標本のスコアは $-1+X_i/\lambda$、その分散は $1/\lambda$ なので、$n$ 標本のフィッシャー情報量は $n/\lambda$ です。$\theta=e^{-\lambda}$ の不偏推定量に対するクラメール・ラオ下限は $(d\theta/d\lambda)^2/(n/\lambda)=\lambda e^{-2\lambda}/n$ です。$T_n$ の $\sqrt n$ スケールの極限分散はこの $1/n$ の係数に一致します。ポアソンモデルは $\lambda>0$ で正則であり、$T_n$ は漸近有効です。

### （5-2）〜（5-3）ゼロの割合を使う推定量との比較

ゼロの割合 $U_n=n^{-1}\sum_i\mathbf 1\{X_i=0\}$ を考えます。各指示変数は独立なベルヌーイ変数で、成功確率は $\theta$ です。そのため $E[U_n]=\theta$、$\operatorname{Var}(U_n)=\theta(1-\theta)/n$ であり、大数の法則から一致性も得られます。中心極限定理により $\sqrt n(U_n-\theta)\xrightarrow{d}N(0,\theta(1-\theta))$ です。

| 性質 | $T_n=e^{-\bar X_n}$ | $U_n$（ゼロの割合） |
| --- | --- | --- |
| 一致性 | あり | あり |
| 不偏性 | 上方バイアスあり | 不偏 |
| $\sqrt n$ スケールの極限分散 | $\lambda e^{-2\lambda}$ | $e^{-\lambda}(1-e^{-\lambda})$ |
| 漸近有効性 | あり | なし |

極限分散の差は $\theta(1-\theta)-\lambda e^{-2\lambda}=e^{-2\lambda}(e^\lambda-1-\lambda)>0$ です。比を取っても、$T_n$ の極限分散は $U_n$ の $\lambda/(e^\lambda-1)$ 倍で小さくなります。有限標本での平均二乗誤差を比べる場合は、$T_n$ のバイアスも含めて評価します。

## 問4　幾何分布の十分統計量・ベイズ推定・予測

### （1）〜（3）尤度から事後分布を求める

幾何分布の観測値は初成功までの失敗回数で、0から始まります。独立な標本の確率質量を掛けると、$S_n=\sum_iX_i$ を使って $\theta^n(1-\theta)^{S_n}$ と書けます。標本に依存する部分が $S_n$ に集約されるので、因子分解定理から $S_n$ は $\theta$ の十分統計量です。

等比級数の微分公式 $\sum_{x=0}^\infty xq^x=q/(1-q)^2$ に $q=1-\theta$ を入れると、

$$
E[X_1\mid\theta]
=\theta\frac{1-\theta}{\theta^2}=\frac{1-\theta}{\theta}.
$$

事前分布 $\operatorname{Beta}(\alpha,\beta)$ の密度は $\theta^{\alpha-1}(1-\theta)^{\beta-1}/B(\alpha,\beta)$。尤度を掛けると $\theta$ 側の指数に $n$、$1-\theta$ 側の指数に $S_n$ が加わります。したがって、事後分布は $\operatorname{Beta}(a,b)$、ただし $a=\alpha+n$、$b=\beta+S_n$ です。

### （4）〜（5）逆数の事後期待値と事後予測

$\theta^{-1}$ を事後密度に掛けて積分すると、$\theta$ 側の指数が1下がります。$a>1$ の下で、

$$
E[\theta^{-1}\mid X_1,\ldots,X_n]
=\frac{B(a-1,b)}{B(a,b)}
=\frac{a+b-1}{a-1}
=\frac{\alpha+\beta+n+S_n-1}{\alpha+n-1}.
$$

新しい観測の右裾は、$\theta$ を固定すると $P(X_{n+1}\ge y\mid\theta)=(1-\theta)^y$（$y=0,1,2,\ldots$）です。事後予測では、これを $\theta$ の事後分布で平均します。

$$
\begin{aligned}
P(X_{n+1}\ge y\mid X_1,\ldots,X_n)
 &=\frac1{B(a,b)}\int_0^1
   \theta^{a-1}(1-\theta)^{b+y-1}\,d\theta\\
 &=\frac{B(a,b+y)}{B(a,b)}.
\end{aligned}
$$

この計算では事後密度の $1-\theta$ の指数が $y$ だけ増えるため、ベータ関数の第2引数が変わります。

### （6-1）〜（6-4）事前予測と事後予測を数値で比べる

一様事前分布での事前予測確率は $\int_0^1(1-\theta)^y\,d\theta=1/(y+1)$ です。0が3回観測されると尤度は $\theta^3$ となり、事後分布は $\operatorname{Beta}(4,1)$、事後密度は $4\theta^3$ です。$A=\{X_1=X_2=X_3=0\}$ と書くと

$$
P(X_4\ge y\mid A)
=\frac{B(4,1+y)}{B(4,1)}
=\frac{24}{(y+1)(y+2)(y+3)(y+4)}.
$$

$y=3$ では事前が $1/4$、事後が $1/35$ です。早い成功が続いたため、成功確率 $\theta$ の大きい方に事後分布の重みが移り、失敗回数が3以上になる予測確率が下がります。事後の右裾確率は $y$ に関して単調減少し、$y=2$ では $1/15>0.05$、$y=3$ では $1/35<0.05$ です。したがって、右裾確率を0.05以下にする最小の非負整数は $y=3$ です。

## 問5　多変量正規分布のKL情報量と共分散行列の推定

### （1）〜（2）二次形式の期待値をトレースで表す

$X$ が平均0、共分散行列 $\Sigma$ の確率ベクトルなら $E[XX^\top]=\Sigma$ です。スカラーである $X^\top MX$ をトレースに入れ、積の順序を巡回させると

$$
E[X^\top MX]
=E[\operatorname{tr}(MXX^\top)]
=\operatorname{tr}(M\Sigma)
$$

となります。成分で確認する場合は、$E[X_iX_j]=\Sigma_{ij}$ を $\sum_{i,j}M_{ij}E[X_iX_j]$ に代入します。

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

### （3）固有値で非負性と等号条件を示す

$C=B^{-1/2}AB^{-1/2}$ は対称正定値で、$B^{-1}A$ と相似です。したがって、トレースと行列式を $C$ の固有値 $\lambda_1,\ldots,\lambda_p>0$ で書けます。

$$
D(A\Vert B)=\frac12\sum_{j=1}^p(\lambda_j-\log\lambda_j-1)\ge0.
$$

各項の関数 $h(t)=t-\log t-1$ は $h'(t)=1-1/t$ で、$t=1$ で最小値0を取ります。和が0になるのは全固有値が1のときです。$C$ は対称なので、そのとき $C=I_p$、すなわち $A=B$ です。

### （4）〜（5）対数尤度をKL情報量で最大化する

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

$d_n$ はデータが決まれば定数です。（3）の非負性から $\ell(\Sigma)\le d_n$ であり、等号が成り立つのは $\Sigma=S_n$ のときです。したがって $\widehat\Sigma_n=S_n$。平均が既知の0なので、ここでは標本平均を引かずに $X_iX_i^\top$ を平均します。

## 復習でつなげたい論点

- **問1と2025年の問2**は、どちらも端点を標本最小値で捉えます。独立性から生存確率を $n$ 乗する手順は共通です。指数分布では有限標本の段階で指数分布が得られ、2025年の問2では極限で指数分布が現れます。
- **問2と問3**は、推定量の評価を分けて考える練習になります。問2では有限標本のMSEを、問3では不偏性と漸近分散をそれぞれ比較します。
- **問4と問5**は、式を既知の形に整理すると計算が短くなります。問4ではベータ関数の引数の変化、問5ではトレースと行列式にまとめた後の項の打ち消しを追いましょう。
