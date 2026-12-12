---
title: "推定量の性質｜正規母分散の最尤・不偏・一致・有効性"
description: "統計検定1級対策。正規母分散の推定量を比べ、不偏性・一致性・有効性の違いとデルタ法による漸近分散を整理する。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-12'
topic: estimation
tags: ["最尤推定", "不偏分散", "クラメール・ラオの下限", "デルタ法"]
---

## 推定量とは

推定量は、標本から未知の母数を求めるための統計量である。標本を取り直せば推定量の値も変わるので、期待値や分散、標本数を増やしたときの挙動で性質を比べられる。正規分布の母分散の推定では、偏差平方和を $n$ で割るか $n-1$ で割るかで、最尤性と不偏性が変わる。

## 不偏推定量

母数 $\theta$ の推定量を $T_n$ とする。固定した標本数 $n$ で、すべての $\theta$ に対して $E_\theta[T_n]=\theta$ が成り立つとき、$T_n$ は不偏推定量である。

**示し方**は、標本分布に関する期待値 $E_\theta[T_n]$ を計算し、推定したい母数 $\theta$ に一致することを確かめる。例えば $E[X_i]=\mu$ なら、$E[\bar X]=n^{-1}\sum_i E[X_i]=\mu$ なので、$\bar X$ は $\mu$ の不偏推定量である。期待値との差 $E_\theta[T_n]-\theta$ は偏りと呼ぶ。

## 一致推定量

$n\to\infty$ で $T_n$ が $\theta$ に確率収束するとき、$T_n$ は一致推定量である。

**示し方**の一つは、任意の $\varepsilon>0$ に対して $P_\theta(|T_n-\theta|\ge\varepsilon)\to0$ を示すことである。不偏推定量なら、チェビシェフの不等式により、

$$
P_\theta(|T_n-\theta|\ge\varepsilon)
\le\frac{V_\theta[T_n]}{\varepsilon^2}.
$$

したがって、$V_\theta[T_n]\to0$ を示せばよい。偏りがある場合も、$V_\theta[T_n]+\{E_\theta[T_n]-\theta\}^2\to0$ なら、二乗誤差にマルコフの不等式を使って一致性を示せる。標本平均やその連続変換には、大数の法則や連続写像定理も使える。

## 有効推定量

正則なモデルでクラメール・ラオの下限に分散が一致する不偏推定量を、有効推定量という。下限を達成すれば、同じ母数の不偏推定量の中で分散が最小となる。

**示し方**は、まず不偏性を調べる。未知母数が $\theta$ だけの場合、次に標本の対数尤度 $\ell_n(\theta)$ の微分からフィッシャー情報量 $I_n(\theta)$ を計算し、推定量の分散を下限 $1/I_n(\theta)$ と比べる。

$$
I_n(\theta)=V_\theta\!\left[\frac{\partial}{\partial\theta}
                         \ell_n(\theta)\right],
\qquad
V_\theta[T_n]\ge\frac{1}{I_n(\theta)} .
$$

