---
title: "ポアソン過程の演習｜到着台数・待ち時間と到着率の推定"
description: "統計検定1級のオリジナル演習。到着台数のポアソン分布と待ち時間の指数・ガンマ分布の関係を使い、到着率を推定する。ヒント・詳細解答付き。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-12'
topic: probability
tags: ["ポアソン過程", "ポアソン分布", "指数分布", "ガンマ分布", "信頼区間"]
level: standard
related:
  - section: theory
    id: poisson-process
---

## 問題文

ある交差点は、単位時間あたり平均で $\lambda$ 台の車が通過する。

時間 $t$ の間に到着する車の台数 $N(t)$ を考えるとき、以下の問に答えよ。

**(1)** これがポアソン過程と見做せる理由を説明し、$N(t)$ が従う分布を示せ

**(2)** 観測し始めてから最初に車が到着するまでの時間 $T_1$ が指数分布 $\mathrm{Ex}(\lambda)$ に従うことを示せ

**(3)** 観測し始めてから $r$ 回車が到着するまでの時間 $T_r$ がガンマ分布 $\mathrm{Ga}(r,\lambda)$ に従うことを示せ

$\lambda$ を推定するために、時間 $T$ の間に通過する車の台数を観測したところ、$N(T)$ 台の車が観測された。

**(4)** 観測値 $N(T)$ による $\lambda$ の最尤推定量を求めよ

**(5)** $N(T)$ の分散として上問の最尤推定量を用いることで、正規近似を用いて $\lambda$ の $95\%$ 信頼区間を求めよ

## ヒント

:::hint

最初の到着が時刻を過ぎることは、それまでの到着が0回であることと同じです。

:::

## 解答・詳細解説

::::solution

**(1) 到着数の分布**

単位時間あたりの到着率を一定の $\lambda$ とし、重ならない時間区間の到着数は互いに独立と仮定する。時間 $t>0$ を $m$ 個の小区間に分け、各区間の長さを $\Delta t=t/m$ とする。

短い区間に1台以上が到着する確率を $p_m=\lambda\Delta t+o(\Delta t)$、2台以上が到着する確率を $o(\Delta t)$ とする。1台以上が到着した小区間の個数を $S_m$ とすると、独立性から $S_m\sim\mathrm{Bin}(m,p_m)$ である。小区間を十分短くすると、$p_m\simeq\lambda t/m$ として到着数を二項分布で近似できる。

どの小区間にも2台以上が到着しなければ $S_m=N(t)$ である。したがって、どこかの小区間に2台以上が入る確率で上から抑えると、

$$
P(S_m\ne N(t))\le m\,o(t/m)\longrightarrow0.
$$

$m\to\infty$ で $mp_m\to\lambda t$、$p_m\to0$ となる。固定した非負整数 $k$ について、二項分布の確率を次のように変形する。

$$
\begin{aligned}
P(S_m=k)
&=\binom mk p_m^k(1-p_m)^{m-k}\\
&=\frac{(mp_m)^k}{k!}
  \prod_{j=0}^{k-1}\left(1-\frac{j}{m}\right)
  (1-p_m)^{m-k}\\
&\longrightarrow e^{-\lambda t}\frac{(\lambda t)^k}{k!}.
\end{aligned}
$$

積の因子はそれぞれ $1$ に近づき、$(m-k)\log(1-p_m)\to-\lambda t$ なので、最後の因子は $e^{-\lambda t}$ に近づく。$P(S_m\ne N(t))\to0$ であるため、$P(N(t)=k)$ もこの極限値に等しい。よって、

$$
N(t)\sim\mathrm{Po}(\lambda t).
$$

:::supplement

このモデルでは、短い区間に到着がある確率は時間幅にほぼ比例し、重ならない区間の到着数を独立に扱う。単位時間あたりの平均が $\lambda$ という情報だけで、これらの性質まで決まるわけではない。 [二項分布のポアソン極限](/theory/binomial-hypergeometric/)

:::

**(2) 最初の到着までの分布**

$T_1>t$ とは、時刻 $t$ までに車が1台も到着しないことである。（1）より、$t\ge0$ について、

$$
P(T_1>t)=P(N(t)=0)=e^{-\lambda t}\frac{(\lambda t)^0}{0!}=e^{-\lambda t}.
$$

したがって、分布関数と密度は、

$$
\begin{aligned}
F_{T_1}(t)&=1-P(T_1>t)=1-e^{-\lambda t}
\quad(t\ge0),\\
f_{T_1}(t)&=\frac{d}{dt}(1-e^{-\lambda t})
=\lambda e^{-\lambda t}\quad(t>0).
\end{aligned}
$$

