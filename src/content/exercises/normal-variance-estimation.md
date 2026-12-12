---
title: "推定量の性質の演習｜正規母分散の最尤・不偏・一致・有効性"
description: "統計検定1級のオリジナル演習。正規母分散の推定量を比べ、不偏性・一致性・有効性の違いとデルタ法による漸近分散を整理する。ヒント・詳細解答付き。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-11'
topic: estimation
tags: ["最尤推定", "不偏分散", "クラメール・ラオの下限", "デルタ法"]
level: advanced
related:
  - section: theory
    id: normal-variance-estimation
---

## 問題文

$X_1,\dots,X_n$ を，パラメータ未知の正規分布 $N(\mu,\sigma^2)$ からの無作為標本とし，標本平均を $\bar X$，不偏分散を $S^2$ とする。

**(1)** 不偏分散 $S^2$ は，母分散 $\sigma^2$ の最尤推定量か

**(2)** 不偏分散 $S^2$ は，母分散 $\sigma^2$ の不偏推定量か

**(3)** 不偏分散 $S^2$ は，母分散 $\sigma^2$ の一致推定量か

これ以降の設問では，母平均 $\mu=0$ を既知とする。

**(4)** $\bar Y=|\bar X|$ の期待値を求め，$\bar Y$を用いて母分散 $\sigma^2$ のモーメント推定量 $S_0^2$ を求めよ

**(5)** 不偏分散 $S^2$ および推定量 $S_0^2$ は，母分散 $\sigma^2$ の有効推定量か

**(6)** 推定量 $S_0^2$ の $S^2$ に対する漸近相対効率を求めよ

## ヒント

:::hint

尤度の分母と不偏分散の分母を区別します。絶対値を取ってから平均する場合と、平均してから絶対値を取る場合では分布が異なります。

:::

## 解答・詳細解説

::::solution

**(1) 最尤推定量**

$v=\sigma^2$、$Q=\sum_{i=1}^n(X_i-\bar X)^2$ とおく。

$$
\begin{aligned}
\sum_{i=1}^n(X_i-\mu)^2&=Q+n(\bar X-\mu)^2,\\
\ell(\mu,v)&=-\frac n2\log(2\pi v)
 -\frac{Q+n(\bar X-\mu)^2}{2v},\\
\hat\mu&=\bar X,\qquad
\frac{\partial}{\partial v}\ell(\bar X,v)
=\frac{Q-nv}{2v^2}.
\end{aligned}
$$

$Q>0$ は確率1で成り立つ。導関数は $v<Q/n$ で正、$v>Q/n$ で負であるから、

$$
\widehat{\sigma^2}_{\mathrm{ML}}=\frac Qn
=\frac{n-1}{n}S^2\ne S^2.
$$

したがって $S^2$ は最尤推定量ではない。

**(2) 不偏性**

$$
V=\frac{(n-1)S^2}{\sigma^2}\sim\chi^2_{n-1},\qquad
E[S^2]=\frac{\sigma^2}{n-1}E[V]
=\frac{\sigma^2}{n-1}(n-1)=\sigma^2.
$$

よって $S^2$ は不偏推定量である。

**(3) 一致性**

（2）の $V$ について $\operatorname{Var}(V)=2(n-1)$ であるから、

$$
\begin{aligned}
\operatorname{Var}(S^2)
 &=\left(\frac{\sigma^2}{n-1}\right)^2 2(n-1)
   =\frac{2\sigma^4}{n-1},\\
P(|S^2-\sigma^2|\ge\varepsilon)
 &\le \frac{\operatorname{Var}(S^2)}{\varepsilon^2}
   =\frac{2\sigma^4}{(n-1)\varepsilon^2}\longrightarrow0
   \quad(\varepsilon>0).
\end{aligned}
$$

したがって $S^2\xrightarrow{p}\sigma^2$ である。

**(4) 設問にある $|\bar X|$ を使う場合**

$Z=\sqrt n\,\bar X/\sigma\sim N(0,1)$ とおく。標準正規密度 $\phi$ について $\phi'(z)=-z\phi(z)$ であるから、

$$
\begin{aligned}
E|\bar X|
 &=\frac{\sigma}{\sqrt n}\,2\int_0^\infty z\phi(z)\,dz\\
 &=\frac{2\sigma}{\sqrt n}\phi(0)
   =\sigma\sqrt{\frac{2}{\pi n}}.
\end{aligned}
$$

モーメント方程式 $|\bar X|=\sigma\sqrt{2/(\pi n)}$ を二乗すると、$S_0^2=(\pi n/2)\bar X^2$ を得る。

**(5) 有効性**

$S_0^2=(\pi\sigma^2/2)Z^2$、$Z^2\sim\chi^2_1$ より、

$$
E[S_0^2]=\frac{\pi\sigma^2}{2}E[Z^2]
 =\frac{\pi\sigma^2}{2}\ne\sigma^2.
$$

よって $S_0^2$ は不偏でない。$\mu=0$ を既知としたときの $v=\sigma^2$ の情報量と、$S^2$ の分散を比較する。

$$
\begin{aligned}
I_n(v)
 &=\operatorname{Var}\!\left(-\frac n{2v}+\frac{\sum_iX_i^2}{2v^2}\right)
   =\frac{2nv^2}{4v^4}=\frac n{2v^2},\\
\operatorname{Var}(S^2)&=\frac{2v^2}{n-1}>\frac{2v^2}{n}=\frac1{I_n(v)}.
\end{aligned}
$$

したがって、いずれも有効推定量ではない。

**(6) 漸近相対効率**

$$
S_0^2\sim\frac{\pi\sigma^2}{2}\chi^2_1,\qquad
\operatorname{Var}(S_0^2)
=\left(\frac{\pi\sigma^2}{2}\right)^2\!2=\frac{\pi^2\sigma^4}{2}.
$$

分布は $n$ によらず非退化なので、$S_0^2$ は一致推定量でない。通常の一致推定量同士の漸近相対効率は定義できない。

:::supplement

分散の比だけを取れば、
$\operatorname{Var}(S^2)/\operatorname{Var}(S_0^2)=4/\{\pi^2(n-1)\}\to0$ である。

設問の $|\bar X|$ は、標本平均を取ったあとで絶対値を取る。ここでは、各観測値の絶対値を取ってから平均する $A_n=n^{-1}\sum_i|X_i|$ を考える。$a=E[A_n]=\sigma\sqrt{2/\pi}$、$g(u)=\pi u^2/2$ とおくと、

$$
\begin{aligned}
\operatorname{Var}(A_n)&=\frac{\sigma^2(1-2/\pi)}n,\\
E[g(A_n)]&=\frac{\pi}{2}\{\operatorname{Var}(A_n)+a^2\}
 =\sigma^2+\frac{\sigma^2(\pi/2-1)}n,\\
\sqrt n\{g(A_n)-\sigma^2\}
 &\xrightarrow{d}N(0,\,[g'(a)]^2\sigma^2(1-2/\pi))\\
 &=N(0,\,2(\pi-2)\sigma^4).
\end{aligned}
$$

この場合の $S^2$ に対する漸近相対効率は $2\sigma^4/\{2(\pi-2)\sigma^4\}=1/(\pi-2)\approx0.876$ である。

:::

::::
