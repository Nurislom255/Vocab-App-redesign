---
title: Medical imaging basics
word: medical imaging
week: 12
topic: Medical imaging basics
tier: full
minutes: 6
---
## Core idea

**Medical imaging** shows the inside of the body without surgery. To a computer, every image is an **array** of numbers: each **pixel** (or **voxel** in 3D) holds a brightness value. Image processing is therefore array maths.

## Images as arrays

A greyscale image is a 2D array: `img.shape` is `(rows, columns)`. In an 8-bit image each pixel is 0 (black) to 255 (white). A CT scan is a 3D array of slices.

```python
img = np.array(...)         # e.g. 512 × 512
print(img.shape, img.max())
bright = img > 200          # threshold → True/False mask
print(bright.sum())         # how many bright pixels
```

## The four main modalities

| Modality | What it uses | Good for | Ionising? |
|---|---|---|---|
| **X-ray** | X-rays through the body onto a detector | bones, chest | yes |
| **CT** | many X-ray views around the body, rebuilt into slices | 3D anatomy, trauma, tumours | yes |
| **MRI** | strong magnet and radio waves acting on hydrogen nuclei | soft tissue, brain, joints | no |
| **Ultrasound** | high-frequency sound echoes | pregnancy, heart, blood flow, real-time | no |

**Ionising** radiation can damage DNA, so X-ray and CT doses are kept as low as possible; MRI and ultrasound avoid it.

## Simple image processing

- **Thresholding**: keep pixels above a value, for example bone in an X-ray.
- **Cropping**: `img[100:300, 50:250]` (rows, then columns).
- **Contrast**: stretch values to use the full 0–255 range.
- **Smoothing**: average each pixel with its neighbours to reduce noise.

## Example

A 512 × 512 X-ray has 262,144 pixels. Thresholding at 200 marks 52,000 pixels as bone, about 20% of the image. Cropping rows 0–255 keeps the top half: shape `(256, 512)`.

## Recap

- Images are arrays of pixel values; 8-bit = 0 to 255.
- X-ray and CT use ionising radiation; MRI and ultrasound don't.
- CT: X-ray slices; MRI: soft tissue; ultrasound: real time.
- Threshold, crop, adjust contrast, smooth.

## Check yourself

### Which modality is best for soft tissue such as the brain, without ionising radiation?
- [ ] X-ray
- [x] MRI
- [ ] CT
Why: MRI shows soft tissue well and uses magnets and radio waves.

### In an 8-bit greyscale image, what value is white?
- [ ] 0
- [x] 255
- [ ] 100
Why: 8 bits give 0 (black) to 255 (white).

## Final test

### An image is [[r]] × [[c]] pixels. How many pixels does it have?
Given: r = one of 128, 256, 512, 1024; c = one of 128, 256, 512, 1024
- [x] [[r*c]]
- [ ] [[r + c]]
- [ ] [[2*(r + c)]]
- [ ] [[r*c/8]]
Why: Rows × columns = $[[r]] \times [[c]] = [[r*c]]$.

### A [[r]] × [[c]] image is cropped with `img[[[a]]:[[b]], :]`. What is the new shape?
Given: r = 512; c = one of 256, 512; a = 0..200 step 10; b = 300..500 step 10
- [x] `([[b - a]], [[c]])`
- [ ] `([[b - a + 1]], [[c]])`
- [ ] `([[r]], [[b - a]])`
- [ ] `([[b]], [[c]])`
Why: Rows [[a]] up to (not including) [[b]]: [[b - a]] rows, all [[c]] columns.

### A CT scan has [[n]] slices of 512 × 512 voxels. How many voxels in total?
Given: n = one of 50, 100, 200, 300, 400
- [x] [[n*512*512]]
- [ ] [[512*512]]
- [ ] [[n*512]]
- [ ] [[n + 512*512]]
Why: $[[n]] \times 512 \times 512 = [[n*512*512]]$.

### Which modality fits: [[pick(t, "checking a broken wrist quickly", "watching a fetus move in real time", "a detailed picture of a knee ligament with no radiation", "3D slices of the chest after a car crash", "seeing blood flow in the neck arteries at the bedside", "a brain tumour's soft-tissue detail")]]?
Given: t = 0..5
- [x] [[pick(t, "X-ray", "Ultrasound", "MRI", "CT", "Ultrasound", "MRI")]]
- [ ] [[pick(t, "MRI", "CT", "X-ray", "Ultrasound", "MRI", "X-ray")]]
- [ ] [[pick(t, "Ultrasound", "X-ray", "CT", "MRI", "X-ray", "Ultrasound")]]
- [ ] [[pick(t, "CT", "MRI", "Ultrasound", "X-ray", "CT", "CT")]]
Why: [[pick(t, "X-ray is fast and shows bone", "Ultrasound is real time and safe in pregnancy", "MRI shows soft tissue without radiation", "CT gives 3D slices fast in trauma", "Doppler ultrasound shows flow at the bedside", "MRI gives the best soft-tissue contrast")]].

### Pixels with values above [[k]] are [[p]] % of a [[r]] × [[r]] image. How many pixels pass the threshold?
Given: k = 150..220 step 10; p = one of 5, 10, 20, 25, 50; r = one of 100, 200, 400
- [x] [[r*r*p/100]]
- [ ] [[r*p/100]]
- [ ] [[r*r]]
- [ ] [[p]]
Why: $[[r]]^2 = [[r*r]]$ pixels; [[p]] % of that is [[r*r*p/100]].

### What is a pixel?
- [x] One element of an image, holding a brightness value
- [ ] A type of scanner
- [ ] A unit of radiation
- [ ] A 3D slice
Why: Images are grids of pixels.

### What is a voxel?
- [ ] A 2D pixel
- [x] A 3D volume element, as in CT or MRI
- [ ] An ultrasound wave
- [ ] A filter
Why: Volume + pixel.

### Why are X-ray and CT doses kept low?
- [x] They use ionising radiation, which can damage DNA
- [ ] They are too loud
- [ ] They use strong magnets
- [ ] They are too slow
Why: Lower dose means lower risk.

### How does MRI make images?
- [ ] X-rays through the body
- [x] A strong magnet and radio waves acting on hydrogen nuclei
- [ ] Sound echoes
- [ ] Light
Why: Hydrogen in water and fat gives the signal.

### How does ultrasound make images?
- [x] Echoes of high-frequency sound
- [ ] X-rays
- [ ] Magnets
- [ ] Radioactive tracers
Why: The probe sends sound and listens for echoes.

### What is CT?
- [ ] An MRI variant
- [x] X-ray views from many angles rebuilt into cross-sectional slices
- [ ] Ultrasound in 3D
- [ ] A blood test
Why: Computed tomography.

### What does thresholding an image do?
- [x] Marks pixels above (or below) a chosen value
- [ ] Rotates the image
- [ ] Adds colour
- [ ] Doubles the size
Why: For example, bright pixels as bone.

### What does smoothing an image do?
- [ ] Sharpens edges
- [x] Averages pixels with neighbours to reduce noise
- [ ] Crops it
- [ ] Inverts the colours
Why: Noise is reduced, but fine detail blurs.

### Which modalities use no ionising radiation?
- [ ] X-ray and CT
- [x] MRI and ultrasound
- [ ] CT and MRI
- [ ] X-ray and ultrasound
Why: MRI uses magnets and radio waves; ultrasound uses sound.

### In `img[100:300, 50:250]`, what does the first range select?
- [x] Rows
- [ ] Columns
- [ ] Colours
- [ ] Slices
Why: Arrays are indexed rows first, then columns.
