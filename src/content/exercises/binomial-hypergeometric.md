---
title: "二項分布と超幾何分布の演習｜復元・非復元抽出とポアソン近似"
description: "統計検定1級のオリジナル演習。復元抽出と非復元抽出を比べ、二項分布・超幾何分布の平均と分散、ポアソン近似の条件を整理する。ヒント・詳細解答付き。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-12'
topic: probability
tags: ["二項分布", "超幾何分布", "ポアソン分布", "有限母集団修正"]
level: standard
related:
  - section: theory
    id: binomial-hypergeometric
---

## 問題文

ある袋には $N$ 個の玉が入っており、そのうち $M$ 個は赤玉である。この袋から $n$ 個の玉を抽出方法 $A$ により取り出したときの、赤玉の個数を $X$ とする。

まず、抽出方法 $A$ が復元抽出の場合を考える。

**(1)** 赤玉の個数 $X$ が従う分布を答えよ

**(2)** $X$ の期待値と分散を導出せよ

**(3)** $n$ が非常に大きい時、$X$ がポアソン分布に従うことを示せ

**(4)** ポアソン分布の期待値と分散を導出せよ

次に、抽出方法 $A$ が非復元抽出の場合を考える。

**(5)** 赤球の個数 $X$ が従う分布を答えよ

**(6)** $X$ の期待値と分散を導出せよ。また、（２）の分散と比較し、その大小の理由を説明せよ

## ヒント

:::hint

分散を求めるときは、先に $E[X(X-1)]$ を計算します。非復元抽出の和では、赤玉を1個または2個取り除いたあとの超幾何分布を見つけます。

:::

## 解答・詳細解説

::::solution

**(1) 復元抽出での分布**

$p=M/N$ とおき、第 $i$ 回で赤玉を引いたことの指示変数を $I_i$ とする。各 $I_i$ は成功確率 $p$ のベルヌーイ分布に従い、互いに独立である。$X=\sum_{i=1}^n I_i$ は独立な $n$ 回のベルヌーイ試行における成功回数であるから、二項分布に従う。よって、

$$
X\sim\operatorname{Bin}(n,p),\qquad
P(X=x)=\binom nx p^x(1-p)^{n-x}\quad (x=0,1,\ldots,n).
$$

**(2) 復元抽出での期待値・分散**

$p=\frac{M}{N}$ とおくと、

$$
P(X=x)=\binom nx p^x(1-p)^{n-x}
$$

である。まず期待値を求める。

$$
\begin{aligned}
E[X]&=\sum_{x=0}^{n}x\,\binom nx p^x(1-p)^{n-x}\\
&=np\sum_{x=1}^{n}\binom{n-1}{x-1}p^{x-1}(1-p)^{n-x}\\
&=np\{p+(1-p)\}^{n-1}\\
&=np
\end{aligned}
$$

したがって、

$$
E[X]=\frac{nM}{N}
$$

である。次に分散を求めるため、$E[X(X-1)]$ を計算する。$n\ge2$ のとき、

$$
\begin{aligned}
E[X(X-1)]&=\sum_{x=0}^{n}x(x-1)\,\binom nx p^x(1-p)^{n-x}\\
&=n(n-1)p^2
\sum_{x=2}^{n}\binom{n-2}{x-2}p^{x-2}(1-p)^{n-x}\\
&=n(n-1)p^2
\end{aligned}
$$

となる。$n=1$ のときも $X(X-1)=0$ であり、最後の式は成り立つ。

したがって、

$$
E[X^2]=n(n-1)p^2+np
$$

であり、

$$
\begin{aligned}
V[X]&=E[X^2]-E[X]^2\\
&=n(n-1)p^2+np-n^2p^2\\
&=np(1-p)
\end{aligned}
$$

となる。

$$
\therefore\quad V[X]=n\frac{M}{N}\left(1-\frac{M}{N}\right)
$$

**(3) ポアソン極限**

$\lambda>0$ を固定し、$p=\frac{\lambda}{n}$ とおく。二項分布の確率質量関数は、

$$
P(X=x)=\binom nx p^x(1-p)^{n-x}
$$

なので、

$$
P(X=x)=\binom nx\left(\frac{\lambda}{n}\right)^x
\left(1-\frac{\lambda}{n}\right)^{n-x}
$$

となる。これをポアソン分布の $\lambda^x/x!$ の部分が現れるように変形すると、

