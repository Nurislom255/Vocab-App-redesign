---
title: Discrete distributions
word: binomial distribution
week: 5
topic: Bernoulli, binomial, geometric and Poisson distributions
tier: hard
minutes: 8
---
## Core idea

A handful of distributions describe most counting situations in computing: will a packet arrive, how many of 100 packets get through, how many retries until a connection succeeds, how many requests hit a server per second. Recognising which one fits a problem gives you ready-made formulas for probabilities, the mean and the variance.

## Bernoulli

One trial with two outcomes: success (1) with probability $p$, failure (0) with $1 - p$. A coin flip, a single packet, a single test case.

$$E[X] = p, \qquad \text{Var}(X) = p(1-p)$$

## Binomial

$X$ = the number of successes in $n$ **independent** Bernoulli trials with the same $p$. Written $X \sim \text{Bin}(n, p)$.

$$P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad k = 0, 1, \dots, n$$

$p^k(1-p)^{n-k}$ is the probability of one particular arrangement of $k$ successes; $\binom{n}{k}$ counts the arrangements. Since $X$ is a sum of $n$ Bernoulli variables, $E[X] = np$ and $\text{Var}(X) = np(1-p)$.

Example: 10 % of packets are lost; of 8 packets, $P(\text{exactly 1 lost}) = 8(0.1)(0.9)^7 \approx 0.383$.

## Geometric

$X$ = the number of trials up to and including the **first** success:

$$P(X = k) = (1-p)^{k-1}\,p, \qquad E[X] = \frac{1}{p}$$

$k - 1$ failures, then a success. If a connection attempt succeeds with probability 0.25, you expect 4 attempts. The geometric distribution is **memoryless**: after 10 failures, the expected number of further attempts is still $1/p$.

## Poisson

$X$ = the number of events in a fixed interval when events happen independently at an average rate $\lambda$ per interval: arrivals of requests, typos per page, radioactive decays.

$$P(X = k) = \frac{e^{-\lambda}\lambda^k}{k!}, \qquad E[X] = \text{Var}(X) = \lambda$$

The rate scales with the interval: 3 requests per second means $\lambda = 6$ for 2 seconds. $P(\text{no events}) = e^{-\lambda}$. A binomial with large $n$ and small $p$ is well approximated by a Poisson with $\lambda = np$.

```python
from scipy import stats
stats.binom.pmf(1, 8, 0.1)     # 0.383
stats.poisson.pmf(2, 3)        # 0.224
stats.geom.mean(0.25)          # 4.0
```

## Worked example

A server receives on average 3 requests per second. $P(\text{exactly 2 in one second}) = e^{-3} 3^2 / 2! = 4.5\,e^{-3} \approx 0.224$. $P(\text{none in 2 seconds}) = e^{-6} \approx 0.0025$.

## Recap

- Bernoulli($p$): one trial; mean $p$, variance $p(1-p)$.
- Binomial($n, p$): successes in $n$ trials; $\binom{n}{k}p^k(1-p)^{n-k}$; mean $np$, variance $np(1-p)$.
- Geometric($p$): trials until first success; $(1-p)^{k-1}p$; mean $1/p$; memoryless.
- Poisson($\lambda$): events per interval; $e^{-\lambda}\lambda^k/k!$; mean = variance = $\lambda$.

## Check yourself

### Which distribution counts successes in a fixed number of independent trials?
- [ ] Geometric
- [x] Binomial
- [ ] Poisson
Why: The geometric counts trials until the first success.

### What are the mean and variance of a Poisson($\lambda$) variable?
- [x] Both $\lambda$
- [ ] $\lambda$ and $\lambda^2$
- [ ] $\sqrt{\lambda}$ and $\lambda$
Why: This equality is a quick check for Poisson data.

### What does "memoryless" mean for the geometric distribution?
- [ ] It forgets $p$
- [x] Past failures don't change the distribution of how many more trials are needed
- [ ] Each trial has a different $p$
Why: Independent trials don't "owe" you a success.

## Final test

### $X \sim \text{Bin}([[n]], [[p]])$. What is $P(X = [[k]])$?
Given: n = 4..10; k = 1..2; p = one of 0.1, 0.2, 0.3, 0.4; C = pick(k - 1, n, n*(n - 1)/2)
- [x] [[round(C*p^k*(1 - p)^(n - k), 4)]]
- [ ] [[round(p^k*(1 - p)^(n - k), 4)]]
- [ ] [[round(C*p^(k + 1)*(1 - p)^(n - k - 1), 4)]]
- [ ] [[round(C*(1 - p)^k*p^(n - k), 4)]]
Why: $\binom{[[n]]}{[[k]]}[[p]]^{[[k]]}([[1 - p]])^{[[n - k]]} = [[C]] \times [[round(p^k*(1 - p)^(n - k), 4)]] \approx [[round(C*p^k*(1 - p)^(n - k), 4)]]$.

### $X \sim \text{Bin}([[n]], [[p]])$. What is [[pick(t, "E[X]", "Var(X)")]]?
Given: t = 0..1; n = one of 10, 20, 40, 50, 100; p = one of 0.1, 0.2, 0.3, 0.4
- [x] [[pick(t, n*p, round(n*p*(1 - p), 3))]]
- [ ] [[pick(t, round(n*p*(1 - p), 3), n*p)]]
- [ ] [[pick(t, n*(1 - p), round(sqrt(n*p*(1 - p)), 3))]]
- [ ] [[round(n*p^2, 3)]]
Why: Mean $np = [[n*p]]$; variance $np(1-p) = [[round(n*p*(1 - p), 3)]]$.

