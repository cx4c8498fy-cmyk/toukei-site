---
title: "負の二項分布とは｜失敗回数の数え上げとポアソン・ガンマ混合"
description: "統計検定1級対策。負の二項分布をベルヌーイ試行の数え上げから導き、平均・分散、ポアソン・ガンマ混合、過分散への応用を図と具体例で解説する。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-12'
topic: probability
tags: ["負の二項分布", "幾何分布", "ポアソン分布", "ガンマ分布", "過分散", "モーメント法"]
related:
  - section: theory
    id: binomial-hypergeometric
  - section: theory
    id: poisson-process
---

## 負の二項分布は何を数えるか

成功確率 $0<p<1$ の独立なベルヌーイ試行を、成功が $r$ 回になるまで繰り返す。ここで $r$ は正の整数である。**$r$ 回目の成功までに出た失敗回数** $X$ が負の二項分布に従う。例えば「成功、失敗、失敗、成功、成功」の順に起きた場合、3回目の成功までの失敗は2回なので $X=2$ である。全試行回数を数える流儀では $X+r$ を用いる。 [Penn State の負の二項分布の解説](https://online.stat.psu.edu/stat414/Lesson11)

## 組合せで確率質量関数を導く

$X=x$ なら試行は計 $x+r$ 回で、最後の1回は成功である。最初の $x+r-1$ 回の中に最初の $r-1$ 回の成功を配置する方法は $\binom{x+r-1}{r-1}$ 通りある。どの並びでも、最後を含めて成功が $r$ 回、失敗が $x$ 回なので、その並びの確率は独立性から $p^r(1-p)^x$ である。したがって、

$$
P(X=x)=\binom{x+r-1}{r-1}p^r(1-p)^x
\quad(x=0,1,2,\ldots).
$$

例えば $r=3$、$x=2$ なら、第5試行は成功であり、第1〜4試行の2か所に成功を置くので $\binom42=6$ 通りとなる。よって $P(X=2)=6p^3(1-p)^2$ である。

### ガンマ関数を使った形

組合せを階乗で書き、$\Gamma(k)=(k-1)!$（$k$ は正整数）を代入する。

$$
\binom{x+r-1}{r-1}
=\frac{(x+r-1)!}{(r-1)!x!}
=\frac{\Gamma(x+r)}{\Gamma(r)x!}.
$$

よって確率質量関数は、

$$
P(X=x)=\frac{\Gamma(x+r)}{\Gamma(r)x!}p^r(1-p)^x,
\qquad x=0,1,2,\ldots
$$

と書ける。この形は $r>0$ の実数にも拡張できる。整数以外の $r$ で確率の総和が $1$ になることは、後述するポアソン・ガンマ混合から分かる。

## 平均と分散を幾何分布から求める

$r=1$ なら初めて成功するまでの失敗回数であり、幾何分布である。$q=1-p$ とし、この失敗回数を $G$ とすると、$P(G=k)=pq^k$（$k=0,1,\ldots$）である。等比級数から、確率母関数は

$$
E[s^G]=\sum_{k=0}^\infty pq^ks^k=\frac{p}{1-qs}
$$

である。これを $s$ で1回、2回と微分し、$s=1$ を代入すると、

$$
\begin{aligned}
E[G]&=\frac{pq}{(1-q)^2}=\frac{q}{p},\\
E[G(G-1)]&=\frac{2pq^2}{(1-q)^3}=\frac{2q^2}{p^2},\\
\operatorname{Var}(G)
&=E[G(G-1)]+E[G]-E[G]^2
=\frac{q}{p^2}.
\end{aligned}
$$

$r$ が整数のとき、$X$ は初回成功までの失敗回数と、それ以降の各成功の間に出る失敗回数を足したものである。各成功の後は独立な試行が続くので、これらは同じ幾何分布に従う独立な $r$ 個の変数である。したがって、

$$
E[X]=\frac{r(1-p)}{p},\qquad
\operatorname{Var}(X)=\frac{r(1-p)}{p^2}.
$$

同じ $p$ の独立な負の二項変数を足すと、形状母数 $r$ が加わる。整数の場合は失敗を数える区間を連結すれば分かり、実数の場合も同じ $p$ に対応するガンマ分布の率が共通なので、後述する混合とガンマ分布の加法性から従う。 [ガンマ分布の加法性](/theory/beta-gamma-independence/)

## ポアソン・ガンマ混合から同じ形を得る

同じ長さの観測区間でも、場所や日によって発生率が異なるとする。区間ごとの率を $\Lambda$ とし、率が $\lambda$ と決まったときの件数を $X\mid\Lambda=\lambda\sim\operatorname{Po}(\lambda)$ とする。$\Lambda$ に形状 $r$、率 $\beta$ のガンマ分布を置くと、

$$
\begin{aligned}
P(X=x)
&=\int_0^\infty \frac{e^{-\lambda}\lambda^x}{x!}
  \frac{\beta^r\lambda^{r-1}e^{-\beta\lambda}}{\Gamma(r)}
  \,d\lambda\\
&=\frac{\beta^r}{x!\Gamma(r)}
  \int_0^\infty \lambda^{x+r-1}e^{-(\beta+1)\lambda}\,d\lambda\\
&=\frac{\Gamma(x+r)}{\Gamma(r)x!}
  \frac{\beta^r}{(\beta+1)^{x+r}}.
\end{aligned}
$$

最後の等号では $t=(\beta+1)\lambda$ と置換した。$p=\beta/(\beta+1)$ とすれば $1-p=1/(\beta+1)$ であり、先ほどの確率質量関数と一致する。この導出ではガンマ分布の形状 $r$ を任意の正の実数に取れる。ポアソン分布の確率の総和は各 $\lambda$ で $1$ であり、それをガンマ密度で平均しても $1$ になる。

全期待値と全分散の公式から、

$$
\begin{aligned}
E[X]&=E[\Lambda]=\frac{r}{\beta},\\
\operatorname{Var}(X)
&=E[\operatorname{Var}(X\mid\Lambda)]
  +\operatorname{Var}(E[X\mid\Lambda])\\
&=E[\Lambda]+\operatorname{Var}(\Lambda)
=\frac{r}{\beta}+\frac{r}{\beta^2}.
\end{aligned}
$$

$\beta=p/(1-p)$ を代入すると、幾何分布の和で求めた平均と分散が得られる。分散の第1項は同じ率で観測を繰り返したときのばらつき、第2項は観測区間ごとの率のばらつきである。

## 分布の形と過分散への使いどころ

負の二項分布の確率は $0,1,2,\ldots$ に並ぶ。隣り合う確率の比は

$$
\frac{P(X=x+1)}{P(X=x)}=\frac{x+r}{x+1}(1-p)
$$

である。比が $1$ を超える間は確率が増え、$1$ を下回ると減る。例えば $r=1$ では比が常に $1-p$ なので、$0$ が最も起こりやすく、右に行くほど確率が下がる。

<figure>
  <img src="/images/negative-binomial-shape.png" alt="平均4の負の二項分布とポアソン分布の確率質量を比較した図。負の二項分布は分散6で、分散4のポアソン分布に比べ0件や右裾の確率が大きい。" width="900" height="500" loading="lazy" />
  <figcaption>平均を4にそろえた比較。負の二項分布は形状8、成功確率2/3で分散6、ポアソン分布は分散4である。</figcaption>
</figure>

発生率が一定のポアソンモデルでは平均と分散が等しい。負の二項モデルでは、平均を $m=r/\beta$ とすると分散は $m+m^2/r$ で、平均を上回る。この過分散が見られるカウントデータのモデル化に使う。例えば同じ観測時間でも顧客の来訪率が店舗ごとに違うとき、時間あたりの件数のばらつきに、店舗間の率の違いが加わる。 [カウントデータの過分散](https://online.stat.psu.edu/stat504/Lesson01)

## 平均4・分散6から母数を求める

平均 $m$ と分散 $v$ の差は $v-m=r/\beta^2=m/\beta$ なので、$\beta=m/(v-m)$、$r=m\beta$ である。$m=4$、$v=6$ なら $\beta=2$、$r=8$ となり、$p=2/3$ である。このモデルの0件の確率は $(2/3)^8\simeq0.0390$ であり、平均4のポアソン分布では $e^{-4}\simeq0.0183$ である。

$m,v$ を標本平均と分母 $n$ の標本分散に置き換えるとモーメント推定になる。有限で正の母数が得られる条件は $m>0$、$v>m$ である。 [負の二項分布の演習](/exercises/negative-binomial/)