この不等式を不偏推定量に適用して、等号が成り立つかを確認する。母数ベクトルの一成分を推定し、ほかにも未知母数がある場合は、フィッシャー情報行列の逆行列の対応する対角成分を使う。 [UC Berkeley のフィッシャー情報量とクラメール・ラオの下限](https://stat210a.berkeley.edu/fall-2025/reader/score-fisher.html)

最尤推定量は尤度を最大にする値で決まり、有限標本での不偏性や有効性は別途確かめる。下の正規母分散の例では、母平均の既知・未知によって、最尤推定量に偏りがあるかが変わる。正則なモデルでは、最尤推定量は標本数を増やすと情報量に対応する漸近分散を達成する。これを漸近有効性という。 [UC Berkeley の最尤推定量と漸近有効性](https://stat135.berkeley.edu/spring-2026/lectures/lecture-17.html)

## 正規母分散の推定

平均も未知の正規標本では、残差平方和を $Q=\sum_i(X_i-\bar X)^2$ とすると、最尤推定量は $Q/n$、不偏分散は $S^2=Q/(n-1)$ である。残差の和は $0$ であり、$n$ 個の残差は $n-1$ 次元の空間に入る。標準化した正規ベクトルを、平均方向と残差空間へ直交分解すると、残差空間の座標は独立な標準正規変数 $n-1$ 個になる。その二乗和が $Q/\sigma^2$ である。

$$
Q/\sigma^2\sim\chi^2_{n-1},\qquad
E(S^2)=\sigma^2,\quad
\operatorname{Var}(S^2)=\frac{2\sigma^4}{n-1}.
$$

[カイ二乗分布](/theory/random-variable-transformation/)の平均 $n-1$ と分散 $2(n-1)$ に対し、$Q/\sigma^2$ に係数 $\sigma^2/(n-1)$ を掛けた量が $S^2$ である。期待値にはこの係数を、分散には係数の二乗を掛ける。分散が $0$ に近づくため、チェビシェフの不等式から一致性が従う。

平均 $\mu$ が既知なら、独立な標準正規変数 $(X_i-\mu)/\sigma$ をそのまま二乗して足すため、$\sum_i(X_i-\mu)^2/\sigma^2\sim\chi^2_n$ となる。$\sigma^2$ に関する標本の情報量は $n/(2\sigma^4)$ である。

母平均が未知のとき、最尤推定量 $Q/n$ の期待値は $(n-1)\sigma^2/n$ なので、下方に偏る。一方、母平均が既知のときの最尤推定量 $T=\frac1n\sum_i(X_i-\mu)^2$ は、

$$
E[T]=\sigma^2,\qquad V[T]=\frac{2\sigma^4}{n}=\frac{1}{I_n(\sigma^2)}.
$$

よって、既知の母平均を使った $T$ は有効推定量である。同じ既知平均の設定で標本平均を使う $S^2$ は、不偏でも分散が $2\sigma^4/(n-1)$ なので、下限を上回る。

## 絶対値の標本平均とデルタ法

$\mu=0$ のとき、$Y_i=|X_i|$ は正規密度の負の部分を正の側に折り重ねた半正規分布に従う。正の値 $y$ において $X_i=y$ 側と $X_i=-y$ 側の密度が等しいため、

$$
f_{Y_i}(y)=\frac2{\sigma\sqrt{2\pi}}\exp\!\left(-\frac{y^2}{2\sigma^2}\right)
\quad(y>0).
$$

標準化して $z\phi(z)=-\phi'(z)$ を使うと $E[Y_i]=2\sigma\phi(0)=\sigma\sqrt{2/\pi}$ である。$Y_i^2=X_i^2$ より、$V[Y_i]=\sigma^2-\sigma^2(2/\pi)$ となる。

$\bar Y=n^{-1}\sum_iY_i$ は独立な半正規変数の平均であり、大数の法則で $m=\sigma\sqrt{2/\pi}$ に近づく。モーメント推定量は $g(\bar Y)$、ただし $g(u)=\pi u^2/2$ であり、$g(m)=\sigma^2$ である。デルタ法では、$g$ を $m$ の近くで一次近似し、$\sqrt n(\bar Y-m)$ の極限分散 $V[Y_i]$ に傾き $g'(m)=\pi m$ の二乗を掛ける。 [UC Berkeley のデルタ法とモーメント推定](https://stat135.berkeley.edu/spring-2026/lectures/lecture-8.html)

$$
\sqrt n\{g(\bar Y)-\sigma^2\}
\xrightarrow{d}N\!\left(0,\,2(\pi-2)\sigma^4\right).
$$

この $2(\pi-2)\sigma^4$ を $S^2$ の漸近分散と比較すると、$g(\bar Y)$ の漸近相対効率が求まる。 [正規母分散の推定量の演習](/exercises/normal-variance-estimation/)
