---
title: Continuous random variables
word: normal distribution
week: 6
topic: PDF, CDF, and the uniform, exponential and normal distributions
tier: hard
minutes: 8
---
## Core idea

Times, lengths, voltages and measurement errors can take any value in a range, not just separate values. For such **continuous** random variables, the probability of any single exact value is 0; instead we ask for the probability of an **interval**, given by the area under a curve. Three distributions do most of the work: the **uniform**, the **exponential** and the **normal**.

## PDF and CDF

A **probability density function** (PDF) $f(x) \ge 0$ has total area 1, and

$$P(a \le X \le b) = \int_a^b f(x)\,dx$$

$f(x)$ itself is not a probability; it can exceed 1. The CDF is $F(x) = P(X \le x) = \int_{-\infty}^{x} f(t)\,dt$, so $P(a \le X \le b) = F(b) - F(a)$ and $f = F'$. Mean and variance use integrals: $E[X] = \int x f(x)\,dx$, $\text{Var}(X) = E[X^2] - E[X]^2$.

To make a function a valid PDF, choose its constant so the area is 1: $f(x) = cx$ on $[0, b]$ needs $c\,b^2/2 = 1$, so $c = 2/b^2$.

## Uniform

$X \sim U(a, b)$: every value in $[a, b]$ is equally likely, $f(x) = 1/(b-a)$. Then $P(X \le x) = (x - a)/(b - a)$, $E[X] = (a+b)/2$ and $\text{Var}(X) = (b-a)^2/12$. Random number generators start from $U(0, 1)$.

## Exponential

$X \sim \text{Exp}(\lambda)$: the waiting time until the next event of a Poisson process with rate $\lambda$, such as the next request or the next failure.

$$f(x) = \lambda e^{-\lambda x}, \quad P(X > t) = e^{-\lambda t}, \quad E[X] = \frac{1}{\lambda}$$

Like the geometric, it is memoryless: a component that has run 1000 hours is as good as new, if its lifetime is exponential.

## Normal

$X \sim N(\mu, \sigma^2)$ has the bell-shaped density

$$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\, e^{-(x-\mu)^2 / (2\sigma^2)}$$

symmetric around the mean $\mu$, with spread $\sigma$. Measurement errors, heights and (thanks to the central limit theorem, week 8) averages of many values are approximately normal. Every normal reduces to the **standard normal** $Z \sim N(0, 1)$ by **standardising**:

$$z = \frac{x - \mu}{\sigma}$$

the number of standard deviations $x$ lies from the mean. Probabilities come from the standard normal CDF $\Phi(z)$ (tables or `scipy.stats.norm.cdf`), using symmetry: $P(X > x) = 1 - \Phi(z)$ and $P(|X - \mu| < z\sigma) = 2\Phi(z) - 1$.

The **68–95–99.7 rule**: about 68 %, 95 % and 99.7 % of values lie within 1, 2 and 3 standard deviations of the mean. So about 16 % lie above $\mu + \sigma$, and 2.5 % above $\mu + 2\sigma$.

## Worked example

Response times are $N(200, 30^2)$ ms. For 260 ms, $z = (260 - 200)/30 = 2$, and $\Phi(2) \approx 0.977$, so about 2.3 % of responses are slower than 260 ms.

## Recap

- PDF: area = probability; $P(X = x) = 0$; CDF $F(x) = P(X \le x)$.
- Uniform: $1/(b-a)$; mean $(a+b)/2$; variance $(b-a)^2/12$.
- Exponential: $P(X > t) = e^{-\lambda t}$; mean $1/\lambda$; memoryless.
- Normal: standardise $z = (x - \mu)/\sigma$; 68–95–99.7.

## Check yourself

### For a continuous $X$, what is $P(X = 3)$?
- [x] 0
- [ ] $f(3)$
- [ ] $F(3)$
Why: A single point has no area.

### Can a PDF's value be greater than 1?
- [x] Yes; only the total area must be 1
- [ ] No, never
- [ ] Only for the normal distribution
Why: $U(0, 0.5)$ has density 2.

### What does a z-score of $-1.5$ mean?
- [ ] The probability is $-1.5$
- [x] The value is 1.5 standard deviations below the mean
- [ ] The value is invalid
Why: $z = (x - \mu)/\sigma$.

## Final test

### $X \sim U([[a]], [[a + w]])$. What is [[pick(t, "P(X ≤ " + (a + c) + ")", "E[X]", "Var(X)")]]?
Given: t = 0..2; a = 0..10; w = one of 4, 6, 8, 10, 12; c = 1..3
- [x] [[pick(t, round(c/w, 4), a + w/2, round(w^2/12, 4))]]
- [ ] [[pick(t, round((a + c)/(a + w), 4), w/2, round(w^2/4, 4))]]
- [ ] [[pick(t, round(1/w, 4), a + w, round(w/12, 4))]]
- [ ] [[pick(t, round(1 - c/w, 4), (a + w)/2, round(w/sqrt(12), 4))]]
Why: Density $1/[[w]]$: $P(X \le [[a + c]]) = [[c]]/[[w]]$; mean $= [[a]] + [[w]]/2 = [[a + w/2]]$; variance $= [[w]]^2/12 = [[round(w^2/12, 4)]]$.

### A server's time to next failure is exponential with rate [[L]] per year. What is the probability it runs more than [[s]] years without failing?
Given: L = one of 0.25, 0.5, 2; s = 1..4
- [x] [[round(exp(-L*s), 4)]]
- [ ] [[round(1 - exp(-L*s), 4)]]
- [ ] [[round(L*exp(-L*s), 4)]]
- [ ] [[round(exp(-s), 4)]]
Why: $P(X > t) = e^{-\lambda t} = e^{-[[L*s]]} \approx [[round(exp(-L*s), 4)]]$. The mean time between failures is $1/\lambda = [[1/L]]$ years.

