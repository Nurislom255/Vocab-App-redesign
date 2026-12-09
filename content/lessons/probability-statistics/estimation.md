---
title: Sampling and estimation
word: estimator
week: 9
topic: Sampling distributions, point estimation, bias and maximum likelihood
tier: full
minutes: 6
---
## Core idea

We almost never see a whole population: every user, every chip, every request. We see a **sample** and use it to **estimate** unknown **parameters** such as the population mean $\mu$, a proportion $p$ or a rate $\lambda$. A rule that turns data into an estimate is an **estimator**; because samples are random, the estimate is a random variable too, with its own distribution.

## Sampling distributions

The **sampling distribution** of a statistic is its distribution over all possible samples. From last week: the sample mean $\bar{X}$ has mean $\mu$ and standard error $\sigma/\sqrt{n}$, and is approximately normal. For a proportion, the sample proportion $\hat{p} = x/n$ has mean $p$ and standard error $\sqrt{p(1-p)/n}$, estimated by $\sqrt{\hat{p}(1-\hat{p})/n}$.

Good samples are **random**: a convenience sample (only the users who answer a pop-up) can be **biased** no matter how large.

## Properties of estimators

- **Unbiased**: $E[\hat{\theta}] = \theta$ on average over samples. $\bar{X}$ is unbiased for $\mu$; the sample variance with $n - 1$ is unbiased for $\sigma^2$, while dividing by $n$ underestimates it.
- **Low variance**: estimates don't jump around much from sample to sample.
- **Mean squared error** combines both: $\text{MSE} = \text{Var}(\hat\theta) + \text{bias}^2$. A slightly biased estimator with much lower variance can be better.
- **Consistent**: it converges to $\theta$ as $n$ grows.

## Maximum likelihood

**Maximum likelihood estimation** (MLE) picks the parameter value that makes the observed data most probable. The **likelihood** $L(\theta)$ is the probability (or density) of the data as a function of $\theta$; we maximise it, usually via the log-likelihood, since logs turn products into sums.

Example: $k$ successes in $n$ Bernoulli trials. $L(p) = p^k(1-p)^{n-k}$, so $\ln L = k\ln p + (n-k)\ln(1-p)$. Setting the derivative $k/p - (n-k)/(1-p)$ to 0 gives

$$\hat{p} = \frac{k}{n}$$

the obvious answer, now with a justification. Other standard results: for Poisson counts, $\hat\lambda = \bar{x}$; for exponential waiting times, $\hat\lambda = 1/\bar{x}$; for normal data, $\hat\mu = \bar{x}$. MLE is the basis of fitting most models in machine learning (training a logistic regression maximises a likelihood).

## Worked example

Requests per minute over 5 minutes: 3, 5, 2, 4, 6. Poisson MLE: $\hat\lambda = 20/5 = 4$ per minute. A sample of 400 users has 80 who clicked: $\hat{p} = 0.2$, SE $= \sqrt{0.2 \times 0.8 / 400} = 0.02$.

## Recap

- Statistic → sampling distribution; $\hat{p}$ has SE $\sqrt{p(1-p)/n}$.
- Unbiased, low variance, consistent; MSE = variance + bias².
- MLE maximises the likelihood: $\hat{p} = k/n$, Poisson $\hat\lambda = \bar{x}$, exponential $\hat\lambda = 1/\bar{x}$.

## Check yourself

### What is an unbiased estimator?
- [x] One whose average over all samples equals the true parameter
- [ ] One that is always exactly right
- [ ] One computed from a large sample
Why: Individual estimates can still miss.

### Why can a huge convenience sample still give wrong answers?
- [ ] Large samples are always wrong
- [x] If it isn't random, it can be biased, and more data doesn't fix bias
- [ ] The standard error becomes too large
Why: More data reduces variance, not bias.

### What does maximum likelihood choose?
- [ ] The smallest parameter
- [x] The parameter value that makes the observed data most probable
- [ ] The median of the data
Why: It maximises $L(\theta)$.

## Final test

### In a sample of [[n]] users, [[x]] clicked a button. What is [[pick(t, "the sample proportion", "its estimated standard error")]]?
Given: t = 0..1; n = one of 100, 400, 900, 2500; i = 1..9; x = n*i/10; ph = i/10
Require: i != 5
- [x] [[pick(t, "" + ph, "" + round(sqrt(ph*(1 - ph)/n), 4))]]
- [ ] [[pick(t, "" + round(1 - ph, 4), "" + round(1.96*sqrt(ph*(1 - ph)/n), 4))]]
- [ ] [[pick(t, "" + round(x/(n - x), 4), "" + round(sqrt(ph/n), 4))]]
- [ ] [[pick(t, "" + round(sqrt(ph*(1 - ph)/n), 4), "" + round(sqrt(ph*(1 - ph)), 4))]]
Why: $\hat{p} = [[x]]/[[n]] = [[ph]]$; SE $= \sqrt{[[ph]] \times [[round(1 - ph, 2)]]/[[n]]} \approx [[ "" + round(sqrt(ph*(1 - ph)/n), 4) ]]$.