$t<0$ で分布関数と密度は $0$ である。よって $T_1$ は率 $\lambda$ の指数分布 $\mathrm{Ex}(\lambda)$ に従う。

**(3) $r$ 台目の到着までの分布**

$T_0=0$ とし、第 $i-1$ 台から第 $i$ 台までの到着間隔を $W_i=T_i-T_{i-1}$ とおく。すると、

$$
T_r=T_1+(T_2-T_1)+\cdots+(T_r-T_{r-1})
   =\sum_{i=1}^r W_i.
$$

ポアソン過程では、到着時刻を起点に数え直すと、そこから先はそれ以前の到着履歴と独立な、同じ率のポアソン過程になる。したがって、（2）と同じ計算により $W_1,\ldots,W_r$ は独立に $\mathrm{Ex}(\lambda)$ に従う。 [ポアソン過程の到着間隔](https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/3a19ce0e02d0008877351bfa24f3716a_MIT6_262S11_chap02.pdf#page=6)

$s<\lambda$ のとき、各到着間隔の積率母関数は、

$$
\begin{aligned}
M_{W_i}(s)
&=\int_0^\infty e^{sw}\lambda e^{-\lambda w}\,dw\\
&=\lambda\int_0^\infty e^{-(\lambda-s)w}\,dw
=\frac{\lambda}{\lambda-s}.
\end{aligned}
$$

よって独立性から、

$$
M_{T_r}(s)
=E\!\left[\prod_{i=1}^r e^{sW_i}\right]
=\prod_{i=1}^r M_{W_i}(s)
=\left(\frac{\lambda}{\lambda-s}\right)^r.
$$

一方、形状 $r$、率 $\lambda$ のガンマ変数 $G$ について、$u=(\lambda-s)w$ と置換すると、

$$
\begin{aligned}
M_G(s)
&=\frac{\lambda^r}{\Gamma(r)}
  \int_0^\infty w^{r-1}e^{-(\lambda-s)w}\,dw\\
&=\frac{\lambda^r}{\Gamma(r)(\lambda-s)^r}
  \int_0^\infty u^{r-1}e^{-u}\,du\\
&=\left(\frac{\lambda}{\lambda-s}\right)^r.
\end{aligned}
$$

積率母関数が $0$ の近傍で一致するので、その一意性から $T_r\sim\mathrm{Ga}(r,\lambda)$ である。

:::alternative

**（3）到着回数を数えて分布関数を微分する。**

時刻 $t$ までに到着した台数が $r$ 台未満なら、$r$ 台目はまだ到着していない。したがって、

$$
\begin{aligned}
P(T_r>t)&=P(N(t)\le r-1)
=e^{-\lambda t}\sum_{k=0}^{r-1}\frac{(\lambda t)^k}{k!},\\
F_{T_r}(t)&=1-e^{-\lambda t}\sum_{k=0}^{r-1}\frac{(\lambda t)^k}{k!}
\qquad(t\ge0).
\end{aligned}
$$

和の中を微分すると、$k=0$ の項は消える。$j=k-1$ と置き直すと、

$$
\begin{aligned}
\frac{d}{dt}\sum_{k=0}^{r-1}\frac{(\lambda t)^k}{k!}
&=\lambda\sum_{k=1}^{r-1}\frac{(\lambda t)^{k-1}}{(k-1)!}\\
&=\lambda\sum_{j=0}^{r-2}\frac{(\lambda t)^j}{j!}.
\end{aligned}
$$

積の微分を用いると、元の和とこの和の $0$ 次から $r-2$ 次までが打ち消し合う。$r=1$ の場合、第2の和は空である。

$$
\begin{aligned}
f_{T_r}(t)
&=\lambda e^{-\lambda t}
  \left(\sum_{k=0}^{r-1}\frac{(\lambda t)^k}{k!}
        -\sum_{k=0}^{r-2}\frac{(\lambda t)^k}{k!}\right)\\
&=\lambda e^{-\lambda t}\frac{(\lambda t)^{r-1}}{(r-1)!}\\
&=\frac{\lambda^r}{\Gamma(r)}t^{r-1}e^{-\lambda t}
\quad(t>0).
\end{aligned}
$$

よって $T_r\sim\mathrm{Ga}(r,\lambda)$ である。

:::

**(4) 到着率の最尤推定**

観測時間を $T>0$、観測台数を $n=N(T)$ とする。（1）の $N(T)\sim\mathrm{Po}(\lambda T)$ より、$\lambda>0$ に対する尤度と対数尤度は、

$$
\begin{aligned}
L(\lambda)&=e^{-\lambda T}\frac{(\lambda T)^n}{n!},\\
\ell(\lambda)&=\log L(\lambda)
=-\lambda T+n\log\lambda+n\log T-\log(n!).
\end{aligned}
$$

$n>0$ のとき、

$$
\ell'(\lambda)=-T+\frac{n}{\lambda}=0
\quad\Longleftrightarrow\quad \lambda=\frac{n}{T}.
$$

$\ell''(\lambda)=-n/\lambda^2<0$ なので、この点で対数尤度は最大になる。したがって、最尤推定量は $\hat\lambda=N(T)/T$ である。

:::supplement

$n=0$ の場合は $L(\lambda)=e^{-\lambda T}$ が減少し、$\lambda=0$ を母数の範囲に含めると境界で最大になる。$\lambda>0$ に限る場合、尤度は $\lambda\downarrow0$ で上限に近づく。

:::

**(5) 正規近似による信頼区間**

$N(T)\sim\mathrm{Po}(\lambda T)$ より、

$$
E[N(T)]=\lambda T,\qquad \operatorname{Var}(N(T))=\lambda T.
$$

$\lambda T$ が十分大きいとき、$N(T)$ の分布を正規分布 $N(\lambda T,\lambda T)$ で近似できる。分散に含まれる $\lambda$ に（4）の最尤推定量を代入すると、

$$
\widehat{\operatorname{Var}}(N(T))=\hat\lambda T
=\frac{N(T)}{T}T=N(T).
$$

標準正規分布の中央 $95\%$ を使うと、$N(T)>0$ の下で、

$$
P\!\left(
-1.96\le\frac{N(T)-\lambda T}{\sqrt{N(T)}}\le1.96
\right)\simeq0.95.
$$

観測値を $n$ とすると、区間の不等式は、

$$
\begin{aligned}
-1.96\sqrt n&\le n-\lambda T\le1.96\sqrt n\\
\Longleftrightarrow\quad
n-1.96\sqrt n&\le\lambda T\le n+1.96\sqrt n.
\end{aligned}
$$

よって、$\lambda$ の近似 $95\%$ 信頼区間は、

$$
\left[\frac{n-1.96\sqrt n}{T},\;\frac{n+1.96\sqrt n}{T}\right].
$$

:::alternative

**（5）分散 $\lambda T$ を残したまま不等式を解く。**

未知の平均台数を $\mu=\lambda T$ とする。$\mu$ が十分大きいとき、$(N(T)-\mu)/\sqrt{\mu}$ は近似的に標準正規分布に従う。$z=1.96$、$n=N(T)$ として中央 $95\%$ の不等式を立てる。

$$
\left|\frac{n-\mu}{\sqrt{\mu}}\right|\le z
\quad\Longleftrightarrow\quad
|n-\mu|\le z\sqrt{\mu}.
$$

$u=\sqrt{\mu}$ と置くと、

$$
\begin{aligned}
|n-u^2|\le zu
&\quad\Longleftrightarrow\quad
-zu\le n-u^2\le zu\\
&\quad\Longleftrightarrow\quad
u^2+zu-n\ge0,\qquad u^2-zu-n\le0.
\end{aligned}
$$

2つの二次式の根は、

$$
\begin{aligned}
u^2+zu-n=0
&\quad\Longleftrightarrow\quad
u=\frac{-z\pm\sqrt{z^2+4n}}{2},\\
u^2-zu-n=0
&\quad\Longleftrightarrow\quad
u=\frac{z\pm\sqrt{z^2+4n}}{2}.
\end{aligned}
$$

$u\ge0$ なので、第1の不等式では大きい根以上、第2の不等式では大きい根以下を取る。従って、

$$
\frac{\sqrt{z^2+4n}-z}{2}
\le u\le
\frac{\sqrt{z^2+4n}+z}{2}.
$$

両端が非負なので二乗しても順序は変わらない。$u^2=\lambda T$ を使って $T$ で割り、$z=1.96$ を戻すと、$\lambda$ の近似 $95\%$ 信頼区間は、

$$
\left[
\frac{1}{T}\left(\frac{\sqrt{1.96^2+4n}-1.96}{2}\right)^2,\;
\frac{1}{T}\left(\frac{\sqrt{1.96^2+4n}+1.96}{2}\right)^2
\right].
$$

この方法をスコア区間という。 [ポアソン分布のスコア区間](https://www.stat.umn.edu/geyer/f20/5421/notes/poisson.html#score-interval)

:::

:::supplement

$\hat\lambda$ は単位時間あたりの率であり、台数の分散を推定するには観測時間 $T$ を掛ける。どちらの区間も正規近似を使う。観測台数が少ないと近似に注意が必要で、$n=0$ では本文の方法による標準化はできない。

:::

::::
