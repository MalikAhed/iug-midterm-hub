var e={id:`calculus-5.1`,title:`Thomas Calculus §5.1 Practice`,summary:`Thomas' Calculus §5.1 · original textbook exercises and verified practice.`,subjectId:`mathematics`,reward:0,status:`published`,authoringSource:`:::mcq
id: thomas-5-1-1
title: Thomas §5.1 · Exercise 1
kicker: Supplemental textbook practice
reference: [Thomas' Calculus 12e · Exercise 1 · PDF p. 270](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which row gives the requested lower-two, lower-four, upper-two, upper-four estimates?
- [ ] a | \\(5/8,\\ 15/32,\\ 1/8,\\ 7/32\\)
- [ ] b | \\(1/4,\\ 7/16,\\ 5/4,\\ 15/16\\)
- [ ] c | \\(5/16,\\ 21/64,\\ 5/16,\\ 21/64\\)
- [x] d | \\(1/8,\\ 7/32,\\ 5/8,\\ 15/32\\)
explanation: x² increases on [0,1], so lower sums use left endpoints and upper sums use right endpoints. For width 1/2 the sums are (1/2)(0+1/4)=1/8 and (1/2)(1/4+1)=5/8. For width 1/4 they are (1/4)(0+1/16+1/4+9/16)=7/32 and (1/4)(1/16+1/4+9/16+1)=15/32.
hint: Work through every subpart in the original question.
example:
![Thomas §5.1 · Exercise 1 · PDF p. 270](assets/recommended/math/thomas-5-1-1-context-1.webp)

![Thomas §5.1 · Exercise 1 · PDF p. 270](assets/recommended/math/thomas-5-1-1-question.webp)
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

\\(x^{2}\\) increases on \\([0,1]\\), so lower sums use left endpoints and upper sums use right endpoints.

For width \\(1/2\\) the sums are \\((1/2)(0+1/4)=1/8\\) and:

\\[(1/2)(1/4+1)=5/8\\]

For width \\(1/4\\) they are \\((1/4)(0+1/16+1/4+9/16)=7/32\\) and:

\\[(1/4)(1/16+1/4+9/16+1)=15/32\\]

**Answer**

**(a)**

\\(1/8\\)

**(b)**

\\(\\ 7/32\\)

**(c)**

\\(\\ 5/8\\)

**(d)**

\\(\\ 15/32\\)
:::

:::mcq
id: thomas-5-1-3
title: Thomas §5.1 · Exercise 3
kicker: Supplemental textbook practice
reference: [Thomas' Calculus 12e · Exercise 3 · PDF p. 270](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which row gives the requested lower-two, lower-four, upper-two, upper-four estimates?
- [ ] a | \\(3/2,\\ 496/315,\\ 3/2,\\ 496/315\\)
- [x] b | \\(16/15,\\ 77/60,\\ 8/3,\\ 25/12\\)
- [ ] c | \\(8/3,\\ 25/12,\\ 16/15,\\ 77/60\\)
- [ ] d | \\(8/15,\\ 77/60,\\ 4/3,\\ 25/12\\)
explanation: 1/x decreases on [1,5], so lower sums use right endpoints and upper sums use left endpoints. With width 2, L₂=2(1/3+1/5)=16/15 and U₂=2(1+1/3)=8/3. With width 1, L₄=1/2+1/3+1/4+1/5=77/60 and U₄=1+1/2+1/3+1/4=25/12.
hint: Work through every subpart in the original question.
example:
![Thomas §5.1 · Exercise 3 · PDF p. 270](assets/recommended/math/thomas-5-1-3-context-1.webp)

![Thomas §5.1 · Exercise 3 · PDF p. 270](assets/recommended/math/thomas-5-1-3-question.webp)
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

\\(1/x\\) decreases on \\([1,5]\\), so lower sums use right endpoints and upper sums use left endpoints.

With width \\(2, L_{2}=2(1/3+1/5)=16/15\\) and:

\\[U_{2}=2(1+1/3)=8/3\\]

With width \\(1, L_{4}=1/2+1/3+1/4+1/5=77/60\\) and:

\\[U_{4}=1+1/2+1/3+1/4=25/12\\]

**Answer**

**(a)**

\\(16/15\\)

**(b)**

\\(\\ 77/60\\)

**(c)**

\\(\\ 8/3\\)

**(d)**

\\(\\ 25/12\\)
:::

:::mcq
id: thomas-5-1-5
title: Thomas §5.1 · Exercise 5
kicker: Supplemental textbook practice
reference: [Thomas' Calculus 12e · Exercise 5 · PDF p. 270](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What are the midpoint estimates using two and then four rectangles?
- [ ] a | \\(1/8,\\ 7/32\\)
- [ ] b | \\(5/8,\\ 15/32\\)
- [ ] c | \\(5/8,\\ 21/16\\)
- [x] d | \\(5/16,\\ 21/64\\)
explanation: For two rectangles, Δx=1/2 and midpoints are 1/4,3/4: M₂=(1/2)(1/16+9/16)=5/16. For four, use 1/8,3/8,5/8,7/8: M₄=(1/4)(1+9+25+49)/64=21/64.
hint: Work through every subpart in the original question.
example:
![Thomas §5.1 · Exercise 5 · PDF p. 270](assets/recommended/math/thomas-5-1-5-context-1.webp)

![Thomas §5.1 · Exercise 5 · PDF p. 270](assets/recommended/math/thomas-5-1-5-question.webp)
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

For two rectangles,\\(\\Delta x=1/2\\) and midpoints are \\(1/4,3/4\\):

\\[M_{2}=(1/2)(1/16+9/16)=5/16\\]

For four, use \\(1/8,3/8,5/8,7/8\\):

\\[M_{4}=(1/4)(1+9+25+49)/64=21/64\\]

**Answer**

\\(5/16,\\ 21/64\\)
:::

:::mcq
id: thomas-5-1-7
title: Thomas §5.1 · Exercise 7
kicker: Supplemental textbook practice
reference: [Thomas' Calculus 12e · Exercise 7 · PDF p. 270](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What are the midpoint estimates using two and then four rectangles?
- [ ] a | \\(3/4,\\ 248/315\\)
- [x] b | \\(3/2,\\ 496/315\\)
- [ ] c | \\(16/15,\\ 77/60\\)
- [ ] d | \\(8/3,\\ 25/12\\)
explanation: For two rectangles use width 2 and midpoints 2,4, giving M₂=2(1/2+1/4)=3/2. For four use width 1 and midpoints 1.5,2.5,3.5,4.5: M₄=2/3+2/5+2/7+2/9=496/315≈1.574603.
hint: Work through every subpart in the original question.
example:
![Thomas §5.1 · Exercise 7 · PDF p. 270](assets/recommended/math/thomas-5-1-7-context-1.webp)

![Thomas §5.1 · Exercise 7 · PDF p. 270](assets/recommended/math/thomas-5-1-7-question.webp)
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

For two rectangles use width \\(2\\) and midpoints \\(2,4\\), giving:

\\[M_{2}=2(1/2+1/4)=3/2\\]

For four use width \\(1\\) and midpoints \\(1.5,2.5,3.5,4.5\\):

\\[M_{4}=2/3+2/5+2/7+2/9=496/315\\approx 1.574603\\]

**Answer**

\\(3/2,\\ 496/315\\)
:::

:::mcq
id: thomas-5-1-9
title: Thomas §5.1 · Exercise 9
kicker: Supplemental textbook practice
reference: [Thomas' Calculus 12e · Exercise 9 · PDF p. 271](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What distances do the left and right endpoint sums give?
- [ ] a | 87 in.; 99 in.
- [ ] b | 99 in.; 87 in.
- [ ] c | 8.7 in.; 8.7 in.
- [x] d | 87 in.; 87 in.
explanation: Each interval lasts 1s, so distance is the sum of velocity×1s. The left sum uses times 0–9 and equals 87in.; the right sum uses times 1–10 and also equals 87in. They agree because the first and last recorded velocities are both zero.
hint: Work through every subpart in the original question.
example:
![Thomas §5.1 · Exercise 9 · PDF p. 271](assets/recommended/math/thomas-5-1-9-question.webp)
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

Each interval lasts \\(1s\\), so distance is the sum of velocity \\(\\times 1s\\).

The left sum uses times \\(0\\)–\\(9\\) and equals \\(87\\) in..

the right sum uses times \\(1\\)–\\(10\\) and also equals \\(87\\) in.

They agree because the first and last recorded velocities are both zero.

**Answer**

**(a)**

\\(87\\) in.

**(b)**

\\(87\\) in.
:::

:::mcq
id: thomas-5-1-11
title: Thomas §5.1 · Exercise 11
kicker: Supplemental textbook practice
reference: [Thomas' Calculus 12e · Exercise 11 · PDF p. 271](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What road lengths do the left and right endpoint estimates give?
- [ ] a | 3490 ft; 3525 ft
- [x] b | 3490 ft; 3840 ft
- [ ] c | 349 ft; 384 ft
- [ ] d | 3840 ft; 3490 ft
explanation: There are twelve intervals of width 10s. Sum v(0),v(10),…,v(110)=349ft/s and multiply by 10 to get 3490ft. Replacing v(0)=0 by v(120)=35 increases the right sum by 350ft, giving 3840ft.
hint: Work through every subpart in the original question.
example:
![Thomas §5.1 · Exercise 11 · PDF p. 271](assets/recommended/math/thomas-5-1-11-question.webp)
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

There are twelve intervals of width \\(10s\\).

Sum \\(v(0),v(10)\\),…,\\(v(110)=349\\) ft \\(/s\\) and multiply by \\(10\\) to get \\(3490\\) ft.

Replacing \\(v(0)=0\\) by \\(v(120)=35\\) increases the right sum by \\(350\\) ft, giving \\(3840\\) ft.

**Answer**

**(a)**

\\(3490\\) ft

**(b)**

\\(3840\\) ft
:::

:::mcq
id: thomas-5-1-13
title: Thomas §5.1 · Exercise 13
kicker: Supplemental textbook practice
reference: [Thomas' Calculus 12e · Exercise 13 · PDF p. 271](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which row gives the upper speed, lower speed, and upper distance requested?
- [ ] a | 45.28 ft/s; 74.65 ft/s; 146.59 ft
- [ ] b | 74.65 ft/s; 45.28 ft/s; 74.65 ft
- [ ] c | 74.65 ft/s; 45.28 ft/s; 223.95 ft
- [x] d | 74.65 ft/s; 45.28 ft/s; 146.59 ft
explanation: (a) Decreasing acceleration gives an upper speed from left values: 32+19.41+11.77+7.14+4.33=74.65ft/s. (b) Right values give 19.41+11.77+7.14+4.33+2.63=45.28ft/s. (c) Speed is increasing, so use its upper bounds at t=1,2,3 as right endpoint heights: 32,51.41,63.18ft/s. Their sum times 1s is an upper distance 146.59ft.
hint: Work through every subpart in the original question.
example:
![Thomas §5.1 · Exercise 13 · PDF p. 271](assets/recommended/math/thomas-5-1-13-question.webp)
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

(a) Decreasing acceleration gives an upper speed from left values: \\(32+19.41+11.77+7.14+4.33=74.65\\) ft \\(/s\\).

(b) Right values give \\(19.41+11.77+7.14+4.33+2.63=45.28\\) ft \\(/s\\).

(c) Speed is increasing, so use its upper bounds at \\(t=1,2,3\\) as right endpoint heights: \\(32,51.41,63.18\\) ft \\(/s\\).

Their sum times \\(1s\\) is an upper distance \\(146.59\\) ft.

**Answer**

**(a)**

\\(74.65\\) ft \\(/s\\)

**(b)**

\\(45.28\\) ft \\(/s\\)

**(c)**

\\(146.59\\) ft
:::

:::mcq
id: thomas-5-1-15
title: Thomas §5.1 · Exercise 15
kicker: Supplemental textbook practice
reference: [Thomas' Calculus 12e · Exercise 15 · PDF p. 272](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What average value does the four-midpoint calculation give?
- [ ] a | \\(9/4\\)
- [x] b | \\(31/16\\)
- [ ] c | \\(31/8\\)
- [ ] d | \\(2\\)
explanation: The midpoints are 1/4,3/4,5/4,7/4. Average their cubes: (1+27+125+343)/(4·64)=496/256=31/16. An average is the sum divided by four; an area estimate would additionally involve the interval width.
hint: Work through every subpart in the original question.
example:
![Thomas §5.1 · Exercise 15 · PDF p. 272](assets/recommended/math/thomas-5-1-15-context-1.webp)

![Thomas §5.1 · Exercise 15 · PDF p. 272](assets/recommended/math/thomas-5-1-15-question.webp)
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

The midpoints are \\(1/4,3/4,5/4,7/4\\).

Average their cubes:

\\[(1+27+125+343)/(4\\cdot 64)=496/256=31/16\\]

An average is the sum divided by four.

an area estimate would additionally involve the interval width.

**Answer**

\\(31/16\\)
:::

:::mcq
id: thomas-5-1-17
title: Thomas §5.1 · Exercise 17
kicker: Supplemental textbook practice
reference: [Thomas' Calculus 12e · Exercise 17 · PDF p. 272](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What average value does the four-midpoint calculation give?
- [ ] a | 1/2
- [ ] b | 3/2
- [ ] c | 2
- [x] d | 1
explanation: The midpoints on [0,2] are 1/4,3/4,5/4,7/4. At each, sin²(πt)=1/2, so f(t)=1. The average of four ones is 1.
hint: Work through every subpart in the original question.
example:
![Thomas §5.1 · Exercise 17 · PDF p. 272](assets/recommended/math/thomas-5-1-17-context-1.webp)

![Thomas §5.1 · Exercise 17 · PDF p. 272](assets/recommended/math/thomas-5-1-17-question.webp)
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

The midpoints on \\([0,2]\\) are \\(1/4,3/4,5/4,7/4\\).

At each,\\(\\sin ^{2}(\\pi t)=1/2\\), so \\(f(t)=1\\).

The average of four ones is \\(1\\).

**Answer**

\\(1\\)
:::

:::mcq
id: thomas-5-1-19
title: Thomas §5.1 · Exercise 19
kicker: Supplemental textbook practice
reference: [Thomas' Calculus 12e · Exercise 19 · PDF p. 272](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What are the five-hour and eight-hour leakage bounds (lower, upper)?
- [ ] a | (543, 948) gal; (1693, 3083) gal
- [x] b | (543, 758) gal; (1693, 2363) gal
- [ ] c | (758, 543) gal; (2363, 1693) gal
- [ ] d | (543, 758) gal; (974, 1644) gal
explanation: (a) Since leakage increases, left hourly sums give 50+70+97+136+190=543gal; right sums give 70+97+136+190+265=758gal. (b) Through eight hours, the same rules give 1693gal and 2363gal. (c) At 720gal/h thereafter, the worst-case additional time is (25000−2363)/720≈31.4h; the best case is (25000−1693)/720≈32.4h. These are hours after the first eight hours, not elapsed time since the leak began.
hint: Work through every subpart in the original question.
example:
![Thomas §5.1 · Exercise 19 · PDF p. 272](assets/recommended/math/thomas-5-1-19-question.webp)
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

(a) Since leakage increases, left hourly sums give \\(50+70+97+136+190=543\\) gal.

right sums give \\(70+97+136+190+265=758\\) gal.

(b) Through eight hours, the same rules give \\(1693\\) gal and \\(2363\\) gal.

(c) At \\(720\\) gal \\(/h\\) thereafter, the worst-case additional time is \\((25000-2363)/720\\approx 31.4h\\).

the best case is \\((25000-1693)/720\\approx 32.4h\\).

These are hours after the first eight hours, not elapsed time since the leak began.

**Answer**

**(a)**

\\((543, 758)\\) gal

**(b)**

\\((1693, 2363)\\) gal
:::

:::mcq
id: thomas-5-1-21
title: Thomas §5.1 · Exercise 21
kicker: Supplemental textbook practice
reference: [Thomas' Calculus 12e · Exercise 21 · PDF p. 272](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What are the inscribed polygon areas for n=4, 8, and 16?
- [ ] a | \\(4,\\ 4\\sqrt2,\\ 16\\sin(\\pi/8)\\)
- [ ] b | \\(2,\\ 2\\sqrt2,\\ 4\\sin(\\pi/8)\\)
- [ ] c | \\(\\pi,\\ \\pi,\\ \\pi\\)
- [x] d | \\(2,\\ 2\\sqrt2,\\ 8\\sin(\\pi/8)\\)
explanation: Join the center to each vertex, making n triangles with two sides 1 and included angle 2π/n. The total area is Aₙ=(n/2)sin(2π/n). Thus A₄=2, A₈=2√2≈2.828, and A₁₆=8sin(π/8)≈3.061. Each is less than the circle area π; as n increases the polygons fill the circle and their areas approach π.
hint: Work through every subpart in the original question.
example:
![Thomas §5.1 · Exercise 21 · PDF p. 272](assets/recommended/math/thomas-5-1-21-question.webp)
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

Join the center to each vertex, making \\(n\\) triangles with two sides \\(1\\) and included angle \\(2\\pi /n\\).

The total area is:

\\[A_{n}=(n/2)\\sin (2\\pi /n)\\]

Thus \\(A_{4}=2, A_{8}=2\\sqrt{2}\\approx 2.828\\), and:

\\[A_{16}=8 \\sin (\\pi /8)\\approx 3.061\\]

Each is less than the circle area \\(\\pi\\).

as \\(n\\) increases the polygons fill the circle and their areas approach \\(\\pi\\).

**Answer**

**(a)**

\\(2\\)

**(b)**

\\(\\ 2\\sqrt2\\)

**(c)**

\\(\\ 8\\sin(\\pi/8)\\)
:::

:::mcq
id: thomas-5-1-23
title: Thomas §5.1 · Exercise 23
kicker: Supplemental textbook practice
reference: [Thomas' Calculus 12e · Exercise 23 · PDF p. 272](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which row gives the three midpoint means and the solution(s) using n=1000?
- [ ] a | Means: 0.636645953, 0.636626317, 0.636620034; x: 0
- [x] b | Means: 0.636645953, 0.636626317, 0.636620034; x: 0.690107431, 2.451485223
- [ ] c | Means: 1.273291906, 1.273252635, 1.273240068; x: 0.690107431, 2.451485223
- [ ] d | Means: 0.318322977, 0.318313159, 0.318310017; x: 0.690107431, 2.451485223
explanation: (a) The graph is shown below. (b) For n=100,200,1000 evaluate all midpoint samples xᵢ=a+(i+1/2)(b−a)/n, i=0,…,n−1. (c) Their arithmetic means, in that order, are 0.636645953, 0.636626317, 0.636620034. (d) Solving f(x)=the n=1000 mean gives x=0.690107431, 2.451485223. For sinx, symmetry yields the two roots arcsin(mean) and π−arcsin(mean). ![Function and midpoint mean](assets/recommended/math/solutions/5-1-23.png)
hint: Work through every subpart in the original question.
example:
![Thomas §5.1 · Exercise 23 · PDF p. 272](assets/recommended/math/thomas-5-1-23-context-1.webp)

![Thomas §5.1 · Exercise 23 · PDF p. 272](assets/recommended/math/thomas-5-1-23-question.webp)
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

(a) The graph is shown below.

(b) For \\(n=100,200,1000\\) evaluate all midpoint samples \\(x_{i}=a+(i+1/2)(b-a)/n, i=0\\),…,\\(n-1\\).

(c) Their arithmetic means, in that order, are \\(0.636645953, 0.636626317, 0.636620034\\).

(d) Solving \\(f(x)=\\) the \\(n=1000\\) mean gives:

\\[x=0.690107431, 2.451485223\\]

For \\(\\sin  x\\), symmetry yields the two roots \\(\\arcsin (\\) mean) and \\(\\pi -\\arcsin (\\) mean). ![Function and midpoint mean](assets/recommended/math/solutions/5-1-23.png)

**Answer**

**(a)**

Means: \\(0.636645953, 0.636626317, 0.636620034\\)

**(b)**

\\(x\\): \\(0.690107431, 2.451485223\\)
:::

:::mcq
id: thomas-5-1-25
title: Thomas §5.1 · Exercise 25
kicker: Supplemental textbook practice
reference: [Thomas' Calculus 12e · Exercise 25 · PDF p. 272](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which row gives the three midpoint means and the solution(s) using n=1000?
- [ ] a | Means: 1.869596301, 1.869587879, 1.869585183; x: 1.582852020
- [ ] b | Means: 0.467399075, 0.467396970, 0.467396296; x: 1.582852020
- [ ] c | Means: 0.934798151, 0.934793939, 0.934792591; x: 0
- [x] d | Means: 0.934798151, 0.934793939, 0.934792591; x: 1.582852020
explanation: (a) The graph is shown below. (b) For n=100,200,1000 evaluate all midpoint samples xᵢ=a+(i+1/2)(b−a)/n, i=0,…,n−1. (c) Their arithmetic means, in that order, are 0.934798151, 0.934793939, 0.934792591. (d) Solving f(x)=the n=1000 mean gives x=1.582852020. On this interval f′(x)=sin(1/x)−cos(1/x)/x>0, so the solution is unique; bisection finds it. ![Function and midpoint mean](assets/recommended/math/solutions/5-1-25.png)
hint: Work through every subpart in the original question.
example:
![Thomas §5.1 · Exercise 25 · PDF p. 272](assets/recommended/math/thomas-5-1-25-context-1.webp)

![Thomas §5.1 · Exercise 25 · PDF p. 272](assets/recommended/math/thomas-5-1-25-question.webp)
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

(a) The graph is shown below.

(b) For \\(n=100,200,1000\\) evaluate all midpoint samples \\(x_{i}=a+(i+1/2)(b-a)/n, i=0\\),…,\\(n-1\\).

(c) Their arithmetic means, in that order, are \\(0.934798151, 0.934793939, 0.934792591\\).

(d) Solving \\(f(x)=\\) the \\(n=1000\\) mean gives:

\\[x=1.582852020\\]

On this interval \\(f'(x)=\\sin (1/x)-\\cos (1/x)/x>0\\), so the solution is unique.

bisection finds it. ![Function and midpoint mean](assets/recommended/math/solutions/5-1-25.png)

**Answer**

**(a)**

Means: \\(0.934798151, 0.934793939, 0.934792591\\)

**(b)**

\\(x\\): \\(1.582852020\\)
:::

:::mcq
id: calc-51-extra-1
title: Thomas §5.1 Area and definite integrals · exam pattern 1
kicker: MATHA1301 · Thomas §5.1 Area and definite integrals · adapted review pattern
reference: [Thomas' Calculus 12e · PDF p. 265](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608) · [exam pattern bank](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/resources/exams/)
question: The definite integral ∫ₐᵇ f(x)dx represents:
- [ ] a | the maximum value
- [x] b | net signed area
- [ ] c | always positive area
- [ ] d | the derivative at b
explanation: Regions below the x-axis count negatively.
hint: Distinguish net area from geometric area.
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

Each thin rectangle contributes its height times its positive width. A height below the axis is negative, so those rectangles subtract rather than add:

\\[\\int_a^b f(x)\\,dx=A_{\\rm above}-A_{\\rm below}\\]

\\[(a<b).\\]

This is **net signed area**. For example, an above-axis area of \\(5\\) and a below-axis area of \\(2\\) give \\(5-2=3\\), whereas total geometric area would be \\(5+2=7\\).

**Answer**

net signed area
:::

:::mcq
id: calc-51-extra-2
title: Thomas §5.1 Area and definite integrals · exam pattern 2
kicker: MATHA1301 · Thomas §5.1 Area and definite integrals · adapted review pattern
reference: [Thomas' Calculus 12e · PDF p. 265](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608) · [exam pattern bank](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/resources/exams/)
question: If f(x)≥0 on [a,b], ∫ₐᵇf(x)dx is:
- [ ] a | the slope at b
- [ ] b | undefined
- [x] c | the geometric area under the curve
- [ ] d | always zero
explanation: No negative region needs cancellation.
hint: Use the sign condition.
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

Here \\(f(x)\\ge0\\) throughout the interval, so no strip lies below the axis. Every strip's signed area equals its geometric area:

\\[f(x)\\Delta x\\ge0\\]

\\[(\\Delta x>0).\\]

Adding the strips and taking the limit gives:

\\[A=\\int_a^b f(x)\\,dx\\]

\\[(a<b).\\]

Thus the integral is **the geometric area under the curve** on that interval.

**Answer**

the geometric area under the curve
:::

:::mcq
id: calc-51-extra-3
title: Thomas §5.1 Area and definite integrals · exam pattern 3
kicker: MATHA1301 · Thomas §5.1 Area and definite integrals · adapted review pattern
reference: [Thomas' Calculus 12e · PDF p. 265](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608) · [exam pattern bank](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/resources/exams/)
question: Reversing limits gives ∫ᵇₐf(x)dx=
- [ ] a | ∫ₐᵇf(x)dx
- [ ] b | 0
- [ ] c | the reciprocal
- [x] d | −∫ₐᵇf(x)dx
explanation: Orientation changes the sign.
hint: Remember the directed interval.
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

Evaluate the same antiderivative with the two endpoint orders:

\\[\\int_a^b f(x)\\,dx=F(b)-F(a).\\]
\\[\\int_b^a f(x)\\,dx=F(a)-F(b).\\]

The second difference is the negative of the first:

\\[\\int_b^a f(x)\\,dx=-\\int_a^b f(x)\\,dx.\\]

Reversing the bounds changes the orientation, so it changes the sign.

**Answer**

\\(-\\int _{a}\\)ᵇ\\(f(x)dx\\)
:::

:::mcq
id: calc-51-extra-4
title: Thomas §5.1 Area and definite integrals · exam pattern 4
kicker: MATHA1301 · Thomas §5.1 Area and definite integrals · adapted review pattern
reference: [Thomas' Calculus 12e · PDF p. 265](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608) · [exam pattern bank](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/resources/exams/)
question: ∫ₐᵃ f(x)dx equals:
- [x] a | 0
- [ ] b | f(a)
- [ ] c | a
- [ ] d | undefined
explanation: There is no interval length.
hint: Use the additivity rule.
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

Equal endpoints leave no width over which to accumulate area. The endpoint formula gives the same conclusion:

\\[\\int_a^a f(x)\\,dx=F(a)-F(a)=0.\\]

The answer is zero even if \\(f(a)\\) itself is nonzero. It is the interval width that vanishes.

**Answer**

\\(0\\)
:::

:::mcq
id: calc-51-extra-5
title: Thomas §5.1 Area and definite integrals · exam pattern 5
kicker: MATHA1301 · Thomas §5.1 Area and definite integrals · adapted review pattern
reference: [Thomas' Calculus 12e · PDF p. 265](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608) · [exam pattern bank](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/resources/exams/)
question: If f is odd, ∫₋ₐᵃ f(x)dx equals:
- [ ] a | ∞
- [x] b | 0
- [ ] c | 2∫₀ᵃf
- [ ] d | a
explanation: Symmetric odd contributions cancel.
hint: Use symmetry.
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

An odd function satisfies \\(f(-x)=-f(x)\\). On a symmetric interval, each positive-input strip is paired with an equal-width strip of opposite height on the negative side. Assuming the integrals exist:

\\[\\int_{-a}^0 f(x)\\,dx=-\\int_0^a f(x)\\,dx.\\]

Split the integral at zero and add the two contributions:

\\[\\int_{-a}^a f(x)\\,dx=-\\int_0^a f(x)\\,dx+\\int_0^a f(x)\\,dx=0.\\]

The signed areas cancel. This does not mean the total geometric area is zero.

**Answer**

\\(0\\)
:::

:::mcq
id: calc-51-extra-6
title: Thomas §5.1 Area and definite integrals · exam pattern 6
kicker: MATHA1301 · Thomas §5.1 Area and definite integrals · adapted review pattern
reference: [Thomas' Calculus 12e · PDF p. 265](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608) · [exam pattern bank](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/resources/exams/)
question: A Riemann sum approximates an integral using:
- [ ] a | roots only
- [ ] b | asymptotes
- [x] c | rectangles
- [ ] d | tangent lines only
explanation: Subinterval widths times sample heights form rectangle sums.
hint: Picture left/right/midpoint sums.
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

A Riemann sum divides the interval into pieces and approximates the graph on each piece by a constant height. Each piece is therefore a **rectangle**:

\\[\\text{rectangle area}=f(x_i^*)\\Delta x.\\]

Add all those rectangle contributions:

\\[\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

As the maximum width tends to zero, this sum tends to the definite integral for an integrable function. The sample point may be the left endpoint, right endpoint or midpoint.

**Answer**

rectangles
:::

:::mcq
id: calc-51-extra-7
title: Thomas §5.1 Area and definite integrals · exam pattern 7
kicker: MATHA1301 · Thomas §5.1 Area and definite integrals · adapted review pattern
reference: [Thomas' Calculus 12e · PDF p. 265](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608) · [exam pattern bank](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/resources/exams/)
question: If f≤g on [a,b], then ∫ₐᵇf≤:
- [ ] a | 0 always
- [ ] b | f(b)−f(a)
- [ ] c | the derivative of g
- [x] d | ∫ₐᵇg
explanation: Integration preserves order.
hint: Compare the areas strip by strip.
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

If \\(f(x)\\le g(x)\\), then the difference is nonnegative:

\\[g(x)-f(x)\\ge0.\\]

Its integral on an interval with \\(a<b\\) is therefore nonnegative. Use linearity to split it:

\\[\\int_a^b(g-f)\\,dx=\\int_a^b g\\,dx-\\int_a^b f\\,dx\\ge0.\\]

Add the integral of \\(f\\) to both sides:

\\[\\int_a^b f(x)\\,dx\\le\\int_a^b g(x)\\,dx.\\]

Integration preserves this order when the endpoint orientation is the same.

**Answer**

\\(\\int _{a}\\)ᵇ\\(g\\)
:::

:::mcq
id: calc-51-extra-8
title: Thomas §5.1 Area and definite integrals · exam pattern 8
kicker: MATHA1301 · Thomas §5.1 Area and definite integrals · adapted review pattern
reference: [Thomas' Calculus 12e · PDF p. 265](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608) · [exam pattern bank](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/resources/exams/)
question: The average value of f on [a,b] is:
- [x] a | (1/(b−a))∫ₐᵇf(x)dx
- [ ] b | ∫ₐᵇf(x)dx
- [ ] c | f(b)−f(a)
- [ ] d | (b−a)∫f
explanation: Divide net area by interval length.
hint: Average = total ÷ width.
solution:
**What you need to know**

A definite integral adds many thin signed rectangles. Divide \\([a,b]\\) into equal pieces, use a sample height on each piece, multiply by its width, then add.

\\[\\Delta x=\\frac{b-a}{n}\\]

\\[\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x.\\]

Left samples use \\(a+(i-1)\\Delta x\\), right samples use \\(a+i\\Delta x\\), and midpoint samples use \\(a+(i-\\tfrac12)\\Delta x\\). The integral counts area below the axis negatively. Total geometric area counts both sides positively. For a rectangle use height times width; for a triangle use half of base times height.

**Step-by-step solution**

The average value is the constant height that would produce the same signed area over the same width. Call that height \\(f_{\\rm avg}\\). For \\(a<b\\):

\\[f_{\\rm avg}(b-a)=\\int_a^b f(x)\\,dx.\\]

Divide both sides by the nonzero width:

\\[f_{\\rm avg}=\\frac1{b-a}\\int_a^b f(x)\\,dx.\\]

As a quick check, if \\(f(x)=k\\) is constant, this gives \\(k(b-a)/(b-a)=k\\), as an average should.

**Answer**

\\((1/(b-a))\\int _{a}\\)ᵇ\\(f(x)dx\\)
:::`};export{e as default};