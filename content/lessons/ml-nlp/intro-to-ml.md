---
title: Introduction to machine learning
word: machine learning
week: 1
topic: Types of learning, the ML workflow, datasets and scikit-learn
tier: full
minutes: 6
---
## Core idea

A spam filter could be written as hand-made rules ("if the subject contains FREE…"), but spammers adapt faster than people can write rules. **Machine learning (ML)** instead learns the rules from examples: show a program thousands of emails labelled spam or not, and it finds the patterns itself. Formally, a program learns from experience $E$ at a task $T$ if its performance $P$ improves with $E$ (Mitchell).

## Types of learning

- **Supervised learning**: every example has a known answer (a **label**). Predicting a number is **regression** (a house price); predicting a category is **classification** (spam or not).
- **Unsupervised learning**: no labels; find structure, such as **clustering** customers into groups or **dimensionality reduction**.
- **Reinforcement learning**: an **agent** acts in an environment and learns from **rewards** (game-playing, robot control).
- **Self-supervised** learning creates labels from the data itself (predict the next word); it powers large language models.

## Data

A dataset is a table: each row is an **example** (sample), each column a **feature**, and for supervised learning one column is the **target** $y$. We write $X$ for the $n \times d$ feature matrix ($n$ examples, $d$ features). Features may be numeric or categorical (encoded, e.g. **one-hot**: one 0/1 column per category). Real data is messy: missing values, outliers, wrong labels. Data quality often matters more than the algorithm.

## The ML workflow

1. Define the problem and the metric.
2. Collect and clean the data; explore it.
3. Split it: a **training set** to learn from and a **test set**, kept aside, to estimate performance on unseen data (e.g. 80/20).
4. Engineer and scale features; choose and **train** a model.
5. **Evaluate** on held-out data, tune, and finally deploy and monitor.

The goal is **generalisation**: doing well on new data, not memorising the training set.

## scikit-learn

Python's scikit-learn gives every model the same interface:

```python
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
model = KNeighborsClassifier(n_neighbors=5)
model.fit(X_train, y_train)          # learn
pred = model.predict(X_test)         # predict
print(model.score(X_test, y_test))   # accuracy
```

## Worked example

1,000 labelled flats with 6 features and a price. $X$ is $1000 \times 6$; it's supervised regression. A 75/25 split gives 750 training and 250 test examples.

## Recap

- ML learns patterns from data instead of hand-written rules.
- Supervised (regression, classification), unsupervised, reinforcement, self-supervised.
- Examples × features; target $y$; one-hot encoding.
- Train/test split; generalisation; `fit`, `predict`, `score`.

## Check yourself

### Predicting tomorrow's temperature in °C is which task?
- [x] Regression
- [ ] Classification
- [ ] Clustering
Why: The output is a number.

### What makes learning "unsupervised"?
- [ ] There is no computer
- [x] The data has no labels
- [ ] Nobody checks the results
Why: The algorithm finds structure on its own.

### Why keep a test set aside?
- [ ] To save memory
- [x] To estimate performance on data the model has never seen
- [ ] To train faster
Why: Training accuracy is too optimistic.

## Final test

### Which kind of machine learning is this: [[pick(t, "predicting a flat's price from its size and location", "deciding whether a transaction is fraudulent, using past labelled transactions", "grouping customers by behaviour without any predefined groups", "a program learns to play chess by winning and losing games", "estimating a student's exam score from hours studied", "recognising handwritten digits 0–9 from labelled images", "finding topics in news articles with no labels", "a robot learns to walk from rewards for moving forward")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Supervised regression", "Supervised classification", "Unsupervised learning", "Reinforcement learning")]]
- [ ] [[pick((L + 1) % 4, "Supervised regression", "Supervised classification", "Unsupervised learning", "Reinforcement learning")]]
- [ ] [[pick((L + 2) % 4, "Supervised regression", "Supervised classification", "Unsupervised learning", "Reinforcement learning")]]
- [ ] [[pick((L + 3) % 4, "Supervised regression", "Supervised classification", "Unsupervised learning", "Reinforcement learning")]]
Why: Labelled numbers = regression; labelled categories = classification; no labels = unsupervised; rewards = reinforcement.

### A dataset of [[n]] labelled examples is split with test_size = [[r]]. How many examples are in the [[pick(t, "training", "test")]] set?
Given: t = 0..1; n = one of 200, 500, 800, 1000, 1200, 2000, 5000; r = one of 0.1, 0.2, 0.25, 0.3
- [x] [[pick(t, n*(1 - r), n*r)]]
- [ ] [[pick(t, n*r, n*(1 - r))]]
- [ ] [[n]]
- [ ] [[pick(t, n*(1 - r)/2, n*r*2)]]
Why: The test set gets $[[r]] \times [[n]] = [[n*r]]$ examples and the training set the remaining [[n*(1 - r)]].

