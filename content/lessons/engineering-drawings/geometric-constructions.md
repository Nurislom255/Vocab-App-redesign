---
title: Geometric constructions
word: tangent
week: 2
topic: Geometric constructions
tier: full
minutes: 6
---
## Core idea

Before CAD, every curve on a drawing was built with compass and straightedge, and the same geometry still sits under every CAD command. Constructions let you bisect lines and angles, draw regular polygons, and blend lines and arcs smoothly with **tangents**.

## Bisectors

- **Perpendicular bisector** of a line AB: arcs of the same radius (more than half AB) from A and from B; join the two crossing points. It cuts AB in half at 90°.
- **Angle bisector**: an arc from the vertex cuts both arms; equal arcs from those two points cross; join the vertex to the crossing.

## Polygons

A **regular polygon** with *n* sides has equal sides and equal angles.

- Interior angle = $\dfrac{(n-2) \times 180°}{n}$; exterior angle = $360°/n$.
- A hexagon's side equals the radius of its circumscribed circle: step the radius six times round the circle.
- **Across flats** (between parallel sides) and **across corners** (between opposite corners) are used for nuts: across corners = across flats / cos 30° ≈ 1.155 × across flats.

## Tangents and arcs

A line is **tangent** to a circle where it touches without crossing; the radius to that point is perpendicular to the line. To **blend** two lines with an arc of radius R: draw lines parallel to each at distance R; where they cross is the arc's centre; drop perpendiculars to find the tangent points. Two circles touch where the line joining their centres meets them: centres are $R_1 + R_2$ apart for external tangency, $R_1 - R_2$ for internal.

## Ellipses

A circle seen at an angle looks like an **ellipse**, with a major and a minor axis. The concentric-circles method: two circles with diameters equal to the axes, radial lines, horizontal and vertical projections, and the crossing points lie on the ellipse.

## Freehand sketching

Quick sketches come first: light construction lines, boxes to set proportions, then dark final lines. Proportion matters more than precision.

## Example

A hexagonal nut is 17 mm across flats. Across corners = 17 / cos 30° ≈ 19.6 mm. Draw a circle of 19.6 mm diameter and step its radius (9.8 mm) six times round it.

## Recap

- Perpendicular and angle bisectors use equal arcs.
- Regular polygon interior angle = (n − 2)·180°/n.
- Tangent ⟂ radius at the touching point; blend centres are R from both lines.
- Ellipses represent circles seen at an angle.

## Check yourself

### What is the interior angle of a regular hexagon?
- [ ] 108°
- [x] 120°
- [ ] 135°
Why: (6 − 2) × 180 / 6 = 120°.

### At the point where a tangent touches a circle, the radius is:
- [x] Perpendicular to the tangent
- [ ] Parallel to the tangent
- [ ] At 45° to the tangent
Why: That is the defining property of a tangent.

## Final test

### What is the interior angle of a regular polygon with [[n]] sides?
Given: n = 3..12
- [x] [[round((n - 2)*180/n, 2)]]°
- [ ] [[round(360/n, 2)]]°
- [ ] [[(n - 2)*180]]°
- [ ] [[round(n*180/(n - 2), 2)]]°
Why: $(n - 2) \times 180 / n = [[round((n - 2)*180/n, 2)]]°$.

### What is the exterior angle of a regular polygon with [[n]] sides?
Given: n = 3..12
- [x] [[round(360/n, 2)]]°
- [ ] [[round((n - 2)*180/n, 2)]]°
- [ ] [[round(180/n, 2)]]°
- [ ] [[360*n]]°
Why: $360° / [[n]] \approx [[round(360/n, 2)]]°$.

### A hexagonal nut is [[f]] mm across flats. About how wide is it across corners?
Given: f = one of 8, 10, 13, 17, 19, 24, 30
- [x] [[round(f/cos(pi/6), 1)]] mm
- [ ] [[round(f*cos(pi/6), 1)]] mm
- [ ] [[f]] mm
- [ ] [[2*f]] mm
Why: $[[f]] / \cos 30° \approx [[round(f/cos(pi/6), 1)]]$ mm.

### A regular hexagon is drawn in a circle of diameter [[d]] mm. How long is each side?
Given: d = 20..120 step 10
- [x] [[d/2]] mm
- [ ] [[d]] mm
- [ ] [[round(d/6, 2)]] mm
- [ ] [[round(d*pi/6, 2)]] mm
Why: A hexagon's side equals the circle's radius: [[d/2]] mm.

### Circles of radius [[a]] and [[b]] mm touch [[pick(t, "externally", "internally")]]. How far apart are their centres?
Given: a = 20..60; b = 5..19; t = 0..1
- [x] [[pick(t, a + b, a - b)]] mm
- [ ] [[pick(t, a - b, a + b)]] mm
- [ ] [[a*b]] mm
- [ ] [[round((a + b)/2, 1)]] mm
Why: [[pick(t, "External: add the radii", "Internal: subtract the radii")]].

### What does a perpendicular bisector do to a line?
- [x] Cuts it into two equal halves at 90°
- [ ] Doubles it
- [ ] Draws a tangent to it
- [ ] Turns it into an arc
Why: Every point on it is equally far from both ends.

### How is an angle bisector constructed?
- [ ] By measuring with a ruler only
- [x] Arc from the vertex across both arms, then equal arcs from those points, then join the vertex to their crossing
- [ ] By drawing a circle on each arm
- [ ] With a protractor at 45°
Why: It uses equal arcs, no measuring.

### What is a regular polygon?
- [x] A polygon with all sides and all angles equal
- [ ] Any shape with straight sides
- [ ] A circle
- [ ] A shape with four sides
Why: Equilateral triangle, square, regular hexagon…

### To blend two lines with an arc of radius R, where is the arc's centre?
- [ ] On one of the lines
- [x] Where lines drawn parallel to each at distance R cross
- [ ] At the lines' intersection
- [ ] Anywhere between them
Why: The centre must be R from both lines.

### What does an ellipse represent in a drawing?
- [x] A circle viewed at an angle
- [ ] A square seen from above
- [ ] A hidden line
- [ ] A section
Why: Tilting a circle foreshortens one direction.

### What are an ellipse's two axes?
- [ ] Radius and diameter
- [x] Major (longest) and minor (shortest)
- [ ] Horizontal and hidden
- [ ] Inner and outer
Why: They are perpendicular.

### Why sketch with light lines first?
- [ ] They are required by ISO
- [x] To set proportions before committing to dark final lines
- [ ] To save graphite
- [ ] So nobody can read them
Why: Mistakes are easy to fix.

### What does "across flats" mean on a nut?
- [x] The distance between two parallel sides
- [ ] The distance between opposite corners
- [ ] The thread length
- [ ] The thickness
Why: The spanner size.

### How many times does the radius step round a circle to make a hexagon?
- [ ] 4
- [ ] 5
- [x] 6
- [ ] 8
Why: The radius equals the hexagon's side.

### What is a tangent line?
- [ ] A line through the centre
- [x] A line touching a curve at one point without crossing it
- [ ] A hidden line
- [ ] A dimension line
Why: It just grazes the curve.