### [[k]] of [[n]] independent trials succeed. What is the maximum likelihood estimate of the success probability?
Given: n = 10..50; k = 1..9
Require: 2*k != n
- [x] [[round(k/n, 4)]]
- [ ] [[round((k + 1)/(n + 2), 4)]]
- [ ] [[round(k/(n - k), 4)]]
- [ ] 0.5
Why: Maximising $p^{[[k]]}(1-p)^{[[n - k]]}$ gives $\hat{p} = k/n = [[round(k/n, 4)]]$.

### Counts: [[c1]], [[c2]], [[c3]], [[c4]], [[c5]]. [[pick(t, "Modelled as Poisson, what is the MLE of λ (events per interval)?", "Modelled as exponential waiting times, what is the MLE of the rate λ?")]]
Given: t = 0..1; c1 = 1..8; c2 = 1..8; c3 = 1..8; c4 = 1..8; c5 = 1..8; S = c1 + c2 + c3 + c4 + c5
Require: S != 5
- [x] [[pick(t, S/5, round(5/S, 4))]]
- [ ] [[pick(t, round(5/S, 4), S/5)]]
- [ ] [[S]]
- [ ] [[pick(t, round(S/4, 4), round(4/S, 4))]]
Why: The mean is $[[S]]/5 = [[S/5]]$. Poisson: $\hat\lambda = \bar{x}$. Exponential: $\hat\lambda = 1/\bar{x} \approx [[round(5/S, 4)]]$.

### Data: [[a]], [[a + d]], [[a + 2*d]]. What is the unbiased sample variance $s^2$?
Given: a = 1..20; d = 2..7
- [x] [[d^2]]
- [ ] [[round(2*d^2/3, 3)]]
- [ ] [[d]]
- [ ] [[2*d^2]]
Why: The mean is [[a + d]]; squared deviations sum to $[[d^2]] + 0 + [[d^2]] = [[2*d^2]]$; divide by $n - 1 = 2$: [[d^2]]. Dividing by 3 gives the biased [[round(2*d^2/3, 3)]].

### An estimator has variance [[v]] and bias [[b]]. What is its mean squared error?
Given: v = 1..20; b = 2..5
- [x] [[v + b^2]]
- [ ] [[v + b]]
- [ ] [[v]]
- [ ] [[b^2]]
Why: MSE = variance + bias² $= [[v]] + [[b^2]] = [[v + b^2]]$.

### Which estimator is [[pick(t, "unbiased for the population mean", "biased for the population variance", "unbiased for the population variance", "unbiased for a proportion")]]?
Given: t = 0..3
- [x] [[pick(t, "The sample mean", "The average squared deviation divided by n", "The average squared deviation divided by n − 1", "The sample proportion x/n")]]
- [ ] [[pick(t, "The sample maximum", "The average squared deviation divided by n − 1", "The average squared deviation divided by n", "The square root of x/n")]]
- [ ] [[pick(t, "The first value only, squared", "The sample mean", "The sample range", "x/(n − x)")]]
- [ ] [[pick(t, "The sample range", "The sample proportion x/n", "The sample maximum", "The sample median of 0s and 1s")]]
Why: $\bar{X}$ and $x/n$ are unbiased; for the variance, dividing by $n$ is biased low and $n - 1$ corrects it.

### What is a parameter?
- [x] A fixed but unknown number describing the population
- [ ] A number computed from the sample
- [ ] A random sample
- [ ] A type of chart
Why: Statistics computed from samples estimate parameters.

### What is a sampling distribution?
- [ ] The distribution of the population
- [x] The distribution of a statistic over all possible samples
- [ ] The list of sampled values
- [ ] A uniform distribution
Why: It describes how estimates vary.

### Why use the log-likelihood instead of the likelihood?
- [ ] It gives a different answer
- [x] It turns products into sums and has the same maximum
- [ ] It is always positive
- [ ] It removes the parameters
Why: Log is increasing, so the argmax doesn't change.

### What does consistent mean for an estimator?
- [ ] It's always the same
- [x] It converges to the true value as the sample size grows
- [ ] It is unbiased for small samples
- [ ] It has zero variance
Why: More data gets you arbitrarily close.

### Why might you accept a slightly biased estimator?
- [ ] Bias is always good
- [x] If it has much lower variance, its MSE can be smaller
- [ ] Unbiased estimators don't exist
- [ ] To make calculations harder
Why: MSE = variance + bias².

### What is the MLE of the mean of normal data?
- [x] The sample mean
- [ ] The sample median
- [ ] The midrange
- [ ] Zero
Why: Maximising the normal likelihood in $\mu$ gives $\bar{x}$.

### How does the SE of $\hat{p}$ change when $n$ is multiplied by 4?
- [ ] It doubles
- [x] It halves
- [ ] It quarters
- [ ] It stays the same
Why: SE $\propto 1/\sqrt{n}$.

### How does machine learning use maximum likelihood?
- [ ] It doesn't
- [x] Training many models, such as logistic regression, maximises the likelihood of the training data
- [ ] Only for sorting data
- [ ] Only to draw charts
Why: Minimising cross-entropy loss is maximising likelihood.
