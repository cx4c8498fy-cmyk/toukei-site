---
title: 確率分布
description: 正規分布、t分布、ガンマ分布、ポアソン分布、負の二項分布、超幾何分布の公式を復習する一問一答です。
order: 2
---

## 正規分布と $t$ 分布

:::question[$X\sim N(\mu,\sigma^2)$ を標準化すると？]

$\sigma>0$ のとき、$Z=(X-\mu)/\sigma$ とすれば $Z\sim N(0,1)$ です。

:::

:::question[独立な正規変数の和も正規分布になることを、積率母関数で示すには？]

$X_i\sim N(\mu_i,\sigma_i^2)$ の積率母関数は $e^{\mu_i t+\sigma_i^2 t^2/2}$ です。独立性により和の積率母関数はそれらの積で、平均 $\sum_i\mu_i$、分散 $\sum_i\sigma_i^2$ の正規分布の式になります。

:::

:::question[標準正規変数について、$X\ge c$ の下での期待値は？]

標準正規分布の密度 $\phi$、分布関数 $\Phi$ に対して、$E(X\mid X\ge c)=\phi(c)/\{1-\Phi(c)\}$ です。分子は $\int_c^\infty x\phi(x)\,dx=\phi(c)$ になります。

:::

:::question[$W\sim F(1,\nu)$ のとき、$\sqrt W$ はどの分布に従う？]

$T\sim t(\nu)$ とすると $T^2\sim F(1,\nu)$ なので、$\sqrt W$ は $|T|$ と同じ分布です。平方根は非負で、符号を持つ $t$ 分布とは異なります。

:::

## ガンマ分布と指数分布

:::question[ガンマ分布の密度を正規化するには？]

形状 $\alpha>0$、率 $\beta>0$ では、$x^{\alpha-1}e^{-\beta x}$ を $x>0$ で正規化します。$u=\beta x$ とおくと積分は $\Gamma(\alpha)/\beta^\alpha$ なので、密度は $\beta^\alpha x^{\alpha-1}e^{-\beta x}/\Gamma(\alpha)$ です。

:::

:::question[形状 $\alpha$、率 $\beta$ のガンマ分布の期待値は？]

密度に $x$ を掛けて積分し、$u=\beta x$ とおきます。$E(X)=\Gamma(\alpha+1)/\{\beta\Gamma(\alpha)\}=\alpha/\beta$ です。

:::

:::question[同じ率の独立な指数変数の和を、2通りの方法で求めるには？]

率 $\lambda$ の指数変数 $r$ 個の和は、形状 $r$、率 $\lambda$ のガンマ分布です。積率母関数を掛けると $(\lambda/(\lambda-t))^r$ になります。畳み込みでも、形状 $k$ の密度と指数密度の積を $0$ から $x$ まで積分すると、べきが $x^{k-1}$ から $x^k$ になります。

:::

## 離散分布

:::question[ポアソン分布の確率質量関数と二項分布からの極限は？]

$p_n=\lambda/n$ のとき、固定した整数 $k\ge0$ で $\binom nk p_n^k(1-p_n)^{n-k}\to e^{-\lambda}\lambda^k/k!$ です。これが $\operatorname{Po}(\lambda)$ の確率質量関数です。

:::

:::question[ポアソン分布の平均と分散を手早く求めるには？]

$X\sim\operatorname{Po}(\lambda)$ では、指数級数を用いて $E(X)=\lambda$、$E(X(X-1))=\lambda^2$ を得ます。したがって $\operatorname{Var}(X)=\lambda^2+\lambda-\lambda^2=\lambda$ です。

:::

:::question[ポアソン分布の率をガンマ分布で混合する式は？]

$\Lambda\sim\operatorname{Ga}(\alpha,\beta)$（率 $\beta$）、$X\mid\Lambda=\lambda\sim\operatorname{Po}(\lambda)$ なら、
$P(X=k)=\int_0^\infty P(X=k\mid\Lambda=\lambda)f_\Lambda(\lambda)\,d\lambda$ です。積分すると、成功確率 $\beta/(\beta+1)$、形状 $\alpha$ の負の二項分布になります。

:::

:::question[成功 $r$ 回までの失敗数の負の二項分布は？]

成功確率が $p$ の独立な試行では、失敗数 $k$ の確率は $\binom{k+r-1}{k}p^r(1-p)^k$（$k=0,1,\ldots$）です。最後の試行を成功として固定し、その前に $r-1$ 回の成功を配置します。

:::

:::question[超幾何分布の確率質量関数は？]

$N$ 個中に赤玉が $M$ 個あり、非復元で $n$ 個選ぶとき、赤玉 $k$ 個の確率は $\binom Mk\binom{N-M}{n-k}/\binom Nn$ です。赤玉とそれ以外を選ぶ組合せを数えます。

:::
