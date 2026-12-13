---
title: "線形重回帰の演習｜正規方程式・多重共線性・偏相関"
description: "統計検定1級のオリジナル演習。2変数の重回帰の係数、推定分散、重相関・偏相関とF検定を分散共分散行列から導く。ヒント・詳細解答付き。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-13'
topic: regression
tags: ["重回帰", "正規方程式", "多重共線性", "重相関係数", "偏相関", "F検定"]
level: advanced
related:
  - section: theory
    id: multiple-linear-regression
---

## 問題文

重回帰モデル$y_i=b_0+b_1x_{1i}+b_2x_{2i}+\varepsilon_i\quad(i=1,\ldots,n)$を考える。ここで $\varepsilon_i$ は互いに独立に$N(0,\sigma^2)$に従い、$x_1$ と $x_2$ は標本平均 $0$ に調整されている。

$y$ の平均を $\bar y$ とする。また、$x_1$、$x_2$、$y$ の標本分散共分散行列（分母は $n$）は以下で表される。

$$
\begin{pmatrix} S_{11} & S_{12} & S_{1y}\\ S_{12} & S_{22} & S_{2y}\\ S_{1y} & S_{2y} & S_{yy} \end{pmatrix}
$$

**(1)** 正規方程式を解いて、$\hat b_0,\hat b_1,\hat b_2$ を求めよ

**(2)** $\hat b_1$ の分散を求め、多重共線性が強いと推定値の精度が悪くなることを確かめよ

**(3)** $x_1$、$x_2$ と $y$ の重相関係数を求めよ

**(4)** $x_1$ と $y$ の偏相関係数を求めよ

**(5)** この回帰モデルが有効かどうかを確かめる $F$ 検定を示せ

## ヒント

:::hint

説明変数が中心化されているので、切片を先に求めます。残りの正規方程式は2次の連立方程式です。

:::

## 解答・詳細解説

::::solution

説明変数の標本共分散行列を $S=\begin{pmatrix}S_{11}&S_{12}\\S_{12}&S_{22}\end{pmatrix}$、その行列式を $\Delta=S_{11}S_{22}-S_{12}^2$ とする。二つの傾きを一意に求めるため、$\Delta>0$ の場合を考える。以下、和の範囲は $i=1,\ldots,n$ とする。

**(1) 正規方程式と回帰係数**

目的変数を並べた列ベクトルを $\mathbf Y$、誤差を並べた列ベクトルを $\boldsymbol\varepsilon$ とする。モデル $\mathbf Y=X\boldsymbol\beta+\boldsymbol\varepsilon$ で、デザイン行列と係数ベクトルは

$$
X=
\begin{pmatrix}
1&x_{11}&x_{21}\\
1&x_{12}&x_{22}\\
\vdots&\vdots&\vdots\\
1&x_{1n}&x_{2n}
\end{pmatrix},
\qquad
\boldsymbol\beta=
\begin{pmatrix}b_0\\b_1\\b_2\end{pmatrix}
$$

である。最小二乗推定量は正規方程式 $X^{\mathsf T}X\hat{\boldsymbol\beta}=X^{\mathsf T}\mathbf Y$ を満たす。計算すると、

$$
X^{\mathsf T}X=
\begin{pmatrix}
n&\sum_i x_{1i}&\sum_i x_{2i}\\
\sum_i x_{1i}&\sum_i x_{1i}^2&\sum_i x_{1i}x_{2i}\\
\sum_i x_{2i}&\sum_i x_{1i}x_{2i}&\sum_i x_{2i}^2
\end{pmatrix}.
$$

$\bar x_1=\bar x_2=0$ より、$\sum_i x_{1i}=\sum_i x_{2i}=0$ である。また、$\sum_i x_{ji}x_{ki}=nS_{jk}$、$\sum_i x_{ji}y_i=\sum_i x_{ji}(y_i-\bar y)=nS_{jy}$ が成り立つ。したがって、正規方程式は

