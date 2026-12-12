---
title: "負の二項分布の演習｜ポアソン・ガンマ混合とモーメント法"
description: "統計検定1級のオリジナル演習。ポアソン分布の率をガンマ分布で混合し、負の二項分布の確率質量関数、平均・分散、推定量を導く。ヒント・詳細解答付き。"
publishedDate: '2026-11-30'
updatedDate: '2026-12-12'
topic: probability
tags: ["負の二項分布", "ポアソン分布", "ガンマ分布", "混合分布", "モーメント法"]
level: advanced
related:
  - section: theory
    id: negative-binomial
---

## 問題文

確率変数 $X$ はポアソン分布 $\mathrm{Po}(\lambda)$ に従い、確率変数 $Y$ は形状 $\alpha$、率 $\beta$ のガンマ分布 $\mathrm{Ga}(\alpha,\beta)$ に従う。

**(1)** $X$ の確率質量関数 $f(x)$ を答え、期待値と分散を求めよ

**(2)** $Y$ の確率密度関数 $g(y)$ を答え、期待値と分散を求めよ

**(3)** $X$ が従うポアソン分布のパラメータ $\lambda$ がガンマ分布 $\mathrm{Ga}(\alpha,\beta)$ に従うとき、確率変数 $X$ が従う確率質量関数 $h(x)$ を求めよ

**(4)** 上のとき、$X$ の期待値と分散を求めよ

**(5)** $X_1,\ldots,X_n$ は確率質量関数 $h(x)$ に従う互いに独立な確率変数とする。これを用いて、パラメータ $\alpha,\beta$ の推定量 $\hat{\alpha},\hat{\beta}$ をモーメント法により求めよ

## ヒント

:::hint

混合の確率は条件付き確率をガンマ密度で平均します。分散には、条件付き二次モーメントか全分散の公式を使います。

:::

## 解答・詳細解説

::::solution

**(1) ポアソン分布**

$X\sim\mathrm{Po}(\lambda)$ より、確率質量関数は

$$
f(x)=P(X=x)=\frac{e^{-\lambda}\lambda^x}{x!}
\quad(x=0,1,2,\ldots)
$$

である。期待値は、$x=0$ の項が $0$ であり、$x\ge1$ で $x/x!=1/(x-1)!$ なので、

$$
\begin{aligned}
E[X]&=\sum_{x=0}^{\infty}x\frac{e^{-\lambda}\lambda^x}{x!}\\
&=e^{-\lambda}\sum_{x=1}^{\infty}\frac{\lambda^x}{(x-1)!}\\
&=\lambda e^{-\lambda}\sum_{x=1}^{\infty}\frac{\lambda^{x-1}}{(x-1)!}.
\end{aligned}
$$

$k=x-1$ とおくと、指数関数のマクローリン展開 $\sum_{k=0}^{\infty}\lambda^k/k!=e^\lambda$ から、

$$
E[X]=\lambda e^{-\lambda}e^\lambda=\lambda.
$$

分散を求めるため、$E[X(X-1)]$ を計算する。$x=0,1$ の項は $0$ である。

$$
\begin{aligned}
E[X(X-1)]&=\sum_{x=0}^{\infty}x(x-1)\frac{e^{-\lambda}\lambda^x}{x!}\\
&=e^{-\lambda}\sum_{x=2}^{\infty}\frac{\lambda^x}{(x-2)!}\\
&=\lambda^2e^{-\lambda}\sum_{x=2}^{\infty}\frac{\lambda^{x-2}}{(x-2)!}\\
&=\lambda^2e^{-\lambda}e^\lambda=\lambda^2.
\end{aligned}
$$

したがって、

$$
\begin{aligned}
E[X^2]&=E[X(X-1)]+E[X]=\lambda^2+\lambda,\\
\operatorname{Var}(X)&=E[X^2]-E[X]^2
=\lambda^2+\lambda-\lambda^2=\lambda.
\end{aligned}
$$

**(2) ガンマ分布**

形状 $\alpha>0$、率 $\beta>0$ のガンマ分布の密度は、

