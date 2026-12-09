---
title: Auxiliary views
word: auxiliary view
week: 10
topic: Auxiliary views
tier: full
minutes: 6
---
## Core idea

A surface that is **inclined** (sloping in one principal view) appears **foreshortened** in the other principal views: shorter than it really is, and with holes as ellipses. An **auxiliary view** looks straight at that surface, perpendicular to it, so it shows its **true size and shape**.

## When you need one

- Inclined surfaces appear as an **edge** (a sloping line) in one principal view and as distorted areas in the others.
- Any feature on that surface (holes, slots, outlines) can't be dimensioned properly in a foreshortened view.

## Drawing a primary auxiliary view

1. Find the view where the inclined surface is seen **as an edge** (a sloping line).
2. Draw projection lines **perpendicular** to that edge.
3. Draw a **reference line** (fold line) parallel to the edge, some distance away.
4. Transfer distances (usually depth) from another view, measured from its own reference line.
5. Join the points. Usually only the inclined surface is drawn in full (a **partial auxiliary view**), with a break line.

The auxiliary view shares one dimension with the view it is projected from: the length of the edge. The other dimension comes from the adjacent view.

## Foreshortening

A surface of true length L inclined at angle θ to a view plane appears with length $L\cos\theta$ in that view. A circle of diameter D on it appears as an ellipse with major axis D and minor axis $D\cos\theta$.

## Example

A block has a face sloping at 30° to the horizontal, 60 mm long along the slope and 40 mm deep, with a ⌀20 hole. In the top view the face appears 60 cos 30° ≈ 52 mm long and the hole is an ellipse 20 × 17.3 mm. An auxiliary view projected perpendicular to the sloping edge shows the face as a true 60 × 40 rectangle with a true ⌀20 circle, which is where it gets dimensioned.

## Recap

- Inclined surfaces are foreshortened in principal views.
- Auxiliary views look perpendicular to the inclined surface: true size and shape.
- Project perpendicular to the edge view; transfer depth from a reference line.
- Foreshortened length = L cos θ.

## Check yourself

### Why use an auxiliary view?
- [x] To show an inclined surface at its true size and shape
- [ ] To show hidden lines
- [ ] To replace the title block
Why: Principal views foreshorten inclined faces.

### Projection lines for an auxiliary view are drawn:
- [ ] Horizontal
- [x] Perpendicular to the inclined surface's edge view
- [ ] At 45°
Why: You look straight at the surface.

## Final test

### A face [[L]] mm long is inclined at [[a]]° to a view plane. How long does it appear in that view?
Given: L = 40..120 step 10; a = one of 30, 45, 60
- [x] [[round(L*cos(a*pi/180), 1)]] mm
- [ ] [[L]] mm
- [ ] [[round(L*sin(a*pi/180), 1)]] mm
- [ ] [[round(L/cos(a*pi/180), 1)]] mm
Why: $[[L]] \cos [[a]]° \approx [[round(L*cos(a*pi/180), 1)]]$ mm.

### A ⌀[[D]] hole lies on a face inclined at [[a]]° to the top view plane. What are the ellipse's axes in the top view?
Given: D = 10..40 step 5; a = one of 30, 45, 60
- [x] [[D]] × [[round(D*cos(a*pi/180), 1)]] mm
- [ ] [[D]] × [[D]] mm
- [ ] [[round(D*cos(a*pi/180), 1)]] × [[round(D*cos(a*pi/180), 1)]] mm
- [ ] [[D]] × [[round(D*sin(a*pi/180), 1)]] mm
Why: Major stays [[D]]; minor = $[[D]] \cos [[a]]° \approx [[round(D*cos(a*pi/180), 1)]]$ mm.

### A sloping face appears [[s]] mm long in the front view as an edge, and the block is [[d]] mm deep. What size is the face in the auxiliary view?
Given: s = 30..100 step 5; d = 20..60 step 10
- [x] [[s]] × [[d]] mm
- [ ] [[d]] × [[d]] mm
- [ ] [[s]] × [[s]] mm
- [ ] [[round(s*0.71, 1)]] × [[d]] mm
Why: The edge view gives its true length ([[s]]); depth ([[d]]) comes from the top or side view.

### A face rises [[h]] mm over a horizontal run of [[r]] mm. What is its true length along the slope?
Given: h = 10..60 step 5; r = 20..80 step 5
- [x] [[round(sqrt(h^2 + r^2), 1)]] mm
- [ ] [[h + r]] mm
- [ ] [[r]] mm
- [ ] [[max(h, r)]] mm
Why: $\sqrt{[[h]]^2 + [[r]]^2} \approx [[round(sqrt(h^2 + r^2), 1)]]$ mm, which the auxiliary view shows.

### A face's top view length is [[p]] mm and its true length is [[L]] mm. What is its angle to the horizontal?
Given: L = one of 40, 60, 80, 100; j = 0..2; c = pick(j, 0.5, 0.707, 0.866); p = round(L*c, 1)
- [x] [[pick(j, 60, 45, 30)]]°
- [ ] [[pick(j, 30, 60, 45)]]°
- [ ] [[pick(j, 45, 30, 60)]]°
Why: $\cos\theta = [[p]] / [[L]] \approx [[c]]$, so θ ≈ [[pick(j, 60, 45, 30)]]°.

### What is foreshortening?
- [x] A surface appearing shorter than its true size because it is inclined to the view
- [ ] Cutting a part short
- [ ] Using a smaller scale
- [ ] Removing hidden lines
Why: Projection of an inclined length is L cos θ.

### What is a partial auxiliary view?
- [ ] A view with no lines
- [x] An auxiliary view showing only the inclined surface, ended with a break line
- [ ] A half section
- [ ] A view with hidden lines only
Why: The rest would be distorted and add nothing.

### In which principal view is an inclined surface seen as an edge?
- [x] The view where the surface is perpendicular to the view plane
- [ ] Every view
- [ ] Never
- [ ] Only in isometric
Why: Seen side-on, a flat surface is a line.

### What is the reference (fold) line for?
- [ ] Hatching
- [x] Measuring distances transferred into the auxiliary view
- [ ] Dimensioning
- [ ] Marking the title block
Why: Distances are taken from matching reference lines.

### Why dimension features on the auxiliary view rather than a principal view?
- [x] Only the auxiliary view shows them at true size
- [ ] Principal views can't have dimensions
- [ ] It saves space
- [ ] Auxiliary views are drawn larger
Why: Foreshortened sizes would be wrong.

### How does a circle on an inclined face look in a principal view?
- [ ] A circle
- [x] An ellipse
- [ ] A square
- [ ] A line
Why: It is foreshortened in one direction.

### A primary auxiliary view is projected from:
- [x] One of the principal views
- [ ] Another auxiliary view
- [ ] An isometric view
- [ ] The title block
Why: Secondary auxiliaries come from primary ones.

### What dimension does the auxiliary view share with the view it is projected from?
- [x] The length of the inclined edge
- [ ] Nothing
- [ ] The scale only
- [ ] The hatching spacing
Why: Projection lines run perpendicular to that edge.

### Which of these needs an auxiliary view?
- [x] A bracket with a hole in a face sloping at 30°
- [ ] A cube
- [ ] A flat plate seen face-on
- [ ] A cylinder seen end-on
Why: Only inclined surfaces are distorted.

### What happens to a face perpendicular to a view plane in that view?
- [ ] It shows true size
- [x] It appears as a line (edge view)
- [ ] It disappears
- [ ] It doubles in size
Why: You see it side-on.