$$
\begin{pmatrix}
n&0&0\\
0&nS_{11}&nS_{12}\\
0&nS_{12}&nS_{22}
\end{pmatrix}
\begin{pmatrix}\hat b_0\\\hat b_1\\\hat b_2\end{pmatrix}
=
\begin{pmatrix}n\bar y\\nS_{1y}\\nS_{2y}\end{pmatrix}
$$

となる。1行目は $n\hat b_0=\sum_i y_i=n\bar y$ なので、$\hat b_0=\bar y$ である。残りの2行を $n$ で割り、$S$ の逆行列を左から掛けると、

$$
\begin{aligned}
\begin{pmatrix}\hat b_1\\\hat b_2\end{pmatrix}
&=S^{-1}\begin{pmatrix}S_{1y}\\S_{2y}\end{pmatrix}\\
&=\frac{1}{\Delta}
  \begin{pmatrix}S_{22}&-S_{12}\\-S_{12}&S_{11}\end{pmatrix}
  \begin{pmatrix}S_{1y}\\S_{2y}\end{pmatrix}.
\end{aligned}
$$

よって、

$$
\begin{aligned}
\hat b_0&=\bar y,\\
\hat b_1&=\frac{S_{22}S_{1y}-S_{12}S_{2y}}{\Delta},\\
\hat b_2&=\frac{S_{11}S_{2y}-S_{12}S_{1y}}{\Delta}.
\end{aligned}
$$

**(2) 係数の分散と多重共線性**

$X$ を固定して考える。正規方程式の解にモデル式を代入すると、

$$
\begin{aligned}
\hat{\boldsymbol\beta}
&=(X^{\mathsf T}X)^{-1}X^{\mathsf T}\mathbf Y\\
&=(X^{\mathsf T}X)^{-1}X^{\mathsf T}
  (X\boldsymbol\beta+\boldsymbol\varepsilon)\\
&=\boldsymbol\beta+(X^{\mathsf T}X)^{-1}X^{\mathsf T}
  \boldsymbol\varepsilon .
\end{aligned}
$$

$A=(X^{\mathsf T}X)^{-1}X^{\mathsf T}$ とおく。$(X^{\mathsf T}X)^{-1}$ は対称行列なので、$A^{\mathsf T}=X(X^{\mathsf T}X)^{-1}$ である。$V[\boldsymbol\varepsilon]=\sigma^2 I_n$ より、係数推定量の分散共分散行列は

$$
\begin{aligned}
V[\hat{\boldsymbol\beta}]
&= A V[\boldsymbol\varepsilon] A^{\mathsf T}\\
&=\sigma^2(X^{\mathsf T}X)^{-1}X^{\mathsf T}
  X(X^{\mathsf T}X)^{-1}\\
&=\sigma^2(X^{\mathsf T}X)^{-1}
\end{aligned}
$$

となる。(1) の $X^{\mathsf T}X$ は、切片のブロック $n$ と傾きのブロック $nS$ に分かれる。したがって、$\hat{\boldsymbol b}=(\hat b_1,\hat b_2)^{\mathsf T}$ の分散共分散行列は

$$
\begin{aligned}
V[\hat{\boldsymbol b}]
&=\sigma^2 (nS)^{-1}\\
&=\frac{\sigma^2}{n\Delta}
  \begin{pmatrix}S_{22}&-S_{12}\\-S_{12}&S_{11}\end{pmatrix}.
\end{aligned}
$$

対角の第1成分より $V[\hat b_1]=\sigma^2 S_{22}/(n\Delta)$ である。$x_1,x_2$ の標本相関係数を $r_{12}$ とすると、

$$
r_{12}=\frac{S_{12}}{\sqrt{S_{11}S_{22}}},
\qquad
\Delta=S_{11}S_{22}(1-r_{12}^2).
$$

よって、

$$
V[\hat b_1]
=\frac{\sigma^2S_{22}}{n\Delta}
=\boxed{\frac{\sigma^2}{nS_{11}(1-r_{12}^2)}} .
$$

$n,S_{11},\sigma^2$ を一定とすると、$|r_{12}|\to1$ のとき $V[\hat b_1]\to\infty$ である。したがって、説明変数同士の多重共線性が強くなると、$\hat b_1$ の推定精度は低下する。

