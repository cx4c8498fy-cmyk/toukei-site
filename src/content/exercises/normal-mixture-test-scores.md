---
title: 正規混合分布の演習｜ベイズの定理・偏差値・合格者の相関
description: 統計検定1級のオリジナル演習。理系・文系の混合正規モデルで、偏差値、理系の事後確率、合格者の条件付き期待値・相関を求める。
publishedDate: '2026-11-30'
updatedDate: '2026-12-12'
topic: probability
level: advanced
tags: [正規混合分布, ベイズの定理, 切断正規分布, 二変量正規分布]
related:
  - section: theory
    id: normal-mixture-bayes
  - section: theory
    id: bivariate-normal-conditional
---

## 問題文

理系と文系の人数比が $1:2$ のクラスで、2科目のテストを行った。得点を $X,Y$、合計点を $S=X+Y$ とする。

各集団内で $(X,Y)$ は二変量正規分布に従う。平均・分散・共分散は次のとおりで、合格基準は $S\ge100$ とする。

| 項目 | 理系 | 文系 |
| --- | ---: | ---: |
| $X$ の平均 | 55 | 40 |
| $Y$ の平均 | 65 | 50 |
| $X$ の分散 | $20^2$ | $20^2$ |
| $Y$ の分散 | $20^2$ | $20^2$ |
| 共分散 | 50 | 50 |

1. 理系の A 君は $S=160$ だった。理系内での偏差値と、クラス全体での偏差値をそれぞれ求めよ。
2. B 君は $S=100$ だった。理系である確率を求めよ。
3. C 君は合格した。理系である確率を求めよ。
4. 理系の合格者全体について、$X$ の平均を求めよ。
5. 合格者における $X,Y$ の相関係数が、クラス全体と比べて大きいか、等しいか、小さいかを説明せよ。

## ヒント

:::hint

各集団で合計点 $S$ の分布を求めておきます。(2) では密度を、(3) では右側確率を使います。(5) は差 $D=X-Y$ に注目すると整理できます。

:::

## 解答・詳細解説

::::solution

理系を $R$、文系を $W$ とする。標準正規分布の密度を $\phi$、累積分布関数を $\Phi$ とする。

:::supplement

偏差値は、得点が基準とする集団の平均からどれだけ離れているかを、平均 $50$、標準偏差 $10$ の尺度で表す指標である。本人の得点を $x$、集団の平均点を $\mu$、標準偏差を $\sigma$ とすると、

$$
\text{偏差値}=50+10\frac{x-\mu}{\sigma}
$$

である。

:::

**(1-1) 理系内での偏差値**

理系内では $(X,Y)$ が二変量正規分布に従うので、和 $S=X+Y$ も正規分布に従う。

$$
\begin{aligned}
E[S\mid R]&=55+65=120,\\
\operatorname{Var}(S\mid R)&=20^2+20^2+2\cdot50=900 .
\end{aligned}
$$

よって $S\mid R\sim N(120,30^2)$ である。理系内での偏差値は

$$
\frac{160-120}{30}\cdot10+50\approx63.3
$$

である。

**(1-2) クラス全体での偏差値**

文系内でも和 $S$ は正規分布に従う。$E[S\mid W]=40+50=90$、$\operatorname{Var}(S\mid W)=20^2+20^2+2\cdot50=900$ より、$S\mid W\sim N(90,30^2)$ である。

$$
\begin{aligned}
E[S]
&=\tfrac13\cdot120+\tfrac23\cdot90=100,\\
E[S^2]
&=\tfrac13(120^2+30^2)+\tfrac23(90^2+30^2)\\
&=11100,\\
\operatorname{Var}(S)
&=E[S^2]-E[S]^2=11100-100^2=1100 .
\end{aligned}
$$

したがって、全体での偏差値は

$$
\frac{160-100}{\sqrt{1100}}\cdot10+50\approx68.1
$$

である。

**(2) 合計点を観測したときの事後確率**

合計点の集団別密度を $f_R,f_W$ とする。$c=1/(30\sqrt{2\pi})$ とおくと、

