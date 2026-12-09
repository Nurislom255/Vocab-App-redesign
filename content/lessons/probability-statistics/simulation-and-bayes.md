---
title: Simulation and Bayesian thinking
word: Bayesian inference
week: 14
topic: Monte Carlo methods, random number generation and an introduction to Bayesian inference
tier: full
minutes: 6
---
## Core idea

When the maths gets hard, simulate: generate many random scenarios on a computer and count what happens. **Monte Carlo** methods answer probability questions, check formulas and estimate quantities that have no neat closed form. And **Bayesian inference** turns Bayes' theorem into a general way of learning from data: start with a belief, observe evidence, update.

## Random number generation

Computers generate **pseudo-random** numbers: deterministic sequences that look random. A classic generator is the **linear congruential generator** (LCG):

$$x_{n+1} = (a\,x_n + c) \bmod m$$

starting from a **seed** $x_0$; $u_n = x_n/m$ is then roughly uniform on $[0, 1)$. Modern libraries use better generators (NumPy uses PCG64), but the idea is the same. Fixing the seed makes a simulation **reproducible**. For security (keys, tokens) use a cryptographic generator such as Python's `secrets`, never an ordinary PRNG.

To turn uniform numbers into other distributions, use the **inverse transform**: if $U \sim U(0,1)$ and $F$ is a CDF, $F^{-1}(U)$ has distribution $F$. For the exponential, $X = -\ln(U)/\lambda$.

## Monte Carlo estimation

To estimate a probability $p$: simulate $N$ independent trials, count the $k$ "hits", and use $\hat{p} = k/N$. Its standard error is $\sqrt{\hat{p}(1-\hat{p})/N}$, so the error shrinks like $1/\sqrt{N}$: ten times more accuracy costs a hundred times more samples.

```python
import numpy as np
rng = np.random.default_rng(seed=42)
rolls = rng.integers(1, 7, size=(100_000, 2))
p = (rolls.sum(axis=1) == 7).mean()      # about 1/6
```

## Bayesian inference

Classical (frequentist) statistics treats parameters as fixed unknowns. **Bayesian** statistics treats them as uncertain quantities with probability distributions:

$$\underbrace{P(\theta \mid \text{data})}_{\text{posterior}} \propto \underbrace{P(\text{data} \mid \theta)}_{\text{likelihood}} \times \underbrace{P(\theta)}_{\text{prior}}$$

**Beta–binomial example.** For an unknown success rate $p$, a convenient prior is the **Beta**($\alpha$, $\beta$) distribution, with mean $\alpha/(\alpha + \beta)$; Beta(1, 1) is uniform ("no idea"). After $s$ successes and $f$ failures, the posterior is simply

$$\text{Beta}(\alpha + s,\ \beta + f), \qquad \text{posterior mean} = \frac{\alpha + s}{\alpha + \beta + s + f}$$

The prior acts like pseudo-observations; with lots of data the posterior is dominated by the data. A Bayesian **credible interval** does mean "95 % probability the parameter is in here", given the model and prior. When posteriors have no formula, **Markov chain Monte Carlo** (MCMC) simulates samples from them.

## Worked example

A coin is either fair or biased with $P(H) = 0.8$, equally likely a priori. It shows 3 heads in a row. Likelihoods: $0.5^3 = 0.125$ and $0.8^3 = 0.512$. Posterior $P(\text{biased}) = 0.512/(0.512 + 0.125) \approx 0.80$.

## Recap

- PRNGs: deterministic, seeded; LCG $x_{n+1} = (ax_n + c) \bmod m$; inverse transform.
- Monte Carlo: $\hat{p} = k/N$, error $\propto 1/\sqrt{N}$.
- Posterior ∝ likelihood × prior.
- Beta($\alpha, \beta$) + $s$ successes, $f$ failures → Beta($\alpha + s, \beta + f$).

## Check yourself