:::supplement

$x_1$ と $x_2$ に強い正または負の線形関係があると、$x_2$ によって説明される部分を $x_1$ から引いたあとの変動が小さくなる。この残りの変動を使って $b_1$ を推定するため、係数は標本ごとに振れやすくなる。例えば $|r_{12}|=0.9$ なら、同じ $n,S_{11},\sigma^2$ で $r_{12}=0$ のときと比べ、分散は $1/(1-0.9^2)\approx5.26$ 倍である。

:::

**(3) 重相関係数**

全平方和は $SST=\sum_i(y_i-\bar y)^2=nS_{yy}$ である。中心化した説明変数の2列だけを並べた行列を $X_c$ とする。(1) より $\hat y_i-\bar y=\hat b_1x_{1i}+\hat b_2x_{2i}$ なので、

$$
\begin{aligned}
SSR
&=\sum_i(\hat y_i-\bar y)^2\\
&=\sum_i(\hat b_1x_{1i}+\hat b_2x_{2i})^2\\
&=(X_c\hat{\boldsymbol b})^{\mathsf T}(X_c\hat{\boldsymbol b})\\
&=\hat{\boldsymbol b}^{\mathsf T}X_c^{\mathsf T}X_c\hat{\boldsymbol b}\\
&=n\hat{\boldsymbol b}^{\mathsf T}S\hat{\boldsymbol b}.
\end{aligned}
$$

正規方程式の傾きの部分から $S\hat{\boldsymbol b}=(S_{1y},S_{2y})^{\mathsf T}$ である。したがって、(1) の係数を代入すると、

$$
\begin{aligned}
SSR
&=n(\hat b_1 S_{1y}+\hat b_2 S_{2y})\\
&=n\,\frac{S_{22}S_{1y}^2-2S_{12}S_{1y}S_{2y}+S_{11}S_{2y}^2}
            {\Delta}.
\end{aligned}
$$

切片を含む回帰では、重相関係数 $R$ は決定係数 $R^2=SSR/SST$ の非負の平方根である。よって、

$$
\begin{aligned}
R^2&=\frac{S_{22}S_{1y}^2-2S_{12}S_{1y}S_{2y}+S_{11}S_{2y}^2}
           {\Delta S_{yy}},\\
R&=\sqrt{\frac{S_{22}S_{1y}^2-2S_{12}S_{1y}S_{2y}+S_{11}S_{2y}^2}
                  {\Delta S_{yy}}}.
\end{aligned}
$$

:::alternative

当てはめ値にばらつきがあるとき、重相関係数の定義から、

$$
R=\operatorname{Corr}(\hat y,y)
 =\frac{\operatorname{Cov}(\hat y,y)}{\sqrt{V[\hat y]S_{yy}}}
$$

である。$\hat y-\bar y=\hat b_1x_1+\hat b_2x_2$ より、

$$
\operatorname{Cov}(\hat y,y)=\hat b_1S_{1y}+\hat b_2S_{2y}.
$$

一方、正規方程式を使うと、

$$
\begin{aligned}
V[\hat y]
&=\hat b_1^2 S_{11}+2\hat b_1\hat b_2 S_{12}+\hat b_2^2 S_{22}\\
&=\hat b_1(\hat b_1 S_{11}+\hat b_2 S_{12})
  +\hat b_2(\hat b_1 S_{12}+\hat b_2 S_{22})\\
&=\hat b_1 S_{1y}+\hat b_2 S_{2y}.
\end{aligned}
$$

したがって、

$$
R^2=\frac{\hat b_1 S_{1y}+\hat b_2 S_{2y}}{S_{yy}}
=\frac{S_{22}S_{1y}^2-2S_{12}S_{1y}S_{2y}+S_{11}S_{2y}^2}
       {\Delta S_{yy}} .
$$

非負の平方根を取れば、同じ重相関係数を得る。

:::

**(4) $x_2$ の影響を除いた偏相関係数**

$x_2$ を調整した $x_1$ と $y$ の偏相関係数は、

