---
title: "二項分布と超幾何分布｜復元・非復元抽出とポアソン近似"
description: "統計検定1級対策。復元抽出と非復元抽出を数え上げから比べ、二項分布・超幾何分布の確率、平均と分散、ポアソン近似を図で解説する。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-12'
topic: probability
tags: ["二項分布", "超幾何分布", "ポアソン分布", "有限母集団修正"]
related:
  - section: theory
    id: poisson-process
---

## 二項分布と超幾何分布とは

二項分布は、成功確率が等しい独立な試行を一定回数繰り返したときの成功回数の分布である。超幾何分布は、有限の集団から重複なく無作為に一定数を選んだとき、特定の種類が選ばれた個数の分布である。例えば製品の不良率を一定とみなして独立な検査をモデル化するときは二項分布、決まったロットから重複なく検査品を選ぶときは超幾何分布を使う。

## 復元抽出と非復元抽出

$N$ 個中 $M$ 個が赤い袋から $n$ 回引き、赤玉の個数を数える。各回に玉を戻す**復元抽出**では試行が独立で、毎回の成功確率は $p=M/N$ だから、赤玉数は二項分布に従う。戻さない**非復元抽出**では、赤玉数は超幾何分布に従う。

<figure>
  <img src="/images/sampling-with-without-replacement.png" alt="赤玉2個と白玉2個の袋から、1回目に赤玉を引く。復元抽出では赤玉を戻すので、次も赤玉を引く確率は2分の1。非復元抽出では袋に赤玉1個と白玉2個が残るので、次に赤玉を引く確率は3分の1。" width="900" height="720" loading="lazy" />
  <figcaption>1回目に赤玉を引いた場合の比較。戻せば袋の中身は赤2個・白2個に戻り、手元に残せば赤1個・白2個になる。次の確率は、その時点で袋に入っている赤玉の割合である。</figcaption>
</figure>

## 並びと組合せから確率を求める

**二項分布**では、$n$ 回中の赤玉の位置を選ぶ方法は $\binom nk$ 通りである。その一つの並びの確率が $p^k(1-p)^{n-k}$ なので、

$$
P(X=k)=\binom nk p^k(1-p)^{n-k}
\quad (k=0,\ldots,n).
$$

**超幾何分布**では、選ばれる $n$ 個の組合せはどれも等確率である。赤玉 $M$ 個から $k$ 個、ほかの $N-M$ 個から $n-k$ 個を選ぶ。

$$
P(X=k)=\frac{\binom Mk\binom{N-M}{n-k}}{\binom Nn},
\quad
\max(0,n-N+M)\le k\le\min(n,M).
$$

## 平均が同じでも分散が違う理由

第 $i$ 回で赤玉が出れば $1$、それ以外で $0$ を取る変数を $I_i$ とすると、赤玉数は $X=\sum_{i=1}^n I_i$ である。どちらの抽出でも $E[I_i]=p$、$\operatorname{Var}(I_i)=p(1-p)$ なので、平均は $E[X]=np$ である。

復元抽出では各回が独立なので、$\operatorname{Var}(X)=np(1-p)$ となる。非復元抽出では $N>1$ とすると、異なる2回がともに赤である確率から、

$$
\begin{aligned}
E[I_iI_j]&=\frac{M}{N}\frac{M-1}{N-1},\\
\operatorname{Cov}(I_i,I_j)&=\frac{M(M-1)}{N(N-1)}-p^2
=-\frac{p(1-p)}{N-1}.
\end{aligned}
$$

したがって、

$$
\operatorname{Var}(X)=np(1-p)-n(n-1)\frac{p(1-p)}{N-1}
=np(1-p)\frac{N-n}{N-1}.
$$

係数 $(N-n)/(N-1)$ を有限母集団修正という。$n=1$ では両者の分散が同じで、$n=N$ の非復元抽出では赤玉の個数が $M$ に確定する。

<figure>
  <img src="/images/binomial-hypergeometric-shapes.png" alt="赤玉5個を含む10個から4個取るときの赤玉数の確率。復元・非復元とも平均2で、非復元の方が2付近に集中し、0と4の確率が小さい。" width="900" height="500" loading="lazy" />
  <figcaption>赤玉5個を含む10個から4個取る場合。復元抽出の分散は1、非復元抽出の分散は2/3である。</figcaption>
</figure>

## 二項分布をポアソン分布で近似する条件

$X_n\sim\mathrm{Bin}(n,p_n)$ とし、$p_n\to0$、$np_n\to\lambda>0$ とする。固定した $k$ に対し、

$$
\begin{aligned}
P(X_n=k)
&=\frac{(np_n)^k}{k!}
  \prod_{j=0}^{k-1}\left(1-\frac{j}{n}\right)(1-p_n)^{n-k}\\
&\longrightarrow \frac{\lambda^k}{k!}\,e^{-\lambda}.
\end{aligned}
$$

有限個の積は $1$ に近づき、$(n-k)\log(1-p_n)\to-\lambda$ から最後の因子は $e^{-\lambda}$ に近づく。例えば $n=1{,}000$、$p=0.002$ の試行で成功数を数えるなら、平均 $2$ のポアソン分布が近似の候補になる。 [ポアソン分布と到着回数](/theory/poisson-process/)

## 10個のうち5個が赤で、4個取り出す場合

どちらも平均は $4\cdot(1/2)=2$ である。復元抽出で4個とも赤となる確率は $(1/2)^4=1/16$ である。非復元抽出では、赤玉を引くたびに袋に残る赤玉が減るので、

$$
\frac5{10}\cdot\frac4{9}\cdot\frac3{8}\cdot\frac2{7}
=\frac{\binom54}{\binom{10}4}=\frac1{42}.
$$

同じ平均でも、抽出方法に応じて端の確率や分散が変わる。 [二項分布と超幾何分布の演習](/exercises/binomial-hypergeometric/)
