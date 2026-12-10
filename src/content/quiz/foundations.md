---
title: 期待値・分散と計算
description: 期待値、分散、共分散、チェビシェフの不等式や大数の弱法則を確認する統計検定1級の一問一答である。
order: 1
---

## 期待値とばらつき

:::question[連続確率変数の条件付き期待値 $E(X\mid X>t)$ を積分で書くには？]

密度を $f_X$、分布関数を $F_X$ とすると、$P(X>t)>0$ のとき
$E(X\mid X>t)=\int_t^\infty x f_X(x)\,dx/\{1-F_X(t)\}$ である。条件を満たす部分で積分し、その部分の確率で割る。

:::

:::question[分散が $E(X^2)-\{E(X)\}^2$ になるのはなぜ？]

$\mu=E(X)$ とおくと、$\operatorname{Var}(X)=E((X-\mu)^2)=E(X^2)-2\mu E(X)+\mu^2=E(X^2)-\mu^2$ である。引くのは平均の二乗である。

:::

:::question[共分散を積の期待値で表すには？]

中心化した積を展開する。$\operatorname{Cov}(X,Y)=E((X-E(X))(Y-E(Y)))=E(XY)-E(X)E(Y)$ である。

:::

::::question[和の分散はいつ分散の和になる？]

$$
\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)
\iff \operatorname{Cov}(X,Y)=0
$$

である。和の分散を展開したときの差は $2\operatorname{Cov}(X,Y)$ となる。

:::supplement

$Y=-X$ のとき、$\operatorname{Var}(Y)=\operatorname{Var}(X)$、$\operatorname{Cov}(X,Y)=-\operatorname{Var}(X)$ なので、$\operatorname{Var}(X+Y)=0$ である。

:::

::::

:::question[独立同分布の $n$ 個の標本を平均すると、分散はいくつ？]

各標本の分散を $\sigma^2$ とすると、$\operatorname{Var}(\bar X)=n\sigma^2/n^2=\sigma^2/n$ である。独立性がなければ共分散項も確認する。

:::

:::question[全分散の公式で、分散はどの2項に分かれる？]

$$
\operatorname{Var}(Y)
=E\{\operatorname{Var}(Y\mid X)\}
+\operatorname{Var}\{E(Y\mid X)\}.
$$

条件内のばらつきの平均と、条件付き平均自体のばらつきである。

:::

## 不等式と収束

:::question[チェビシェフの不等式を述べると？]

平均 $\mu$、有限の分散 $\sigma^2$ を持つ $X$ について、任意の $\varepsilon>0$ に対して $P(|X-\mu|\ge\varepsilon)\le \sigma^2/\varepsilon^2$ である。$(X-\mu)^2$ にマルコフの不等式を適用する。

:::

:::question[チェビシェフの不等式で大数の弱法則を示すには？]

平均 $\mu$、有限の分散 $\sigma^2$ を持つ独立同分布標本では、$P(|\bar X-\mu|\ge\varepsilon)\le\sigma^2/(n\varepsilon^2)\to0$ である。したがって $\bar X$ は $\mu$ に確率収束する。

:::

## 微分と積分

:::question[$xe^{x^2}$ の不定積分は？]

$(e^{x^2})'=2xe^{x^2}$ なので、$\int xe^{x^2}\,dx=\tfrac12e^{x^2}+C$ である。

:::

:::question[$e^{-x^2}$ を実数全体で積分すると？]

$\int_{-\infty}^\infty e^{-x^2}\,dx=\sqrt{\pi}$ である。標準正規密度の積分が $1$ である式に $z=\sqrt2 x$ を代入する。

:::

:::question[$\arctan x$ の導関数は？]

$y=\arctan x$ なら $\tan y=x$ なので、$\sec^2 y\,dy/dx=1$ である。したがって $(\arctan x)'=1/(1+x^2)$ である。

:::
