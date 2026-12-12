---
title: "ポアソン過程｜到着台数・待ち時間と到着率の推定"
description: "統計検定1級対策。ポアソン分布で到着数を数え、指数・ガンマ分布で待ち時間を測る理由、平均・分散、到着率の推定を解説する。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-12'
topic: probability
tags: ["ポアソン過程", "ポアソン分布", "指数分布", "ガンマ分布", "信頼区間"]
related:
  - section: theory
    id: beta-gamma-independence
  - section: theory
    id: negative-binomial
---

## ポアソン過程とは

一定の率 $\lambda>0$ のポアソン過程は、重ならない区間の到着回数が独立で、長さ $t$ の区間での到着回数が平均 $\lambda t$ のポアソン分布に従う計数過程である。同じ過程でも、次の到着までの時間は指数分布、所定の件数が到着するまでの時間はガンマ分布で表せる。例えば時間帯をそろえた受付への来訪や、一定条件での故障の発生をモデル化するときに使う。 [ポアソン過程と待ち時間](https://online.stat.psu.edu/stat414/Lesson15)

## 到着回数のモデル

長さ $t$ の区間を $m$ 個に分ける。1区間の長さ $\Delta t=t/m$ が小さいとき、1件の確率は $\lambda\Delta t+o(\Delta t)$、2件以上の確率は $o(\Delta t)$ である。区間数を増やすと、2件以上が生じる小区間がある確率は高々 $m\,o(t/m)\to0$ となる。各小区間に到着があるかを数える二項分布の平均は $\lambda t$ に近づくため、[二項分布のポアソン極限](/theory/binomial-hypergeometric/)から、

$$
P(N(t)=k)=e^{-\lambda t}\frac{(\lambda t)^k}{k!},
\qquad k=0,1,2,\ldots
$$

となる。平均を $m_t=\lambda t$ とおくと、指数級数から確率母関数は $E[s^{N(t)}]=e^{m_t(s-1)}$ である。$s=1$ での1階・2階微分はそれぞれ $m_t,m_t^2$ なので、

$$
E[N(t)]=m_t,\qquad
\operatorname{Var}(N(t))=m_t^2+m_t-m_t^2=m_t.
$$

## 待ち時間の分布

最初の到着までの時間を $T_1$ とする。$t$ まで一度も到着しないことが $T_1>t$ なので、

$$
P(T_1>t)=P(N(t)=0)=e^{-\lambda t},\qquad
f_{T_1}(t)=\lambda e^{-\lambda t}\quad(t>0).
$$

これが率 $\lambda$ の指数分布である。生存関数を積分すると $E[T_1]=\int_0^\infty e^{-\lambda t}\,dt=1/\lambda$ となる。二乗の期待値は $2\int_0^\infty t e^{-\lambda t}\,dt=2/\lambda^2$ なので、分散は $1/\lambda^2$ である。

$r$ 回目の到着までの時間を $T_r$ とすると、$\{T_r>t\}$ は $t$ までの到着が $r-1$ 件以下である事象である。

$$
P(T_r>t)=e^{-\lambda t}\sum_{k=0}^{r-1}\frac{(\lambda t)^k}{k!}.
$$

これを微分すると、指数関数の微分で出る項と和の微分で出る項が相殺され、一番次数の高い項が残る。

$$
f_{T_r}(t)=-\frac{d}{dt}P(T_r>t)
=\frac{\lambda^r}{(r-1)!}t^{r-1}e^{-\lambda t}\quad(t>0).
$$

これは形状 $r$、率 $\lambda$ のガンマ密度である。同じ率の独立な指数待ち時間 $r$ 個を足したものでもあるため、$E[T_r]=r/\lambda$、$\operatorname{Var}(T_r)=r/\lambda^2$ である。

<figure>
  <img src="/images/poisson-process-shapes.png" alt="上は平均1と5のポアソン分布。平均5の方が件数の大きい側に広がる。下は同じ到着率2での最初と3回目の待ち時間の密度で、最初の密度は0付近が高く、3回目の密度は1付近に山を持つ。" width="900" height="800" loading="lazy" />
  <figcaption>上は整数の到着数の確率質量、下は連続な待ち時間の密度である。待ち時間の確率は、曲線の高さを区間で積分して求める。</figcaption>
</figure>

## 到着率の推定

観測時間を $T$ とすると、$\hat\lambda=N(T)/T$ である。$N(T)$ の平均と分散が $\lambda T$ なので、$E[\hat\lambda]=\lambda$、$\operatorname{Var}(\hat\lambda)=\lambda/T$ である。正規近似ではこの未知の分散にも $\hat\lambda$ を代入する。

## 同じ到着を回数と待ち時間の両側から見る

平均して1時間に4件の到着があるポアソン過程を考える。30分間の期待回数は $4\cdot0.5=2$ である。したがって30分以内に少なくとも1件到着する確率は $1-e^{-2}\simeq0.865$ で、$P(T_1\le0.5)$ と等しい。

2件目までの待ち時間が30分を超える確率は、

$$
P(T_2>0.5)=P(N(0.5)\le1)=e^{-2}(1+2)\simeq0.406
$$

である。「$r$ 件目より前」を数えるときは $r-1$ 件までを足す。

## 到着率の推定値に時間の単位を付ける

3時間で15件を観測した場合は $\hat\lambda=5$ 件/時間である。次の30分の到着回数をこの推定値で近似するなら、ポアソン分布の平均に入れるのは $5\cdot0.5=2.5$ 件である。時刻や曜日で到着率が大きく変わるデータに使うときは、一定の率で表せる時間帯かどうかを先に確かめる。観測区間間の率のばらつきもモデルに入れる方法は、[負の二項分布のポアソン・ガンマ混合](/theory/negative-binomial/)で扱う。