### A table has [[n]] rows (examples). It has [[c]] columns: an ID column, a target column, and the rest are features[[pick(t, "", ", one of which is categorical with " + k + " categories and will be one-hot encoded")]]. What is the shape of the feature matrix $X$ after preparation?
Given: t = 0..1; n = 100..5000; c = 5..20; k = 3..8
- [x] [[n]] × [[pick(t, c - 2, c - 3 + k)]]
- [ ] [[n]] × [[pick(t, c, c - 2)]]
- [ ] [[pick(t, c - 2, c - 3 + k)]] × [[n]]
- [ ] [[n]] × [[pick(t, c - 1, c - 2 + k)]]
Why: The ID and target aren't features, leaving [[c - 2]] columns[[pick(t, "", "; one-hot replaces the categorical column with " + k + " 0/1 columns: " + (c - 3) + " + " + k + " = " + (c - 3 + k))]]. Rows stay examples.

### In scikit-learn, which method [[pick(t, "learns the model's parameters from training data", "returns predicted labels for new data", "returns the accuracy (or R²) on given data and labels", "learns scaling parameters and applies them to the data in one call")]]?
Given: t = 0..3
- [x] `[[pick(t, "fit(X, y)", "predict(X)", "score(X, y)", "fit_transform(X)")]]`
- [ ] `[[pick((t + 1) % 4, "fit(X, y)", "predict(X)", "score(X, y)", "fit_transform(X)")]]`
- [ ] `[[pick((t + 2) % 4, "fit(X, y)", "predict(X)", "score(X, y)", "fit_transform(X)")]]`
- [ ] `[[pick((t + 3) % 4, "fit(X, y)", "predict(X)", "score(X, y)", "fit_transform(X)")]]`
Why: Every estimator has fit and predict; score evaluates; transformers like StandardScaler offer fit_transform.

### A model trained to [[pick(t, "detect spam", "predict house prices", "recognise cats in photos", "forecast sales")]] [[pick(u, "scores 99 % on its training data but 61 % on the test data", "scores 84 % on training data and 82 % on test data", "scores 55 % on both training and test data, barely better than guessing")]]. What does this suggest?
Given: t = 0..3; u = 0..2
- [x] [[pick(u, "It memorised the training data and generalises poorly (overfitting)", "It generalises well", "It is too simple to capture the pattern (underfitting)")]]
- [ ] [[pick((u + 1) % 3, "It memorised the training data and generalises poorly (overfitting)", "It generalises well", "It is too simple to capture the pattern (underfitting)")]]
- [ ] [[pick((u + 2) % 3, "It memorised the training data and generalises poorly (overfitting)", "It generalises well", "It is too simple to capture the pattern (underfitting)")]]
- [ ] The test set must be wrong
Why: A big train–test gap means overfitting; low scores on both mean underfitting; similar good scores mean it generalises.

### What is a feature?
- [ ] The answer the model must predict
- [x] An input variable describing each example, such as size or age
- [ ] A row of the dataset
- [ ] A type of model
Why: The target is the output.

### What is a label?
- [x] The known correct answer for a training example
- [ ] The name of a column
- [ ] A model's error
- [ ] A test set
Why: Supervised learning needs labels.

### What is one-hot encoding?
- [ ] Heating the CPU
- [x] Turning a categorical feature into one 0/1 column per category
- [ ] Scaling numbers to between 0 and 1
- [ ] Removing outliers
Why: Models need numbers, without fake order between categories.

### What does generalisation mean?
- [ ] Training on every possible input
- [x] Performing well on new, unseen data
- [ ] Using a general-purpose computer
- [ ] Making the model bigger
Why: It's the real goal of learning.

### Why is ML useful for spam filtering?
- [ ] Spam never changes
- [x] Patterns are complex and change, so learning them from data beats hand-written rules
- [ ] It needs no data
- [ ] It's always 100 % accurate
Why: Retraining adapts the filter.

### What does self-supervised learning do?
- [ ] Learns without any data
- [x] Creates its own labels from the data, such as predicting the next word
- [ ] Needs a human to label everything
- [ ] Only uses rewards
Why: It lets models learn from huge unlabelled corpora.

### What is often more important than the choice of algorithm?
- [ ] The colour of the plots
- [x] The quality and quantity of the data
- [ ] The programming language
- [ ] The computer's brand
Why: "Garbage in, garbage out."

### What is the first step of an ML project?
- [x] Define the problem and how success will be measured
- [ ] Train a neural network
- [ ] Deploy the model
- [ ] Buy a GPU
Why: Everything else depends on it.

### Why must the test set not be used for training or tuning?
- [ ] It's too small
- [x] Its score would no longer be an honest estimate of performance on new data
- [ ] scikit-learn forbids it
- [ ] It contains no labels
Why: Information leaks make results look better than they are.

### Who gave the "experience E, task T, performance P" definition of learning?
- [ ] Alan Turing
- [x] Tom Mitchell
- [ ] Ada Lovelace
- [ ] Linus Torvalds
Why: It's from his 1997 textbook *Machine Learning*.
