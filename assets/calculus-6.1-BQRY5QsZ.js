var e={id:`calculus-6.1`,title:`Thomas Calculus §6.1 Practice`,summary:`Thomas' Calculus §6.1 · original textbook exercises and verified practice.`,subjectId:`mathematics`,reward:0,status:`published`,authoringSource:`:::mcq
id: thomas-6-1-15
title: Thomas §6.1 · Exercise 15
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 15 · PDF p. 334](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the volume of the solid described in the original question?
- [ ] a | \\(\\frac{4\\pi}{3}\\)
- [x] b | \\(\\frac{2\\pi}{3}\\)
- [ ] c | \\(\\frac{\\pi}{3}\\)
- [ ] d | \\(\\pi\\)
explanation: The radius is \\(y=1-x/2\\) on \\(0\\le x\\le2\\). Thus \\(V=\\pi\\int_0^2(1-x/2)^2\\,dx=2\\pi/3\\). This also agrees with the cone formula for radius 1 and height 2.
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 15 · PDF p. 334](assets/recommended/math/thomas-6-1-15-context-1.webp)

![Thomas §6.1 · Exercise 15 · PDF p. 334](assets/recommended/math/thomas-6-1-15-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

The radius is \\(y=1-x/2\\) on \\(0\\le x\\le2\\).

Thus:

\\[V=\\pi\\int_0^2(1-x/2)^2\\,dx=2\\pi/3\\]

This also agrees with the cone formula for radius \\(1\\) and height \\(2\\).

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=\\pi\\int_{0}^{2}\\left(1 - \\frac{x}{2}\\right)^{2}\\,dx\\]

Expand the integrand so it can be integrated term by term:

\\[\\left(1 - \\frac{x}{2}\\right)^{2}=\\frac{x^{2}}{4} - x + 1\\]

An antiderivative of the integrand is:

\\[F(x)=\\frac{x^{3}}{12} - \\frac{x^{2}}{2} + x\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(2)=\\frac{2}{3}\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=\\pi\\left[\\left(\\frac{2}{3}\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{2 \\pi}{3}\\]



**Answer**

\\(\\frac{2\\pi}{3}\\)
:::

:::mcq
id: thomas-6-1-17
title: Thomas §6.1 · Exercise 17
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 17 · PDF p. 334](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the volume of the solid described in the original question?
- [ ] a | \\(\\pi-2\\)
- [ ] b | \\(4\\pi-\\pi^2\\)
- [ ] c | \\(\\frac{\\pi}{4}\\)
- [x] d | \\(4-\\pi\\)
explanation: Horizontal disks have radius \\(x=\\tan(\\pi y/4)\\). Therefore \\(V=\\pi\\int_0^1\\tan^2(\\pi y/4)\\,dy=\\pi[(4/\\pi)\\tan(\\pi y/4)-y]_0^1=4-\\pi\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 17 · PDF p. 334](assets/recommended/math/thomas-6-1-17-context-1.webp)

![Thomas §6.1 · Exercise 17 · PDF p. 334](assets/recommended/math/thomas-6-1-17-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

Horizontal disks have radius:

\\[x=\\tan(\\pi y/4)\\]

Therefore:

\\[V=\\pi\\int_0^1\\tan^2(\\pi y/4)\\,dy=\\pi[(4/\\pi)\\tan(\\pi y/4)-y]_0^1=4-\\pi\\]

**Answer**

\\(4-\\pi\\)
:::

:::mcq
id: thomas-6-1-19
title: Thomas §6.1 · Exercise 19
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 19 · PDF p. 334](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the volume of the solid described in the original question?
- [ ] a | \\(\\frac{64\\pi}{5}\\)
- [x] b | \\(\\frac{32\\pi}{5}\\)
- [ ] c | \\(\\frac{16\\pi}{3}\\)
- [ ] d | \\(\\frac{8\\pi}{3}\\)
explanation: Rotating about the x-axis gives radius \\(x^2\\), so \\(V=\\pi\\int_0^2(x^2)^2\\,dx=\\pi[x^5/5]_0^2=32\\pi/5\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 19 · PDF p. 334](assets/recommended/math/thomas-6-1-19-context-1.webp)

![Thomas §6.1 · Exercise 19 · PDF p. 334](assets/recommended/math/thomas-6-1-19-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

Rotating about the \\(x\\)-axis gives radius \\(x^2\\), so:

\\[V=\\pi\\int_0^2(x^2)^2\\,dx=\\pi[x^5/5]_0^2=32\\pi/5\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=\\pi\\int_{0}^{2}x^{4}\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=\\frac{x^{5}}{5}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(2)=\\frac{32}{5}\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=\\pi\\left[\\left(\\frac{32}{5}\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{32 \\pi}{5}\\]



**Answer**

\\(\\frac{32\\pi}{5}\\)
:::

:::mcq
id: thomas-6-1-21
title: Thomas §6.1 · Exercise 21
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 21 · PDF p. 334](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the volume of the solid described in the original question?
- [ ] a | \\(18\\pi\\)
- [ ] b | \\(9\\pi\\)
- [ ] c | \\(12\\pi\\)
- [x] d | \\(36\\pi\\)
explanation: The semicircle \\(y=\\sqrt{9-x^2}\\) meets the x-axis at \\(x=\\pm3\\). Its rotation is a sphere of radius 3: \\(V=\\pi\\int_{-3}^3(9-x^2)\\,dx=36\\pi\\). Both halves of the region are included.
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 21 · PDF p. 334](assets/recommended/math/thomas-6-1-21-context-1.webp)

![Thomas §6.1 · Exercise 21 · PDF p. 334](assets/recommended/math/thomas-6-1-21-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

The semicircle \\(y=\\sqrt{9-x^2}\\) meets the \\(x\\)-axis at \\(x=\\pm3\\).

Its rotation is a sphere of radius \\(3\\):

\\[V=\\pi\\int_{-3}^3(9-x^2)\\,dx=36\\pi\\]

Both halves of the region are included.

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=\\pi\\int_{-3}^{3}9 - x^{2}\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=- \\frac{x^{3}}{3} + 9 x\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(3)=18\\]



\\[F(-3)=-18\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=\\pi\\left[\\left(18\\right)-\\left(-18\\right)\\right]\\]

Simplify this contribution:

\\[I=36 \\pi\\]



**Answer**

\\(36\\pi\\)
:::

:::mcq
id: thomas-6-1-23
title: Thomas §6.1 · Exercise 23
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 23 · PDF p. 334](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the volume of the solid described in the original question?
- [ ] a | \\(\\frac{\\pi^2}{2}\\)
- [x] b | \\(\\pi\\)
- [ ] c | \\(\\frac{\\pi}{2}\\)
- [ ] d | \\(2\\pi\\)
explanation: The squared disk radius is \\((\\sqrt{\\cos x})^2=\\cos x\\). Thus \\(V=\\pi\\int_0^{\\pi/2}\\cos x\\,dx=\\pi\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 23 · PDF p. 334](assets/recommended/math/thomas-6-1-23-context-1.webp)

![Thomas §6.1 · Exercise 23 · PDF p. 334](assets/recommended/math/thomas-6-1-23-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

The squared disk radius is:

\\[(\\sqrt{\\cos x})^2=\\cos x\\]

Thus:

\\[V=\\pi\\int_0^{\\pi/2}\\cos x\\,dx=\\pi\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=\\pi\\int_{0}^{\\frac{\\pi}{2}}\\cos{\\left(x \\right)}\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=\\sin{\\left(x \\right)}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(\\frac{\\pi}{2})=1\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=\\pi\\left[\\left(1\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=\\pi\\]



**Answer**

\\(\\pi\\)
:::

:::mcq
id: thomas-6-1-25
title: Thomas §6.1 · Exercise 25
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 25 · PDF p. 334](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the volume of the solid described in the original question?
- [ ] a | \\(\\pi\\left(\\frac{\\pi}{2}-2\\sqrt2+\\frac{11}{3}\\right)\\)
- [ ] b | \\(\\pi\\left(\\frac{\\pi}{2}+\\sqrt2-\\frac{5}{3}\\right)\\)
- [ ] c | \\(\\pi\\left(\\frac{\\pi}{2}+2\\sqrt2-3\\right)\\)
- [x] d | \\(\\pi\\left(\\frac{\\pi}{2}+2\\sqrt2-\\frac{11}{3}\\right)\\)
explanation: The curves meet where \\(\\sec x\\tan x=\\sqrt2\\), at \\(x=\\pi/4\\). About \\(y=\\sqrt2\\), the disk radius is \\(\\sqrt2-\\sec x\\tan x\\). Consequently \\(V=\\pi\\int_0^{\\pi/4}(\\sqrt2-\\sec x\\tan x)^2\\,dx=\\pi[2x-2\\sqrt2\\sec x+\\tan^3x/3]_0^{\\pi/4}=\\pi(\\pi/2+2\\sqrt2-11/3)\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 25 · PDF p. 334](assets/recommended/math/thomas-6-1-25-context-1.webp)

![Thomas §6.1 · Exercise 25 · PDF p. 334](assets/recommended/math/thomas-6-1-25-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

The curves meet where \\(\\sec x\\tan x=\\sqrt2\\), at \\(x=\\pi/4\\).

About \\(y=\\sqrt2\\), the disk radius is \\(\\sqrt2-\\sec x\\tan x\\).

Consequently:

\\[V=\\pi\\int_0^{\\pi/4}(\\sqrt2-\\sec x\\tan x)^2\\,dx=\\pi[2x-2\\sqrt2\\sec x+\\tan^3x/3]_0^{\\pi/4}=\\pi(\\pi/2+2\\sqrt2-11/3)\\]

**Answer**

\\(\\pi\\left(\\frac{\\pi}{2}+2\\sqrt2-\\frac{11}{3}\\right)\\)
:::

:::mcq
id: thomas-6-1-27
title: Thomas §6.1 · Exercise 27
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 27 · PDF p. 334](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the volume of the solid described in the original question?
- [ ] a | \\(\\frac{2\\sqrt5\\pi}{3}\\)
- [x] b | \\(2\\pi\\)
- [ ] c | \\(\\frac{10\\pi}{3}\\)
- [ ] d | \\(\\pi\\)
explanation: In the original, the radical covers only 5: \\(x=\\sqrt5\\,y^2\\). Horizontal disks therefore have squared radius \\(5y^4\\), and \\(V=\\pi\\int_{-1}^{1}5y^4\\,dy=\\pi[y^5]_{-1}^{1}=2\\pi\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 27 · PDF p. 334](assets/recommended/math/thomas-6-1-27-context-1.webp)

![Thomas §6.1 · Exercise 27 · PDF p. 334](assets/recommended/math/thomas-6-1-27-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

In the original, the radical covers only \\(5\\):

\\[x=\\sqrt5\\,y^2\\]

Horizontal disks therefore have squared radius \\(5y^4\\), and:

\\[V=\\pi\\int_{-1}^{1}5y^4\\,dy=\\pi[y^5]_{-1}^{1}=2\\pi\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=\\pi\\int_{-1}^{1}5 y^{4}\\,dy\\]

An antiderivative of the integrand is:

\\[F(y)=y^{5}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(1)=1\\]



\\[F(-1)=-1\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=\\pi\\left[\\left(1\\right)-\\left(-1\\right)\\right]\\]

Simplify this contribution:

\\[I=2 \\pi\\]



**Answer**

\\(2\\pi\\)
:::

:::mcq
id: thomas-6-1-29
title: Thomas §6.1 · Exercise 29
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 29 · PDF p. 334](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the volume of the solid described in the original question?
- [ ] a | \\(\\pi\\)
- [ ] b | \\(4\\pi\\)
- [ ] c | \\(\\frac{\\pi^2}{2}\\)
- [x] d | \\(2\\pi\\)
explanation: The radius is \\(\\sqrt{2\\sin2y}\\), which is nonnegative for \\(0\\le y\\le\\pi/2\\). Hence \\(V=\\pi\\int_0^{\\pi/2}2\\sin2y\\,dy=\\pi[-\\cos2y]_0^{\\pi/2}=2\\pi\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 29 · PDF p. 334](assets/recommended/math/thomas-6-1-29-context-1.webp)

![Thomas §6.1 · Exercise 29 · PDF p. 334](assets/recommended/math/thomas-6-1-29-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

The radius is \\(\\sqrt{2\\sin2y}\\), which is nonnegative for \\(0\\le y\\le\\pi/2\\).

Hence:

\\[V=\\pi\\int_0^{\\pi/2}2\\sin2y\\,dy=\\pi[-\\cos2y]_0^{\\pi/2}=2\\pi\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=\\pi\\int_{0}^{\\frac{\\pi}{2}}2 \\sin{\\left(2 y \\right)}\\,dy\\]

An antiderivative of the integrand is:

\\[F(y)=- \\cos{\\left(2 y \\right)}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(\\frac{\\pi}{2})=1\\]



\\[F(0)=-1\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=\\pi\\left[\\left(1\\right)-\\left(-1\\right)\\right]\\]

Simplify this contribution:

\\[I=2 \\pi\\]



**Answer**

\\(2\\pi\\)
:::

:::mcq
id: thomas-6-1-31
title: Thomas §6.1 · Exercise 31
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 31 · PDF p. 334](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the volume of the solid described in the original question?
- [ ] a | \\(12\\pi\\)
- [x] b | \\(3\\pi\\)
- [ ] c | \\(\\frac{3\\pi}{2}\\)
- [ ] d | \\(4\\pi\\)
explanation: Using horizontal disks, \\(V=\\pi\\int_0^3[2/(y+1)]^2\\,dy=\\pi[-4/(y+1)]_0^3=3\\pi\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 31 · PDF p. 334](assets/recommended/math/thomas-6-1-31-context-1.webp)

![Thomas §6.1 · Exercise 31 · PDF p. 334](assets/recommended/math/thomas-6-1-31-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

Using horizontal disks,:

\\[V=\\pi\\int_0^3[2/(y+1)]^2\\,dy=\\pi[-4/(y+1)]_0^3=3\\pi\\]

**Answer**

\\(3\\pi\\)
:::

:::mcq
id: thomas-6-1-33
title: Thomas §6.1 · Exercise 33
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 33 · PDF p. 334](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the volume of the solid described in the original question?
- [ ] a | \\(\\pi(\\pi+2)\\)
- [ ] b | \\(2\\pi\\)
- [ ] c | \\(\\pi(\\pi-1)\\)
- [x] d | \\(\\pi(\\pi-2)\\)
explanation: For \\(-\\pi/2\\le x\\le\\pi/2\\), the washer outer radius is 1 and inner radius is \\(\\sqrt{\\cos x}\\). Thus \\(V=\\pi\\int_{-\\pi/2}^{\\pi/2}(1-\\cos x)\\,dx=\\pi(\\pi-2)\\). The central portion under the curve is the hole, not part of the shaded region.
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 33 · PDF p. 334](assets/recommended/math/thomas-6-1-33-context-1.webp)

![Thomas §6.1 · Exercise 33 · PDF p. 334](assets/recommended/math/thomas-6-1-33-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

For \\(-\\pi/2\\le x\\le\\pi/2\\), the washer outer radius is \\(1\\) and inner radius is \\(\\sqrt{\\cos x}\\).

Thus:

\\[V=\\pi\\int_{-\\pi/2}^{\\pi/2}(1-\\cos x)\\,dx=\\pi(\\pi-2)\\]

The central portion under the curve is the hole, not part of the shaded region.

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=\\pi\\int_{- \\frac{\\pi}{2}}^{\\frac{\\pi}{2}}1 - \\cos{\\left(x \\right)}\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=x - \\sin{\\left(x \\right)}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(\\frac{\\pi}{2})=-1 + \\frac{\\pi}{2}\\]



\\[F(- \\frac{\\pi}{2})=1 - \\frac{\\pi}{2}\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=\\pi\\left[\\left(-1 + \\frac{\\pi}{2}\\right)-\\left(1 - \\frac{\\pi}{2}\\right)\\right]\\]

Simplify this contribution:

\\[I=\\pi \\left(-2 + \\pi\\right)\\]



**Answer**

\\(\\pi(\\pi-2)\\)
:::

:::mcq
id: thomas-6-1-35
title: Thomas §6.1 · Exercise 35
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 35 · PDF p. 334](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the volume of the solid described in the original question?
- [ ] a | \\(\\frac{4\\pi}{3}\\)
- [x] b | \\(\\frac{2\\pi}{3}\\)
- [ ] c | \\(\\frac{\\pi}{3}\\)
- [ ] d | \\(\\pi\\)
explanation: The bounds are \\(0\\le x\\le1\\). Each washer has outer radius 1 and inner radius x, so \\(V=\\pi\\int_0^1(1-x^2)\\,dx=2\\pi/3\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 35 · PDF p. 334](assets/recommended/math/thomas-6-1-35-context-1.webp)

![Thomas §6.1 · Exercise 35 · PDF p. 334](assets/recommended/math/thomas-6-1-35-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

The bounds are \\(0\\le x\\le1\\).

Each washer has outer radius \\(1\\) and inner radius \\(x\\), so:

\\[V=\\pi\\int_0^1(1-x^2)\\,dx=2\\pi/3\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=\\pi\\int_{0}^{1}1 - x^{2}\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=- \\frac{x^{3}}{3} + x\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(1)=\\frac{2}{3}\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=\\pi\\left[\\left(\\frac{2}{3}\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{2 \\pi}{3}\\]



**Answer**

\\(\\frac{2\\pi}{3}\\)
:::

:::mcq
id: thomas-6-1-37
title: Thomas §6.1 · Exercise 37
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 37 · PDF p. 334](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the volume of the solid described in the original question?
- [ ] a | \\(\\frac{81\\pi}{5}\\)
- [ ] b | \\(\\frac{27\\pi}{5}\\)
- [ ] c | \\(\\frac{234\\pi}{5}\\)
- [x] d | \\(\\frac{117\\pi}{5}\\)
explanation: The intersections satisfy \\(x^2+1=x+3\\), giving \\(x=-1,2\\). The line is above the parabola between them, and both are above the x-axis. Therefore \\(V=\\pi\\int_{-1}^2[(x+3)^2-(x^2+1)^2]\\,dx=117\\pi/5\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 37 · PDF p. 334](assets/recommended/math/thomas-6-1-37-context-1.webp)

![Thomas §6.1 · Exercise 37 · PDF p. 334](assets/recommended/math/thomas-6-1-37-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

The intersections satisfy \\(x^2+1=x+3\\), giving \\(x=-1,2\\).

The line is above the parabola between them, and both are above the \\(x\\)-axis.

Therefore:

\\[V=\\pi\\int_{-1}^2[(x+3)^2-(x^2+1)^2]\\,dx=117\\pi/5\\]

**Answer**

\\(\\frac{117\\pi}{5}\\)
:::

:::mcq
id: thomas-6-1-39
title: Thomas §6.1 · Exercise 39
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 39 · PDF p. 334](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the volume of the solid described in the original question?
- [ ] a | \\(2\\pi(\\pi-2)\\)
- [x] b | \\(\\pi(\\pi-2)\\)
- [ ] c | \\(\\pi(\\pi-1)\\)
- [ ] d | \\(\\pi(2-\\pi)\\)
explanation: Outer and inner radii are \\(\\sqrt2\\) and \\(\\sec x\\). Therefore \\(V=\\pi\\int_{-\\pi/4}^{\\pi/4}(2-\\sec^2x)\\,dx=\\pi[2x-\\tan x]_{-\\pi/4}^{\\pi/4}=\\pi(\\pi-2)\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 39 · PDF p. 334](assets/recommended/math/thomas-6-1-39-context-1.webp)

![Thomas §6.1 · Exercise 39 · PDF p. 334](assets/recommended/math/thomas-6-1-39-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

Outer and inner radii are \\(\\sqrt2\\) and \\(\\sec x\\).

Therefore:

\\[V=\\pi\\int_{-\\pi/4}^{\\pi/4}(2-\\sec^2x)\\,dx=\\pi[2x-\\tan x]_{-\\pi/4}^{\\pi/4}=\\pi(\\pi-2)\\]

**Answer**

\\(\\pi(\\pi-2)\\)
:::

:::mcq
id: thomas-6-1-41
title: Thomas §6.1 · Exercise 41
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 41 · PDF p. 334](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the volume of the solid described in the original question?
- [ ] a | \\(\\frac{\\pi}{3}\\)
- [ ] b | \\(\\frac{7\\pi}{3}\\)
- [ ] c | \\(\\frac{2\\pi}{3}\\)
- [x] d | \\(\\frac{4\\pi}{3}\\)
explanation: The sloping side is \\(x=y+1\\), and \\(0\\le y\\le1\\). Rotating about the y-axis gives outer radius \\(y+1\\) and inner radius 1. Thus \\(V=\\pi\\int_0^1[(y+1)^2-1]\\,dy=4\\pi/3\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 41 · PDF p. 334](assets/recommended/math/thomas-6-1-41-context-1.webp)

![Thomas §6.1 · Exercise 41 · PDF p. 334](assets/recommended/math/thomas-6-1-41-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

The sloping side is \\(x=y+1\\), and \\(0\\le y\\le1\\).

Rotating about the \\(y\\)-axis gives outer radius \\(y+1\\) and inner radius \\(1\\).

Thus:

\\[V=\\pi\\int_0^1[(y+1)^2-1]\\,dy=4\\pi/3\\]

**Answer**

\\(\\frac{4\\pi}{3}\\)
:::

:::mcq
id: thomas-6-1-43
title: Thomas §6.1 · Exercise 43
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 43 · PDF p. 334](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the volume of the solid described in the original question?
- [ ] a | \\(\\frac{32\\pi}{5}\\)
- [x] b | \\(8\\pi\\)
- [ ] c | \\(4\\pi\\)
- [ ] d | \\(16\\pi\\)
explanation: For \\(0\\le y\\le4\\), the region runs from \\(x=\\sqrt y\\) to \\(x=2\\). Rotating about the y-axis gives \\(V=\\pi\\int_0^4(2^2-(\\sqrt y)^2)\\,dy=\\pi\\int_0^4(4-y)\\,dy=8\\pi\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 43 · PDF p. 334](assets/recommended/math/thomas-6-1-43-context-1.webp)

![Thomas §6.1 · Exercise 43 · PDF p. 334](assets/recommended/math/thomas-6-1-43-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

For \\(0\\le y\\le4\\), the region runs from \\(x=\\sqrt y\\) to \\(x=2\\).

Rotating about the \\(y\\)-axis gives:

\\[V=\\pi\\int_0^4(2^2-(\\sqrt y)^2)\\,dy=\\pi\\int_0^4(4-y)\\,dy=8\\pi\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=\\pi\\int_{0}^{4}4 - y\\,dy\\]

An antiderivative of the integrand is:

\\[F(y)=- \\frac{y^{2}}{2} + 4 y\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(4)=8\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=\\pi\\left[\\left(8\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=8 \\pi\\]



**Answer**

\\(8\\pi\\)
:::

:::mcq
id: thomas-6-1-45
title: Thomas §6.1 · Exercise 45
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 45 · PDF p. 334](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the volume of the solid described in the original question?
- [ ] a | \\(\\frac{\\pi}{2}\\)
- [ ] b | \\(\\frac{7\\pi}{3}\\)
- [ ] c | \\(\\frac{5\\pi}{6}\\)
- [x] d | \\(\\frac{7\\pi}{6}\\)
explanation: About \\(x=-1\\), horizontal washers for \\(0\\le y\\le1\\) have outer radius 2 and inner radius \\(1+\\sqrt y\\). Hence \\(V=\\pi\\int_0^1[4-(1+\\sqrt y)^2]\\,dy=7\\pi/6\\). Equivalently, vertical shells give \\(2\\pi\\int_0^1(x+1)x^2\\,dx\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 45 · PDF p. 334](assets/recommended/math/thomas-6-1-45-context-1.webp)

![Thomas §6.1 · Exercise 45 · PDF p. 334](assets/recommended/math/thomas-6-1-45-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

About \\(x=-1\\), horizontal washers for \\(0\\le y\\le1\\) have outer radius \\(2\\) and inner radius \\(1+\\sqrt y\\).

Hence:

\\[V=\\pi\\int_0^1[4-(1+\\sqrt y)^2]\\,dy=7\\pi/6\\]

Equivalently, vertical shells give \\(2\\pi\\int_0^1(x+1)x^2\\,dx\\).

**Answer**

\\(\\frac{7\\pi}{6}\\)
:::

:::mcq
id: thomas-6-1-47
title: Thomas §6.1 · Exercise 47
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 47 · PDF p. 335](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which ordered list gives all four volumes, in the order (a), (b), (c), (d)?
- [ ] a | \\(\\left(4\\pi,\\ \\frac{32\\pi}{5},\\ \\frac{8\\pi}{3},\\ \\frac{224\\pi}{15}\\right)\\)
- [x] b | \\(\\left(8\\pi,\\ \\frac{32\\pi}{5},\\ \\frac{8\\pi}{3},\\ \\frac{224\\pi}{15}\\right)\\)
- [ ] c | \\(\\left(8\\pi,\\ \\frac{32\\pi}{5},\\ \\frac{16\\pi}{3},\\ \\frac{224\\pi}{15}\\right)\\)
- [ ] d | \\(\\left(8\\pi,\\ \\frac{16\\pi}{5},\\ \\frac{8\\pi}{3},\\ \\frac{112\\pi}{15}\\right)\\)
explanation: The region has \\(0\\le x\\le4\\), \\(\\sqrt x\\le y\\le2\\), or \\(0\\le y\\le2\\), \\(0\\le x\\le y^2\\). (a) About the x-axis: \\(\\pi\\int_0^4(4-x)\\,dx=8\\pi\\). (b) About the y-axis: \\(\\pi\\int_0^2y^4\\,dy=32\\pi/5\\). (c) About \\(y=2\\): \\(\\pi\\int_0^4(2-\\sqrt x)^2\\,dx=8\\pi/3\\). (d) About \\(x=4\\): \\(\\pi\\int_0^2[16-(4-y^2)^2]\\,dy=224\\pi/15\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 47 · PDF p. 335](assets/recommended/math/thomas-6-1-47-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

The region has \\(0\\le x\\le4\\), \\(\\sqrt x\\le y\\le2\\), or \\(0\\le y\\le2\\), \\(0\\le x\\le y^2\\).

(a) About the \\(x\\)-axis:

\\[\\pi\\int_0^4(4-x)\\,dx=8\\pi\\]

(b) About the \\(y\\)-axis:

\\[\\pi\\int_0^2y^4\\,dy=32\\pi/5\\]

(c) About \\(y=2\\):

\\[\\pi\\int_0^4(2-\\sqrt x)^2\\,dx=8\\pi/3\\]

(d) About \\(x=4\\):

\\[\\pi\\int_0^2[16-(4-y^2)^2]\\,dy=224\\pi/15\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=\\pi\\int_{0}^{4}4 - x\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=- \\frac{x^{2}}{2} + 4 x\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(4)=8\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=\\pi\\left[\\left(8\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=8 \\pi\\]



For the definite integral in this working, compute the endpoint values explicitly.

\\[I=\\pi\\int_{0}^{2}y^{4}\\,dy\\]

An antiderivative of the integrand is:

\\[F(y)=\\frac{y^{5}}{5}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(2)=\\frac{32}{5}\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=\\pi\\left[\\left(\\frac{32}{5}\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{32 \\pi}{5}\\]



**Answer**

**(a)**

\\(8\\pi\\)

**(b)**

\\(\\ \\frac{32\\pi}{5}\\)

**(c)**

\\(\\ \\frac{8\\pi}{3}\\)

**(d)**

\\(\\ \\frac{224\\pi}{15}\\)
:::

:::mcq
id: thomas-6-1-49
title: Thomas §6.1 · Exercise 49
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 49 · PDF p. 335](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which ordered list gives all three volumes, in the order (a), (b), (c)?
- [ ] a | \\(\\left(\\frac{8\\pi}{15},\\ \\frac{28\\pi}{15},\\ \\frac{32\\pi}{15}\\right)\\)
- [ ] b | \\(\\left(\\frac{16\\pi}{15},\\ \\frac{64\\pi}{15},\\ \\frac{56\\pi}{15}\\right)\\)
- [ ] c | \\(\\left(\\frac{16\\pi}{15},\\ \\frac{71\\pi}{15},\\ \\frac{49\\pi}{15}\\right)\\)
- [x] d | \\(\\left(\\frac{16\\pi}{15},\\ \\frac{56\\pi}{15},\\ \\frac{64\\pi}{15}\\right)\\)
explanation: The region is \\(-1\\le x\\le1\\), \\(x^2\\le y\\le1\\). (a) About \\(y=1\\), disks give \\(\\pi\\int_{-1}^1(1-x^2)^2\\,dx=16\\pi/15\\). (b) About \\(y=2\\), outer radius \\(2-x^2\\) and inner radius 1 give \\(\\pi\\int_{-1}^1[(2-x^2)^2-1]\\,dx=56\\pi/15\\). (c) About \\(y=-1\\), outer radius 2 and inner radius \\(1+x^2\\) give \\(\\pi\\int_{-1}^1[4-(1+x^2)^2]\\,dx=64\\pi/15\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.1 · Exercise 49 · PDF p. 335](assets/recommended/math/thomas-6-1-49-question.webp)
solution:
**What you need to know**

For a solid, add thin slices: **volume = cross-sectional area times thickness**. Choose the slicing direction and measure every radius from the actual axis of rotation.

\\[V=\\int_a^b A(x)\\,dx\\]

\\[V=\\pi\\int_a^b\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx.\\]

Here \\(R\\) is the outer radius and \\(r\\) is the inner radius. A disk has \\(r=0\\). For known square/triangle cross sections, use their area formula instead of a disk formula. Find intersections for the bounds, square the radii before subtracting, and evaluate the integral. Volume must be nonnegative and has cubic units when lengths carry units.

**Step-by-step solution**

The region is \\(-1\\le x\\le1\\), \\(x^2\\le y\\le1\\).

(a) About \\(y=1\\), disks give:

\\[\\pi\\int_{-1}^1(1-x^2)^2\\,dx=16\\pi/15\\]

(b) About \\(y=2\\), outer radius \\(2-x^2\\) and inner radius \\(1\\) give:

\\[\\pi\\int_{-1}^1[(2-x^2)^2-1]\\,dx=56\\pi/15\\]

(c) About \\(y=-1\\), outer radius \\(2\\) and inner radius \\(1+x^2\\) give:

\\[\\pi\\int_{-1}^1[4-(1+x^2)^2]\\,dx=64\\pi/15\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=\\pi\\int_{-1}^{1}\\left(1 - x^{2}\\right)^{2}\\,dx\\]

Expand the integrand so it can be integrated term by term:

\\[\\left(1 - x^{2}\\right)^{2}=x^{4} - 2 x^{2} + 1\\]

An antiderivative of the integrand is:

\\[F(x)=\\frac{x^{5}}{5} - \\frac{2 x^{3}}{3} + x\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(1)=\\frac{8}{15}\\]



\\[F(-1)=- \\frac{8}{15}\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=\\pi\\left[\\left(\\frac{8}{15}\\right)-\\left(- \\frac{8}{15}\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{16 \\pi}{15}\\]



**Answer**

**(a)**

\\(\\frac{16\\pi}{15}\\)

**(b)**

\\(\\ \\frac{56\\pi}{15}\\)

**(c)**

\\(\\ \\frac{64\\pi}{15}\\)
:::`};export{e as default};