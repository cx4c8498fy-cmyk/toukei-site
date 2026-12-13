---
title: 標本調査の演習｜層化抽出と二段抽出の標本平均の分散
description: 統計検定1級のオリジナル演習。全国テストの地域別サンプリングで、比例配分の層化抽出と二段抽出を単純無作為抽出と比較する。
publishedDate: '2026-11-30'
updatedDate: '2026-12-13'
topic: estimation
level: advanced
tags: [標本調査, 層化抽出, 二段抽出, 単純無作為抽出, 全分散の公式]
related:
  - section: theory
    id: survey-sampling-variance
---

## 問題文

$K$ 地域から合計 $N$ 人が受験した全国統一テストの得点を $X$ とする。全体の平均点を調べるため、次の2通りの方法で $n$ 人を抽出し、その標本平均を推定量とする。

- **方法1**：各地域から、受験者数の割合に比例する人数 $n_k$ を無作為に抽出する。
- **方法2**：$K$ 地域から1地域を無作為に選び、その地域から $n$ 人を無作為に抽出する。

全体の平均と分散は $\mu,\sigma^2$、地域 $k$ の平均と分散は $\mu_k,\sigma_k^2$ とする。各地域の受験者数は十分大きく、有限母集団修正は無視できるとする。

1. どちらも単純無作為抽出ではない理由を説明せよ。
2. 方法1での標本平均の分散を求めよ。
3. 単純無作為抽出と方法1の分散の差を求め、どのようなときに差が小さくなるか説明せよ。
4. 方法2での標本平均の分散を求めよ。
5. 各地域の受験者数が等しいとき、単純無作為抽出と方法2の分散の差を求め、どのようなときに差が小さくなるか説明せよ。
6. 方法1、方法2それぞれの利点と欠点を説明せよ。

## ヒント

:::hint

方法1では地域別の標本平均を重み付きで足します。方法2では先に選んだ地域に条件を置き、その後で全分散の公式を使います。

:::

## 解答・詳細解説

::::solution

地域 $k$ の受験者数を $N_k$、全受験者に占める割合を $w_k=N_k/N$ とする。以下、単純無作為抽出を SRS と書く。分散の計算では、問題文に従って有限母集団修正を省く。

**(1) 単純無作為抽出との違い**

SRS で $N$ 人から重複なく $n$ 人を抽出するとき、$n$ 人からなるどの組も確率 $1/\binom Nn$ で選ばれる。以下、この設問では複数の地域があり、$n\ge2$ とする。

方法1では、地域ごとの人数がすべて $n_k$ に一致する組だけが選ばれる。比例配分に合う組の抽出確率は正だが、配分から外れる組の抽出確率は $0$ である。

方法2では、一つの地域に収まる組の抽出確率は正だが、複数地域にまたがる組の抽出確率は $0$ である。したがって、どちらの方法も SRS ではない。

:::supplement

**一人ずつの確率と、組全体の確率**

方法1では、地域 $k$ に属する一人が標本に入る確率は $n_k/N_k=n/N$ であり、どの受験者も同じである。SRS の判定に必要なのは、$n$ 人の**組全体**が等確率で選ばれることである。

