---
title: Text preprocessing
word: tokenisation
week: 9
topic: Tokenisation, normalisation, stemming, lemmatisation, stop words, regular expressions and edit distance
tier: full
minutes: 6
---
## Core idea

**Natural language processing (NLP)** lets computers work with human language: search, translation, chatbots, spam filters. But a model can't use raw text directly. Text must first be cut into units, cleaned and normalised, and every choice made here (what counts as a word, whether "Run" equals "running") affects everything downstream.

## Tokenisation

**Tokenisation** splits text into **tokens**. Splitting on spaces fails quickly: "don't", "U.S.A.", "New York", emoji, URLs, and languages written without spaces such as Chinese. Rule-based tokenisers also separate punctuation: "Hello, world!" → `Hello` `,` `world` `!`. Modern models use **subword tokenisation** (**Byte-Pair Encoding**, WordPiece): frequent words stay whole, rare words split into pieces ("unhappiness" → `un` `happi` `ness`), so no word is ever unknown.

A corpus's **tokens** are all running words; its **types** are the distinct ones (the vocabulary).

## Normalisation

- **Case folding**: lowercase everything (but "US" vs "us" shows the risk).
- **Stop words**: very common words like "the", "is", "of" are often removed for search or bag-of-words models; they matter for meaning ("not good"), so modern neural models keep them.
- **Stemming** chops suffixes with crude rules: the Porter stemmer turns "running" into "run" and "studies" into "studi". Fast, but stems need not be real words.
- **Lemmatisation** maps a word to its dictionary form using vocabulary and part of speech: "studies" → "study", "better" → "good", "was" → "be".

## Regular expressions

**Regex** patterns find and extract text patterns:

| Pattern | Matches |
|---|---|
| `\d+` | one or more digits |
| `[A-Z]\w*` | a capitalised word |
| `colou?r` | color or colour |
| `^Hi` / `bye$` | "Hi" at the start / "bye" at the end |
| `\b\w+@\w+\.\w+\b` | a simple email address |

`*` means zero or more, `+` one or more, `?` optional, `[...]` one character from a set, `.` any character.

## Edit distance

The **Levenshtein distance** is the minimum number of single-character insertions, deletions and substitutions turning one string into another, computed by dynamic programming. It powers spelling correction: suggest dictionary words at a small distance from a typo.

## Worked example

"The cats were running quickly." Tokens: `The` `cats` `were` `running` `quickly` `.` (6). Lowercase, drop punctuation and the stop words "the" and "were": `cats running quickly`. Stemming: `cat run quickli`; lemmatisation: `cat run quickly`.

## Recap

- Tokens vs types; punctuation, contractions; subword tokenisation (BPE).
- Case folding, stop words, stemming (crude) vs lemmatisation (dictionary form).
- Regex: `\d`, `\w`, `+`, `*`, `?`, `[...]`, `^`, `$`.
- Levenshtein distance for spelling correction.

## Check yourself

### What is the difference between stemming and lemmatisation?
- [x] Stemming chops suffixes by rules; lemmatisation returns the dictionary form
- [ ] They are identical
- [ ] Lemmatisation is always faster
Why: "studies" → "studi" vs "study".

### Why do modern models use subword tokens?
- [ ] Words are too short
- [x] Rare and new words can be built from known pieces, so nothing is out of vocabulary
- [ ] Subwords remove meaning
Why: Byte-Pair Encoding merges frequent character pairs.

### What does `\d+` match?
- [ ] Any letter
- [x] One or more digits
- [ ] A space
Why: `\d` is a digit, `+` one or more.

## Final test

### Which strings does the regex `[[pick(t, "^\d{3}-\d{4}$", "colou?r", "[A-Z][a-z]+", "^[a-z]+@[a-z]+\.com$", "ab*c", "gr[ae]y")]]` match completely?
Given: t = 0..5
- [x] [[pick(t, "555-1234 and 123-4567", "color and colour", "Seoul and Tom", "ann@mail.com and bo@cau.com", "ac and abbbc", "gray and grey")]]
- [ ] [[pick(t, "555-1234 and 55-12345", "color and colouur", "Seoul and tom", "ann@mail.com and Ann@mail.com", "ac and abcc", "gray and graey")]]
- [ ] [[pick(t, "5551234 only", "colr only", "SEOUL only", "ann@mail.org only", "bc only", "gry only")]]
- [ ] [[pick(t, "None of these strings", "colouur only", "seoul only", "ann.mail.com only", "abcabc only", "groy only")]]
Why: [[pick(t, "Exactly 3 digits, a hyphen, 4 digits.", "u? makes the u optional.", "One capital followed by one or more lowercase letters.", "Lowercase letters, @, lowercase letters, then .com.", "b* allows zero or more b's between a and c.", "[ae] allows exactly one of a or e.")]]

### What does [[pick(u, "the Porter stemmer", "a lemmatiser")]] typically produce for “[[pick(t, "studies", "flies", "better", "was", "mice", "happily")]]”?
Given: t = 0..5; u = 0..1
- [x] “[[pick(u, pick(t, "studi", "fli", "better", "wa", "mice", "happili"), pick(t, "study", "fly", "good", "be", "mouse", "happily"))]]”
- [ ] “[[pick(1 - u, pick(t, "studi", "fli", "better", "wa", "mice", "happili"), pick(t, "study", "fly", "good", "be", "mouse", "happily"))]]”
- [ ] “[[pick(t, "studie", "fl", "bett", "w", "mic", "happ")]]”
- [ ] “[[pick(t, "studying", "flew", "best", "were", "mouses", "happy")]]”
Why: Stemmers strip suffixes by rules (no dictionary); lemmatisers look up the base form, even for irregular words.