$$
\begin{aligned}
f_R(100)&=c\exp\!\left(-\frac{(100-120)^2}{2\cdot30^2}\right)=ce^{-2/9},\\
f_W(100)&=c\exp\!\left(-\frac{(100-90)^2}{2\cdot30^2}\right)=ce^{-1/18}.
\end{aligned}
$$

ベイズの定理より、

$$
\begin{aligned}
P(R\mid S=100)
&=\frac{f_R(100)\cdot\frac13}
        {f_R(100)\cdot\frac13+f_W(100)\cdot\frac23}\\
&=\frac{e^{-2/9}}{e^{-2/9}+2e^{-1/18}}\\
&\approx0.297 .
\end{aligned}
$$

:::supplement

$S$ は連続変数なので、$S=100$ となる確率はどちらの集団でも $0$ である。点での事後確率は、幅 $h>0$ の区間 $[100,100+h)$ に入ったときの事後確率から求められる。集団 $g$ でこの区間に入る確率は

$$
P(100\le S<100+h\mid g)=h f_g(100)+o(h)
$$

である。この区間を条件にベイズの定理を適用し、分子と分母を $h$ で割って $h\downarrow0$ とすると、集団別の密度を使った上の式が得られる。

:::

**(3) 合格を観測したときの事後確率**

合計点の集団別分布関数を $F_R,F_W$ とする。標準化より、

$$
\begin{aligned}
1-F_R(100)
&=1-\Phi\bigl((100-120)/30\bigr)=\Phi(2/3),\\
1-F_W(100)
&=1-\Phi\bigl((100-90)/30\bigr)=1-\Phi(1/3).
\end{aligned}
$$

ベイズの定理より、

$$
\begin{aligned}
P(R\mid S\ge100)
&=\frac{P(S\ge100\mid R)\cdot\frac13}
        {P(S\ge100\mid R)\cdot\frac13+P(S\ge100\mid W)\cdot\frac23}\\
&=\frac{(1-F_R(100))\cdot\frac13}
        {(1-F_R(100))\cdot\frac13+(1-F_W(100))\cdot\frac23}\\
&=\frac{\Phi(2/3)\cdot\frac13}
        {\Phi(2/3)\cdot\frac13+(1-\Phi(1/3))\cdot\frac23}\\
&\approx0.503 .
\end{aligned}
$$

**(4) 理系合格者の $X$ の平均**

理系内で $(X,S)$ は二変量正規分布に従う。平均は $(55,120)$、分散はそれぞれ $20^2,30^2$ であり、共分散は

$$
\operatorname{Cov}(X,S\mid R)
=\operatorname{Var}(X\mid R)+\operatorname{Cov}(X,Y\mid R)
=400+50=450
$$

である。二変量正規分布の条件付き平均は

$$
E[X\mid S=s,R]
=55+\frac{450}{30^2}(s-120)=0.5s-5
$$

となる。$Z=(S-120)/30$ とおくと、理系内で $S\ge100$ は $Z\ge-2/3$ に対応する。$\phi'(z)=-z\phi(z)$ より、

$$
\begin{aligned}
E[S\mid S\ge100,R]
&=120+30E[Z\mid Z\ge-2/3,R]\\
&=120+30\frac{\int_{-2/3}^{\infty}z\phi(z)\,dz}{1-\Phi(-2/3)}\\
&=120+30\frac{[-\phi(z)]_{-2/3}^{\infty}}{1-\Phi(-2/3)}\\
&=120+30\frac{\phi(-2/3)}{\Phi(2/3)}
\approx132.82 .
\end{aligned}
$$

よって、全期待値の公式より、

$$
\begin{aligned}
E[X\mid S\ge100,R]
&=E\!\bigl[E[X\mid S,R]\mid S\ge100,R\bigr]\\
&=E[0.5S-5\mid S\ge100,R]\\
&=0.5\,E[S\mid S\ge100,R]-5\\
&=55+15\frac{\phi(-2/3)}{\Phi(2/3)}\\
&\approx61.4 .
\end{aligned}
$$

:::supplement

理系の合格者を合計点 $s$ ごとに分けると、各得点での $X$ の平均は $E[X\mid S=s,R]$ である。これを合格者における $S$ の分布で平均すると、理系合格者全体の $X$ の平均になる。同じ全期待値の公式を使う例は、[負の二項分布の演習 (4)](/exercises/negative-binomial/) にもある。