$$
g(y)=\frac{\beta^\alpha}{\Gamma(\alpha)}y^{\alpha-1}e^{-\beta y}
\quad(y>0)
$$

であり、$y\le0$ では $0$ である。ガンマ関数の定義 $\Gamma(s)=\int_0^\infty e^{-t}t^{s-1}\,dt$ と、置換 $t=by$、$dy=dt/b$ により、$s,b>0$ について、

$$
\int_0^\infty e^{-by}y^{s-1}\,dy
=\int_0^\infty e^{-t}(t/b)^{s-1}\frac{dt}{b}
=\frac{\Gamma(s)}{b^s}\qquad\text{(A)}
$$

を得る。期待値では式 (A) に $s=\alpha+1$、$b=\beta$ を代入する。

$$
\begin{aligned}
E[Y]&=\int_0^\infty y\,g(y)\,dy\\
&=\frac{\beta^\alpha}{\Gamma(\alpha)}
  \int_0^\infty e^{-\beta y}y^\alpha\,dy\\
&=\frac{\beta^\alpha}{\Gamma(\alpha)}
  \frac{\Gamma(\alpha+1)}{\beta^{\alpha+1}}\\
&=\frac{\alpha}{\beta}.
\end{aligned}
$$

最後に $\Gamma(\alpha+1)=\alpha\Gamma(\alpha)$ を使った。同様に式 (A) に $s=\alpha+2$、$b=\beta$ を代入すると、

$$
\begin{aligned}
E[Y^2]
&=\frac{\beta^\alpha}{\Gamma(\alpha)}
  \int_0^\infty e^{-\beta y}y^{\alpha+1}\,dy\\
&=\frac{\beta^\alpha}{\Gamma(\alpha)}
  \frac{\Gamma(\alpha+2)}{\beta^{\alpha+2}}
=\frac{\alpha(\alpha+1)}{\beta^2}.
\end{aligned}
$$

したがって、

$$
\begin{aligned}
\operatorname{Var}(Y)
&=E[Y^2]-E[Y]^2\\
&=\frac{\alpha(\alpha+1)}{\beta^2}-\frac{\alpha^2}{\beta^2}\\
&=\frac{\alpha}{\beta^2}.
\end{aligned}
$$

**(3) 混合後の確率質量関数**

ランダムな率を $\Lambda$、その値を $\lambda$ と書く。$X\mid\Lambda=\lambda\sim\mathrm{Po}(\lambda)$、$\Lambda\sim\mathrm{Ga}(\alpha,\beta)$ より、

$$
\begin{aligned}
f(x\mid\lambda)&=\frac{e^{-\lambda}\lambda^x}{x!},\\
g(\lambda)&=\frac{\beta^\alpha}{\Gamma(\alpha)}
             \lambda^{\alpha-1}e^{-\beta\lambda}
\end{aligned}
$$

である。$\Lambda$ の取りうる値について条件付き確率を平均すると、$X$ の周辺確率質量関数は

$$
\begin{aligned}
h(x)&=\int_0^\infty f(x\mid\lambda)g(\lambda)\,d\lambda\\
&=\int_0^\infty\frac{e^{-\lambda}\lambda^x}{x!}
  \frac{\beta^\alpha}{\Gamma(\alpha)}
  \lambda^{\alpha-1}e^{-\beta\lambda}\,d\lambda\\
&=\frac{\beta^\alpha}{x!\Gamma(\alpha)}
  \int_0^\infty e^{-(\beta+1)\lambda}\lambda^{x+\alpha-1}\,d\lambda.
\end{aligned}
$$

（2）の式 (A) に $s=x+\alpha$、$b=\beta+1$ を代入すると、積分は $\Gamma(x+\alpha)/(\beta+1)^{x+\alpha}$ になる。よって、

$$
\begin{aligned}
h(x)&=\frac{\Gamma(x+\alpha)}{\Gamma(\alpha)x!}
       \frac{\beta^\alpha}{(\beta+1)^{x+\alpha}}\\
&=\frac{\Gamma(x+\alpha)}{\Gamma(\alpha)x!}
  \left(\frac{\beta}{\beta+1}\right)^\alpha
  \left(\frac{1}{\beta+1}\right)^x
  \quad(x=0,1,2,\ldots).