### Why set a random seed in a simulation?
- [ ] To make the numbers more random
- [x] To make the results reproducible
- [ ] To make it run faster
Why: The same seed gives the same sequence.

### Should you use an ordinary PRNG to generate passwords?
- [ ] Yes
- [x] No; use a cryptographically secure generator
- [ ] Only with a seed of 42
Why: Ordinary PRNGs can be predicted from their outputs.

### In Bayesian inference, what is the posterior?
- [ ] The belief before seeing data
- [x] The updated belief after seeing the data
- [ ] The likelihood
Why: Posterior ∝ likelihood × prior.

## Final test

### An LCG uses $x_{n+1} = ([[a]]x_n + [[c]]) \bmod [[m]]$ with seed $x_0 = [[x0]]$. What is $x_{[[t + 1]]}$?
Given: t = 0..1; a = 3..9; c = 1..9; m = one of 16, 32, 100; x0 = 1..9; x1 = (a*x0 + c) % m; x2 = (a*x1 + c) % m
- [x] [[pick(t, x1, x2)]]
- [ ] [[pick(t, a*x0 + c, a*x1 + c)]]
- [ ] [[pick(t, (a*x0) % m, (a*x1) % m)]]
- [ ] [[pick(t, (x0 + c) % m, (a*x0 + c) % m + 1)]]
Why: $x_1 = ([[a]] \times [[x0]] + [[c]]) \bmod [[m]] = [[x1]]$[[pick(t, "", ", and x₂ = (" + a + " × " + x1 + " + " + c + ") mod " + m + " = " + x2)]].

### Using the inverse transform, a uniform draw $u = [[u]]$ is turned into an exponential sample with rate $\lambda = [[L]]$. What value results?
Given: i = 1..9; u = i/10; L = one of 0.5, 2, 4
- [x] [[round(-ln(u)/L, 4)]]
- [ ] [[round(-ln(u)*L, 4)]]
- [ ] [[round(u/L, 4)]]
- [ ] [[round(-ln(1 - u)*L + 1, 4)]]
Why: $X = -\ln(u)/\lambda = -\ln([[u]])/[[L]] \approx [[round(-ln(u)/L, 4)]]$.

### A simulation runs [[N]] trials and gets [[k]] hits. What is [[pick(t, "the Monte Carlo estimate of the probability", "its standard error")]]?
Given: t = 0..1; N = one of 1000, 10000, 40000; i = 1..9; k = N*i/20; ph = i/20
- [x] [[pick(t, "" + ph, "" + round(sqrt(ph*(1 - ph)/N), 5))]]
- [ ] [[pick(t, "" + round(1 - ph, 3), "" + round(1.96*sqrt(ph*(1 - ph)/N), 5))]]
- [ ] [[pick(t, "" + round(k/(N - k), 4), "" + round(sqrt(ph/N), 5))]]
- [ ] [[pick(t, "" + round(ph/2, 4), "" + round(ph*(1 - ph), 5))]]
Why: $\hat p = [[k]]/[[N]] = [[ph]]$; SE $= \sqrt{\hat p(1-\hat p)/N} \approx [[ "" + round(sqrt(ph*(1 - ph)/N), 5) ]]$. 1.96 × SE is the 95 % margin of error, not the SE.

### The prior for a success rate is Beta([[al]], [[be]]). You observe [[s]] successes and [[f]] failures. What is [[pick(t, "the posterior", "the posterior mean")]]?
Given: t = 0..1; al = 1..5; be = 1..5; s = 2..20; f = 2..20
- [x] [[pick(t, "Beta(" + (al + s) + ", " + (be + f) + ")", "" + round((al + s)/(al + be + s + f), 4))]]
- [ ] [[pick(t, "Beta(" + (al + f) + ", " + (be + s) + ")", "" + round(s/(s + f), 4))]]
- [ ] [[pick(t, "Beta(" + s + ", " + f + ")", "" + round(al/(al + be), 4))]]
- [ ] [[pick(t, "Beta(" + (al*s) + ", " + (be*f) + ")", "" + round((al + f)/(al + be + s + f), 4))]]
Why: Successes add to $\alpha$, failures to $\beta$: Beta([[al + s]], [[be + f]]), with mean $[[al + s]]/[[al + be + s + f]] \approx [[round((al + s)/(al + be + s + f), 4)]]$.