$$
r_{y1\cdot2}
=\frac{r_{y1}-r_{y2}r_{12}}{\sqrt{(1-r_{y2}^2)(1-r_{12}^2)}}
$$

である。各相関係数を標本分散・共分散で書くと、

$$
r_{y1}=\frac{S_{1y}}{\sqrt{S_{11}S_{yy}}},
\qquad
r_{y2}=\frac{S_{2y}}{\sqrt{S_{22}S_{yy}}},
\qquad
r_{12}=\frac{S_{12}}{\sqrt{S_{11}S_{22}}}.
$$

よって、分子と分母の平方はそれぞれ、

$$
\begin{aligned}
r_{y1}-r_{y2}r_{12}
&=\frac{S_{1y}-S_{2y}S_{12}/S_{22}}{\sqrt{S_{11}S_{yy}}},\\
(1-r_{y2}^2)(1-r_{12}^2)
&=\frac{S_{yy}S_{22}-S_{2y}^2}{S_{yy}S_{22}}\,
  \frac{S_{11}S_{22}-S_{12}^2}{S_{11}S_{22}} .
\end{aligned}
$$

分子と分母の平方根に共通する因子を約分すると、

$$
r_{y1\cdot2}
=\boxed{\frac{S_{1y}S_{22}-S_{2y}S_{12}}
{\sqrt{(S_{yy}S_{22}-S_{2y}^2)(S_{11}S_{22}-S_{12}^2)}}}.
$$

:::alternative

$x_1$ と $y$ をそれぞれ $x_2$ に単回帰した残差を $u_i,v_i$ とする。$x_1,x_2$ は中心化されているので、

$$
u_i=x_{1i}-\frac{S_{12}}{S_{22}}x_{2i},
\qquad
v_i=y_i-\bar y-\frac{S_{2y}}{S_{22}}x_{2i}.
$$

残差の標本共分散と標本分散を計算すると、

$$
\begin{aligned}
\operatorname{Cov}(u,v)&=S_{1y}-\frac{S_{12}S_{2y}}{S_{22}},\\
V[u]&=S_{11}-\frac{S_{12}^2}{S_{22}},\\
V[v]&=S_{yy}-\frac{S_{2y}^2}{S_{22}} .
\end{aligned}
$$

偏相関係数はこの残差同士の相関である。上の値を $\operatorname{Cov}(u,v)/\sqrt{V[u]V[v]}$ に代入し、分子と分母に $S_{22}$ を掛けると、同じ式を得る。

:::

**(5) 回帰全体の $F$ 検定**

帰無仮説を $H_0:b_1=b_2=0$、対立仮説を $H_1:(b_1,b_2)\ne(0,0)$ とする。説明変数は2個なので回帰平方和の自由度は $2$、切片と傾きの計3個を推定するため残差平方和の自由度は $n-3$ である。$n>3$ とし、独立な正規・等分散誤差の仮定の下で、

$$
F=\frac{SSR/2}{SSE/(n-3)}\sim F(2,n-3)\quad(H_0\text{ の下}).
$$

(3) より $SSR=n(\hat b_1 S_{1y}+\hat b_2 S_{2y})$、$SSE=nS_{yy}-SSR$ である。$q=\hat b_1 S_{1y}+\hat b_2 S_{2y}$ とおくと、検定統計量は

$$
F=\frac{nq/2}{(nS_{yy}-nq)/(n-3)}
=\frac{(n-3)q}{2(S_{yy}-q)}
$$

である。有意水準を $\alpha$ とし、$F_{1-\alpha}(2,n-3)$ を $F(2,n-3)$ の $1-\alpha$ 分位点とする。観測された $F$ 値がこの点より大きければ $H_0$ を棄却し、少なくとも一つの傾きが $0$ と異なると判断する。

:::supplement

回帰全体の $F$ 検定では、傾きがすべて $0$ かを一度に調べる。どの傾きが $0$ と異なるかを調べる場合は、他方をモデルに含めたまま、各係数に対する $t$ 検定を行う。 [回帰全体と個々の係数の検定](https://online.stat.psu.edu/stat462/node/137/)

:::

::::