例えば、A地域とB地域に2人ずついて、各地域から1人ずつ選ぶとする。誰もが確率 $1/2$ で選ばれるが、A地域の二人組が選ばれる確率は $0$、AとBから一人ずつの特定の組が選ばれる確率は $1/4$ である。4人から2人を SRS で選ぶ場合は、どちらの組も確率 $1/6$ で選ばれる。 [カナダ統計局の抽出法の解説](https://www150.statcan.gc.ca/n1/edu/power-pouvoir/ch13/prob/5214899-eng.htm)

:::

**(2) 方法1の分散**

地域 $k$ の標本内の得点を $X_{k1},\ldots,X_{kn_k}$、その標本平均を $\bar X_k$ とする。全標本の平均は

$$
\begin{aligned}
\bar X
&=\frac1n\sum_{k=1}^K\sum_{i=1}^{n_k}X_{ki}\\
&=\sum_{k=1}^K\frac{n_k}{n}\bar X_k .
\end{aligned}
$$

各地域での抽出は互いに独立であり、有限母集団修正を省くと $\operatorname{Var}(\bar X_k)=\sigma_k^2/n_k$ である。したがって、

$$
\begin{aligned}
\operatorname{Var}_1(\bar X)
&=\operatorname{Var}\!\left(\sum_k\frac{n_k}{n}\bar X_k\right)\\
&=\sum_k\frac{n_k^2}{n^2}
  \operatorname{Var}\!\left(\frac1{n_k}\sum_{i=1}^{n_k}X_{ki}\right)\\
&=\sum_k\frac{n_k^2}{n^2}\frac{\sigma_k^2}{n_k}\\
&=\boxed{\frac1{n^2}\sum_k n_k\sigma_k^2}.
\end{aligned}
$$

:::supplement

地域間の独立性は、異なる地域の標本平均の共分散を $0$ にするために使う。一つの地域の中では非復元抽出なので、正確には地域標本平均の分散は

$$
\operatorname{Var}(\bar X_k)
=\frac{\sigma_k^2}{n_k}\frac{N_k-n_k}{N_k-1}
$$

である。ここで $\sigma_k^2$ は地域内の偏差平方和を $N_k$ で割った母分散である。この問題では、抽出割合が小さいとして右端の有限母集団修正を $1$ とみなす。 [有限母集団修正の理論解説](/theory/binomial-hypergeometric/)

:::

**(3) 方法1と単純無作為抽出の比較**

地域 $k$ の全受験者の得点を $x_{k1},\ldots,x_{kN_k}$ とする。比例配分より $n_k/N_k=n/N$ なので、

$$
\begin{aligned}
\sum_k n_k\sigma_k^2
&=\sum_k\frac{n_k}{N_k}\sum_{i=1}^{N_k}(x_{ki}-\mu_k)^2\\
&=\frac nN\sum_k\sum_{i=1}^{N_k}
   \{(x_{ki}-\mu)+(\mu-\mu_k)\}^2 .
\end{aligned}
$$

この二乗を展開する。地域 $k$ について $\sum_{i=1}^{N_k}(x_{ki}-\mu)=N_k(\mu_k-\mu)$ だから、交差項の和は

$$
\begin{aligned}
2\sum_{i=1}^{N_k}(x_{ki}-\mu)(\mu-\mu_k)
&=2N_k(\mu_k-\mu)(\mu-\mu_k)\\
&=-2N_k(\mu-\mu_k)^2 .
\end{aligned}
$$

また、$\sum_{i=1}^{N_k}(\mu-\mu_k)^2=N_k(\mu-\mu_k)^2$ であり、$\sum_k\sum_{i=1}^{N_k}(x_{ki}-\mu)^2=N\sigma^2$ である。したがって、

$$
\begin{aligned}
\sum_k n_k\sigma_k^2
&=\frac nN\left\{N\sigma^2+\sum_k N_k(\mu-\mu_k)^2
                 -2\sum_k N_k(\mu-\mu_k)^2\right\}\\
&=n\sigma^2-\frac nN\sum_k N_k(\mu-\mu_k)^2 .
\end{aligned}
$$

SRS の標本平均の分散は $\operatorname{Var}_{\mathrm{SRS}}(\bar X)=\sigma^2/n$ である。(2) より、

$$
\begin{aligned}
\operatorname{Var}_1(\bar X)-\operatorname{Var}_{\mathrm{SRS}}(\bar X)
&=\frac1{n^2}\sum_k n_k\sigma_k^2-\frac{\sigma^2}{n}\\
&=\frac{\sigma^2}{n}-\frac1{nN}\sum_k N_k(\mu-\mu_k)^2
  -\frac{\sigma^2}{n}\\
&=-\frac1{nN}\sum_k N_k(\mu-\mu_k)^2\le0 .
\end{aligned}
$$

各地域の平均 $\mu_k$ が全体平均 $\mu$ に近いほど、差の絶対値は小さい。すべての地域の平均が等しければ、分散の差は $0$ になる。

:::supplement

方法1では、標本に占める各地域の割合が母集団での割合と同じになるように固定される。SRS では抽出のたびに地域別の人数が変わり得るため、地域平均に差があると、その構成の変動も標本平均のばらつきに加わる。(3) で差し引いた項がその成分に当たる。

:::

**(4) 方法2の分散**

選ばれた地域を $J$ とする。$P(J=k)=1/K$ であり、地域 $k$ が選ばれたときは、その地域から $n$ 人を抽出する。したがって、

$$
E[\bar X\mid J=k]=\mu_k,\qquad
\operatorname{Var}(\bar X\mid J=k)=\frac{\sigma_k^2}{n}.
$$

$\bar\mu_K=K^{-1}\sum_k\mu_k$ とすると、全期待値の公式より $E[\bar X]=E[\mu_J]=\bar\mu_K$ である。全分散の公式を用いると、

$$
\begin{aligned}
\operatorname{Var}_2(\bar X)
&=E[\operatorname{Var}(\bar X\mid J)]
  +\operatorname{Var}(E[\bar X\mid J])\\
&=E\!\left[\frac{\sigma_J^2}{n}\right]
  +E[(\mu_J-\bar\mu_K)^2]\\
&=\boxed{\frac1{nK}\sum_k\sigma_k^2
  +\frac1K\sum_k(\mu_k-\bar\mu_K)^2}.
\end{aligned}
$$

:::supplement

第1項は同じ地域で標本を取り直したときのばらつき、第2項は選ばれる地域が変わったときのばらつきである。第2項には $n$ が入らないので、1地域から調べる人数を増やしても、地域選択に由来するばらつきは残る。

地域を等確率で選ぶと、標本平均の期待値は地域平均の単純平均 $\bar\mu_K$ になる。一方、全受験者の平均は、受験者数で重みを付けた $\mu=\sum_k w_k\mu_k$ である。地域の受験者数が等しければ、この二つの平均は一致する。

:::

**(5) 地域の規模が等しい場合**

$N_k=N/K$ であるから、方法1での比例配分は $n_k=n/K$ であり、$\bar\mu_K=\mu$ である。(3) の分散の差の式を SRS の分散について解くと、

$$
\begin{aligned}
\operatorname{Var}_{\mathrm{SRS}}(\bar X)
&=\frac1{n^2}\sum_k n_k\sigma_k^2
  +\frac1{nN}\sum_k N_k(\mu-\mu_k)^2\\
&=\frac1{nK}\sum_k\sigma_k^2
  +\frac1{nK}\sum_k(\mu-\mu_k)^2 .
\end{aligned}
$$

(4) の式で $\bar\mu_K=\mu$ とし、この分散を引くと、地域内の分散の項が相殺される。よって、

$$
\begin{aligned}
\operatorname{Var}_2(\bar X)-\operatorname{Var}_{\mathrm{SRS}}(\bar X)
&=\left(\frac1K-\frac1{nK}\right)\sum_k(\mu-\mu_k)^2\\
&=\boxed{\frac{n-1}{nK}\sum_k(\mu-\mu_k)^2}\ge0 .
\end{aligned}
$$

各地域の平均が全体平均に近いほど、この差は小さくなる。すべての地域の平均が等しければ、分散の差は $0$ になる。

**(6) 方法選択の利点と欠点**

**方法1**は比例配分の層化抽出である。地域間で平均点が異なる場合、(3) より標本平均の分散を SRS より小さくできる。一方、配分を決めるには地域別の受験者数を事前に把握し、各地域で抽出と調査を行う必要がある。

**方法2**は、地域を選び、その地域から受験者を選ぶ二段抽出である。調査を1地域に絞れるので、対面調査などでは移動や調査員の手配にかかる費用を抑えやすい。一方、(5) のように受験者数が等しい場合でも、地域平均に差があれば SRS より分散が大きくなる。受験者数と地域平均が地域によって異なる場合は、全国平均に対して偏りが生じることもある。

::::