$$
\begin{aligned}
P(X=x)
&=\frac{n(n-1)\cdots(n-x+1)}{x!}\frac{\lambda^x}{n^x}\\
&\qquad{}\times\left(1-\frac{\lambda}{n}\right)^n
\left(1-\frac{\lambda}{n}\right)^{-x}\\
&=\frac{\lambda^x}{x!}
\left\{1\left(1-\frac{1}{n}\right)\cdots\left(1-\frac{x-1}{n}\right)\right\}\\
&\qquad{}\times\left(1-\frac{\lambda}{n}\right)^n
\left(1-\frac{\lambda}{n}\right)^{-x}
\end{aligned}
$$

となる。$x=0$ のとき、積は $1$ とする。

ここで、非負整数 $x$ を固定して $n\to\infty$ とすると、$k=0,1,\ldots,x-1$ の各因子について

$$
1-\frac{k}{n}\to1
$$

となる。また、ネイピア数の定義より、

$$
\left(1-\frac{\lambda}{n}\right)^n\to e^{-\lambda}
$$

である。さらに、

$$
\left(1-\frac{\lambda}{n}\right)^{-x}\to1
$$

である。したがって、

$$
P(X=x)\to\frac{\lambda^x}{x!}e^{-\lambda}
$$

となる。右辺はポアソン分布の確率質量関数であるため、$X$ は $n\to\infty$ で $\mathrm{Po}(\lambda)$ に分布収束する。

:::supplement

$n$ は抽出回数、$p=M/N$ は1回で赤玉を引く確率である。例えば、同じ袋から復元抽出して $p=1/2$ のまま回数を $100$ 回から $1000$ 回に増やすと、赤玉の期待個数 $np$ は $50$ 個から $500$ 個に増える。この設定では、抽出回数を増やすほど赤玉の個数も増えていく。

（3）では、$n$ を増やすにつれて $p=\lambda/n$ を小さくする。袋の例でいえば、試行回数に合わせて赤玉の割合も変える設定である。例えば $\lambda=3$ なら、$n=100$ で $p=0.03$、$n=1000$ で $p=0.003$ であり、どちらも期待個数 $np$ は $3$ である。1回ごとの成功がまれになり、試行全体での期待回数が一定に保たれる。この条件で二項分布はポアソン分布に近づく。

:::

**(4) ポアソン分布の期待値・分散**

$X\sim\mathrm{Po}(\lambda)$ の確率質量関数は、

$$
P(X=x)=\frac{e^{-\lambda}\lambda^x}{x!}\quad(x=0,1,2,\ldots)
$$

である。まず期待値を求める。

$$
\begin{aligned}
E[X]&=\sum_{x=0}^{\infty}x\frac{e^{-\lambda}\lambda^x}{x!}\\
&=\lambda e^{-\lambda}\sum_{x=1}^{\infty}\frac{\lambda^{x-1}}{(x-1)!}
\end{aligned}
$$

指数関数の展開より、

$$
\sum_{k=0}^{\infty}\frac{\lambda^k}{k!}=e^\lambda
$$

であるから、

$$
E[X]=\lambda
$$

となる。次に分散を求めるため、$E[X(X-1)]$ を計算する。

$$
\begin{aligned}
E[X(X-1)]&=\sum_{x=0}^{\infty}x(x-1)\frac{e^{-\lambda}\lambda^x}{x!}\\
&=\lambda^2e^{-\lambda}\sum_{x=2}^{\infty}\frac{\lambda^{x-2}}{(x-2)!}\\
&=\lambda^2
\end{aligned}
$$

したがって、

$$
E[X^2]=E[X(X-1)]+E[X]=\lambda^2+\lambda
$$

である。よって、

$$
\begin{aligned}
V[X]&=E[X^2]-E[X]^2\\
&=\lambda^2+\lambda-\lambda^2=\lambda
\end{aligned}
$$

となる。

**(5) 非復元抽出**

非復元抽出では、一度取り出した玉を袋に戻さないため、各抽出は一般に独立ではない。$N$ 個の玉から $n$ 個を選ぶ方法は $\binom Nn$ 通りで、どの組合せも等確率である。赤玉 $M$ 個から $x$ 個を選び、赤玉以外の $N-M$ 個から $n-x$ 個を選ぶ方法は $\binom Mx\,\binom{N-M}{n-x}$ 通りである。したがって、

$$
P(X=x)=\frac{\binom Mx\,\binom{N-M}{n-x}}{\binom Nn}
$$

である。$X$ は超幾何分布に従う。取り得る $x$ は $\max(0,n-N+M)$ から $\min(n,M)$ までである。

**(6) 非復元抽出の期待値・分散**