### Scores are $N([[m]], [[sd]]^2)$. What is the z-score of [[x]]?
Given: m = 50..100; sd = 2..10; z = one of -2, -1.5, -1, 0.5, 1, 1.5, 2, 2.5; x = m + sd*z
- [x] [[z]]
- [ ] [[x - m]]
- [ ] [[round((x - m)/sd^2, 3)]]
- [ ] [[-z]]
Why: $z = ([[x]] - [[m]])/[[sd]] = [[z]]$.

### Exam scores are approximately $N([[m]], [[sd]]^2)$. About what percentage of students score [[pick(L, "between " + (m - sd) + " and " + (m + sd), "between " + (m - 2*sd) + " and " + (m + 2*sd), "between " + (m - 3*sd) + " and " + (m + 3*sd), "above " + (m + sd), "above " + (m + 2*sd), "above " + (m + 3*sd))]]?
Given: L = 0..5; m = 50..70; sd = 4..9
- [x] [[pick(L, 68, 95, 99.7, 16, 2.5, 0.15)]] %
- [ ] [[pick((L + 1) % 6, 68, 95, 99.7, 16, 2.5, 0.15)]] %
- [ ] [[pick((L + 2) % 6, 68, 95, 99.7, 16, 2.5, 0.15)]] %
- [ ] [[pick((L + 3) % 6, 68, 95, 99.7, 16, 2.5, 0.15)]] %
Why: 68–95–99.7 within 1, 2, 3 SDs; by symmetry, half of the rest lies in each tail: 16 %, 2.5 %, 0.15 %.

### $X \sim N(\mu, \sigma^2)$ and $\Phi([[z]]) = [[P]]$. What is [[pick(s, "P(X < μ + " + z + "σ)", "P(X > μ + " + z + "σ)", "P(μ − " + z + "σ < X < μ + " + z + "σ)", "P(X < μ − " + z + "σ)")]]?
Given: s = 0..3; k = 0..2; z = pick(k, 1, 1.5, 2); P = pick(k, 0.8413, 0.9332, 0.9772)
- [x] [[round(pick(s, P, 1 - P, 2*P - 1, 1 - P), 4)]]
- [ ] [[round(pick(s, 1 - P, P, P, P), 4)]]
- [ ] [[round(pick(s, 2*P - 1, 2*P - 1, 1 - P, 2*P - 1), 4)]]
- [ ] [[round(pick(s, 2 - 2*P, 2 - 2*P, 2 - 2*P, 2 - 2*P), 4)]]
Why: Standardise, then use symmetry: $P(Z > z) = 1 - \Phi(z)$, $P(Z < -z) = 1 - \Phi(z)$ and $P(|Z| < z) = 2\Phi(z) - 1$.

### $f(x) = c\,x$ for $0 \le x \le [[b]]$ (and 0 elsewhere). What value of $c$ makes it a valid PDF?
Given: b = 3..8
- [x] [[round(2/b^2, 4)]]
- [ ] [[round(1/b, 4)]]
- [ ] [[round(1/b^2, 4)]]
- [ ] [[round(2/b, 4)]]
Why: The area is $c\,[[b]]^2/2$, which must equal 1: $c = 2/[[b^2]] \approx [[round(2/b^2, 4)]]$.

### How do you get $P(a \le X \le b)$ from the CDF?
- [x] $F(b) - F(a)$
- [ ] $F(a) - F(b)$
- [ ] $F(b) \cdot F(a)$
- [ ] $f(b) - f(a)$
Why: Area up to $b$ minus area up to $a$.

### What is the relationship between the PDF and the CDF?
- [ ] They are equal
- [x] The PDF is the derivative of the CDF
- [ ] The CDF is the derivative of the PDF
- [ ] They are unrelated
Why: $F(x) = \int_{-\infty}^x f(t)\,dt$.

### Which distribution models the waiting time until the next event of a Poisson process?
- [ ] Uniform
- [x] Exponential
- [ ] Normal
- [ ] Binomial
Why: If counts are Poisson($\lambda$), gaps are Exp($\lambda$).

### What does standardising do?
- [x] Converts $X \sim N(\mu, \sigma^2)$ to $Z \sim N(0, 1)$
- [ ] Rounds the data
- [ ] Removes outliers
- [ ] Makes data uniform
Why: Then one table serves every normal distribution.

### Where is the peak of a normal density?
- [ ] At $\mu + \sigma$
- [x] At the mean $\mu$
- [ ] At 0 always
- [ ] At both tails
Why: The bell is symmetric around $\mu$.

### What is the mean of $U(0, 1)$?
- [ ] 0
- [x] 0.5
- [ ] 1
- [ ] 1/12
Why: $(a + b)/2$; $1/12$ is its variance.

### Why is the normal distribution so common in practice?
- [ ] It is the only continuous distribution
- [x] Sums and averages of many independent effects are approximately normal
- [ ] All data is normal
- [ ] It is easy to integrate by hand
Why: That is the central limit theorem.

### What does memoryless mean for an exponential lifetime?
- [ ] It can't fail
- [x] Having survived so far doesn't change the distribution of the remaining lifetime
- [ ] It always fails at the mean
- [ ] Its rate grows over time
Why: $P(X > s + t \mid X > s) = P(X > t)$.
