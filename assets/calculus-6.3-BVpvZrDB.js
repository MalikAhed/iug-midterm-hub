var e={id:`calculus-6.3`,title:`Thomas Calculus §6.3 Practice`,summary:`Thomas' Calculus §6.3 · original textbook exercises and verified practice.`,subjectId:`mathematics`,reward:0,status:`published`,authoringSource:`:::mcq
id: thomas-6-3-1
title: Thomas §6.3 · Exercise 1
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 1 · PDF p. 347](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the length of the complete curve segment in the original question?
- [ ] a | \\(9\\)
- [ ] b | \\(15\\)
- [ ] c | \\(18\\)
- [x] d | \\(12\\)
explanation: For \\(y=(x^2+2)^{3/2}/3\\), \\(y\\prime=x\\sqrt{x^2+2}\\). Since \\(1+(y\\prime)^2=(x^2+1)^2\\), the length is \\(L=\\int_0^3(x^2+1)\\,dx=[x^3/3+x]_0^3=12\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.3 · Exercise 1 · PDF p. 347](assets/recommended/math/thomas-6-3-1-context-1.webp)

![Thomas §6.3 · Exercise 1 · PDF p. 347](assets/recommended/math/thomas-6-3-1-question.webp)
solution:
**What you need to know**

**Arc length** comes from the Pythagorean theorem applied to a tiny piece of curve. A small change has length \\(ds=\\sqrt{dx^2+dy^2}\\). Dividing by the chosen integration differential gives:

\\[L=\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx\\]

\\[\\text{or}\\]

\\[L=\\int_c^d\\sqrt{1+[g'(y)]^2}\\,dy.\\]

Differentiate first, square the entire derivative in parentheses, add one, and only then take the square root. Look for a perfect square, remembering \\(\\sqrt{q^2}=|q|\\). Use the sign of \\(q\\) on the actual interval before removing the absolute value. Length is at least the straight-line distance between the endpoints.

**Step-by-step solution**

For \\(y=(x^2+2)^{3/2}/3\\),:

\\[y\\prime=x\\sqrt{x^2+2}\\]

Since \\(1+(y\\prime)^2=(x^2+1)^2\\), the length is:

\\[L=\\int_0^3(x^2+1)\\,dx=[x^3/3+x]_0^3=12\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=1\\int_{0}^{3}x^{2} + 1\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=\\frac{x^{3}}{3} + x\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(3)=12\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=1\\left[\\left(12\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=12\\]



**Answer**

\\(12\\)
:::

:::mcq
id: thomas-6-3-3
title: Thomas §6.3 · Exercise 3
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 3 · PDF p. 347](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the length of the complete curve segment in the original question?
- [ ] a | \\(\\frac{55}{6}\\)
- [x] b | \\(\\frac{53}{6}\\)
- [ ] c | \\(\\frac{17}{2}\\)
- [ ] d | \\(\\frac{26}{3}\\)
explanation: Use y as the parameter. \\(dx/dy=y^2-1/(4y^2)\\), and \\(\\sqrt{1+(dx/dy)^2}=y^2+1/(4y^2)\\) for \\(1\\le y\\le3\\). Hence \\(L=[y^3/3-1/(4y)]_1^3=53/6\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.3 · Exercise 3 · PDF p. 347](assets/recommended/math/thomas-6-3-3-context-1.webp)

![Thomas §6.3 · Exercise 3 · PDF p. 347](assets/recommended/math/thomas-6-3-3-question.webp)
solution:
**What you need to know**

**Arc length** comes from the Pythagorean theorem applied to a tiny piece of curve. A small change has length \\(ds=\\sqrt{dx^2+dy^2}\\). Dividing by the chosen integration differential gives:

\\[L=\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx\\]

\\[\\text{or}\\]

\\[L=\\int_c^d\\sqrt{1+[g'(y)]^2}\\,dy.\\]

Differentiate first, square the entire derivative in parentheses, add one, and only then take the square root. Look for a perfect square, remembering \\(\\sqrt{q^2}=|q|\\). Use the sign of \\(q\\) on the actual interval before removing the absolute value. Length is at least the straight-line distance between the endpoints.

**Step-by-step solution**

Use \\(y\\) as the parameter. \\(dx/dy=y^2-1/(4y^2)\\), and \\(\\sqrt{1+(dx/dy)^2}=y^2+1/(4y^2)\\) for \\(1\\le y\\le3\\).

Hence:

\\[L=[y^3/3-1/(4y)]_1^3=53/6\\]

**Answer**

\\(\\frac{53}{6}\\)
:::

:::mcq
id: thomas-6-3-7
title: Thomas §6.3 · Exercise 7
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 7 · PDF p. 347](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the length of the complete curve segment in the original question?
- [ ] a | \\(\\frac{105}{8}\\)
- [x] b | \\(\\frac{99}{8}\\)
- [ ] c | \\(\\frac{81}{8}\\)
- [ ] d | \\(\\frac{93}{8}\\)
explanation: The constant 5 does not affect length. \\(y\\prime=x^{1/3}-1/(4x^{1/3})\\), so \\(\\sqrt{1+(y\\prime)^2}=x^{1/3}+1/(4x^{1/3})\\). Therefore \\(L=[3x^{4/3}/4+3x^{2/3}/8]_1^8=99/8\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.3 · Exercise 7 · PDF p. 347](assets/recommended/math/thomas-6-3-7-context-1.webp)

![Thomas §6.3 · Exercise 7 · PDF p. 347](assets/recommended/math/thomas-6-3-7-question.webp)
solution:
**What you need to know**

**Arc length** comes from the Pythagorean theorem applied to a tiny piece of curve. A small change has length \\(ds=\\sqrt{dx^2+dy^2}\\). Dividing by the chosen integration differential gives:

\\[L=\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx\\]

\\[\\text{or}\\]

\\[L=\\int_c^d\\sqrt{1+[g'(y)]^2}\\,dy.\\]

Differentiate first, square the entire derivative in parentheses, add one, and only then take the square root. Look for a perfect square, remembering \\(\\sqrt{q^2}=|q|\\). Use the sign of \\(q\\) on the actual interval before removing the absolute value. Length is at least the straight-line distance between the endpoints.

**Step-by-step solution**

The constant \\(5\\) does not affect length. \\(y\\prime=x^{1/3}-1/(4x^{1/3})\\), so:

\\[\\sqrt{1+(y\\prime)^2}=x^{1/3}+1/(4x^{1/3})\\]

Therefore:

\\[L=[3x^{4/3}/4+3x^{2/3}/8]_1^8=99/8\\]

**Answer**

\\(\\frac{99}{8}\\)
:::

:::mcq
id: thomas-6-3-9
title: Thomas §6.3 · Exercise 9
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 9 · PDF p. 347](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the length of the complete curve segment in the original question?
- [ ] a | \\(1\\)
- [ ] b | \\(\\frac{\\pi}{2}\\)
- [ ] c | \\(2\\sqrt2\\)
- [x] d | \\(2\\)
explanation: By the Fundamental Theorem of Calculus, \\(dx/dy=\\sqrt{\\sec^4y-1}\\). The arc-length factor is \\(\\sqrt{1+(dx/dy)^2}=\\sec^2y\\). Thus \\(L=\\int_{-\\pi/4}^{\\pi/4}\\sec^2y\\,dy=[\\tan y]_{-\\pi/4}^{\\pi/4}=2\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.3 · Exercise 9 · PDF p. 347](assets/recommended/math/thomas-6-3-9-context-1.webp)

![Thomas §6.3 · Exercise 9 · PDF p. 347](assets/recommended/math/thomas-6-3-9-question.webp)
solution:
**What you need to know**

**Arc length** comes from the Pythagorean theorem applied to a tiny piece of curve. A small change has length \\(ds=\\sqrt{dx^2+dy^2}\\). Dividing by the chosen integration differential gives:

\\[L=\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx\\]

\\[\\text{or}\\]

\\[L=\\int_c^d\\sqrt{1+[g'(y)]^2}\\,dy.\\]

Differentiate first, square the entire derivative in parentheses, add one, and only then take the square root. Look for a perfect square, remembering \\(\\sqrt{q^2}=|q|\\). Use the sign of \\(q\\) on the actual interval before removing the absolute value. Length is at least the straight-line distance between the endpoints.

**Step-by-step solution**

By the Fundamental Theorem of Calculus,:

\\[dx/dy=\\sqrt{\\sec^4y-1}\\]

The arc-length factor is:

\\[\\sqrt{1+(dx/dy)^2}=\\sec^2y\\]

Thus:

\\[L=\\int_{-\\pi/4}^{\\pi/4}\\sec^2y\\,dy=[\\tan y]_{-\\pi/4}^{\\pi/4}=2\\]

**Answer**

\\(2\\)
:::

:::mcq
id: thomas-6-3-11
title: Thomas §6.3 · Exercise 11
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 11 · PDF p. 348](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which integral and numerical length are correct? The full solution also gives the requested graph.
- [ ] a | \\(L=\\int_{-1}^{2}2|x|\\,dx=5\\)
- [x] b | \\(L=\\int_{-1}^{2}\\sqrt{1+4x^2}\\,dx\\approx6.1257\\)
- [ ] c | \\(L=\\int_{-1}^{2}(1+4x^2)\\,dx=15\\)
- [ ] d | \\(L=\\int_{-1}^{2}\\sqrt{1+x^2}\\,dx\\approx4.1057\\)
explanation: (a) Since \\(y\\prime=2x\\), \\(L=\\int_{-1}^2\\sqrt{1+4x^2}\\,dx\\). (b) The graph is the part of the upward parabola from \\((-1,1)\\), through \\((0,0)\\), to \\((2,4)\\), shown below. (c) An antiderivative is \\(x\\sqrt{1+4x^2}/2+\\ln(2x+\\sqrt{1+4x^2})/4\\); evaluating gives \\(L\\approx6.12572662\\), or 6.13 to two decimals. ![Curve sketch for part (b)](assets/recommended/math/solutions/arc-6-3-11.png)
hint: Work through every subpart in the original question.
example:
![Thomas §6.3 · Exercise 11 · PDF p. 347](assets/recommended/math/thomas-6-3-11-context-1.webp)

![Thomas §6.3 · Exercise 11 · PDF p. 348](assets/recommended/math/thomas-6-3-11-question.webp)
solution:
**What you need to know**

**Arc length** comes from the Pythagorean theorem applied to a tiny piece of curve. A small change has length \\(ds=\\sqrt{dx^2+dy^2}\\). Dividing by the chosen integration differential gives:

\\[L=\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx\\]

\\[\\text{or}\\]

\\[L=\\int_c^d\\sqrt{1+[g'(y)]^2}\\,dy.\\]

Differentiate first, square the entire derivative in parentheses, add one, and only then take the square root. Look for a perfect square, remembering \\(\\sqrt{q^2}=|q|\\). Use the sign of \\(q\\) on the actual interval before removing the absolute value. Length is at least the straight-line distance between the endpoints.

**Step-by-step solution**

(a) Since \\(y\\prime=2x\\),:

\\[L=\\int_{-1}^2\\sqrt{1+4x^2}\\,dx\\]

(b) The graph is the part of the upward parabola from \\((-1,1)\\), through \\((0,0)\\), to \\((2,4)\\), shown below.

(c) An antiderivative is \\(x\\sqrt{1+4x^2}/2+\\ln(2x+\\sqrt{1+4x^2})/4\\).

evaluating gives \\(L\\approx6.12572662\\), or \\(6.13\\) to two decimals. ![Curve sketch for part (b)](assets/recommended/math/solutions/arc-6-3-11.png)

**Answer**

\\[L=\\int_{-1}^{2}\\sqrt{1+4x^2}\\,dx\\approx6.1257\\]
:::

:::mcq
id: thomas-6-3-13
title: Thomas §6.3 · Exercise 13
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 13 · PDF p. 348](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which integral and numerical length are correct? The full solution also gives the requested graph.
- [ ] a | \\(L=\\int_0^{\\pi}\\cos y\\,dy=0\\)
- [ ] b | \\(L=\\int_0^{\\pi}(1+\\cos^2y)\\,dy=3\\pi/2\\)
- [ ] c | \\(L=\\int_0^{\\pi}|\\cos y|\\,dy=2\\)
- [x] d | \\(L=\\int_0^{\\pi}\\sqrt{1+\\cos^2y}\\,dy\\approx3.8202\\)
explanation: (a) Parameterize by y: \\(dx/dy=\\cos y\\), so \\(L=\\int_0^{\\pi}\\sqrt{1+\\cos^2y}\\,dy\\). (b) The curve starts at \\((0,0)\\), bows right to \\((1,\\pi/2)\\), and returns to \\((0,\\pi)\\); its graph is below. (c) Numerical integration gives \\(L\\approx3.82019779\\), or 3.82 to two decimals. ![Curve sketch for part (b)](assets/recommended/math/solutions/arc-6-3-13.png)
hint: Work through every subpart in the original question.
example:
![Thomas §6.3 · Exercise 13 · PDF p. 347](assets/recommended/math/thomas-6-3-13-context-1.webp)

![Thomas §6.3 · Exercise 13 · PDF p. 348](assets/recommended/math/thomas-6-3-13-question.webp)
solution:
**What you need to know**

**Arc length** comes from the Pythagorean theorem applied to a tiny piece of curve. A small change has length \\(ds=\\sqrt{dx^2+dy^2}\\). Dividing by the chosen integration differential gives:

\\[L=\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx\\]

\\[\\text{or}\\]

\\[L=\\int_c^d\\sqrt{1+[g'(y)]^2}\\,dy.\\]

Differentiate first, square the entire derivative in parentheses, add one, and only then take the square root. Look for a perfect square, remembering \\(\\sqrt{q^2}=|q|\\). Use the sign of \\(q\\) on the actual interval before removing the absolute value. Length is at least the straight-line distance between the endpoints.

**Step-by-step solution**

(a) Parameterize by \\(y\\): \\(dx/dy=\\cos y\\), so:

\\[L=\\int_0^{\\pi}\\sqrt{1+\\cos^2y}\\,dy\\]

(b) The curve starts at \\((0,0)\\), bows right to \\((1,\\pi/2)\\), and returns to \\((0,\\pi)\\).

its graph is below.

(c) Numerical integration gives \\(L\\approx3.82019779\\), or \\(3.82\\) to two decimals. ![Curve sketch for part (b)](assets/recommended/math/solutions/arc-6-3-13.png)

**Answer**

\\[L=\\int_0^{\\pi}\\sqrt{1+\\cos^2y}\\,dy\\approx3.8202\\]
:::

:::mcq
id: thomas-6-3-15
title: Thomas §6.3 · Exercise 15
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 15 · PDF p. 348](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which integral and numerical length are correct? The full solution also gives the requested graph.
- [ ] a | \\(L=\\int_{-1}^{3}(1+(y+1)^2)\\,dy=76/3\\)
- [x] b | \\(L=\\int_{-1}^{3}\\sqrt{1+(y+1)^2}\\,dy\\approx9.2936\\)
- [ ] c | \\(L=\\int_{-1}^{3}\\sqrt{1+y^2}\\,dy\\approx6.8004\\)
- [ ] d | \\(L=\\int_{-1}^{3}(y+1)\\,dy=8\\)
explanation: (a) Solve for \\(x=(y^2+2y-1)/2\\), so \\(dx/dy=y+1\\) and \\(L=\\int_{-1}^3\\sqrt{1+(y+1)^2}\\,dy\\). (b) This is the upper part of the right-opening parabola \\((y+1)^2=2(x+1)\\), from \\((-1,-1)\\) to \\((7,3)\\), shown below. (c) With \\(u=y+1\\), \\(L=2\\sqrt{17}+\\tfrac12\\ln(4+\\sqrt{17})\\approx9.29356752\\), or 9.29 to two decimals. ![Curve sketch for part (b)](assets/recommended/math/solutions/arc-6-3-15.png)
hint: Work through every subpart in the original question.
example:
![Thomas §6.3 · Exercise 15 · PDF p. 347](assets/recommended/math/thomas-6-3-15-context-1.webp)

![Thomas §6.3 · Exercise 15 · PDF p. 348](assets/recommended/math/thomas-6-3-15-question.webp)
solution:
**What you need to know**

**Arc length** comes from the Pythagorean theorem applied to a tiny piece of curve. A small change has length \\(ds=\\sqrt{dx^2+dy^2}\\). Dividing by the chosen integration differential gives:

\\[L=\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx\\]

\\[\\text{or}\\]

\\[L=\\int_c^d\\sqrt{1+[g'(y)]^2}\\,dy.\\]

Differentiate first, square the entire derivative in parentheses, add one, and only then take the square root. Look for a perfect square, remembering \\(\\sqrt{q^2}=|q|\\). Use the sign of \\(q\\) on the actual interval before removing the absolute value. Length is at least the straight-line distance between the endpoints.

**Step-by-step solution**

(a) Solve for \\(x=(y^2+2y-1)/2\\), so \\(dx/dy=y+1\\) and:

\\[L=\\int_{-1}^3\\sqrt{1+(y+1)^2}\\,dy\\]

(b) This is the upper part of the right-opening parabola \\((y+1)^2=2(x+1)\\), from \\((-1,-1)\\) to \\((7,3)\\), shown below.

(c) With \\(u=y+1\\), \\(L=2\\sqrt{17}+\\tfrac12\\ln(4+\\sqrt{17})\\approx9.29356752\\), or \\(9.29\\) to two decimals. ![Curve sketch for part (b)](assets/recommended/math/solutions/arc-6-3-15.png)

**Answer**

\\[L=\\int_{-1}^{3}\\sqrt{1+(y+1)^2}\\,dy\\approx9.2936\\]
:::

:::mcq
id: thomas-6-3-17
title: Thomas §6.3 · Exercise 17
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 17 · PDF p. 348](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which integral and numerical length are correct? The full solution also gives the requested graph.
- [ ] a | \\(L=\\int_0^{\\pi/6}\\tan x\\,dx=\\ln(2/\\sqrt3)\\approx0.1438\\)
- [ ] b | \\(L=\\int_0^{\\pi/6}\\sec^2x\\,dx=1/\\sqrt3\\approx0.5774\\)
- [ ] c | \\(L=\\int_0^{\\pi/6}1\\,dx=\\pi/6\\approx0.5236\\)
- [x] d | \\(L=\\int_0^{\\pi/6}\\sec x\\,dx=\\tfrac12\\ln3\\approx0.5493\\)
explanation: (a) The Fundamental Theorem gives \\(y\\prime=\\tan x\\). On this interval \\(\\sqrt{1+\\tan^2x}=\\sec x\\), so \\(L=\\int_0^{\\pi/6}\\sec x\\,dx\\). (b) The function is \\(y=-\\ln(\\cos x)\\), increasing and concave up from \\((0,0)\\) to \\((\\pi/6,\\ln(2/\\sqrt3))\\), shown below. (c) \\(L=[\\ln(\\sec x+\\tan x)]_0^{\\pi/6}=\\ln\\sqrt3\\approx0.54930614\\), or 0.55 to two decimals. ![Curve sketch for part (b)](assets/recommended/math/solutions/arc-6-3-17.png)
hint: Work through every subpart in the original question.
example:
![Thomas §6.3 · Exercise 17 · PDF p. 347](assets/recommended/math/thomas-6-3-17-context-1.webp)

![Thomas §6.3 · Exercise 17 · PDF p. 348](assets/recommended/math/thomas-6-3-17-question.webp)
solution:
**What you need to know**

**Arc length** comes from the Pythagorean theorem applied to a tiny piece of curve. A small change has length \\(ds=\\sqrt{dx^2+dy^2}\\). Dividing by the chosen integration differential gives:

\\[L=\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx\\]

\\[\\text{or}\\]

\\[L=\\int_c^d\\sqrt{1+[g'(y)]^2}\\,dy.\\]

Differentiate first, square the entire derivative in parentheses, add one, and only then take the square root. Look for a perfect square, remembering \\(\\sqrt{q^2}=|q|\\). Use the sign of \\(q\\) on the actual interval before removing the absolute value. Length is at least the straight-line distance between the endpoints.

**Step-by-step solution**

(a) The Fundamental Theorem gives:

\\[y\\prime=\\tan x\\]

On this interval \\(\\sqrt{1+\\tan^2x}=\\sec x\\), so:

\\[L=\\int_0^{\\pi/6}\\sec x\\,dx\\]

(b) The function is \\(y=-\\ln(\\cos x)\\), increasing and concave up from \\((0,0)\\) to \\((\\pi/6,\\ln(2/\\sqrt3))\\), shown below.

(c) \\(L=[\\ln(\\sec x+\\tan x)]_0^{\\pi/6}=\\ln\\sqrt3\\approx0.54930614\\), or \\(0.55\\) to two decimals. ![Curve sketch for part (b)](assets/recommended/math/solutions/arc-6-3-17.png)

**Answer**

\\[L=\\int_0^{\\pi/6}\\sec x\\,dx=\\tfrac12\\ln3\\approx0.5493\\]
:::

:::mcq
id: thomas-6-3-19
title: Thomas §6.3 · Exercise 19
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 19 · PDF p. 348](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which smooth graphs pass through (1, 1) and have exactly the stated arc-length integrand? Include both derivative signs.
- [ ] a | Infinitely many smooth graphs, because the derivative sign can switch anywhere.
- [x] b | Two: \\(y=\\sqrt x\\) and \\(y=2-\\sqrt x\\), for \\(1\\le x\\le4\\).
- [ ] c | One: only \\(y=\\sqrt x\\).
- [ ] d | Two: \\(y=\\sqrt x\\) and \\(y=-\\sqrt x\\).
explanation: (a) The formula \\(\\sqrt{1+(y\\prime)^2}=\\sqrt{1+1/(4x)}\\) gives \\(y\\prime=\\pm1/(2\\sqrt x)\\). Integrating and imposing \\(y(1)=1\\) yields \\(y=\\sqrt x\\) or \\(y=2-\\sqrt x\\). Either is an example requested in (a). (b) There are two smooth graphs with this integrand: a continuous, nonzero derivative cannot change sign on \\([1,4]\\). Both give the displayed length integral. The printed answer lists only the positive-derivative branch and says one; without a requirement that the curve be increasing, it omits the equally valid decreasing branch.
hint: Work through every subpart in the original question.
example:
![Thomas §6.3 · Exercise 19 · PDF p. 348](assets/recommended/math/thomas-6-3-19-question.webp)
solution:
**What you need to know**

**Arc length** comes from the Pythagorean theorem applied to a tiny piece of curve. A small change has length \\(ds=\\sqrt{dx^2+dy^2}\\). Dividing by the chosen integration differential gives:

\\[L=\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx\\]

\\[\\text{or}\\]

\\[L=\\int_c^d\\sqrt{1+[g'(y)]^2}\\,dy.\\]

Differentiate first, square the entire derivative in parentheses, add one, and only then take the square root. Look for a perfect square, remembering \\(\\sqrt{q^2}=|q|\\). Use the sign of \\(q\\) on the actual interval before removing the absolute value. Length is at least the straight-line distance between the endpoints.

**Step-by-step solution**

(a) The formula \\(\\sqrt{1+(y\\prime)^2}=\\sqrt{1+1/(4x)}\\) gives:

\\[y\\prime=\\pm1/(2\\sqrt x)\\]

Integrating and imposing \\(y(1)=1\\) yields \\(y=\\sqrt x\\) or:

\\[y=2-\\sqrt x\\]

Either is an example requested in (a).

(b) There are two smooth graphs with this integrand: a continuous, nonzero derivative cannot change sign on \\([1,4]\\).

Both give the displayed length integral.

The printed answer lists only the positive-derivative branch and says one.

without a requirement that the curve be increasing, it omits the equally valid decreasing branch.

**Answer**

Two: \\(y=\\sqrt x\\) and \\(y=2-\\sqrt x\\), for \\(1\\le x\\le4\\).
:::

:::mcq
id: thomas-6-3-21
title: Thomas §6.3 · Exercise 21
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 21 · PDF p. 348](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the length of the complete curve segment in the original question?
- [ ] a | \\(\\frac{\\sqrt2}{2}\\)
- [ ] b | \\(\\frac{\\pi}{4}\\)
- [ ] c | \\(\\sqrt2\\)
- [x] d | \\(1\\)
explanation: By the Fundamental Theorem, \\(y\\prime=\\sqrt{\\cos2x}\\). On \\([0,\\pi/4]\\), \\(\\sqrt{1+(y\\prime)^2}=\\sqrt{1+\\cos2x}=\\sqrt2\\cos x\\). Therefore \\(L=\\sqrt2\\int_0^{\\pi/4}\\cos x\\,dx=1\\).
hint: Work through every subpart in the original question.
example:
![Thomas §6.3 · Exercise 21 · PDF p. 348](assets/recommended/math/thomas-6-3-21-question.webp)
solution:
**What you need to know**

**Arc length** comes from the Pythagorean theorem applied to a tiny piece of curve. A small change has length \\(ds=\\sqrt{dx^2+dy^2}\\). Dividing by the chosen integration differential gives:

\\[L=\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx\\]

\\[\\text{or}\\]

\\[L=\\int_c^d\\sqrt{1+[g'(y)]^2}\\,dy.\\]

Differentiate first, square the entire derivative in parentheses, add one, and only then take the square root. Look for a perfect square, remembering \\(\\sqrt{q^2}=|q|\\). Use the sign of \\(q\\) on the actual interval before removing the absolute value. Length is at least the straight-line distance between the endpoints.

**Step-by-step solution**

By the Fundamental Theorem,:

\\[y\\prime=\\sqrt{\\cos2x}\\]

On \\([0,\\pi/4]\\),:

\\[\\sqrt{1+(y\\prime)^2}=\\sqrt{1+\\cos2x}=\\sqrt2\\cos x\\]

Therefore:

\\[L=\\sqrt2\\int_0^{\\pi/4}\\cos x\\,dx=1\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=1\\int_{0}^{\\frac{\\pi}{4}}\\cos{\\left(x \\right)}\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=\\sin{\\left(x \\right)}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(\\frac{\\pi}{4})=\\frac{\\sqrt{2}}{2}\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=1\\left[\\left(\\frac{\\sqrt{2}}{2}\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{\\sqrt{2}}{2}\\]



**Answer**

\\(1\\)
:::

:::mcq
id: thomas-6-3-23
title: Thomas §6.3 · Exercise 23
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 23 · PDF p. 348](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the length of the complete curve segment in the original question?
- [ ] a | \\(6\\)
- [x] b | \\(2\\sqrt5\\)
- [ ] c | \\(\\sqrt5\\)
- [ ] d | \\(4\\)
explanation: The derivative of \\(y=3-2x\\) is \\(-2\\), so the arc-length formula gives \\(L=\\int_0^2\\sqrt{1+(-2)^2}\\,dx=2\\sqrt5\\). To check by geometry, the endpoints are \\((0,3)\\) and \\((2,-1)\\), with horizontal and vertical differences 2 and 4. The hypotenuse is \\(\\sqrt{2^2+4^2}=2\\sqrt5\\), confirming the same length.
hint: Work through every subpart in the original question.
example:
![Thomas §6.3 · Exercise 23 · PDF p. 348](assets/recommended/math/thomas-6-3-23-question.webp)
solution:
**What you need to know**

**Arc length** comes from the Pythagorean theorem applied to a tiny piece of curve. A small change has length \\(ds=\\sqrt{dx^2+dy^2}\\). Dividing by the chosen integration differential gives:

\\[L=\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx\\]

\\[\\text{or}\\]

\\[L=\\int_c^d\\sqrt{1+[g'(y)]^2}\\,dy.\\]

Differentiate first, square the entire derivative in parentheses, add one, and only then take the square root. Look for a perfect square, remembering \\(\\sqrt{q^2}=|q|\\). Use the sign of \\(q\\) on the actual interval before removing the absolute value. Length is at least the straight-line distance between the endpoints.

**Step-by-step solution**

The derivative of \\(y=3-2x\\) is \\(-2\\), so the arc-length formula gives:

\\[L=\\int_0^2\\sqrt{1+(-2)^2}\\,dx=2\\sqrt5\\]

To check by geometry, the endpoints are \\((0,3)\\) and \\((2,-1)\\), with horizontal and vertical differences \\(2\\) and \\(4\\).

The hypotenuse is \\(\\sqrt{2^2+4^2}=2\\sqrt5\\), confirming the same length.

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=1\\int_{0}^{2}\\sqrt{5}\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=\\sqrt{5} x\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(2)=2 \\sqrt{5}\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=1\\left[\\left(2 \\sqrt{5}\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=2 \\sqrt{5}\\]



**Answer**

\\(2\\sqrt5\\)
:::`};export{e as default};