まず期待値を求める。$M=0$ のときは $X=0$ なので、以下では $M\ge1$ とする。

$$
E[X]=\sum_x x\frac{\binom Mx\,\binom{N-M}{n-x}}{\binom Nn}
$$

ここで、

$$
\begin{aligned}
x\,\binom Mx&=M\,\binom{M-1}{x-1}\\
\binom Nn&=\frac{N}{n}\,\binom{N-1}{n-1}
\end{aligned}
$$

であるから、

$$
E[X]=\frac{nM}{N}\sum_x
\frac{\binom{M-1}{x-1}\,\binom{N-M}{n-x}}{\binom{N-1}{n-1}}
$$

となる。

$\frac{\binom{M-1}{x-1}\,\binom{N-M}{n-x}}{\binom{N-1}{n-1}}$ は、全体が $N-1$ 個、そのうち赤玉が $M-1$ 個ある集団から $n-1$ 個を非復元抽出したとき、赤玉が $x-1$ 個得られる超幾何分布の確率質量関数である。したがって、その総和は $1$ なので、

$$
E[X]=\frac{nM}{N}
$$

である。

次に分散を求めるため、まず $E[X(X-1)]$ を求める。$N>1$ とし、$n,M\ge2$ の場合を考える。

$$
E[X(X-1)]=\sum_x x(x-1)
\frac{\binom Mx\,\binom{N-M}{n-x}}{\binom Nn}
$$

ここで、

$$
\begin{aligned}
x(x-1)\,\binom Mx&=M(M-1)\,\binom{M-2}{x-2}\\
\binom Nn&=\frac{N(N-1)}{n(n-1)}\,\binom{N-2}{n-2}
\end{aligned}
$$

であるから、

$$
E[X(X-1)]=\frac{n(n-1)M(M-1)}{N(N-1)}
\sum_x\frac{\binom{M-2}{x-2}\,\binom{N-M}{n-x}}{\binom{N-2}{n-2}}
$$

となる。

$\frac{\binom{M-2}{x-2}\,\binom{N-M}{n-x}}{\binom{N-2}{n-2}}$ は、全体が $N-2$ 個、そのうち赤玉が $M-2$ 個ある集団から $n-2$ 個を非復元抽出したとき、赤玉が $x-2$ 個得られる超幾何分布の確率質量関数である。したがって、その総和は $1$ なので、

$$
E[X(X-1)]=\frac{n(n-1)M(M-1)}{N(N-1)}
$$

である。$n=1$ または $M\le1$ のときも $X(X-1)=0$ であり、上の式は成り立つ。

$$
\begin{aligned}
E[X^2]&=E[X(X-1)]+E[X]\\
&=\frac{n(n-1)M(M-1)}{N(N-1)}+\frac{nM}{N}
\end{aligned}
$$

したがって、

$$
\begin{aligned}
V[X]&=E[X^2]-E[X]^2\\
&=\frac{n(n-1)M(M-1)}{N(N-1)}
+\frac{nM}{N}-\left(\frac{nM}{N}\right)^2\\
&=n\frac{M}{N}\left(1-\frac{M}{N}\right)\frac{N-n}{N-1}
\end{aligned}
$$

となる。（2）の復元抽出における分散は、

$$
V_{\text{復元}}[X]=n\frac{M}{N}\left(1-\frac{M}{N}\right)
$$

であった。したがって、

$$
V_{\text{非復元}}[X]=V_{\text{復元}}[X]\frac{N-n}{N-1}
$$

となる。ここで $n>1$ ならば $\frac{N-n}{N-1}<1$ であるから、$0<M<N$ のとき、

$$
V_{\text{非復元}}[X]<V_{\text{復元}}[X]
$$

である。この $\frac{N-n}{N-1}$ を有限母集団修正という。

非復元抽出では、一度取り出した玉を戻さないため、ある抽出で赤玉を引くと、その後に赤玉を引く確率が低下する。例えば、最初に赤玉を引いたあとは、次に赤玉を引く確率が $M/N$ から $(M-1)/(N-1)$ へ下がる。このように抽出結果の間に負の依存関係が生じるため、復元抽出よりもばらつきが小さくなり、その効果が有限母集団修正 $\frac{N-n}{N-1}$ として現れる。

:::supplement

$n=1$ のときは、復元・非復元で分散が等しい。$M=0$ または $M=N$ のときは赤玉の個数が確定するので、どちらの分散も $0$ である。$N=1$ の場合も、赤玉の個数は確定する。

:::

::::