### Each attempt succeeds independently with probability [[p]]. What is [[pick(t, "the probability that the first success is on attempt " + k, "the expected number of attempts up to the first success")]]?
Given: t = 0..1; p = one of 0.1, 0.2, 0.25, 0.4; k = 2..5
- [x] [[pick(t, round((1 - p)^(k - 1)*p, 4), 1/p)]]
- [ ] [[pick(t, round(p^(k - 1)*(1 - p), 4), round((1 - p)/p, 3))]]
- [ ] [[pick(t, round((1 - p)^k*p, 4), p)]]
- [ ] [[pick(t, round((1 - p)^(k - 1), 4), round(1/(1 - p), 3))]]
Why: Geometric: [[pick(t, "k − 1 failures then a success: (1 − p)^(k−1) p", "the mean is 1/p")]] = [[pick(t, round((1 - p)^(k - 1)*p, 4), 1/p)]].

### $X \sim \text{Poisson}([[L]])$. What is $P(X = [[k]])$?
Given: L = 1..5; k = 2..3; f = pick(k, 1, 1, 2, 6)
- [x] [[round(exp(-L)*L^k/f, 4)]]
- [ ] [[round(exp(-L)*L^k, 4)]]
- [ ] [[round(exp(-L)*L^(k - 1)/pick(k - 1, 1, 1, 2), 4)]]
- [ ] [[round(exp(-L), 4)]]
Why: $\dfrac{e^{-[[L]]}\,[[L]]^{[[k]]}}{[[k]]!} = \dfrac{[[L^k]]\,e^{-[[L]]}}{[[f]]} \approx [[round(exp(-L)*L^k/f, 4)]]$.

### Requests arrive at an average of [[r]] per minute (Poisson). What is the probability of no requests in [[h]] minutes?
Given: r = 1..4; h = one of 0.5, 1, 2, 3
- [x] [[round(exp(-r*h), 4)]]
- [ ] [[round(1 - exp(-r*h), 4)]]
- [ ] [[round(exp(-r), 4)]]
- [ ] [[round(r*h*exp(-r*h), 4)]]
Why: Over [[h]] minutes, $\lambda = [[r]] \times [[h]] = [[r*h]]$, and $P(X = 0) = e^{-[[r*h]]} \approx [[round(exp(-r*h), 4)]]$.

### Which distribution models [[pick(t, "whether one email is spam", "how many of 50 emails are spam, each spam with probability 0.2", "how many login attempts until the first success", "how many requests a server gets per second", "whether a single bit is flipped by noise", "how many of 12 test cases pass, each with probability 0.9", "how many dice rolls until the first six", "the number of typos on a page")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Bernoulli", "Binomial", "Geometric", "Poisson")]]
- [ ] [[pick((L + 1) % 4, "Bernoulli", "Binomial", "Geometric", "Poisson")]]
- [ ] [[pick((L + 2) % 4, "Bernoulli", "Binomial", "Geometric", "Poisson")]]
- [ ] [[pick((L + 3) % 4, "Bernoulli", "Binomial", "Geometric", "Poisson")]]
Why: One trial: Bernoulli. Successes in $n$ trials: binomial. Trials to the first success: geometric. Events in an interval at a rate: Poisson.

### Why does the binomial formula include $\binom{n}{k}$?
- [x] It counts the different orders in which $k$ successes can occur
- [ ] It makes the probability smaller
- [ ] It is the variance
- [ ] It converts to a percentage
Why: Each arrangement has probability $p^k(1-p)^{n-k}$.

### What assumptions does the binomial distribution need?
- [ ] Trials of different lengths
- [x] A fixed number of independent trials with the same success probability
- [ ] Only one trial
- [ ] Events in continuous time
Why: Drawing without replacement breaks independence.

### When does a Poisson distribution approximate a binomial?
- [ ] When $n$ is small and $p$ is large
- [x] When $n$ is large and $p$ is small, with $\lambda = np$
- [ ] Never
- [ ] When $p = 0.5$
Why: Rare events among many trials.

### What is the variance of a Bernoulli($p$) variable?
- [ ] $p$
- [x] $p(1-p)$
- [ ] $p^2$
- [ ] $1 - p$
Why: $E[X^2] - E[X]^2 = p - p^2$.

### If each attempt succeeds with probability 0.2, how many attempts do you expect?
- [ ] 2
- [x] 5
- [ ] 8
- [ ] 20
Why: Geometric mean: $1/0.2$.

### Requests average 3 per second. What is $\lambda$ for a 5-second window?
- [ ] 3
- [ ] 8
- [x] 15
- [ ] 0.6
Why: The rate scales with the length of the interval.

### For which $p$ is the variance of a Bernoulli variable largest?
- [ ] 0.1
- [x] 0.5
- [ ] 0.9
- [ ] 1
Why: $p(1-p)$ peaks at $p = 1/2$.

### What does `stats.binom.pmf(k, n, p)` compute in SciPy?
- [x] $P(X = k)$ for $X \sim \text{Bin}(n, p)$
- [ ] $P(X \le k)$
- [ ] The mean
- [ ] A random sample
Why: `cdf` gives $P(X \le k)$ and `rvs` draws samples.