\end{aligned}
$$

:::supplement

$p=\beta/(\beta+1)$ とおくと、$1-p=1/(\beta+1)$、$\beta=p/(1-p)$ である。したがって、

$$
h(x)=\frac{\Gamma(x+\alpha)}{\Gamma(\alpha)x!}p^\alpha(1-p)^x
$$

となり、負の二項分布の確率質量関数の形になる。

:::

**(4) 混合後の平均と分散**

全期待値の公式と（1）、（2）より、

$$
E[X]=E[E[X\mid\Lambda]]=E[\Lambda]=\frac{\alpha}{\beta}.
$$

:::supplement

全期待値は、率を固定したときの平均を、率の分布で重み付けして平均する計算である。各班の平均点を班の人数の割合で重み付けすると、クラス全体の平均点になるのと同じ考え方である。

:::

ポアソン分布では、率を固定したときの期待値と分散がともに $\Lambda$ である。したがって、

$$
E[X^2\mid\Lambda]
=\operatorname{Var}(X\mid\Lambda)+E[X\mid\Lambda]^2
=\Lambda+\Lambda^2.
$$

もう一度全期待値を使うと、

$$
E[X^2]=E[E[X^2\mid\Lambda]]=E[\Lambda]+E[\Lambda^2].
$$

ここで、

$$
\begin{aligned}
E[\Lambda^2]
&=\operatorname{Var}(\Lambda)+E[\Lambda]^2\\
&=\frac{\alpha}{\beta^2}+\frac{\alpha^2}{\beta^2}
=\frac{\alpha(\alpha+1)}{\beta^2}.
\end{aligned}
$$

よって $E[X^2]=\alpha/\beta+\alpha(\alpha+1)/\beta^2$ である。したがって、

$$
\begin{aligned}
\operatorname{Var}(X)
&=E[X^2]-E[X]^2\\
&=\frac{\alpha}{\beta}+\frac{\alpha(\alpha+1)}{\beta^2}
  -\frac{\alpha^2}{\beta^2}\\
&=\frac{\alpha}{\beta}+\frac{\alpha}{\beta^2}
=\frac{\alpha(\beta+1)}{\beta^2}.
\end{aligned}
$$

:::alternative

**（4）全分散の公式を使う。**

$$
\begin{aligned}
\operatorname{Var}(X)
&=E[\operatorname{Var}(X\mid\Lambda)]
  +\operatorname{Var}(E[X\mid\Lambda])\\
&=E[\Lambda]+\operatorname{Var}(\Lambda)\\
&=\frac{\alpha}{\beta}+\frac{\alpha}{\beta^2}.
\end{aligned}
$$

第1項は率を固定した場合の分散の平均であり、第2項は率そのもののばらつきである。

:::

**(5) モーメント推定**

標本平均 $\bar X$ と、分母を $n$ とする標本分散 $S^2$ を

$$
\bar X=\frac1n\sum_{i=1}^n X_i,\qquad
S^2=\frac1n\sum_{i=1}^n(X_i-\bar X)^2
$$

と定める。（4）の母平均・母分散と対応させると、

$$
\bar X=\frac{\alpha}{\beta},\qquad
S^2=\frac{\alpha(\beta+1)}{\beta^2}
=\frac{\alpha}{\beta}+\frac{\alpha}{\beta^2}.
$$

第2式から第1式を引くと、

$$
S^2-\bar X=\frac{\alpha}{\beta^2}=\frac{\bar X}{\beta}.
$$

この式で $\beta$ を解き、$\alpha=\beta\bar X$ に代入すると、

$$
\hat\beta=\frac{\bar X}{S^2-\bar X},\qquad
\hat\alpha=\hat\beta\bar X=\frac{\bar X^2}{S^2-\bar X}
$$

を得る。

:::supplement

推定量が有限かつ正になる条件は $\bar X>0$、$S^2>\bar X$ である。母分散が母平均を上回るのは、混合する率の分散 $\operatorname{Var}(\Lambda)$ が加わるためである。

:::

::::