### What is the Levenshtein (edit) distance between “[[pick(t, "kitten", "flaw", "sunday", "book", "cat", "horse", "intention", "data")]]” and “[[pick(t, "sitting", "lawn", "saturday", "back", "cart", "ros", "execution", "date")]]”?
Given: t = 0..7
- [x] [[pick(t, 3, 2, 3, 2, 1, 3, 5, 1)]]
- [ ] [[pick(t, 3, 2, 3, 2, 1, 3, 5, 1) + 1]]
- [ ] [[pick(t, 3, 2, 3, 2, 1, 3, 5, 1) + 2]]
- [ ] [[max(0, pick(t, 3, 2, 3, 2, 1, 3, 5, 1) - 1)]]
Why: Count the fewest insertions, deletions and substitutions. [[pick(t, "k→s, e→i, insert g.", "Delete f, insert n.", "Insert a, insert t, n→r.", "o→a, o→c.", "Insert r.", "h→r, delete r, delete e.", "Five substitutions/insertions/deletions, computed by dynamic programming.", "a→e.")]]

### A corpus has [[n]] tokens and [[v]] types. What is its type–token ratio, and what are the types?
Given: n = one of 1000, 2000, 5000, 10000; q = 5..40; v = n*q/100
- [x] [[round(v/n, 3)]]; the distinct words (the vocabulary)
- [ ] [[round(n/v, 3)]]; the distinct words (the vocabulary)
- [ ] [[round(v/n, 3)]]; every running word, counting repeats
- [ ] [[round((n - v)/n, 3)]]; the stop words
Why: TTR = types ÷ tokens = [[v]]/[[n]]. Tokens count every occurrence; types count each distinct word once.

### The sentence “[[pick(t, "The cat sat on the mat.", "I am not happy with the results of the test.", "Students in Seoul study at the library every day.", "It is raining and the roads are wet.")]]” is tokenised, lowercased, and punctuation and stop words ([[pick(t, "the, on", "i, am, with, the, of", "in, at, the", "it, is, and, the, are")]]) are removed. How many tokens remain?
Given: t = 0..3
- [x] [[pick(t, 3, 4, 6, 3)]]
- [ ] [[pick(t, 6, 10, 9, 8)]]
- [ ] [[pick(t, 7, 11, 10, 9)]]
- [ ] [[pick(t, 2, 3, 5, 2)]]
Why: Remaining: [[pick(t, "cat sat mat", "not happy results test", "students seoul study library every day", "raining roads wet")]].

### What is a type, compared with a token?
- [ ] They are the same
- [x] A type is a distinct word; tokens are all its occurrences
- [ ] A type is a punctuation mark
- [ ] A token is a part of speech
Why: "the the cat" has 3 tokens and 2 types.

### Why is splitting on spaces not enough for tokenisation?
- [x] Punctuation, contractions, multi-word names and space-free languages break it
- [ ] Spaces are hard to find
- [ ] Words never contain letters
- [ ] It is too slow
Why: "don't", "U.S.A." and Chinese need special handling.

### Why might removing stop words hurt?
- [ ] They are long
- [x] Words like "not" change the meaning, e.g. "not good"
- [ ] They are rare
- [ ] They are always nouns
Why: Neural models usually keep them.

### What does case folding risk?
- [ ] Nothing
- [x] Merging words that differ in meaning, like "US" and "us"
- [ ] Splitting words in half
- [ ] Deleting numbers
Why: It's usually still worth it for search.

### What is the Levenshtein distance used for?
- [ ] Measuring sentence length
- [x] Spelling correction and fuzzy matching of strings
- [ ] Counting stop words
- [ ] Tokenising Chinese
Why: Candidates close to a typo are likely corrections.

### What does the regex `?` mean after a character?
- [ ] One or more
- [x] The character is optional (zero or one)
- [ ] Any character
- [ ] End of line
Why: `colou?r` matches color and colour.

### What does Byte-Pair Encoding do?
- [ ] Encrypts text
- [x] Repeatedly merges the most frequent adjacent symbol pairs into new subword tokens
- [ ] Removes stop words
- [ ] Converts text to bytes only
Why: It builds a subword vocabulary of a chosen size.

### Which algorithm computes edit distance efficiently?
- [ ] Binary search
- [x] Dynamic programming over a table of prefixes
- [ ] k-means
- [ ] Sorting
Why: Each cell reuses the answers for shorter prefixes.

### Why is lemmatisation slower than stemming?
- [ ] It uses more regex
- [x] It needs a dictionary and often the word's part of speech
- [ ] It processes each letter twice
- [ ] It's not slower
Why: "saw" is "see" as a verb but "saw" as a noun.

### What does `^` mean at the start of a regex?
- [x] The match must begin at the start of the string (or line)
- [ ] Any character
- [ ] Not
- [ ] One or more
Why: `$` anchors the end. Inside `[^...]` it means "not".