### A coin is either fair or biased with $P(H) = 0.8$; each is equally likely a priori. It lands heads [[k]] times in a row. What is the posterior probability that it is biased?
Given: k = 1..6
- [x] [[round(0.8^k/(0.8^k + 0.5^k), 4)]]
- [ ] [[round(0.8^k, 4)]]
- [ ] 0.5
- [ ] [[round(0.5^k/(0.8^k + 0.5^k), 4)]]
Why: Likelihoods $0.8^{[[k]]} = [[round(0.8^k, 4)]]$ and $0.5^{[[k]]} = [[round(0.5^k, 4)]]$; with equal priors the posterior is $[[round(0.8^k, 4)]]/([[round(0.8^k, 4)]] + [[round(0.5^k, 4)]])$.

### A simulation rolls a fair die [[N]] times. What is the [[pick(t, "expected number of sixes", "standard deviation of the number of sixes")]]?
Given: t = 0..1; N = one of 600, 1800, 3600, 6000
- [x] [[pick(t, N/6, round(sqrt(N*5/36), 3))]]
- [ ] [[pick(t, round(sqrt(N*5/36), 3), N/6)]]
- [ ] [[pick(t, N/2, round(N*5/36, 3))]]
- [ ] [[pick(t, round(N/36, 3), round(sqrt(N/6), 3))]]
Why: Sixes ~ Bin([[N]], 1/6): mean $N/6 = [[N/6]]$, SD $\sqrt{N \cdot \tfrac16 \cdot \tfrac56} \approx [[round(sqrt(N*5/36), 3)]]$.

### What is a pseudo-random number generator?
- [ ] A source of true physical randomness
- [x] A deterministic algorithm whose output looks random
- [ ] A list of stored random numbers
- [ ] A hardware clock
Why: Given the seed, the sequence is fixed.

### How does the error of a Monte Carlo estimate depend on the number of samples $N$?
- [ ] It shrinks like $1/N$
- [x] It shrinks like $1/\sqrt{N}$
- [ ] It does not change
- [ ] It grows like $\sqrt{N}$
Why: That's the standard error of an average.

### What does a Beta(1, 1) prior express?
- [x] No preference: every success rate from 0 to 1 is equally likely
- [ ] Certainty that $p = 1$
- [ ] Certainty that $p = 0.5$
- [ ] A biased coin
Why: Beta(1, 1) is the uniform distribution.

### How does a Bayesian credible interval differ from a frequentist confidence interval?
- [x] It can be read directly as "95 % probability the parameter lies here", given the model and prior
- [ ] It is always narrower
- [ ] It ignores the data
- [ ] There is no difference
Why: Bayesians treat the parameter as uncertain, with a distribution.

### What happens to the influence of the prior as more data arrives?
- [ ] It grows
- [x] It shrinks; the likelihood dominates
- [ ] It stays fixed
- [ ] The prior becomes the posterior
Why: Pseudo-observations are outweighed by real ones.

### What is the inverse transform method for?
- [ ] Inverting matrices
- [x] Turning uniform random numbers into samples from another distribution
- [ ] Reversing a simulation
- [ ] Sorting random numbers
Why: $F^{-1}(U)$ has CDF $F$.

### What is MCMC used for?
- [ ] Generating seeds
- [x] Drawing samples from complicated posterior distributions
- [ ] Sorting data
- [ ] Encrypting data
Why: It builds a Markov chain whose long-run distribution is the posterior.

### Which Python module should generate a password-reset token?
- [ ] `random`
- [x] `secrets`
- [ ] `numpy.random` with a fixed seed
- [ ] `math`
Why: `secrets` uses a cryptographically secure source.