:::

**(5) 合格者と全体の相関係数**

合格事象を $A=\{S\ge100\}$、得点差を $D=X-Y$ とする。集団 $g\in\{R,W\}$ のどちらでも、

$$
\begin{aligned}
E[D\mid g]&=-10,\\
\operatorname{Var}(D\mid g)&=400+400-2\cdot50=700,\\
\operatorname{Cov}(S,D\mid g)
&=\operatorname{Var}(X\mid g)-\operatorname{Var}(Y\mid g)=0 .
\end{aligned}
$$

集団内で $(S,D)$ は同時正規なので $S$ と $D$ は独立である。両集団で $D\sim N(-10,700)$ と分布が共通なので、任意の区間 $B,C$ に対して

$$
\begin{aligned}
P(S\in B,D\in C)
&=\sum_g P(g)P(S\in B\mid g)P(D\in C\mid g)\\
&=P(D\in C)\sum_g P(g)P(S\in B\mid g)\\
&=P(D\in C)P(S\in B).
\end{aligned}
$$

よって、クラス全体でも $S$ と $D$ は独立である。$A$ は $S$ のみによる条件なので、合格者でも独立であり、$\operatorname{Var}(D\mid A)=700$ である。

$X=(S+D)/2$、$Y=(S-D)/2$ より、全体または合格者の集合で $S$ の分散を $v$ とすると、

$$
\begin{aligned}
\operatorname{Var}(X)=\operatorname{Var}(Y)&=\tfrac14(v+700),\\
\operatorname{Cov}(X,Y)&=\tfrac14(v-700),\\
\operatorname{Corr}(X,Y)&=\frac{v-700}{v+700}.
\end{aligned}
$$

全体では (1-2) より $v=1100$ なので、相関係数は $2/9\approx0.222$ である。

合格者について、$q=P(R\mid A)$ とおき、(3) の値を使う。また、$m_R=120$、$m_W=90$ とし、

$$
a_g=\frac{100-m_g}{30},\qquad
L_g=\frac{\phi(a_g)}{1-\Phi(a_g)}
$$

とおく。[下側を切断した正規分布の平均・分散](/theory/normal-mixture-bayes/#閾値で切断された正規分布)より、合格者の集団別平均 $m_g^+$ と分散 $v_g^+$ は

$$
m_g^+=m_g+30L_g,\qquad v_g^+=900(1+a_gL_g-L_g^2)
$$

である。$a_R=-2/3$、$a_W=1/3$ を代入すると、

$$
\begin{aligned}
m_R^+&\approx132.82,& v_R^+&\approx479.22,\\
m_W^+&\approx120.64,& v_W^+&\approx267.34 .
\end{aligned}
$$

全分散の公式より、

$$
\begin{aligned}
\operatorname{Var}(S\mid A)
&=qv_R^++(1-q)v_W^+\\
&\quad+q(1-q)(m_R^+-m_W^+)^2\\
&\approx410.96 .
\end{aligned}
$$

よって、合格者の相関係数は

$$
\operatorname{Corr}(X,Y\mid A)
\approx\frac{410.96-700}{410.96+700}\approx-0.260
$$

であり、クラス全体の相関係数 $0.222$ より小さい。

:::supplement

合格の条件 $X+Y\ge100$ は $Y\ge100-X$ と書ける。例えば $X=35$ なら $Y\ge65$ が必要だが、$X=65$ なら $Y\ge35$ で合格する。片方の得点が高ければ、もう片方の得点が低くても合格できる。この問題では、合格者に絞ると合計点の分散が小さくなり、得点差の分散は一定なので、相関係数が下がる。

<figure>
  <img src="/images/normal-mixture-pass-boundary.png" alt="横軸が科目X、縦軸が科目Y。右下がりの境界線上に得点の組 (35,65) と (65,35) があり、線上とその上側の青い領域が合格に対応する。" width="900" height="650" loading="lazy" />
  <figcaption>合格領域は斜めの境界線上とその上側にある。丸印は、合計がちょうど100点になる得点の組である。</figcaption>
</figure>

:::

::::
