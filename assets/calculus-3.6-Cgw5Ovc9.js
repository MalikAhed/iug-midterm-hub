var e={id:`calculus-3.6`,title:`Thomas Calculus §3.6 Practice`,summary:`Thomas' Calculus §3.6 · original textbook exercises and verified practice.`,subjectId:`mathematics`,reward:0,status:`published`,authoringSource:`:::mcq
id: thomas-3-6-1
title: Thomas §3.6 · Exercise 1
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 1 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(3 x^{4} - 9\\)
- [ ] b | \\(- 12 x^{3}\\)
- [ ] c | \\(24 x^{3}\\)
- [x] d | \\(12 x^{3}\\)
explanation: The original function is \\(3 x^{4} - 9\\). Differentiate with respect to \\(x\\): its first derivative is \\(12 x^{3}\\). This follows from dy/dx=(dy/du)(du/dx) using the inner and outer functions in the original.
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 1 · PDF p. 164](assets/recommended/math/thomas-3-6-1-context-1.webp)

![Thomas §3.6 · Exercise 1 · PDF p. 164](assets/recommended/math/thomas-3-6-1-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(x)=3 x^{4} - 9\\]

Use the sum rule: differentiate each term separately and keep its sign.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} 3 x^{4}=3\\left(\\frac{d}{d x} x^{4}\\right)\\]

Use the power rule: bring down the exponent, then subtract one from it.

\\[\\frac{d}{d x} x^{4}=4\\,x^{(4)-1}\\]

Simplify the exponent and coefficient:

\\[\\frac{d}{d x} x^{4}=4 x^{3}\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} 3 x^{4}=12 x^{3}\\]



This term is constant with respect to \\(x\\), so its derivative is zero:

\\[\\frac{d}{d x} \\left(-9\\right)=0\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(3 x^{4} - 9\\right)=12 x^{3}\\]

Write the simplified requested derivative:

\\[f'(x)=12 x^{3}\\]

This follows from \\(dy/dx=(dy/du)(du/dx)\\) using the inner and outer functions in the original.

**Answer**

\\(12 x^{3}\\)
:::

:::mcq
id: thomas-3-6-3
title: Thomas §3.6 · Exercise 3
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 3 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(6 \\cos{\\left(3 x + 1 \\right)}\\)
- [x] b | \\(3 \\cos{\\left(3 x + 1 \\right)}\\)
- [ ] c | \\(\\sin{\\left(3 x + 1 \\right)}\\)
- [ ] d | \\(- 3 \\cos{\\left(3 x + 1 \\right)}\\)
explanation: The original function is \\(\\sin{\\left(3 x + 1 \\right)}\\). Differentiate with respect to \\(x\\): its first derivative is \\(3 \\cos{\\left(3 x + 1 \\right)}\\). This follows from dy/dx=(dy/du)(du/dx) using the inner and outer functions in the original.
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 3 · PDF p. 164](assets/recommended/math/thomas-3-6-3-context-1.webp)

![Thomas §3.6 · Exercise 3 · PDF p. 164](assets/recommended/math/thomas-3-6-3-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(x)=\\sin{\\left(3 x + 1 \\right)}\\]

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\sin{\\left(u \\right)}=\\cos{\\left(u \\right)}\\]

The inside is \\(u=3 x + 1\\).

Use the sum rule: differentiate each term separately and keep its sign.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} 3 x=3\\left(\\frac{d}{d x} x\\right)\\]

The input itself has derivative one:

\\[\\frac{d}{d x} x=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} 3 x=3\\]



This term is constant with respect to \\(x\\), so its derivative is zero:

\\[\\frac{d}{d x} 1=0\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(3 x + 1\\right)=3\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d x} \\sin{\\left(3 x + 1 \\right)}=3 \\cos{\\left(3 x + 1 \\right)}\\]

Write the simplified requested derivative:

\\[f'(x)=3 \\cos{\\left(3 x + 1 \\right)}\\]

This follows from \\(dy/dx=(dy/du)(du/dx)\\) using the inner and outer functions in the original.

**Answer**

\\(3 \\cos{\\left(3 x + 1 \\right)}\\)
:::

:::mcq
id: thomas-3-6-5
title: Thomas §3.6 · Exercise 5
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 5 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(\\cos{\\left(\\sin{\\left(x \\right)} \\right)}\\)
- [ ] b | \\(\\sin{\\left(\\sin{\\left(x \\right)} \\right)} \\cos{\\left(x \\right)}\\)
- [ ] c | \\(- 2 \\sin{\\left(\\sin{\\left(x \\right)} \\right)} \\cos{\\left(x \\right)}\\)
- [x] d | \\(- \\sin{\\left(\\sin{\\left(x \\right)} \\right)} \\cos{\\left(x \\right)}\\)
explanation: The original function is \\(\\cos{\\left(\\sin{\\left(x \\right)} \\right)}\\). Differentiate with respect to \\(x\\): its first derivative is \\(- \\sin{\\left(\\sin{\\left(x \\right)} \\right)} \\cos{\\left(x \\right)}\\). This follows from dy/dx=(dy/du)(du/dx) using the inner and outer functions in the original.
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 5 · PDF p. 164](assets/recommended/math/thomas-3-6-5-context-1.webp)

![Thomas §3.6 · Exercise 5 · PDF p. 164](assets/recommended/math/thomas-3-6-5-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(x)=\\cos{\\left(\\sin{\\left(x \\right)} \\right)}\\]

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\cos{\\left(u \\right)}=- \\sin{\\left(u \\right)}\\]

The inside is \\(u=\\sin{\\left(x \\right)}\\).

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\sin{\\left(u \\right)}=\\cos{\\left(u \\right)}\\]



\\[\\frac{d}{d x} \\sin{\\left(x \\right)}=\\cos{\\left(x \\right)}\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d x} \\cos{\\left(\\sin{\\left(x \\right)} \\right)}=- \\sin{\\left(\\sin{\\left(x \\right)} \\right)} \\cos{\\left(x \\right)}\\]

Write the simplified requested derivative:

\\[f'(x)=- \\sin{\\left(\\sin{\\left(x \\right)} \\right)} \\cos{\\left(x \\right)}\\]

This follows from \\(dy/dx=(dy/du)(du/dx)\\) using the inner and outer functions in the original.

**Answer**

\\(- \\sin{\\left(\\sin{\\left(x \\right)} \\right)} \\cos{\\left(x \\right)}\\)
:::

:::mcq
id: thomas-3-6-7
title: Thomas §3.6 · Exercise 7
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 7 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(20 \\left(\\tan^{2}{\\left(10 x - 5 \\right)} + 1\\right)\\)
- [x] b | \\(10 \\left(\\tan^{2}{\\left(10 x - 5 \\right)} + 1\\right)\\)
- [ ] c | \\(\\tan{\\left(10 x - 5 \\right)}\\)
- [ ] d | \\(- 10 \\left(\\tan^{2}{\\left(10 x - 5 \\right)} + 1\\right)\\)
explanation: The original function is \\(\\tan{\\left(10 x - 5 \\right)}\\). Differentiate with respect to \\(x\\): its first derivative is \\(10 \\left(\\tan^{2}{\\left(10 x - 5 \\right)} + 1\\right)\\). This follows from dy/dx=(dy/du)(du/dx) using the inner and outer functions in the original.
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 7 · PDF p. 164](assets/recommended/math/thomas-3-6-7-context-1.webp)

![Thomas §3.6 · Exercise 7 · PDF p. 164](assets/recommended/math/thomas-3-6-7-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(x)=\\tan{\\left(10 x - 5 \\right)}\\]

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\tan{\\left(u \\right)}=\\tan^{2}{\\left(u \\right)} + 1\\]

The inside is \\(u=10 x - 5\\).

Use the sum rule: differentiate each term separately and keep its sign.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} 10 x=10\\left(\\frac{d}{d x} x\\right)\\]

The input itself has derivative one:

\\[\\frac{d}{d x} x=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} 10 x=10\\]



This term is constant with respect to \\(x\\), so its derivative is zero:

\\[\\frac{d}{d x} \\left(-5\\right)=0\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(10 x - 5\\right)=10\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d x} \\tan{\\left(10 x - 5 \\right)}=10 \\tan^{2}{\\left(10 x - 5 \\right)} + 10\\]

Write the simplified requested derivative:

\\[f'(x)=10 \\left(\\tan^{2}{\\left(10 x - 5 \\right)} + 1\\right)\\]

This follows from \\(dy/dx=(dy/du)(du/dx)\\) using the inner and outer functions in the original.

**Answer**

\\(10 \\left(\\tan^{2}{\\left(10 x - 5 \\right)} + 1\\right)\\)
:::

:::mcq
id: thomas-3-6-9
title: Thomas §3.6 · Exercise 9
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 9 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(\\left(2 x + 1\\right)^{5}\\)
- [ ] b | \\(- 10 \\left(2 x + 1\\right)^{4}\\)
- [ ] c | \\(20 \\left(2 x + 1\\right)^{4}\\)
- [x] d | \\(10 \\left(2 x + 1\\right)^{4}\\)
explanation: The original function is \\(\\left(2 x + 1\\right)^{5}\\). Differentiate with respect to \\(x\\): its first derivative is \\(10 \\left(2 x + 1\\right)^{4}\\). The requested decomposition is u=2x+1, y=u⁵. Apply the outer derivative at u, then multiply by du/dx.
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 9 · PDF p. 164](assets/recommended/math/thomas-3-6-9-context-1.webp)

![Thomas §3.6 · Exercise 9 · PDF p. 164](assets/recommended/math/thomas-3-6-9-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(x)=\\left(2 x + 1\\right)^{5}\\]

This power has an inside expression. Set \\(u=2 x + 1\\). The outer power has exponent \\(5\\).

Use the sum rule: differentiate each term separately and keep its sign.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} 2 x=2\\left(\\frac{d}{d x} x\\right)\\]

The input itself has derivative one:

\\[\\frac{d}{d x} x=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} 2 x=2\\]



This term is constant with respect to \\(x\\), so its derivative is zero:

\\[\\frac{d}{d x} 1=0\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(2 x + 1\\right)=2\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d x} \\left(2 x + 1\\right)^{5}=5 \\left(2 x + 1\\right)^{4} \\cdot 2\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d x} \\left(2 x + 1\\right)^{5}=10 \\left(2 x + 1\\right)^{4}\\]

Write the simplified requested derivative:

\\[f'(x)=10 \\left(2 x + 1\\right)^{4}\\]

The requested decomposition is:

\\[u=2x+1, y=u^{5}\\]

Apply the outer derivative at \\(u\\), then multiply by \\(du/dx\\).

**Answer**

\\(10 \\left(2 x + 1\\right)^{4}\\)
:::

:::mcq
id: thomas-3-6-11
title: Thomas §3.6 · Exercise 11
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 11 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(\\frac{11529602}{\\left(x - 7\\right)^{8}}\\)
- [x] b | \\(\\frac{5764801}{\\left(x - 7\\right)^{8}}\\)
- [ ] c | \\(\\frac{1}{\\left(1 - \\frac{x}{7}\\right)^{7}}\\)
- [ ] d | \\(- \\frac{5764801}{\\left(x - 7\\right)^{8}}\\)
explanation: The original function is \\(\\frac{1}{\\left(1 - \\frac{x}{7}\\right)^{7}}\\). Differentiate with respect to \\(x\\): its first derivative is \\(\\frac{5764801}{\\left(x - 7\\right)^{8}}\\). The requested decomposition is u=1−x/7, y=u⁻⁷. Apply the outer derivative at u, then multiply by du/dx.
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 11 · PDF p. 164](assets/recommended/math/thomas-3-6-11-context-1.webp)

![Thomas §3.6 · Exercise 11 · PDF p. 164](assets/recommended/math/thomas-3-6-11-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(x)=\\frac{1}{\\left(1 - \\frac{x}{7}\\right)^{7}}\\]

This power has an inside expression. Set \\(u=1 - \\frac{x}{7}\\). The outer power has exponent \\(-7\\).

Use the sum rule: differentiate each term separately and keep its sign.

This term is constant with respect to \\(x\\), so its derivative is zero:

\\[\\frac{d}{d x} 1=0\\]



Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} \\left(- \\frac{x}{7}\\right)=- \\frac{1}{7}\\left(\\frac{d}{d x} x\\right)\\]

The input itself has derivative one:

\\[\\frac{d}{d x} x=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} \\left(- \\frac{x}{7}\\right)=- \\frac{1}{7}\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(1 - \\frac{x}{7}\\right)=- \\frac{1}{7}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d x} \\frac{1}{\\left(1 - \\frac{x}{7}\\right)^{7}}=\\left(-7\\right) \\frac{1}{\\left(1 - \\frac{x}{7}\\right)^{8}} \\left(- \\frac{1}{7}\\right)\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d x} \\frac{1}{\\left(1 - \\frac{x}{7}\\right)^{7}}=\\frac{1}{\\left(1 - \\frac{x}{7}\\right)^{8}}\\]

Write the simplified requested derivative:

\\[f'(x)=\\frac{5764801}{\\left(x - 7\\right)^{8}}\\]

The requested decomposition is:

\\[u=1-x/7, y=u^{-7}\\]

Apply the outer derivative at \\(u\\), then multiply by \\(du/dx\\).

**Answer**

\\(\\frac{5764801}{\\left(x - 7\\right)^{8}}\\)
:::

:::mcq
id: thomas-3-6-13
title: Thomas §3.6 · Exercise 13
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 13 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(\\left(\\frac{x^{2}}{8} + x - \\frac{1}{x}\\right)^{4}\\)
- [ ] b | \\(- \\frac{\\left(x^{3} + 4 x^{2} + 4\\right) \\left(x^{3} + 8 x^{2} - 8\\right)^{3}}{512 x^{5}}\\)
- [ ] c | \\(\\frac{\\left(x^{3} + 4 x^{2} + 4\\right) \\left(x^{3} + 8 x^{2} - 8\\right)^{3}}{256 x^{5}}\\)
- [x] d | \\(\\frac{\\left(x^{3} + 4 x^{2} + 4\\right) \\left(x^{3} + 8 x^{2} - 8\\right)^{3}}{512 x^{5}}\\)
explanation: The original function is \\(\\left(\\frac{x^{2}}{8} + x - \\frac{1}{x}\\right)^{4}\\). Differentiate with respect to \\(x\\): its first derivative is \\(\\frac{\\left(x^{3} + 4 x^{2} + 4\\right) \\left(x^{3} + 8 x^{2} - 8\\right)^{3}}{512 x^{5}}\\). The requested decomposition is u=x²/8+x−1/x, y=u⁴. Apply the outer derivative at u, then multiply by du/dx.
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 13 · PDF p. 164](assets/recommended/math/thomas-3-6-13-context-1.webp)

![Thomas §3.6 · Exercise 13 · PDF p. 164](assets/recommended/math/thomas-3-6-13-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(x)=\\left(\\frac{x^{2}}{8} + x - \\frac{1}{x}\\right)^{4}\\]

This power has an inside expression. Set \\(u=\\frac{x^{2}}{8} + x - \\frac{1}{x}\\). The outer power has exponent \\(4\\).

Use the sum rule: differentiate each term separately and keep its sign.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} \\frac{x^{2}}{8}=\\frac{1}{8}\\left(\\frac{d}{d x} x^{2}\\right)\\]

Use the power rule: bring down the exponent, then subtract one from it.

\\[\\frac{d}{d x} x^{2}=2\\,x^{(2)-1}\\]

Simplify the exponent and coefficient:

\\[\\frac{d}{d x} x^{2}=2 x\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} \\frac{x^{2}}{8}=\\frac{x}{4}\\]



The input itself has derivative one:

\\[\\frac{d}{d x} x=1\\]



Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} \\left(- \\frac{1}{x}\\right)=-1\\left(\\frac{d}{d x} \\frac{1}{x}\\right)\\]

Use the power rule: bring down the exponent, then subtract one from it.

\\[\\frac{d}{d x} \\frac{1}{x}=-1\\,x^{(-1)-1}\\]

Simplify the exponent and coefficient:

\\[\\frac{d}{d x} \\frac{1}{x}=- \\frac{1}{x^{2}}\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} \\left(- \\frac{1}{x}\\right)=\\frac{1}{x^{2}}\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(\\frac{x^{2}}{8} + x - \\frac{1}{x}\\right)=\\frac{x}{4} + 1 + \\frac{1}{x^{2}}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d x} \\left(\\frac{x^{2}}{8} + x - \\frac{1}{x}\\right)^{4}=4 \\left(\\frac{x}{4} + 1 + \\frac{1}{x^{2}}\\right) \\left(\\frac{x^{2}}{8} + x - \\frac{1}{x}\\right)^{3}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d x} \\left(\\frac{x^{2}}{8} + x - \\frac{1}{x}\\right)^{4}=\\left(x + 4 + \\frac{4}{x^{2}}\\right) \\left(\\frac{x^{2}}{8} + x - \\frac{1}{x}\\right)^{3}\\]

Write the simplified requested derivative:

\\[f'(x)=\\frac{\\left(x^{3} + 4 x^{2} + 4\\right) \\left(x^{3} + 8 x^{2} - 8\\right)^{3}}{512 x^{5}}\\]

The requested decomposition is:

\\[u=x^{2}/8+x-1/x, y=u^{4}\\]

Apply the outer derivative at \\(u\\), then multiply by \\(du/dx\\).

**Answer**

\\(\\frac{\\left(x^{3} + 4 x^{2} + 4\\right) \\left(x^{3} + 8 x^{2} - 8\\right)^{3}}{512 x^{5}}\\)
:::

:::mcq
id: thomas-3-6-15
title: Thomas §3.6 · Exercise 15
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 15 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(2 \\left(\\tan^{2}{\\left(x \\right)} + 1\\right) \\tan{\\left(\\tan{\\left(x \\right)} \\right)} \\sec{\\left(\\tan{\\left(x \\right)} \\right)}\\)
- [x] b | \\(\\left(\\tan^{2}{\\left(x \\right)} + 1\\right) \\tan{\\left(\\tan{\\left(x \\right)} \\right)} \\sec{\\left(\\tan{\\left(x \\right)} \\right)}\\)
- [ ] c | \\(\\sec{\\left(\\tan{\\left(x \\right)} \\right)}\\)
- [ ] d | \\(- \\left(\\tan^{2}{\\left(x \\right)} + 1\\right) \\tan{\\left(\\tan{\\left(x \\right)} \\right)} \\sec{\\left(\\tan{\\left(x \\right)} \\right)}\\)
explanation: The original function is \\(\\sec{\\left(\\tan{\\left(x \\right)} \\right)}\\). Differentiate with respect to \\(x\\): its first derivative is \\(\\left(\\tan^{2}{\\left(x \\right)} + 1\\right) \\tan{\\left(\\tan{\\left(x \\right)} \\right)} \\sec{\\left(\\tan{\\left(x \\right)} \\right)}\\). The requested decomposition is u=tan x, y=sec u. Apply the outer derivative at u, then multiply by du/dx.
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 15 · PDF p. 164](assets/recommended/math/thomas-3-6-15-context-1.webp)

![Thomas §3.6 · Exercise 15 · PDF p. 164](assets/recommended/math/thomas-3-6-15-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(x)=\\sec{\\left(\\tan{\\left(x \\right)} \\right)}\\]

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\sec{\\left(u \\right)}=\\tan{\\left(u \\right)} \\sec{\\left(u \\right)}\\]

The inside is \\(u=\\tan{\\left(x \\right)}\\).

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\tan{\\left(u \\right)}=\\tan^{2}{\\left(u \\right)} + 1\\]



\\[\\frac{d}{d x} \\tan{\\left(x \\right)}=\\tan^{2}{\\left(x \\right)} + 1\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d x} \\sec{\\left(\\tan{\\left(x \\right)} \\right)}=\\left(\\tan^{2}{\\left(x \\right)} + 1\\right) \\tan{\\left(\\tan{\\left(x \\right)} \\right)} \\sec{\\left(\\tan{\\left(x \\right)} \\right)}\\]

Write the simplified requested derivative:

\\[f'(x)=\\left(\\tan^{2}{\\left(x \\right)} + 1\\right) \\tan{\\left(\\tan{\\left(x \\right)} \\right)} \\sec{\\left(\\tan{\\left(x \\right)} \\right)}\\]

The requested decomposition is:

\\[u=\\tan  x, y=\\sec  u\\]

Apply the outer derivative at \\(u\\), then multiply by \\(du/dx\\).

**Answer**

\\(\\left(\\tan^{2}{\\left(x \\right)} + 1\\right) \\tan{\\left(\\tan{\\left(x \\right)} \\right)} \\sec{\\left(\\tan{\\left(x \\right)} \\right)}\\)
:::

:::mcq
id: thomas-3-6-17
title: Thomas §3.6 · Exercise 17
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 17 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(\\sin^{3}{\\left(x \\right)}\\)
- [ ] b | \\(- 3 \\sin^{2}{\\left(x \\right)} \\cos{\\left(x \\right)}\\)
- [ ] c | \\(6 \\sin^{2}{\\left(x \\right)} \\cos{\\left(x \\right)}\\)
- [x] d | \\(3 \\sin^{2}{\\left(x \\right)} \\cos{\\left(x \\right)}\\)
explanation: The original function is \\(\\sin^{3}{\\left(x \\right)}\\). Differentiate with respect to \\(x\\): its first derivative is \\(3 \\sin^{2}{\\left(x \\right)} \\cos{\\left(x \\right)}\\). The requested decomposition is u=sin x, y=u³. Apply the outer derivative at u, then multiply by du/dx.
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 17 · PDF p. 164](assets/recommended/math/thomas-3-6-17-context-1.webp)

![Thomas §3.6 · Exercise 17 · PDF p. 164](assets/recommended/math/thomas-3-6-17-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(x)=\\sin^{3}{\\left(x \\right)}\\]

This power has an inside expression. Set \\(u=\\sin{\\left(x \\right)}\\). The outer power has exponent \\(3\\).

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\sin{\\left(u \\right)}=\\cos{\\left(u \\right)}\\]



\\[\\frac{d}{d x} \\sin{\\left(x \\right)}=\\cos{\\left(x \\right)}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d x} \\sin^{3}{\\left(x \\right)}=3 \\sin^{2}{\\left(x \\right)} \\cos{\\left(x \\right)}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d x} \\sin^{3}{\\left(x \\right)}=3 \\sin^{2}{\\left(x \\right)} \\cos{\\left(x \\right)}\\]

Write the simplified requested derivative:

\\[f'(x)=3 \\sin^{2}{\\left(x \\right)} \\cos{\\left(x \\right)}\\]

The requested decomposition is:

\\[u=\\sin  x, y=u^{3}\\]

Apply the outer derivative at \\(u\\), then multiply by \\(du/dx\\).

**Answer**

\\(3 \\sin^{2}{\\left(x \\right)} \\cos{\\left(x \\right)}\\)
:::

:::mcq
id: thomas-3-6-19
title: Thomas §3.6 · Exercise 19
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 19 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(- \\frac{1}{\\sqrt{3 - t}}\\)
- [x] b | \\(- \\frac{1}{2 \\sqrt{3 - t}}\\)
- [ ] c | \\(\\sqrt{3 - t}\\)
- [ ] d | \\(\\frac{1}{2 \\sqrt{3 - t}}\\)
explanation: The original function is \\(\\sqrt{3 - t}\\). Differentiate with respect to \\(t\\): its first derivative is \\(- \\frac{1}{2 \\sqrt{3 - t}}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 19 · PDF p. 164](assets/recommended/math/thomas-3-6-19-context-1.webp)

![Thomas §3.6 · Exercise 19 · PDF p. 164](assets/recommended/math/thomas-3-6-19-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(t)=\\sqrt{3 - t}\\]

This power has an inside expression. Set \\(u=3 - t\\). The outer power has exponent \\(\\frac{1}{2}\\).

Use the sum rule: differentiate each term separately and keep its sign.

This term is constant with respect to \\(t\\), so its derivative is zero:

\\[\\frac{d}{d t} 3=0\\]



Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d t} \\left(- t\\right)=-1\\left(\\frac{d}{d t} t\\right)\\]

The input itself has derivative one:

\\[\\frac{d}{d t} t=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d t} \\left(- t\\right)=-1\\]

Now add these derivatives:

\\[\\frac{d}{d t} \\left(3 - t\\right)=-1\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d t} \\sqrt{3 - t}=\\frac{1}{2} \\frac{1}{\\sqrt{3 - t}} \\left(-1\\right)\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d t} \\sqrt{3 - t}=- \\frac{1}{2 \\sqrt{3 - t}}\\]

Write the simplified requested derivative:

\\[f'(t)=- \\frac{1}{2 \\sqrt{3 - t}}\\]

**Answer**

\\(- \\frac{1}{2 \\sqrt{3 - t}}\\)
:::

:::mcq
id: thomas-3-6-21
title: Thomas §3.6 · Exercise 21
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 21 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(\\frac{4 \\sin{\\left(3 t \\right)}}{3 \\pi} + \\frac{4 \\cos{\\left(5 t \\right)}}{5 \\pi}\\)
- [ ] b | \\(- \\frac{4 \\left(- \\sin{\\left(5 t \\right)} + \\cos{\\left(3 t \\right)}\\right)}{\\pi}\\)
- [ ] c | \\(\\frac{8 \\left(- \\sin{\\left(5 t \\right)} + \\cos{\\left(3 t \\right)}\\right)}{\\pi}\\)
- [x] d | \\(\\frac{4 \\left(- \\sin{\\left(5 t \\right)} + \\cos{\\left(3 t \\right)}\\right)}{\\pi}\\)
explanation: The original function is \\(\\frac{4 \\sin{\\left(3 t \\right)}}{3 \\pi} + \\frac{4 \\cos{\\left(5 t \\right)}}{5 \\pi}\\). Differentiate with respect to \\(t\\): its first derivative is \\(\\frac{4 \\left(- \\sin{\\left(5 t \\right)} + \\cos{\\left(3 t \\right)}\\right)}{\\pi}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 21 · PDF p. 164](assets/recommended/math/thomas-3-6-21-context-1.webp)

![Thomas §3.6 · Exercise 21 · PDF p. 164](assets/recommended/math/thomas-3-6-21-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(t)=\\frac{4 \\sin{\\left(3 t \\right)}}{3 \\pi} + \\frac{4 \\cos{\\left(5 t \\right)}}{5 \\pi}\\]

Use the sum rule: differentiate each term separately and keep its sign.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d t} \\frac{4 \\sin{\\left(3 t \\right)}}{3 \\pi}=\\frac{4}{3 \\pi}\\left(\\frac{d}{d t} \\sin{\\left(3 t \\right)}\\right)\\]

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\sin{\\left(u \\right)}=\\cos{\\left(u \\right)}\\]

The inside is \\(u=3 t\\).

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d t} 3 t=3\\left(\\frac{d}{d t} t\\right)\\]

The input itself has derivative one:

\\[\\frac{d}{d t} t=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d t} 3 t=3\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d t} \\sin{\\left(3 t \\right)}=3 \\cos{\\left(3 t \\right)}\\]

Multiply the result by the constant:

\\[\\frac{d}{d t} \\frac{4 \\sin{\\left(3 t \\right)}}{3 \\pi}=\\frac{4 \\cos{\\left(3 t \\right)}}{\\pi}\\]



Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d t} \\frac{4 \\cos{\\left(5 t \\right)}}{5 \\pi}=\\frac{4}{5 \\pi}\\left(\\frac{d}{d t} \\cos{\\left(5 t \\right)}\\right)\\]

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\cos{\\left(u \\right)}=- \\sin{\\left(u \\right)}\\]

The inside is \\(u=5 t\\).

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d t} 5 t=5\\left(\\frac{d}{d t} t\\right)\\]

The input itself has derivative one:

\\[\\frac{d}{d t} t=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d t} 5 t=5\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d t} \\cos{\\left(5 t \\right)}=- 5 \\sin{\\left(5 t \\right)}\\]

Multiply the result by the constant:

\\[\\frac{d}{d t} \\frac{4 \\cos{\\left(5 t \\right)}}{5 \\pi}=- \\frac{4 \\sin{\\left(5 t \\right)}}{\\pi}\\]

Now add these derivatives:

\\[\\frac{d}{d t} \\left(\\frac{4 \\sin{\\left(3 t \\right)}}{3 \\pi} + \\frac{4 \\cos{\\left(5 t \\right)}}{5 \\pi}\\right)=- \\frac{4 \\sin{\\left(5 t \\right)}}{\\pi} + \\frac{4 \\cos{\\left(3 t \\right)}}{\\pi}\\]

Write the simplified requested derivative:

\\[f'(t)=\\frac{4 \\left(- \\sin{\\left(5 t \\right)} + \\cos{\\left(3 t \\right)}\\right)}{\\pi}\\]

**Answer**

\\(\\frac{4 \\left(- \\sin{\\left(5 t \\right)} + \\cos{\\left(3 t \\right)}\\right)}{\\pi}\\)
:::

:::mcq
id: thomas-3-6-23
title: Thomas §3.6 · Exercise 23
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 23 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(\\frac{2 \\left(\\cot^{2}{\\left(\\theta \\right)} + \\cot{\\left(\\theta \\right)} \\csc{\\left(\\theta \\right)} + 1\\right)}{\\left(\\cot{\\left(\\theta \\right)} + \\csc{\\left(\\theta \\right)}\\right)^{2}}\\)
- [x] b | \\(\\frac{\\cot^{2}{\\left(\\theta \\right)} + \\cot{\\left(\\theta \\right)} \\csc{\\left(\\theta \\right)} + 1}{\\left(\\cot{\\left(\\theta \\right)} + \\csc{\\left(\\theta \\right)}\\right)^{2}}\\)
- [ ] c | \\(\\frac{1}{\\cot{\\left(\\theta \\right)} + \\csc{\\left(\\theta \\right)}}\\)
- [ ] d | \\(- \\frac{\\cot^{2}{\\left(\\theta \\right)} + \\cot{\\left(\\theta \\right)} \\csc{\\left(\\theta \\right)} + 1}{\\left(\\cot{\\left(\\theta \\right)} + \\csc{\\left(\\theta \\right)}\\right)^{2}}\\)
explanation: The original function is \\(\\frac{1}{\\cot{\\left(\\theta \\right)} + \\csc{\\left(\\theta \\right)}}\\). Differentiate with respect to \\(\\theta\\): its first derivative is \\(\\frac{\\cot^{2}{\\left(\\theta \\right)} + \\cot{\\left(\\theta \\right)} \\csc{\\left(\\theta \\right)} + 1}{\\left(\\cot{\\left(\\theta \\right)} + \\csc{\\left(\\theta \\right)}\\right)^{2}}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 23 · PDF p. 164](assets/recommended/math/thomas-3-6-23-context-1.webp)

![Thomas §3.6 · Exercise 23 · PDF p. 164](assets/recommended/math/thomas-3-6-23-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(\\theta)=\\frac{1}{\\cot{\\left(\\theta \\right)} + \\csc{\\left(\\theta \\right)}}\\]

This power has an inside expression. Set \\(u=\\cot{\\left(\\theta \\right)} + \\csc{\\left(\\theta \\right)}\\). The outer power has exponent \\(-1\\).

Use the sum rule: differentiate each term separately and keep its sign.

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\cot{\\left(u \\right)}=- \\cot^{2}{\\left(u \\right)} - 1\\]



\\[\\frac{d}{d \\theta} \\cot{\\left(\\theta \\right)}=- \\cot^{2}{\\left(\\theta \\right)} - 1\\]



Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\csc{\\left(u \\right)}=- \\cot{\\left(u \\right)} \\csc{\\left(u \\right)}\\]



\\[\\frac{d}{d \\theta} \\csc{\\left(\\theta \\right)}=- \\cot{\\left(\\theta \\right)} \\csc{\\left(\\theta \\right)}\\]

Now add these derivatives:

\\[\\frac{d}{d \\theta} \\left(\\cot{\\left(\\theta \\right)} + \\csc{\\left(\\theta \\right)}\\right)=- \\cot^{2}{\\left(\\theta \\right)} - \\cot{\\left(\\theta \\right)} \\csc{\\left(\\theta \\right)} - 1\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d \\theta} \\frac{1}{\\cot{\\left(\\theta \\right)} + \\csc{\\left(\\theta \\right)}}=- \\frac{- \\cot^{2}{\\left(\\theta \\right)} - \\cot{\\left(\\theta \\right)} \\csc{\\left(\\theta \\right)} - 1}{\\left(\\cot{\\left(\\theta \\right)} + \\csc{\\left(\\theta \\right)}\\right)^{2}}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d \\theta} \\frac{1}{\\cot{\\left(\\theta \\right)} + \\csc{\\left(\\theta \\right)}}=\\frac{\\cot^{2}{\\left(\\theta \\right)} + \\cot{\\left(\\theta \\right)} \\csc{\\left(\\theta \\right)} + 1}{\\left(\\cot{\\left(\\theta \\right)} + \\csc{\\left(\\theta \\right)}\\right)^{2}}\\]

Write the simplified requested derivative:

\\[f'(\\theta)=\\frac{\\cot^{2}{\\left(\\theta \\right)} + \\cot{\\left(\\theta \\right)} \\csc{\\left(\\theta \\right)} + 1}{\\left(\\cot{\\left(\\theta \\right)} + \\csc{\\left(\\theta \\right)}\\right)^{2}}\\]

**Answer**

\\(\\frac{\\cot^{2}{\\left(\\theta \\right)} + \\cot{\\left(\\theta \\right)} \\csc{\\left(\\theta \\right)} + 1}{\\left(\\cot{\\left(\\theta \\right)} + \\csc{\\left(\\theta \\right)}\\right)^{2}}\\)
:::

:::mcq
id: thomas-3-6-25
title: Thomas §3.6 · Exercise 25
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 25 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(x^{2} \\sin^{4}{\\left(x \\right)} + \\frac{x}{\\cos^{2}{\\left(x \\right)}}\\)
- [ ] b | \\(- \\frac{4 x^{2} \\sin^{3}{\\left(x \\right)} \\cos^{4}{\\left(x \\right)} + 2 x \\sin^{4}{\\left(x \\right)} \\cos^{3}{\\left(x \\right)} + 2 x \\sin{\\left(x \\right)} + \\cos{\\left(x \\right)}}{\\cos^{3}{\\left(x \\right)}}\\)
- [ ] c | \\(\\frac{2 \\left(4 x^{2} \\sin^{3}{\\left(x \\right)} \\cos^{4}{\\left(x \\right)} + 2 x \\sin^{4}{\\left(x \\right)} \\cos^{3}{\\left(x \\right)} + 2 x \\sin{\\left(x \\right)} + \\cos{\\left(x \\right)}\\right)}{\\cos^{3}{\\left(x \\right)}}\\)
- [x] d | \\(\\frac{4 x^{2} \\sin^{3}{\\left(x \\right)} \\cos^{4}{\\left(x \\right)} + 2 x \\sin^{4}{\\left(x \\right)} \\cos^{3}{\\left(x \\right)} + 2 x \\sin{\\left(x \\right)} + \\cos{\\left(x \\right)}}{\\cos^{3}{\\left(x \\right)}}\\)
explanation: The original function is \\(x^{2} \\sin^{4}{\\left(x \\right)} + \\frac{x}{\\cos^{2}{\\left(x \\right)}}\\). Differentiate with respect to \\(x\\): its first derivative is \\(\\frac{4 x^{2} \\sin^{3}{\\left(x \\right)} \\cos^{4}{\\left(x \\right)} + 2 x \\sin^{4}{\\left(x \\right)} \\cos^{3}{\\left(x \\right)} + 2 x \\sin{\\left(x \\right)} + \\cos{\\left(x \\right)}}{\\cos^{3}{\\left(x \\right)}}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 25 · PDF p. 164](assets/recommended/math/thomas-3-6-25-context-1.webp)

![Thomas §3.6 · Exercise 25 · PDF p. 164](assets/recommended/math/thomas-3-6-25-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(x)=x^{2} \\sin^{4}{\\left(x \\right)} + \\frac{x}{\\cos^{2}{\\left(x \\right)}}\\]

Use the sum rule: differentiate each term separately and keep its sign.

This is a product of two changing factors. Name them before applying the product rule:

\\[u=x^{2}\\]

\\[v=\\sin^{4}{\\left(x \\right)}\\]

Their derivatives are found as follows.

Use the power rule: bring down the exponent, then subtract one from it.

\\[\\frac{d}{d x} x^{2}=2\\,x^{(2)-1}\\]

Simplify the exponent and coefficient:

\\[\\frac{d}{d x} x^{2}=2 x\\]



This power has an inside expression. Set \\(u=\\sin{\\left(x \\right)}\\). The outer power has exponent \\(4\\).

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\sin{\\left(u \\right)}=\\cos{\\left(u \\right)}\\]



\\[\\frac{d}{d x} \\sin{\\left(x \\right)}=\\cos{\\left(x \\right)}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d x} \\sin^{4}{\\left(x \\right)}=4 \\sin^{3}{\\left(x \\right)} \\cos{\\left(x \\right)}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d x} \\sin^{4}{\\left(x \\right)}=4 \\sin^{3}{\\left(x \\right)} \\cos{\\left(x \\right)}\\]

Substitute into \\((uv)\\prime=u\\prime v+uv\\prime\\):

\\[\\frac{d}{d x} x^{2} \\sin^{4}{\\left(x \\right)}=x^{2} \\cdot 4 \\sin^{3}{\\left(x \\right)} \\cos{\\left(x \\right)} + 2 x \\sin^{4}{\\left(x \\right)}\\]

Simplify the products and collect like terms:

\\[\\frac{d}{d x} x^{2} \\sin^{4}{\\left(x \\right)}=4 x^{2} \\sin^{3}{\\left(x \\right)} \\cos{\\left(x \\right)} + 2 x \\sin^{4}{\\left(x \\right)}\\]



This is a product of two changing factors. Name them before applying the product rule:

\\[u=x\\]

\\[v=\\frac{1}{\\cos^{2}{\\left(x \\right)}}\\]

Their derivatives are found as follows.

The input itself has derivative one:

\\[\\frac{d}{d x} x=1\\]



This power has an inside expression. Set \\(u=\\cos{\\left(x \\right)}\\). The outer power has exponent \\(-2\\).

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\cos{\\left(u \\right)}=- \\sin{\\left(u \\right)}\\]



\\[\\frac{d}{d x} \\cos{\\left(x \\right)}=- \\sin{\\left(x \\right)}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d x} \\frac{1}{\\cos^{2}{\\left(x \\right)}}=- \\frac{2 \\left(- \\sin{\\left(x \\right)}\\right)}{\\cos^{3}{\\left(x \\right)}}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d x} \\frac{1}{\\cos^{2}{\\left(x \\right)}}=\\frac{2 \\sin{\\left(x \\right)}}{\\cos^{3}{\\left(x \\right)}}\\]

Substitute into \\((uv)\\prime=u\\prime v+uv\\prime\\):

\\[\\frac{d}{d x} \\frac{x}{\\cos^{2}{\\left(x \\right)}}=x \\frac{2 \\sin{\\left(x \\right)}}{\\cos^{3}{\\left(x \\right)}} + 1 \\frac{1}{\\cos^{2}{\\left(x \\right)}}\\]

Simplify the products and collect like terms:

\\[\\frac{d}{d x} \\frac{x}{\\cos^{2}{\\left(x \\right)}}=\\frac{2 x \\sin{\\left(x \\right)}}{\\cos^{3}{\\left(x \\right)}} + \\frac{1}{\\cos^{2}{\\left(x \\right)}}\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(x^{2} \\sin^{4}{\\left(x \\right)} + \\frac{x}{\\cos^{2}{\\left(x \\right)}}\\right)=4 x^{2} \\sin^{3}{\\left(x \\right)} \\cos{\\left(x \\right)} + 2 x \\sin^{4}{\\left(x \\right)} + \\frac{2 x \\sin{\\left(x \\right)}}{\\cos^{3}{\\left(x \\right)}} + \\frac{1}{\\cos^{2}{\\left(x \\right)}}\\]

Write the simplified requested derivative:

\\[f'(x)=\\frac{4 x^{2} \\sin^{3}{\\left(x \\right)} \\cos^{4}{\\left(x \\right)} + 2 x \\sin^{4}{\\left(x \\right)} \\cos^{3}{\\left(x \\right)} + 2 x \\sin{\\left(x \\right)} + \\cos{\\left(x \\right)}}{\\cos^{3}{\\left(x \\right)}}\\]

**Answer**

\\(\\frac{4 x^{2} \\sin^{3}{\\left(x \\right)} \\cos^{4}{\\left(x \\right)} + 2 x \\sin^{4}{\\left(x \\right)} \\cos^{3}{\\left(x \\right)} + 2 x \\sin{\\left(x \\right)} + \\cos{\\left(x \\right)}}{\\cos^{3}{\\left(x \\right)}}\\)
:::

:::mcq
id: thomas-3-6-27
title: Thomas §3.6 · Exercise 27
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 27 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(\\frac{2 \\left(46656 x^{10} - 186624 x^{9} + 299376 x^{8} - 229824 x^{7} + 61209 x^{6} + 29340 x^{5} - 25604 x^{4} + 4896 x^{3} + 1136 x^{2} - 580 x + 64\\right)}{\\left(8 x^{2} - 1\\right)^{2}}\\)
- [x] b | \\(\\frac{46656 x^{10} - 186624 x^{9} + 299376 x^{8} - 229824 x^{7} + 61209 x^{6} + 29340 x^{5} - 25604 x^{4} + 4896 x^{3} + 1136 x^{2} - 580 x + 64}{\\left(8 x^{2} - 1\\right)^{2}}\\)
- [ ] c | \\(\\frac{\\left(3 x - 2\\right)^{7}}{21} + \\frac{1}{4 - \\frac{1}{2 x^{2}}}\\)
- [ ] d | \\(- \\frac{46656 x^{10} - 186624 x^{9} + 299376 x^{8} - 229824 x^{7} + 61209 x^{6} + 29340 x^{5} - 25604 x^{4} + 4896 x^{3} + 1136 x^{2} - 580 x + 64}{\\left(8 x^{2} - 1\\right)^{2}}\\)
explanation: The original function is \\(\\frac{\\left(3 x - 2\\right)^{7}}{21} + \\frac{1}{4 - \\frac{1}{2 x^{2}}}\\). Differentiate with respect to \\(x\\): its first derivative is \\(\\frac{46656 x^{10} - 186624 x^{9} + 299376 x^{8} - 229824 x^{7} + 61209 x^{6} + 29340 x^{5} - 25604 x^{4} + 4896 x^{3} + 1136 x^{2} - 580 x + 64}{\\left(8 x^{2} - 1\\right)^{2}}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 27 · PDF p. 164](assets/recommended/math/thomas-3-6-27-context-1.webp)

![Thomas §3.6 · Exercise 27 · PDF p. 164](assets/recommended/math/thomas-3-6-27-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(x)=\\frac{\\left(3 x - 2\\right)^{7}}{21} + \\frac{1}{4 - \\frac{1}{2 x^{2}}}\\]

Use the sum rule: differentiate each term separately and keep its sign.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} \\frac{\\left(3 x - 2\\right)^{7}}{21}=\\frac{1}{21}\\left(\\frac{d}{d x} \\left(3 x - 2\\right)^{7}\\right)\\]

This power has an inside expression. Set \\(u=3 x - 2\\). The outer power has exponent \\(7\\).

Use the sum rule: differentiate each term separately and keep its sign.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} 3 x=3\\left(\\frac{d}{d x} x\\right)\\]

Differentiate this inner expression:

\\[\\frac{d}{d x} x=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} 3 x=3\\]



This term is constant with respect to \\(x\\), so its derivative is zero:

\\[\\frac{d}{d x} \\left(-2\\right)=0\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(3 x - 2\\right)=3\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d x} \\left(3 x - 2\\right)^{7}=7 \\left(3 x - 2\\right)^{6} \\cdot 3\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d x} \\left(3 x - 2\\right)^{7}=21 \\left(3 x - 2\\right)^{6}\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} \\frac{\\left(3 x - 2\\right)^{7}}{21}=\\left(3 x - 2\\right)^{6}\\]



This power has an inside expression. Set \\(u=4 - \\frac{1}{2 x^{2}}\\). The outer power has exponent \\(-1\\).

Use the sum rule: differentiate each term separately and keep its sign.

This term is constant with respect to \\(x\\), so its derivative is zero:

\\[\\frac{d}{d x} 4=0\\]



Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} \\left(- \\frac{1}{2 x^{2}}\\right)=- \\frac{1}{2}\\left(\\frac{d}{d x} \\frac{1}{x^{2}}\\right)\\]

Use the power rule: bring down the exponent, then subtract one from it.

\\[\\frac{d}{d x} \\frac{1}{x^{2}}=-2\\,x^{(-2)-1}\\]

Simplify the exponent and coefficient:

\\[\\frac{d}{d x} \\frac{1}{x^{2}}=- \\frac{2}{x^{3}}\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} \\left(- \\frac{1}{2 x^{2}}\\right)=\\frac{1}{x^{3}}\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(4 - \\frac{1}{2 x^{2}}\\right)=\\frac{1}{x^{3}}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d x} \\frac{1}{4 - \\frac{1}{2 x^{2}}}=- \\frac{1}{x^{3} \\left(4 - \\frac{1}{2 x^{2}}\\right)^{2}}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d x} \\frac{1}{4 - \\frac{1}{2 x^{2}}}=- \\frac{1}{x^{3} \\left(4 - \\frac{1}{2 x^{2}}\\right)^{2}}\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(\\frac{\\left(3 x - 2\\right)^{7}}{21} + \\frac{1}{4 - \\frac{1}{2 x^{2}}}\\right)=\\left(3 x - 2\\right)^{6} - \\frac{1}{x^{3} \\left(4 - \\frac{1}{2 x^{2}}\\right)^{2}}\\]

Write the simplified requested derivative:

\\[f'(x)=\\frac{46656 x^{10} - 186624 x^{9} + 299376 x^{8} - 229824 x^{7} + 61209 x^{6} + 29340 x^{5} - 25604 x^{4} + 4896 x^{3} + 1136 x^{2} - 580 x + 64}{\\left(8 x^{2} - 1\\right)^{2}}\\]

**Answer**

\\(\\frac{46656 x^{10} - 186624 x^{9} + 299376 x^{8} - 229824 x^{7} + 61209 x^{6} + 29340 x^{5} - 25604 x^{4} + 4896 x^{3} + 1136 x^{2} - 580 x + 64}{\\left(8 x^{2} - 1\\right)^{2}}\\)
:::

:::mcq
id: thomas-3-6-29
title: Thomas §3.6 · Exercise 29
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 29 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(\\frac{\\left(4 x + 3\\right)^{4}}{\\left(x + 1\\right)^{3}}\\)
- [ ] b | \\(- \\frac{\\left(4 x + 3\\right)^{3} \\left(4 x + 7\\right)}{\\left(x + 1\\right)^{4}}\\)
- [ ] c | \\(\\frac{2 \\left(4 x + 3\\right)^{3} \\left(4 x + 7\\right)}{\\left(x + 1\\right)^{4}}\\)
- [x] d | \\(\\frac{\\left(4 x + 3\\right)^{3} \\left(4 x + 7\\right)}{\\left(x + 1\\right)^{4}}\\)
explanation: The original function is \\(\\frac{\\left(4 x + 3\\right)^{4}}{\\left(x + 1\\right)^{3}}\\). Differentiate with respect to \\(x\\): its first derivative is \\(\\frac{\\left(4 x + 3\\right)^{3} \\left(4 x + 7\\right)}{\\left(x + 1\\right)^{4}}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 29 · PDF p. 164](assets/recommended/math/thomas-3-6-29-context-1.webp)

![Thomas §3.6 · Exercise 29 · PDF p. 164](assets/recommended/math/thomas-3-6-29-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(x)=\\frac{\\left(4 x + 3\\right)^{4}}{\\left(x + 1\\right)^{3}}\\]

This is a product of two changing factors. Name them before applying the product rule:

\\[u=\\frac{1}{\\left(x + 1\\right)^{3}}\\]

\\[v=\\left(4 x + 3\\right)^{4}\\]

Their derivatives are found as follows.

This power has an inside expression. Set \\(u=x + 1\\). The outer power has exponent \\(-3\\).

Use the sum rule: differentiate each term separately and keep its sign.

The input itself has derivative one:

\\[\\frac{d}{d x} x=1\\]



This term is constant with respect to \\(x\\), so its derivative is zero:

\\[\\frac{d}{d x} 1=0\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(x + 1\\right)=1\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d x} \\frac{1}{\\left(x + 1\\right)^{3}}=\\left(-3\\right) \\frac{1}{\\left(x + 1\\right)^{4}} \\cdot 1\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d x} \\frac{1}{\\left(x + 1\\right)^{3}}=- \\frac{3}{\\left(x + 1\\right)^{4}}\\]



This power has an inside expression. Set \\(u=4 x + 3\\). The outer power has exponent \\(4\\).

Use the sum rule: differentiate each term separately and keep its sign.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} 4 x=4\\left(\\frac{d}{d x} x\\right)\\]

The input itself has derivative one:

\\[\\frac{d}{d x} x=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} 4 x=4\\]



This term is constant with respect to \\(x\\), so its derivative is zero:

\\[\\frac{d}{d x} 3=0\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(4 x + 3\\right)=4\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d x} \\left(4 x + 3\\right)^{4}=4 \\left(4 x + 3\\right)^{3} \\cdot 4\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d x} \\left(4 x + 3\\right)^{4}=16 \\left(4 x + 3\\right)^{3}\\]

Substitute into \\((uv)\\prime=u\\prime v+uv\\prime\\):

\\[\\frac{d}{d x} \\frac{\\left(4 x + 3\\right)^{4}}{\\left(x + 1\\right)^{3}}=- \\frac{3}{\\left(x + 1\\right)^{4}} \\left(4 x + 3\\right)^{4} + \\frac{16 \\left(4 x + 3\\right)^{3}}{\\left(x + 1\\right)^{3}}\\]

Simplify the products and collect like terms:

\\[\\frac{d}{d x} \\frac{\\left(4 x + 3\\right)^{4}}{\\left(x + 1\\right)^{3}}=\\frac{16 \\left(4 x + 3\\right)^{3}}{\\left(x + 1\\right)^{3}} - \\frac{3 \\left(4 x + 3\\right)^{4}}{\\left(x + 1\\right)^{4}}\\]

Write the simplified requested derivative:

\\[f'(x)=\\frac{\\left(4 x + 3\\right)^{3} \\left(4 x + 7\\right)}{\\left(x + 1\\right)^{4}}\\]

**Answer**

\\(\\frac{\\left(4 x + 3\\right)^{3} \\left(4 x + 7\\right)}{\\left(x + 1\\right)^{4}}\\)
:::

:::mcq
id: thomas-3-6-31
title: Thomas §3.6 · Exercise 31
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 31 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(2 \\sqrt{x} \\tan^{2}{\\left(2 \\sqrt{x} \\right)} + 2 \\sqrt{x} + 2 \\tan{\\left(2 \\sqrt{x} \\right)}\\)
- [x] b | \\(\\sqrt{x} \\tan^{2}{\\left(2 \\sqrt{x} \\right)} + \\sqrt{x} + \\tan{\\left(2 \\sqrt{x} \\right)}\\)
- [ ] c | \\(x \\tan{\\left(2 \\sqrt{x} \\right)} + 7\\)
- [ ] d | \\(- \\sqrt{x} \\tan^{2}{\\left(2 \\sqrt{x} \\right)} - \\sqrt{x} - \\tan{\\left(2 \\sqrt{x} \\right)}\\)
explanation: The original function is \\(x \\tan{\\left(2 \\sqrt{x} \\right)} + 7\\). Differentiate with respect to \\(x\\): its first derivative is \\(\\sqrt{x} \\tan^{2}{\\left(2 \\sqrt{x} \\right)} + \\sqrt{x} + \\tan{\\left(2 \\sqrt{x} \\right)}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 31 · PDF p. 164](assets/recommended/math/thomas-3-6-31-context-1.webp)

![Thomas §3.6 · Exercise 31 · PDF p. 164](assets/recommended/math/thomas-3-6-31-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(x)=x \\tan{\\left(2 \\sqrt{x} \\right)} + 7\\]

Use the sum rule: differentiate each term separately and keep its sign.

This is a product of two changing factors. Name them before applying the product rule:

\\[u=x\\]

\\[v=\\tan{\\left(2 \\sqrt{x} \\right)}\\]

Their derivatives are found as follows.

The input itself has derivative one:

\\[\\frac{d}{d x} x=1\\]



Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\tan{\\left(u \\right)}=\\tan^{2}{\\left(u \\right)} + 1\\]

The inside is \\(u=2 \\sqrt{x}\\).

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} 2 \\sqrt{x}=2\\left(\\frac{d}{d x} \\sqrt{x}\\right)\\]

Use the power rule: bring down the exponent, then subtract one from it.

\\[\\frac{d}{d x} \\sqrt{x}=\\frac{1}{2}\\,x^{(\\frac{1}{2})-1}\\]

Simplify the exponent and coefficient:

\\[\\frac{d}{d x} \\sqrt{x}=\\frac{1}{2 \\sqrt{x}}\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} 2 \\sqrt{x}=\\frac{1}{\\sqrt{x}}\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d x} \\tan{\\left(2 \\sqrt{x} \\right)}=\\frac{\\tan^{2}{\\left(2 \\sqrt{x} \\right)} + 1}{\\sqrt{x}}\\]

Substitute into \\((uv)\\prime=u\\prime v+uv\\prime\\):

\\[\\frac{d}{d x} x \\tan{\\left(2 \\sqrt{x} \\right)}=x \\frac{\\tan^{2}{\\left(2 \\sqrt{x} \\right)} + 1}{\\sqrt{x}} + 1 \\tan{\\left(2 \\sqrt{x} \\right)}\\]

Simplify the products and collect like terms:

\\[\\frac{d}{d x} x \\tan{\\left(2 \\sqrt{x} \\right)}=\\sqrt{x} \\left(\\tan^{2}{\\left(2 \\sqrt{x} \\right)} + 1\\right) + \\tan{\\left(2 \\sqrt{x} \\right)}\\]



This term is constant with respect to \\(x\\), so its derivative is zero:

\\[\\frac{d}{d x} 7=0\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(x \\tan{\\left(2 \\sqrt{x} \\right)} + 7\\right)=\\sqrt{x} \\left(\\tan^{2}{\\left(2 \\sqrt{x} \\right)} + 1\\right) + \\tan{\\left(2 \\sqrt{x} \\right)}\\]

Write the simplified requested derivative:

\\[f'(x)=\\sqrt{x} \\tan^{2}{\\left(2 \\sqrt{x} \\right)} + \\sqrt{x} + \\tan{\\left(2 \\sqrt{x} \\right)}\\]

**Answer**

\\(\\sqrt{x} \\tan^{2}{\\left(2 \\sqrt{x} \\right)} + \\sqrt{x} + \\tan{\\left(2 \\sqrt{x} \\right)}\\)
:::

:::mcq
id: thomas-3-6-33
title: Thomas §3.6 · Exercise 33
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 33 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(\\sqrt{x \\sec{\\left(x \\right)} + 7}\\)
- [ ] b | \\(- \\frac{\\left(x \\tan{\\left(x \\right)} + 1\\right) \\sec{\\left(x \\right)}}{2 \\sqrt{x \\sec{\\left(x \\right)} + 7}}\\)
- [ ] c | \\(\\frac{\\left(x \\tan{\\left(x \\right)} + 1\\right) \\sec{\\left(x \\right)}}{\\sqrt{x \\sec{\\left(x \\right)} + 7}}\\)
- [x] d | \\(\\frac{\\left(x \\tan{\\left(x \\right)} + 1\\right) \\sec{\\left(x \\right)}}{2 \\sqrt{x \\sec{\\left(x \\right)} + 7}}\\)
explanation: The original function is \\(\\sqrt{x \\sec{\\left(x \\right)} + 7}\\). Differentiate with respect to \\(x\\): its first derivative is \\(\\frac{\\left(x \\tan{\\left(x \\right)} + 1\\right) \\sec{\\left(x \\right)}}{2 \\sqrt{x \\sec{\\left(x \\right)} + 7}}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 33 · PDF p. 164](assets/recommended/math/thomas-3-6-33-context-1.webp)

![Thomas §3.6 · Exercise 33 · PDF p. 164](assets/recommended/math/thomas-3-6-33-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(x)=\\sqrt{x \\sec{\\left(x \\right)} + 7}\\]

This power has an inside expression. Set \\(u=x \\sec{\\left(x \\right)} + 7\\). The outer power has exponent \\(\\frac{1}{2}\\).

Use the sum rule: differentiate each term separately and keep its sign.

This is a product of two changing factors. Name them before applying the product rule:

\\[u=x\\]

\\[v=\\sec{\\left(x \\right)}\\]

Their derivatives are found as follows.

The input itself has derivative one:

\\[\\frac{d}{d x} x=1\\]



Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\sec{\\left(u \\right)}=\\tan{\\left(u \\right)} \\sec{\\left(u \\right)}\\]



\\[\\frac{d}{d x} \\sec{\\left(x \\right)}=\\tan{\\left(x \\right)} \\sec{\\left(x \\right)}\\]

Substitute into \\((uv)\\prime=u\\prime v+uv\\prime\\):

\\[\\frac{d}{d x} x \\sec{\\left(x \\right)}=x \\tan{\\left(x \\right)} \\sec{\\left(x \\right)} + 1 \\sec{\\left(x \\right)}\\]

Simplify the products and collect like terms:

\\[\\frac{d}{d x} x \\sec{\\left(x \\right)}=x \\tan{\\left(x \\right)} \\sec{\\left(x \\right)} + \\sec{\\left(x \\right)}\\]



This term is constant with respect to \\(x\\), so its derivative is zero:

\\[\\frac{d}{d x} 7=0\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(x \\sec{\\left(x \\right)} + 7\\right)=x \\tan{\\left(x \\right)} \\sec{\\left(x \\right)} + \\sec{\\left(x \\right)}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d x} \\sqrt{x \\sec{\\left(x \\right)} + 7}=\\frac{x \\tan{\\left(x \\right)} \\sec{\\left(x \\right)} + \\sec{\\left(x \\right)}}{2 \\sqrt{x \\sec{\\left(x \\right)} + 7}}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d x} \\sqrt{x \\sec{\\left(x \\right)} + 7}=\\frac{\\frac{x \\tan{\\left(x \\right)} \\sec{\\left(x \\right)}}{2} + \\frac{\\sec{\\left(x \\right)}}{2}}{\\sqrt{x \\sec{\\left(x \\right)} + 7}}\\]

Write the simplified requested derivative:

\\[f'(x)=\\frac{\\left(x \\tan{\\left(x \\right)} + 1\\right) \\sec{\\left(x \\right)}}{2 \\sqrt{x \\sec{\\left(x \\right)} + 7}}\\]

**Answer**

\\(\\frac{\\left(x \\tan{\\left(x \\right)} + 1\\right) \\sec{\\left(x \\right)}}{2 \\sqrt{x \\sec{\\left(x \\right)} + 7}}\\)
:::

:::mcq
id: thomas-3-6-35
title: Thomas §3.6 · Exercise 35
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 35 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(\\frac{4 \\left(\\sin^{2}{\\left(\\theta \\right)} + \\cos^{2}{\\left(\\theta \\right)} + \\cos{\\left(\\theta \\right)}\\right) \\sin{\\left(\\theta \\right)}}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{3}}\\)
- [x] b | \\(\\frac{2 \\left(\\sin^{2}{\\left(\\theta \\right)} + \\cos^{2}{\\left(\\theta \\right)} + \\cos{\\left(\\theta \\right)}\\right) \\sin{\\left(\\theta \\right)}}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{3}}\\)
- [ ] c | \\(\\frac{\\sin^{2}{\\left(\\theta \\right)}}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{2}}\\)
- [ ] d | \\(- \\frac{2 \\left(\\sin^{2}{\\left(\\theta \\right)} + \\cos^{2}{\\left(\\theta \\right)} + \\cos{\\left(\\theta \\right)}\\right) \\sin{\\left(\\theta \\right)}}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{3}}\\)
explanation: The original function is \\(\\frac{\\sin^{2}{\\left(\\theta \\right)}}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{2}}\\). Differentiate with respect to \\(\\theta\\): its first derivative is \\(\\frac{2 \\left(\\sin^{2}{\\left(\\theta \\right)} + \\cos^{2}{\\left(\\theta \\right)} + \\cos{\\left(\\theta \\right)}\\right) \\sin{\\left(\\theta \\right)}}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{3}}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 35 · PDF p. 164](assets/recommended/math/thomas-3-6-35-context-1.webp)

![Thomas §3.6 · Exercise 35 · PDF p. 164](assets/recommended/math/thomas-3-6-35-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(\\theta)=\\frac{\\sin^{2}{\\left(\\theta \\right)}}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{2}}\\]

This is a product of two changing factors. Name them before applying the product rule:

\\[u=\\frac{1}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{2}}\\]

\\[v=\\sin^{2}{\\left(\\theta \\right)}\\]

Their derivatives are found as follows.

This power has an inside expression. Set \\(u=\\cos{\\left(\\theta \\right)} + 1\\). The outer power has exponent \\(-2\\).

Use the sum rule: differentiate each term separately and keep its sign.

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\cos{\\left(u \\right)}=- \\sin{\\left(u \\right)}\\]



\\[\\frac{d}{d \\theta} \\cos{\\left(\\theta \\right)}=- \\sin{\\left(\\theta \\right)}\\]



This term is constant with respect to \\(\\theta\\), so its derivative is zero:

\\[\\frac{d}{d \\theta} 1=0\\]

Now add these derivatives:

\\[\\frac{d}{d \\theta} \\left(\\cos{\\left(\\theta \\right)} + 1\\right)=- \\sin{\\left(\\theta \\right)}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d \\theta} \\frac{1}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{2}}=- \\frac{2 \\left(- \\sin{\\left(\\theta \\right)}\\right)}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{3}}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d \\theta} \\frac{1}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{2}}=\\frac{2 \\sin{\\left(\\theta \\right)}}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{3}}\\]



This power has an inside expression. Set \\(u=\\sin{\\left(\\theta \\right)}\\). The outer power has exponent \\(2\\).

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\sin{\\left(u \\right)}=\\cos{\\left(u \\right)}\\]



\\[\\frac{d}{d \\theta} \\sin{\\left(\\theta \\right)}=\\cos{\\left(\\theta \\right)}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d \\theta} \\sin^{2}{\\left(\\theta \\right)}=2 \\sin^{1}{\\left(\\theta \\right)} \\cos{\\left(\\theta \\right)}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d \\theta} \\sin^{2}{\\left(\\theta \\right)}=2 \\sin{\\left(\\theta \\right)} \\cos{\\left(\\theta \\right)}\\]

Substitute into \\((uv)\\prime=u\\prime v+uv\\prime\\):

\\[\\frac{d}{d \\theta} \\frac{\\sin^{2}{\\left(\\theta \\right)}}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{2}}=\\frac{2 \\sin{\\left(\\theta \\right)}}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{3}} \\sin^{2}{\\left(\\theta \\right)} + \\frac{2 \\sin{\\left(\\theta \\right)} \\cos{\\left(\\theta \\right)}}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{2}}\\]

Simplify the products and collect like terms:

\\[\\frac{d}{d \\theta} \\frac{\\sin^{2}{\\left(\\theta \\right)}}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{2}}=\\frac{2 \\sin{\\left(\\theta \\right)} \\cos{\\left(\\theta \\right)}}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{2}} + \\frac{2 \\sin^{3}{\\left(\\theta \\right)}}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{3}}\\]

Write the simplified requested derivative:

\\[f'(\\theta)=\\frac{2 \\left(\\sin^{2}{\\left(\\theta \\right)} + \\cos^{2}{\\left(\\theta \\right)} + \\cos{\\left(\\theta \\right)}\\right) \\sin{\\left(\\theta \\right)}}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{3}}\\]

**Answer**

\\(\\frac{2 \\left(\\sin^{2}{\\left(\\theta \\right)} + \\cos^{2}{\\left(\\theta \\right)} + \\cos{\\left(\\theta \\right)}\\right) \\sin{\\left(\\theta \\right)}}{\\left(\\cos{\\left(\\theta \\right)} + 1\\right)^{3}}\\)
:::

:::mcq
id: thomas-3-6-37
title: Thomas §3.6 · Exercise 37
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 37 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(\\sin{\\left(\\theta^{2} \\right)} \\cos{\\left(2 \\theta \\right)}\\)
- [ ] b | \\(- 2 \\left(\\theta \\cos{\\left(2 \\theta \\right)} \\cos{\\left(\\theta^{2} \\right)} - \\sin{\\left(2 \\theta \\right)} \\sin{\\left(\\theta^{2} \\right)}\\right)\\)
- [ ] c | \\(4 \\left(\\theta \\cos{\\left(2 \\theta \\right)} \\cos{\\left(\\theta^{2} \\right)} - \\sin{\\left(2 \\theta \\right)} \\sin{\\left(\\theta^{2} \\right)}\\right)\\)
- [x] d | \\(2 \\left(\\theta \\cos{\\left(2 \\theta \\right)} \\cos{\\left(\\theta^{2} \\right)} - \\sin{\\left(2 \\theta \\right)} \\sin{\\left(\\theta^{2} \\right)}\\right)\\)
explanation: The original function is \\(\\sin{\\left(\\theta^{2} \\right)} \\cos{\\left(2 \\theta \\right)}\\). Differentiate with respect to \\(\\theta\\): its first derivative is \\(2 \\left(\\theta \\cos{\\left(2 \\theta \\right)} \\cos{\\left(\\theta^{2} \\right)} - \\sin{\\left(2 \\theta \\right)} \\sin{\\left(\\theta^{2} \\right)}\\right)\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 37 · PDF p. 164](assets/recommended/math/thomas-3-6-37-context-1.webp)

![Thomas §3.6 · Exercise 37 · PDF p. 164](assets/recommended/math/thomas-3-6-37-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(\\theta)=\\sin{\\left(\\theta^{2} \\right)} \\cos{\\left(2 \\theta \\right)}\\]

This is a product of two changing factors. Name them before applying the product rule:

\\[u=\\sin{\\left(\\theta^{2} \\right)}\\]

\\[v=\\cos{\\left(2 \\theta \\right)}\\]

Their derivatives are found as follows.

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\sin{\\left(u \\right)}=\\cos{\\left(u \\right)}\\]

The inside is \\(u=\\theta^{2}\\).

Use the power rule: bring down the exponent, then subtract one from it.

\\[\\frac{d}{d \\theta} \\theta^{2}=2\\,\\theta^{(2)-1}\\]

Simplify the exponent and coefficient:

\\[\\frac{d}{d \\theta} \\theta^{2}=2 \\theta\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d \\theta} \\sin{\\left(\\theta^{2} \\right)}=2 \\theta \\cos{\\left(\\theta^{2} \\right)}\\]



Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\cos{\\left(u \\right)}=- \\sin{\\left(u \\right)}\\]

The inside is \\(u=2 \\theta\\).

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d \\theta} 2 \\theta=2\\left(\\frac{d}{d \\theta} \\theta\\right)\\]

The input itself has derivative one:

\\[\\frac{d}{d \\theta} \\theta=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d \\theta} 2 \\theta=2\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d \\theta} \\cos{\\left(2 \\theta \\right)}=- 2 \\sin{\\left(2 \\theta \\right)}\\]

Substitute into \\((uv)\\prime=u\\prime v+uv\\prime\\):

\\[\\frac{d}{d \\theta} \\sin{\\left(\\theta^{2} \\right)} \\cos{\\left(2 \\theta \\right)}=2 \\theta \\cos{\\left(\\theta^{2} \\right)} \\cos{\\left(2 \\theta \\right)} + - 2 \\sin{\\left(2 \\theta \\right)} \\sin{\\left(\\theta^{2} \\right)}\\]

Simplify the products and collect like terms:

\\[\\frac{d}{d \\theta} \\sin{\\left(\\theta^{2} \\right)} \\cos{\\left(2 \\theta \\right)}=2 \\theta \\cos{\\left(2 \\theta \\right)} \\cos{\\left(\\theta^{2} \\right)} - 2 \\sin{\\left(2 \\theta \\right)} \\sin{\\left(\\theta^{2} \\right)}\\]

Write the simplified requested derivative:

\\[f'(\\theta)=2 \\left(\\theta \\cos{\\left(2 \\theta \\right)} \\cos{\\left(\\theta^{2} \\right)} - \\sin{\\left(2 \\theta \\right)} \\sin{\\left(\\theta^{2} \\right)}\\right)\\]

**Answer**

\\(2 \\left(\\theta \\cos{\\left(2 \\theta \\right)} \\cos{\\left(\\theta^{2} \\right)} - \\sin{\\left(2 \\theta \\right)} \\sin{\\left(\\theta^{2} \\right)}\\right)\\)
:::

:::mcq
id: thomas-3-6-39
title: Thomas §3.6 · Exercise 39
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 39 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(\\frac{\\left(t + 2\\right) \\cos{\\left(\\frac{t}{\\sqrt{t + 1}} \\right)}}{\\left(t + 1\\right)^{\\frac{3}{2}}}\\)
- [x] b | \\(\\frac{\\left(t + 2\\right) \\cos{\\left(\\frac{t}{\\sqrt{t + 1}} \\right)}}{2 \\left(t + 1\\right)^{\\frac{3}{2}}}\\)
- [ ] c | \\(\\sin{\\left(\\frac{t}{\\sqrt{t + 1}} \\right)}\\)
- [ ] d | \\(- \\frac{\\left(t + 2\\right) \\cos{\\left(\\frac{t}{\\sqrt{t + 1}} \\right)}}{2 \\left(t + 1\\right)^{\\frac{3}{2}}}\\)
explanation: The original function is \\(\\sin{\\left(\\frac{t}{\\sqrt{t + 1}} \\right)}\\). Differentiate with respect to \\(t\\): its first derivative is \\(\\frac{\\left(t + 2\\right) \\cos{\\left(\\frac{t}{\\sqrt{t + 1}} \\right)}}{2 \\left(t + 1\\right)^{\\frac{3}{2}}}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 39 · PDF p. 164](assets/recommended/math/thomas-3-6-39-context-1.webp)

![Thomas §3.6 · Exercise 39 · PDF p. 164](assets/recommended/math/thomas-3-6-39-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(t)=\\sin{\\left(\\frac{t}{\\sqrt{t + 1}} \\right)}\\]

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\sin{\\left(u \\right)}=\\cos{\\left(u \\right)}\\]

The inside is \\(u=\\frac{t}{\\sqrt{t + 1}}\\).

This is a product of two changing factors. Name them before applying the product rule:

\\[u=t\\]

\\[v=\\frac{1}{\\sqrt{t + 1}}\\]

Their derivatives are found as follows.

The input itself has derivative one:

\\[\\frac{d}{d t} t=1\\]



This power has an inside expression. Set \\(u=t + 1\\). The outer power has exponent \\(- \\frac{1}{2}\\).

Use the sum rule: differentiate each term separately and keep its sign.

The input itself has derivative one:

\\[\\frac{d}{d t} t=1\\]



This term is constant with respect to \\(t\\), so its derivative is zero:

\\[\\frac{d}{d t} 1=0\\]

Now add these derivatives:

\\[\\frac{d}{d t} \\left(t + 1\\right)=1\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d t} \\frac{1}{\\sqrt{t + 1}}=\\left(- \\frac{1}{2}\\right) \\frac{1}{\\left(t + 1\\right)^{\\frac{3}{2}}} \\cdot 1\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d t} \\frac{1}{\\sqrt{t + 1}}=- \\frac{1}{2 \\left(t + 1\\right)^{\\frac{3}{2}}}\\]

Substitute into \\((uv)\\prime=u\\prime v+uv\\prime\\):

\\[\\frac{d}{d t} \\frac{t}{\\sqrt{t + 1}}=t \\left(- \\frac{1}{2 \\left(t + 1\\right)^{\\frac{3}{2}}}\\right) + 1 \\frac{1}{\\sqrt{t + 1}}\\]

Simplify the products and collect like terms:

\\[\\frac{d}{d t} \\frac{t}{\\sqrt{t + 1}}=- \\frac{t}{2 \\left(t + 1\\right)^{\\frac{3}{2}}} + \\frac{1}{\\sqrt{t + 1}}\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d t} \\sin{\\left(\\frac{t}{\\sqrt{t + 1}} \\right)}=\\left(- \\frac{t}{2 \\left(t + 1\\right)^{\\frac{3}{2}}} + \\frac{1}{\\sqrt{t + 1}}\\right) \\cos{\\left(\\frac{t}{\\sqrt{t + 1}} \\right)}\\]

Write the simplified requested derivative:

\\[f'(t)=\\frac{\\left(t + 2\\right) \\cos{\\left(\\frac{t}{\\sqrt{t + 1}} \\right)}}{2 \\left(t + 1\\right)^{\\frac{3}{2}}}\\]

**Answer**

\\(\\frac{\\left(t + 2\\right) \\cos{\\left(\\frac{t}{\\sqrt{t + 1}} \\right)}}{2 \\left(t + 1\\right)^{\\frac{3}{2}}}\\)
:::

:::mcq
id: thomas-3-6-41
title: Thomas §3.6 · Exercise 41
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 41 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(\\sin^{2}{\\left(\\pi t - 2 \\right)}\\)
- [ ] b | \\(- 2 \\pi \\sin{\\left(\\pi t - 2 \\right)} \\cos{\\left(\\pi t - 2 \\right)}\\)
- [ ] c | \\(4 \\pi \\sin{\\left(\\pi t - 2 \\right)} \\cos{\\left(\\pi t - 2 \\right)}\\)
- [x] d | \\(2 \\pi \\sin{\\left(\\pi t - 2 \\right)} \\cos{\\left(\\pi t - 2 \\right)}\\)
explanation: The original function is \\(\\sin^{2}{\\left(\\pi t - 2 \\right)}\\). Differentiate with respect to \\(t\\): its first derivative is \\(2 \\pi \\sin{\\left(\\pi t - 2 \\right)} \\cos{\\left(\\pi t - 2 \\right)}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 41 · PDF p. 164](assets/recommended/math/thomas-3-6-41-context-1.webp)

![Thomas §3.6 · Exercise 41 · PDF p. 164](assets/recommended/math/thomas-3-6-41-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(t)=\\sin^{2}{\\left(\\pi t - 2 \\right)}\\]

This power has an inside expression. Set \\(u=\\sin{\\left(\\pi t - 2 \\right)}\\). The outer power has exponent \\(2\\).

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\sin{\\left(u \\right)}=\\cos{\\left(u \\right)}\\]

The inside is \\(u=\\pi t - 2\\).

Use the sum rule: differentiate each term separately and keep its sign.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d t} \\pi t=\\pi\\left(\\frac{d}{d t} t\\right)\\]

The input itself has derivative one:

\\[\\frac{d}{d t} t=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d t} \\pi t=\\pi\\]



This term is constant with respect to \\(t\\), so its derivative is zero:

\\[\\frac{d}{d t} \\left(-2\\right)=0\\]

Now add these derivatives:

\\[\\frac{d}{d t} \\left(\\pi t - 2\\right)=\\pi\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d t} \\sin{\\left(\\pi t - 2 \\right)}=\\pi \\cos{\\left(\\pi t - 2 \\right)}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d t} \\sin^{2}{\\left(\\pi t - 2 \\right)}=2 \\pi \\cos{\\left(\\pi t - 2 \\right)} \\sin^{1}{\\left(\\pi t - 2 \\right)}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d t} \\sin^{2}{\\left(\\pi t - 2 \\right)}=2 \\pi \\sin{\\left(\\pi t - 2 \\right)} \\cos{\\left(\\pi t - 2 \\right)}\\]

Write the simplified requested derivative:

\\[f'(t)=2 \\pi \\sin{\\left(\\pi t - 2 \\right)} \\cos{\\left(\\pi t - 2 \\right)}\\]

**Answer**

\\(2 \\pi \\sin{\\left(\\pi t - 2 \\right)} \\cos{\\left(\\pi t - 2 \\right)}\\)
:::

:::mcq
id: thomas-3-6-43
title: Thomas §3.6 · Exercise 43
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 43 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(\\frac{16 \\sin{\\left(2 t \\right)}}{\\left(\\cos{\\left(2 t \\right)} + 1\\right)^{5}}\\)
- [x] b | \\(\\frac{8 \\sin{\\left(2 t \\right)}}{\\left(\\cos{\\left(2 t \\right)} + 1\\right)^{5}}\\)
- [ ] c | \\(\\frac{1}{\\left(\\cos{\\left(2 t \\right)} + 1\\right)^{4}}\\)
- [ ] d | \\(- \\frac{8 \\sin{\\left(2 t \\right)}}{\\left(\\cos{\\left(2 t \\right)} + 1\\right)^{5}}\\)
explanation: The original function is \\(\\frac{1}{\\left(\\cos{\\left(2 t \\right)} + 1\\right)^{4}}\\). Differentiate with respect to \\(t\\): its first derivative is \\(\\frac{8 \\sin{\\left(2 t \\right)}}{\\left(\\cos{\\left(2 t \\right)} + 1\\right)^{5}}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 43 · PDF p. 164](assets/recommended/math/thomas-3-6-43-context-1.webp)

![Thomas §3.6 · Exercise 43 · PDF p. 164](assets/recommended/math/thomas-3-6-43-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(t)=\\frac{1}{\\left(\\cos{\\left(2 t \\right)} + 1\\right)^{4}}\\]

This power has an inside expression. Set \\(u=\\cos{\\left(2 t \\right)} + 1\\). The outer power has exponent \\(-4\\).

Use the sum rule: differentiate each term separately and keep its sign.

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\cos{\\left(u \\right)}=- \\sin{\\left(u \\right)}\\]

The inside is \\(u=2 t\\).

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d t} 2 t=2\\left(\\frac{d}{d t} t\\right)\\]

The input itself has derivative one:

\\[\\frac{d}{d t} t=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d t} 2 t=2\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d t} \\cos{\\left(2 t \\right)}=- 2 \\sin{\\left(2 t \\right)}\\]



This term is constant with respect to \\(t\\), so its derivative is zero:

\\[\\frac{d}{d t} 1=0\\]

Now add these derivatives:

\\[\\frac{d}{d t} \\left(\\cos{\\left(2 t \\right)} + 1\\right)=- 2 \\sin{\\left(2 t \\right)}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d t} \\frac{1}{\\left(\\cos{\\left(2 t \\right)} + 1\\right)^{4}}=- \\frac{4 \\left(- 2 \\sin{\\left(2 t \\right)}\\right)}{\\left(\\cos{\\left(2 t \\right)} + 1\\right)^{5}}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d t} \\frac{1}{\\left(\\cos{\\left(2 t \\right)} + 1\\right)^{4}}=\\frac{8 \\sin{\\left(2 t \\right)}}{\\left(\\cos{\\left(2 t \\right)} + 1\\right)^{5}}\\]

Write the simplified requested derivative:

\\[f'(t)=\\frac{8 \\sin{\\left(2 t \\right)}}{\\left(\\cos{\\left(2 t \\right)} + 1\\right)^{5}}\\]

**Answer**

\\(\\frac{8 \\sin{\\left(2 t \\right)}}{\\left(\\cos{\\left(2 t \\right)} + 1\\right)^{5}}\\)
:::

:::mcq
id: thomas-3-6-45
title: Thomas §3.6 · Exercise 45
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 45 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(t^{10} \\tan^{10}{\\left(t \\right)}\\)
- [ ] b | \\(- 10 t^{9} \\left(t \\tan^{2}{\\left(t \\right)} + t + \\tan{\\left(t \\right)}\\right) \\tan^{9}{\\left(t \\right)}\\)
- [ ] c | \\(20 t^{9} \\left(t \\tan^{2}{\\left(t \\right)} + t + \\tan{\\left(t \\right)}\\right) \\tan^{9}{\\left(t \\right)}\\)
- [x] d | \\(10 t^{9} \\left(t \\tan^{2}{\\left(t \\right)} + t + \\tan{\\left(t \\right)}\\right) \\tan^{9}{\\left(t \\right)}\\)
explanation: The original function is \\(t^{10} \\tan^{10}{\\left(t \\right)}\\). Differentiate with respect to \\(t\\): its first derivative is \\(10 t^{9} \\left(t \\tan^{2}{\\left(t \\right)} + t + \\tan{\\left(t \\right)}\\right) \\tan^{9}{\\left(t \\right)}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 45 · PDF p. 164](assets/recommended/math/thomas-3-6-45-context-1.webp)

![Thomas §3.6 · Exercise 45 · PDF p. 164](assets/recommended/math/thomas-3-6-45-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(t)=t^{10} \\tan^{10}{\\left(t \\right)}\\]

This is a product of two changing factors. Name them before applying the product rule:

\\[u=t^{10}\\]

\\[v=\\tan^{10}{\\left(t \\right)}\\]

Their derivatives are found as follows.

Use the power rule: bring down the exponent, then subtract one from it.

\\[\\frac{d}{d t} t^{10}=10\\,t^{(10)-1}\\]

Simplify the exponent and coefficient:

\\[\\frac{d}{d t} t^{10}=10 t^{9}\\]



This power has an inside expression. Set \\(u=\\tan{\\left(t \\right)}\\). The outer power has exponent \\(10\\).

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\tan{\\left(u \\right)}=\\tan^{2}{\\left(u \\right)} + 1\\]



\\[\\frac{d}{d t} \\tan{\\left(t \\right)}=\\tan^{2}{\\left(t \\right)} + 1\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d t} \\tan^{10}{\\left(t \\right)}=10 \\left(\\tan^{2}{\\left(t \\right)} + 1\\right) \\tan^{9}{\\left(t \\right)}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d t} \\tan^{10}{\\left(t \\right)}=\\left(10 \\tan^{2}{\\left(t \\right)} + 10\\right) \\tan^{9}{\\left(t \\right)}\\]

Substitute into \\((uv)\\prime=u\\prime v+uv\\prime\\):

\\[\\frac{d}{d t} t^{10} \\tan^{10}{\\left(t \\right)}=t^{10} \\left(10 \\tan^{2}{\\left(t \\right)} + 10\\right) \\tan^{9}{\\left(t \\right)} + 10 t^{9} \\tan^{10}{\\left(t \\right)}\\]

Simplify the products and collect like terms:

\\[\\frac{d}{d t} t^{10} \\tan^{10}{\\left(t \\right)}=t^{10} \\left(10 \\tan^{2}{\\left(t \\right)} + 10\\right) \\tan^{9}{\\left(t \\right)} + 10 t^{9} \\tan^{10}{\\left(t \\right)}\\]

Write the simplified requested derivative:

\\[f'(t)=10 t^{9} \\left(t \\tan^{2}{\\left(t \\right)} + t + \\tan{\\left(t \\right)}\\right) \\tan^{9}{\\left(t \\right)}\\]

**Answer**

\\(10 t^{9} \\left(t \\tan^{2}{\\left(t \\right)} + t + \\tan{\\left(t \\right)}\\right) \\tan^{9}{\\left(t \\right)}\\)
:::

:::mcq
id: thomas-3-6-47
title: Thomas §3.6 · Exercise 47
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 47 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(- \\frac{6 t^{2} \\left(t^{2} + 4\\right)}{\\left(t - 2\\right)^{4} \\left(t + 2\\right)^{4}}\\)
- [x] b | \\(- \\frac{3 t^{2} \\left(t^{2} + 4\\right)}{\\left(t - 2\\right)^{4} \\left(t + 2\\right)^{4}}\\)
- [ ] c | \\(\\frac{t^{6}}{\\left(t^{3} - 4 t\\right)^{3}}\\)
- [ ] d | \\(\\frac{3 t^{2} \\left(t^{2} + 4\\right)}{\\left(t - 2\\right)^{4} \\left(t + 2\\right)^{4}}\\)
explanation: The original function is \\(\\frac{t^{6}}{\\left(t^{3} - 4 t\\right)^{3}}\\). Differentiate with respect to \\(t\\): its first derivative is \\(- \\frac{3 t^{2} \\left(t^{2} + 4\\right)}{\\left(t - 2\\right)^{4} \\left(t + 2\\right)^{4}}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 47 · PDF p. 164](assets/recommended/math/thomas-3-6-47-context-1.webp)

![Thomas §3.6 · Exercise 47 · PDF p. 164](assets/recommended/math/thomas-3-6-47-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(t)=\\frac{t^{6}}{\\left(t^{3} - 4 t\\right)^{3}}\\]

This is a product of two changing factors. Name them before applying the product rule:

\\[u=t^{6}\\]

\\[v=\\frac{1}{\\left(t^{3} - 4 t\\right)^{3}}\\]

Their derivatives are found as follows.

Use the power rule: bring down the exponent, then subtract one from it.

\\[\\frac{d}{d t} t^{6}=6\\,t^{(6)-1}\\]

Simplify the exponent and coefficient:

\\[\\frac{d}{d t} t^{6}=6 t^{5}\\]



This power has an inside expression. Set \\(u=t^{3} - 4 t\\). The outer power has exponent \\(-3\\).

Use the sum rule: differentiate each term separately and keep its sign.

Use the power rule: bring down the exponent, then subtract one from it.

\\[\\frac{d}{d t} t^{3}=3\\,t^{(3)-1}\\]

Simplify the exponent and coefficient:

\\[\\frac{d}{d t} t^{3}=3 t^{2}\\]



Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d t} \\left(- 4 t\\right)=-4\\left(\\frac{d}{d t} t\\right)\\]

The input itself has derivative one:

\\[\\frac{d}{d t} t=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d t} \\left(- 4 t\\right)=-4\\]

Now add these derivatives:

\\[\\frac{d}{d t} \\left(t^{3} - 4 t\\right)=3 t^{2} - 4\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d t} \\frac{1}{\\left(t^{3} - 4 t\\right)^{3}}=- \\frac{3 \\left(3 t^{2} - 4\\right)}{\\left(t^{3} - 4 t\\right)^{4}}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d t} \\frac{1}{\\left(t^{3} - 4 t\\right)^{3}}=\\frac{12 - 9 t^{2}}{\\left(t^{3} - 4 t\\right)^{4}}\\]

Substitute into \\((uv)\\prime=u\\prime v+uv\\prime\\):

\\[\\frac{d}{d t} \\frac{t^{6}}{\\left(t^{3} - 4 t\\right)^{3}}=t^{6} \\frac{12 - 9 t^{2}}{\\left(t^{3} - 4 t\\right)^{4}} + \\frac{6 t^{5}}{\\left(t^{3} - 4 t\\right)^{3}}\\]

Simplify the products and collect like terms:

\\[\\frac{d}{d t} \\frac{t^{6}}{\\left(t^{3} - 4 t\\right)^{3}}=\\frac{t^{6} \\left(12 - 9 t^{2}\\right)}{\\left(t^{3} - 4 t\\right)^{4}} + \\frac{6 t^{5}}{\\left(t^{3} - 4 t\\right)^{3}}\\]

Write the simplified requested derivative:

\\[f'(t)=- \\frac{3 t^{2} \\left(t^{2} + 4\\right)}{\\left(t - 2\\right)^{4} \\left(t + 2\\right)^{4}}\\]

**Answer**

\\(- \\frac{3 t^{2} \\left(t^{2} + 4\\right)}{\\left(t - 2\\right)^{4} \\left(t + 2\\right)^{4}}\\)
:::

:::mcq
id: thomas-3-6-49
title: Thomas §3.6 · Exercise 49
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 49 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(\\sin{\\left(\\cos{\\left(2 t - 5 \\right)} \\right)}\\)
- [ ] b | \\(2 \\sin{\\left(2 t - 5 \\right)} \\cos{\\left(\\cos{\\left(2 t - 5 \\right)} \\right)}\\)
- [ ] c | \\(- 4 \\sin{\\left(2 t - 5 \\right)} \\cos{\\left(\\cos{\\left(2 t - 5 \\right)} \\right)}\\)
- [x] d | \\(- 2 \\sin{\\left(2 t - 5 \\right)} \\cos{\\left(\\cos{\\left(2 t - 5 \\right)} \\right)}\\)
explanation: The original function is \\(\\sin{\\left(\\cos{\\left(2 t - 5 \\right)} \\right)}\\). Differentiate with respect to \\(t\\): its first derivative is \\(- 2 \\sin{\\left(2 t - 5 \\right)} \\cos{\\left(\\cos{\\left(2 t - 5 \\right)} \\right)}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 49 · PDF p. 164](assets/recommended/math/thomas-3-6-49-context-1.webp)

![Thomas §3.6 · Exercise 49 · PDF p. 164](assets/recommended/math/thomas-3-6-49-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(t)=\\sin{\\left(\\cos{\\left(2 t - 5 \\right)} \\right)}\\]

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\sin{\\left(u \\right)}=\\cos{\\left(u \\right)}\\]

The inside is \\(u=\\cos{\\left(2 t - 5 \\right)}\\).

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\cos{\\left(u \\right)}=- \\sin{\\left(u \\right)}\\]

The inside is \\(u=2 t - 5\\).

Use the sum rule: differentiate each term separately and keep its sign.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d t} 2 t=2\\left(\\frac{d}{d t} t\\right)\\]

The input itself has derivative one:

\\[\\frac{d}{d t} t=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d t} 2 t=2\\]



This term is constant with respect to \\(t\\), so its derivative is zero:

\\[\\frac{d}{d t} \\left(-5\\right)=0\\]

Now add these derivatives:

\\[\\frac{d}{d t} \\left(2 t - 5\\right)=2\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d t} \\cos{\\left(2 t - 5 \\right)}=- 2 \\sin{\\left(2 t - 5 \\right)}\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d t} \\sin{\\left(\\cos{\\left(2 t - 5 \\right)} \\right)}=- 2 \\sin{\\left(2 t - 5 \\right)} \\cos{\\left(\\cos{\\left(2 t - 5 \\right)} \\right)}\\]

Write the simplified requested derivative:

\\[f'(t)=- 2 \\sin{\\left(2 t - 5 \\right)} \\cos{\\left(\\cos{\\left(2 t - 5 \\right)} \\right)}\\]

**Answer**

\\(- 2 \\sin{\\left(2 t - 5 \\right)} \\cos{\\left(\\cos{\\left(2 t - 5 \\right)} \\right)}\\)
:::

:::mcq
id: thomas-3-6-51
title: Thomas §3.6 · Exercise 51
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 51 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(2 \\left(\\tan^{2}{\\left(\\frac{t}{12} \\right)} + 1\\right) \\left(\\tan^{4}{\\left(\\frac{t}{12} \\right)} + 1\\right)^{2} \\tan^{3}{\\left(\\frac{t}{12} \\right)}\\)
- [x] b | \\(\\left(\\tan^{2}{\\left(\\frac{t}{12} \\right)} + 1\\right) \\left(\\tan^{4}{\\left(\\frac{t}{12} \\right)} + 1\\right)^{2} \\tan^{3}{\\left(\\frac{t}{12} \\right)}\\)
- [ ] c | \\(\\left(\\tan^{4}{\\left(\\frac{t}{12} \\right)} + 1\\right)^{3}\\)
- [ ] d | \\(- \\left(\\tan^{2}{\\left(\\frac{t}{12} \\right)} + 1\\right) \\left(\\tan^{4}{\\left(\\frac{t}{12} \\right)} + 1\\right)^{2} \\tan^{3}{\\left(\\frac{t}{12} \\right)}\\)
explanation: The original function is \\(\\left(\\tan^{4}{\\left(\\frac{t}{12} \\right)} + 1\\right)^{3}\\). Differentiate with respect to \\(t\\): its first derivative is \\(\\left(\\tan^{2}{\\left(\\frac{t}{12} \\right)} + 1\\right) \\left(\\tan^{4}{\\left(\\frac{t}{12} \\right)} + 1\\right)^{2} \\tan^{3}{\\left(\\frac{t}{12} \\right)}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 51 · PDF p. 164](assets/recommended/math/thomas-3-6-51-context-1.webp)

![Thomas §3.6 · Exercise 51 · PDF p. 164](assets/recommended/math/thomas-3-6-51-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(t)=\\left(\\tan^{4}{\\left(\\frac{t}{12} \\right)} + 1\\right)^{3}\\]

This power has an inside expression. Set \\(u=\\tan^{4}{\\left(\\frac{t}{12} \\right)} + 1\\). The outer power has exponent \\(3\\).

Use the sum rule: differentiate each term separately and keep its sign.

This power has an inside expression. Set \\(u=\\tan{\\left(\\frac{t}{12} \\right)}\\). The outer power has exponent \\(4\\).

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\tan{\\left(u \\right)}=\\tan^{2}{\\left(u \\right)} + 1\\]

The inside is \\(u=\\frac{t}{12}\\).

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d t} \\frac{t}{12}=\\frac{1}{12}\\left(\\frac{d}{d t} t\\right)\\]

Differentiate this inner expression:

\\[\\frac{d}{d t} t=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d t} \\frac{t}{12}=\\frac{1}{12}\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d t} \\tan{\\left(\\frac{t}{12} \\right)}=\\frac{\\tan^{2}{\\left(\\frac{t}{12} \\right)}}{12} + \\frac{1}{12}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d t} \\tan^{4}{\\left(\\frac{t}{12} \\right)}=4 \\left(\\frac{\\tan^{2}{\\left(\\frac{t}{12} \\right)}}{12} + \\frac{1}{12}\\right) \\tan^{3}{\\left(\\frac{t}{12} \\right)}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d t} \\tan^{4}{\\left(\\frac{t}{12} \\right)}=\\left(\\frac{\\tan^{2}{\\left(\\frac{t}{12} \\right)}}{3} + \\frac{1}{3}\\right) \\tan^{3}{\\left(\\frac{t}{12} \\right)}\\]



This term is constant with respect to \\(t\\), so its derivative is zero:

\\[\\frac{d}{d t} 1=0\\]

Now add these derivatives:

\\[\\frac{d}{d t} \\left(\\tan^{4}{\\left(\\frac{t}{12} \\right)} + 1\\right)=\\left(\\frac{\\tan^{2}{\\left(\\frac{t}{12} \\right)}}{3} + \\frac{1}{3}\\right) \\tan^{3}{\\left(\\frac{t}{12} \\right)}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d t} \\left(\\tan^{4}{\\left(\\frac{t}{12} \\right)} + 1\\right)^{3}=3 \\left(\\frac{\\tan^{2}{\\left(\\frac{t}{12} \\right)}}{3} + \\frac{1}{3}\\right) \\tan^{3}{\\left(\\frac{t}{12} \\right)} \\left(\\tan^{4}{\\left(\\frac{t}{12} \\right)} + 1\\right)^{2}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d t} \\left(\\tan^{4}{\\left(\\frac{t}{12} \\right)} + 1\\right)^{3}=3 \\left(\\frac{\\tan^{2}{\\left(\\frac{t}{12} \\right)}}{3} + \\frac{1}{3}\\right) \\left(\\tan^{4}{\\left(\\frac{t}{12} \\right)} + 1\\right)^{2} \\tan^{3}{\\left(\\frac{t}{12} \\right)}\\]

Write the simplified requested derivative:

\\[f'(t)=\\left(\\tan^{2}{\\left(\\frac{t}{12} \\right)} + 1\\right) \\left(\\tan^{4}{\\left(\\frac{t}{12} \\right)} + 1\\right)^{2} \\tan^{3}{\\left(\\frac{t}{12} \\right)}\\]

**Answer**

\\(\\left(\\tan^{2}{\\left(\\frac{t}{12} \\right)} + 1\\right) \\left(\\tan^{4}{\\left(\\frac{t}{12} \\right)} + 1\\right)^{2} \\tan^{3}{\\left(\\frac{t}{12} \\right)}\\)
:::

:::mcq
id: thomas-3-6-53
title: Thomas §3.6 · Exercise 53
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 53 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(\\sqrt{\\cos{\\left(t^{2} \\right)} + 1}\\)
- [ ] b | \\(\\frac{t \\sin{\\left(t^{2} \\right)}}{\\sqrt{\\cos{\\left(t^{2} \\right)} + 1}}\\)
- [ ] c | \\(- \\frac{2 t \\sin{\\left(t^{2} \\right)}}{\\sqrt{\\cos{\\left(t^{2} \\right)} + 1}}\\)
- [x] d | \\(- \\frac{t \\sin{\\left(t^{2} \\right)}}{\\sqrt{\\cos{\\left(t^{2} \\right)} + 1}}\\)
explanation: The original function is \\(\\sqrt{\\cos{\\left(t^{2} \\right)} + 1}\\). Differentiate with respect to \\(t\\): its first derivative is \\(- \\frac{t \\sin{\\left(t^{2} \\right)}}{\\sqrt{\\cos{\\left(t^{2} \\right)} + 1}}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 53 · PDF p. 164](assets/recommended/math/thomas-3-6-53-context-1.webp)

![Thomas §3.6 · Exercise 53 · PDF p. 164](assets/recommended/math/thomas-3-6-53-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(t)=\\sqrt{\\cos{\\left(t^{2} \\right)} + 1}\\]

This power has an inside expression. Set \\(u=\\cos{\\left(t^{2} \\right)} + 1\\). The outer power has exponent \\(\\frac{1}{2}\\).

Use the sum rule: differentiate each term separately and keep its sign.

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\cos{\\left(u \\right)}=- \\sin{\\left(u \\right)}\\]

The inside is \\(u=t^{2}\\).

Use the power rule: bring down the exponent, then subtract one from it.

\\[\\frac{d}{d t} t^{2}=2\\,t^{(2)-1}\\]

Simplify the exponent and coefficient:

\\[\\frac{d}{d t} t^{2}=2 t\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d t} \\cos{\\left(t^{2} \\right)}=- 2 t \\sin{\\left(t^{2} \\right)}\\]



This term is constant with respect to \\(t\\), so its derivative is zero:

\\[\\frac{d}{d t} 1=0\\]

Now add these derivatives:

\\[\\frac{d}{d t} \\left(\\cos{\\left(t^{2} \\right)} + 1\\right)=- 2 t \\sin{\\left(t^{2} \\right)}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d t} \\sqrt{\\cos{\\left(t^{2} \\right)} + 1}=\\frac{\\left(-1\\right) 2 t \\sin{\\left(t^{2} \\right)}}{2 \\sqrt{\\cos{\\left(t^{2} \\right)} + 1}}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d t} \\sqrt{\\cos{\\left(t^{2} \\right)} + 1}=- \\frac{t \\sin{\\left(t^{2} \\right)}}{\\sqrt{\\cos{\\left(t^{2} \\right)} + 1}}\\]

Write the simplified requested derivative:

\\[f'(t)=- \\frac{t \\sin{\\left(t^{2} \\right)}}{\\sqrt{\\cos{\\left(t^{2} \\right)} + 1}}\\]

**Answer**

\\(- \\frac{t \\sin{\\left(t^{2} \\right)}}{\\sqrt{\\cos{\\left(t^{2} \\right)} + 1}}\\)
:::

:::mcq
id: thomas-3-6-55
title: Thomas §3.6 · Exercise 55
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 55 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(12 \\left(\\tan^{2}{\\left(\\sin^{3}{\\left(t \\right)} \\right)} + 1\\right) \\sin^{2}{\\left(t \\right)} \\cos{\\left(t \\right)} \\tan{\\left(\\sin^{3}{\\left(t \\right)} \\right)}\\)
- [x] b | \\(6 \\left(\\tan^{2}{\\left(\\sin^{3}{\\left(t \\right)} \\right)} + 1\\right) \\sin^{2}{\\left(t \\right)} \\cos{\\left(t \\right)} \\tan{\\left(\\sin^{3}{\\left(t \\right)} \\right)}\\)
- [ ] c | \\(\\tan^{2}{\\left(\\sin^{3}{\\left(t \\right)} \\right)}\\)
- [ ] d | \\(- 6 \\left(\\tan^{2}{\\left(\\sin^{3}{\\left(t \\right)} \\right)} + 1\\right) \\sin^{2}{\\left(t \\right)} \\cos{\\left(t \\right)} \\tan{\\left(\\sin^{3}{\\left(t \\right)} \\right)}\\)
explanation: The original function is \\(\\tan^{2}{\\left(\\sin^{3}{\\left(t \\right)} \\right)}\\). Differentiate with respect to \\(t\\): its first derivative is \\(6 \\left(\\tan^{2}{\\left(\\sin^{3}{\\left(t \\right)} \\right)} + 1\\right) \\sin^{2}{\\left(t \\right)} \\cos{\\left(t \\right)} \\tan{\\left(\\sin^{3}{\\left(t \\right)} \\right)}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 55 · PDF p. 164](assets/recommended/math/thomas-3-6-55-context-1.webp)

![Thomas §3.6 · Exercise 55 · PDF p. 164](assets/recommended/math/thomas-3-6-55-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(t)=\\tan^{2}{\\left(\\sin^{3}{\\left(t \\right)} \\right)}\\]

This power has an inside expression. Set \\(u=\\tan{\\left(\\sin^{3}{\\left(t \\right)} \\right)}\\). The outer power has exponent \\(2\\).

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\tan{\\left(u \\right)}=\\tan^{2}{\\left(u \\right)} + 1\\]

The inside is \\(u=\\sin^{3}{\\left(t \\right)}\\).

This power has an inside expression. Set \\(u=\\sin{\\left(t \\right)}\\). The outer power has exponent \\(3\\).

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\sin{\\left(u \\right)}=\\cos{\\left(u \\right)}\\]



\\[\\frac{d}{d t} \\sin{\\left(t \\right)}=\\cos{\\left(t \\right)}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d t} \\sin^{3}{\\left(t \\right)}=3 \\sin^{2}{\\left(t \\right)} \\cos{\\left(t \\right)}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d t} \\sin^{3}{\\left(t \\right)}=3 \\sin^{2}{\\left(t \\right)} \\cos{\\left(t \\right)}\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d t} \\tan{\\left(\\sin^{3}{\\left(t \\right)} \\right)}=3 \\left(\\tan^{2}{\\left(\\sin^{3}{\\left(t \\right)} \\right)} + 1\\right) \\sin^{2}{\\left(t \\right)} \\cos{\\left(t \\right)}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d t} \\tan^{2}{\\left(\\sin^{3}{\\left(t \\right)} \\right)}=2 \\cdot 3 \\left(\\tan^{2}{\\left(\\sin^{3}{\\left(t \\right)} \\right)} + 1\\right) \\sin^{2}{\\left(t \\right)} \\cos{\\left(t \\right)} \\tan^{1}{\\left(\\sin^{3}{\\left(t \\right)} \\right)}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d t} \\tan^{2}{\\left(\\sin^{3}{\\left(t \\right)} \\right)}=6 \\left(\\tan^{2}{\\left(\\sin^{3}{\\left(t \\right)} \\right)} + 1\\right) \\sin^{2}{\\left(t \\right)} \\cos{\\left(t \\right)} \\tan{\\left(\\sin^{3}{\\left(t \\right)} \\right)}\\]

Write the simplified requested derivative:

\\[f'(t)=6 \\left(\\tan^{2}{\\left(\\sin^{3}{\\left(t \\right)} \\right)} + 1\\right) \\sin^{2}{\\left(t \\right)} \\cos{\\left(t \\right)} \\tan{\\left(\\sin^{3}{\\left(t \\right)} \\right)}\\]

**Answer**

\\(6 \\left(\\tan^{2}{\\left(\\sin^{3}{\\left(t \\right)} \\right)} + 1\\right) \\sin^{2}{\\left(t \\right)} \\cos{\\left(t \\right)} \\tan{\\left(\\sin^{3}{\\left(t \\right)} \\right)}\\)
:::

:::mcq
id: thomas-3-6-57
title: Thomas §3.6 · Exercise 57
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 57 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the first derivative requested for the original function?
- [ ] a | \\(3 t \\left(2 t^{2} - 5\\right)^{4}\\)
- [ ] b | \\(- 3 \\left(2 t^{2} - 5\\right)^{3} \\left(18 t^{2} - 5\\right)\\)
- [ ] c | \\(6 \\left(2 t^{2} - 5\\right)^{3} \\left(18 t^{2} - 5\\right)\\)
- [x] d | \\(3 \\left(2 t^{2} - 5\\right)^{3} \\left(18 t^{2} - 5\\right)\\)
explanation: The original function is \\(3 t \\left(2 t^{2} - 5\\right)^{4}\\). Differentiate with respect to \\(t\\): its first derivative is \\(3 \\left(2 t^{2} - 5\\right)^{3} \\left(18 t^{2} - 5\\right)\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 57 · PDF p. 164](assets/recommended/math/thomas-3-6-57-context-1.webp)

![Thomas §3.6 · Exercise 57 · PDF p. 164](assets/recommended/math/thomas-3-6-57-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(t)=3 t \\left(2 t^{2} - 5\\right)^{4}\\]

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d t} 3 t \\left(2 t^{2} - 5\\right)^{4}=3\\left(\\frac{d}{d t} t \\left(2 t^{2} - 5\\right)^{4}\\right)\\]

This is a product of two changing factors. Name them before applying the product rule:

\\[u=t\\]

\\[v=\\left(2 t^{2} - 5\\right)^{4}\\]

Their derivatives are found as follows.

The input itself has derivative one:

\\[\\frac{d}{d t} t=1\\]



This power has an inside expression. Set \\(u=2 t^{2} - 5\\). The outer power has exponent \\(4\\).

Use the sum rule: differentiate each term separately and keep its sign.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d t} 2 t^{2}=2\\left(\\frac{d}{d t} t^{2}\\right)\\]

Differentiate this inner expression:

\\[\\frac{d}{d t} t^{2}=2 t\\]

Multiply the result by the constant:

\\[\\frac{d}{d t} 2 t^{2}=4 t\\]



This term is constant with respect to \\(t\\), so its derivative is zero:

\\[\\frac{d}{d t} \\left(-5\\right)=0\\]

Now add these derivatives:

\\[\\frac{d}{d t} \\left(2 t^{2} - 5\\right)=4 t\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d t} \\left(2 t^{2} - 5\\right)^{4}=4 \\cdot 4 t \\left(2 t^{2} - 5\\right)^{3}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d t} \\left(2 t^{2} - 5\\right)^{4}=16 t \\left(2 t^{2} - 5\\right)^{3}\\]

Substitute into \\((uv)\\prime=u\\prime v+uv\\prime\\):

\\[\\frac{d}{d t} t \\left(2 t^{2} - 5\\right)^{4}=t 16 t \\left(2 t^{2} - 5\\right)^{3} + 1 \\left(2 t^{2} - 5\\right)^{4}\\]

Simplify the products and collect like terms:

\\[\\frac{d}{d t} t \\left(2 t^{2} - 5\\right)^{4}=16 t^{2} \\left(2 t^{2} - 5\\right)^{3} + \\left(2 t^{2} - 5\\right)^{4}\\]

Multiply the result by the constant:

\\[\\frac{d}{d t} 3 t \\left(2 t^{2} - 5\\right)^{4}=48 t^{2} \\left(2 t^{2} - 5\\right)^{3} + 3 \\left(2 t^{2} - 5\\right)^{4}\\]

Write the simplified requested derivative:

\\[f'(t)=3 \\left(2 t^{2} - 5\\right)^{3} \\left(18 t^{2} - 5\\right)\\]

**Answer**

\\(3 \\left(2 t^{2} - 5\\right)^{3} \\left(18 t^{2} - 5\\right)\\)
:::

:::mcq
id: thomas-3-6-59
title: Thomas §3.6 · Exercise 59
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 59 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the second derivative requested for the original function?
- [ ] a | \\(\\frac{12 \\left(x + 1\\right) \\left(x + 2\\right)}{x^{5}}\\)
- [x] b | \\(\\frac{6 \\left(x + 1\\right) \\left(x + 2\\right)}{x^{5}}\\)
- [ ] c | \\(\\left(1 + \\frac{1}{x}\\right)^{3}\\)
- [ ] d | \\(- \\frac{6 \\left(x + 1\\right) \\left(x + 2\\right)}{x^{5}}\\)
explanation: The original function is \\(\\left(1 + \\frac{1}{x}\\right)^{3}\\). Differentiate with respect to \\(x\\): its second derivative is \\(\\frac{6 \\left(x + 1\\right) \\left(x + 2\\right)}{x^{5}}\\). The first derivative used in the second differentiation is \\(- \\frac{3 \\left(x + 1\\right)^{2}}{x^{4}}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 59 · PDF p. 164](assets/recommended/math/thomas-3-6-59-context-1.webp)

![Thomas §3.6 · Exercise 59 · PDF p. 164](assets/recommended/math/thomas-3-6-59-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(x)=\\left(1 + \\frac{1}{x}\\right)^{3}\\]

This power has an inside expression. Set \\(u=1 + \\frac{1}{x}\\). The outer power has exponent \\(3\\).

Use the sum rule: differentiate each term separately and keep its sign.

This term is constant with respect to \\(x\\), so its derivative is zero:

\\[\\frac{d}{d x} 1=0\\]



Use the power rule: bring down the exponent, then subtract one from it.

\\[\\frac{d}{d x} \\frac{1}{x}=-1\\,x^{(-1)-1}\\]

Simplify the exponent and coefficient:

\\[\\frac{d}{d x} \\frac{1}{x}=- \\frac{1}{x^{2}}\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(1 + \\frac{1}{x}\\right)=- \\frac{1}{x^{2}}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d x} \\left(1 + \\frac{1}{x}\\right)^{3}=3 \\left(- \\frac{1}{x^{2}}\\right) \\left(1 + \\frac{1}{x}\\right)^{2}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d x} \\left(1 + \\frac{1}{x}\\right)^{3}=- \\frac{3 \\left(1 + \\frac{1}{x}\\right)^{2}}{x^{2}}\\]



The requested second derivative is the derivative of the first result. Apply the rules again.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} \\left(- \\frac{3 \\left(1 + \\frac{1}{x}\\right)^{2}}{x^{2}}\\right)=-3\\left(\\frac{d}{d x} \\frac{\\left(1 + \\frac{1}{x}\\right)^{2}}{x^{2}}\\right)\\]

This is a product of two changing factors. Name them before applying the product rule:

\\[u=\\frac{1}{x^{2}}\\]

\\[v=\\left(1 + \\frac{1}{x}\\right)^{2}\\]

Their derivatives are found as follows.

Use the power rule: bring down the exponent, then subtract one from it.

\\[\\frac{d}{d x} \\frac{1}{x^{2}}=-2\\,x^{(-2)-1}\\]

Simplify the exponent and coefficient:

\\[\\frac{d}{d x} \\frac{1}{x^{2}}=- \\frac{2}{x^{3}}\\]



This power has an inside expression. Set \\(u=1 + \\frac{1}{x}\\). The outer power has exponent \\(2\\).

Use the sum rule: differentiate each term separately and keep its sign.

This term is constant with respect to \\(x\\), so its derivative is zero:

\\[\\frac{d}{d x} 1=0\\]



Use the power rule: bring down the exponent, then subtract one from it.

\\[\\frac{d}{d x} \\frac{1}{x}=-1\\,x^{(-1)-1}\\]

Simplify the exponent and coefficient:

\\[\\frac{d}{d x} \\frac{1}{x}=- \\frac{1}{x^{2}}\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(1 + \\frac{1}{x}\\right)=- \\frac{1}{x^{2}}\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d x} \\left(1 + \\frac{1}{x}\\right)^{2}=2 \\left(- \\frac{1}{x^{2}}\\right) \\left(1 + \\frac{1}{x}\\right)^{1}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d x} \\left(1 + \\frac{1}{x}\\right)^{2}=- \\frac{2 \\left(1 + \\frac{1}{x}\\right)}{x^{2}}\\]

Substitute into \\((uv)\\prime=u\\prime v+uv\\prime\\):

\\[\\frac{d}{d x} \\frac{\\left(1 + \\frac{1}{x}\\right)^{2}}{x^{2}}=- \\frac{2}{x^{3}} \\left(1 + \\frac{1}{x}\\right)^{2} + \\frac{\\left(-1\\right) 2 \\frac{1}{x^{2}} \\left(1 + \\frac{1}{x}\\right)}{x^{2}}\\]

Simplify the products and collect like terms:

\\[\\frac{d}{d x} \\frac{\\left(1 + \\frac{1}{x}\\right)^{2}}{x^{2}}=- \\frac{2 \\left(1 + \\frac{1}{x}\\right)^{2}}{x^{3}} - \\frac{2 \\left(1 + \\frac{1}{x}\\right)}{x^{4}}\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} \\left(- \\frac{3 \\left(1 + \\frac{1}{x}\\right)^{2}}{x^{2}}\\right)=\\frac{6 \\left(1 + \\frac{1}{x}\\right)^{2}}{x^{3}} + \\frac{6 \\left(1 + \\frac{1}{x}\\right)}{x^{4}}\\]

Write the simplified requested derivative:

\\[f''(x)=\\frac{6 \\left(x + 1\\right) \\left(x + 2\\right)}{x^{5}}\\]

The first derivative used in the second differentiation is \\(- \\frac{3 \\left(x + 1\\right)^{2}}{x^{4}}\\).

**Answer**

\\(\\frac{6 \\left(x + 1\\right) \\left(x + 2\\right)}{x^{5}}\\)
:::

:::mcq
id: thomas-3-6-61
title: Thomas §3.6 · Exercise 61
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 61 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the second derivative requested for the original function?
- [ ] a | \\(\\frac{\\cot{\\left(3 x - 1 \\right)}}{9}\\)
- [ ] b | \\(- 2 \\left(\\cot^{2}{\\left(3 x - 1 \\right)} + 1\\right) \\cot{\\left(3 x - 1 \\right)}\\)
- [ ] c | \\(4 \\left(\\cot^{2}{\\left(3 x - 1 \\right)} + 1\\right) \\cot{\\left(3 x - 1 \\right)}\\)
- [x] d | \\(2 \\left(\\cot^{2}{\\left(3 x - 1 \\right)} + 1\\right) \\cot{\\left(3 x - 1 \\right)}\\)
explanation: The original function is \\(\\frac{\\cot{\\left(3 x - 1 \\right)}}{9}\\). Differentiate with respect to \\(x\\): its second derivative is \\(2 \\left(\\cot^{2}{\\left(3 x - 1 \\right)} + 1\\right) \\cot{\\left(3 x - 1 \\right)}\\). The first derivative used in the second differentiation is \\(- \\frac{\\cot^{2}{\\left(3 x - 1 \\right)} + 1}{3}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 61 · PDF p. 164](assets/recommended/math/thomas-3-6-61-context-1.webp)

![Thomas §3.6 · Exercise 61 · PDF p. 164](assets/recommended/math/thomas-3-6-61-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(x)=\\frac{\\cot{\\left(3 x - 1 \\right)}}{9}\\]

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} \\frac{\\cot{\\left(3 x - 1 \\right)}}{9}=\\frac{1}{9}\\left(\\frac{d}{d x} \\cot{\\left(3 x - 1 \\right)}\\right)\\]

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\cot{\\left(u \\right)}=- \\cot^{2}{\\left(u \\right)} - 1\\]

The inside is \\(u=3 x - 1\\).

Use the sum rule: differentiate each term separately and keep its sign.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} 3 x=3\\left(\\frac{d}{d x} x\\right)\\]

The input itself has derivative one:

\\[\\frac{d}{d x} x=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} 3 x=3\\]



This term is constant with respect to \\(x\\), so its derivative is zero:

\\[\\frac{d}{d x} \\left(-1\\right)=0\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(3 x - 1\\right)=3\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d x} \\cot{\\left(3 x - 1 \\right)}=- 3 \\cot^{2}{\\left(3 x - 1 \\right)} - 3\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} \\frac{\\cot{\\left(3 x - 1 \\right)}}{9}=- \\frac{\\cot^{2}{\\left(3 x - 1 \\right)}}{3} - \\frac{1}{3}\\]



The requested second derivative is the derivative of the first result. Apply the rules again.

Use the sum rule: differentiate each term separately and keep its sign.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} \\left(- \\frac{\\cot^{2}{\\left(3 x - 1 \\right)}}{3}\\right)=- \\frac{1}{3}\\left(\\frac{d}{d x} \\cot^{2}{\\left(3 x - 1 \\right)}\\right)\\]

This power has an inside expression. Set \\(u=\\cot{\\left(3 x - 1 \\right)}\\). The outer power has exponent \\(2\\).

Use the derivative rule for the outside function:

\\[\\frac{d}{d u} \\cot{\\left(u \\right)}=- \\cot^{2}{\\left(u \\right)} - 1\\]

The inside is \\(u=3 x - 1\\).

Use the sum rule: differentiate each term separately and keep its sign.

Differentiate this inner expression:

\\[\\frac{d}{d x} 3 x=3\\]



Differentiate this inner expression:

\\[\\frac{d}{d x} \\left(-1\\right)=0\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(3 x - 1\\right)=3\\]

Now substitute the inside expression into the outside derivative and multiply by the inside derivative.

\\[\\frac{d}{d x} \\cot{\\left(3 x - 1 \\right)}=- 3 \\cot^{2}{\\left(3 x - 1 \\right)} - 3\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d x} \\cot^{2}{\\left(3 x - 1 \\right)}=2 \\left(- 3 \\cot^{2}{\\left(3 x - 1 \\right)} - 3\\right) \\cot^{1}{\\left(3 x - 1 \\right)}\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d x} \\cot^{2}{\\left(3 x - 1 \\right)}=\\left(- 6 \\cot^{2}{\\left(3 x - 1 \\right)} - 6\\right) \\cot{\\left(3 x - 1 \\right)}\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} \\left(- \\frac{\\cot^{2}{\\left(3 x - 1 \\right)}}{3}\\right)=- \\frac{\\left(- 6 \\cot^{2}{\\left(3 x - 1 \\right)} - 6\\right) \\cot{\\left(3 x - 1 \\right)}}{3}\\]



This term is constant with respect to \\(x\\), so its derivative is zero:

\\[\\frac{d}{d x} \\left(- \\frac{1}{3}\\right)=0\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(- \\frac{\\cot^{2}{\\left(3 x - 1 \\right)}}{3} - \\frac{1}{3}\\right)=- \\frac{\\left(- 6 \\cot^{2}{\\left(3 x - 1 \\right)} - 6\\right) \\cot{\\left(3 x - 1 \\right)}}{3}\\]

Write the simplified requested derivative:

\\[f''(x)=2 \\left(\\cot^{2}{\\left(3 x - 1 \\right)} + 1\\right) \\cot{\\left(3 x - 1 \\right)}\\]

The first derivative used in the second differentiation is \\(- \\frac{\\cot^{2}{\\left(3 x - 1 \\right)} + 1}{3}\\).

**Answer**

\\(2 \\left(\\cot^{2}{\\left(3 x - 1 \\right)} + 1\\right) \\cot{\\left(3 x - 1 \\right)}\\)
:::

:::mcq
id: thomas-3-6-63
title: Thomas §3.6 · Exercise 63
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 63 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the second derivative requested for the original function?
- [ ] a | \\(32 \\left(2 x + 1\\right)^{2} \\left(5 x + 1\\right)\\)
- [x] b | \\(16 \\left(2 x + 1\\right)^{2} \\left(5 x + 1\\right)\\)
- [ ] c | \\(x \\left(2 x + 1\\right)^{4}\\)
- [ ] d | \\(- 16 \\left(2 x + 1\\right)^{2} \\left(5 x + 1\\right)\\)
explanation: The original function is \\(x \\left(2 x + 1\\right)^{4}\\). Differentiate with respect to \\(x\\): its second derivative is \\(16 \\left(2 x + 1\\right)^{2} \\left(5 x + 1\\right)\\). The first derivative used in the second differentiation is \\(\\left(2 x + 1\\right)^{3} \\left(10 x + 1\\right)\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 63 · PDF p. 164](assets/recommended/math/thomas-3-6-63-context-1.webp)

![Thomas §3.6 · Exercise 63 · PDF p. 164](assets/recommended/math/thomas-3-6-63-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Start from the original function, keeping the stated input variable:

\\[f(x)=x \\left(2 x + 1\\right)^{4}\\]

This is a product of two changing factors. Name them before applying the product rule:

\\[u=x\\]

\\[v=\\left(2 x + 1\\right)^{4}\\]

Their derivatives are found as follows.

The input itself has derivative one:

\\[\\frac{d}{d x} x=1\\]



This power has an inside expression. Set \\(u=2 x + 1\\). The outer power has exponent \\(4\\).

Use the sum rule: differentiate each term separately and keep its sign.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} 2 x=2\\left(\\frac{d}{d x} x\\right)\\]

The input itself has derivative one:

\\[\\frac{d}{d x} x=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} 2 x=2\\]



This term is constant with respect to \\(x\\), so its derivative is zero:

\\[\\frac{d}{d x} 1=0\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(2 x + 1\\right)=2\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d x} \\left(2 x + 1\\right)^{4}=4 \\left(2 x + 1\\right)^{3} \\cdot 2\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d x} \\left(2 x + 1\\right)^{4}=8 \\left(2 x + 1\\right)^{3}\\]

Substitute into \\((uv)\\prime=u\\prime v+uv\\prime\\):

\\[\\frac{d}{d x} x \\left(2 x + 1\\right)^{4}=x 8 \\left(2 x + 1\\right)^{3} + 1 \\left(2 x + 1\\right)^{4}\\]

Simplify the products and collect like terms:

\\[\\frac{d}{d x} x \\left(2 x + 1\\right)^{4}=8 x \\left(2 x + 1\\right)^{3} + \\left(2 x + 1\\right)^{4}\\]



The requested second derivative is the derivative of the first result. Apply the rules again.

Use the sum rule: differentiate each term separately and keep its sign.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} 8 x \\left(2 x + 1\\right)^{3}=8\\left(\\frac{d}{d x} x \\left(2 x + 1\\right)^{3}\\right)\\]

This is a product of two changing factors. Name them before applying the product rule:

\\[u=x\\]

\\[v=\\left(2 x + 1\\right)^{3}\\]

Their derivatives are found as follows.

The input itself has derivative one:

\\[\\frac{d}{d x} x=1\\]



This power has an inside expression. Set \\(u=2 x + 1\\). The outer power has exponent \\(3\\).

Use the sum rule: differentiate each term separately and keep its sign.

Differentiate this inner expression:

\\[\\frac{d}{d x} 2 x=2\\]



Differentiate this inner expression:

\\[\\frac{d}{d x} 1=0\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(2 x + 1\\right)=2\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d x} \\left(2 x + 1\\right)^{3}=3 \\left(2 x + 1\\right)^{2} \\cdot 2\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d x} \\left(2 x + 1\\right)^{3}=6 \\left(2 x + 1\\right)^{2}\\]

Substitute into \\((uv)\\prime=u\\prime v+uv\\prime\\):

\\[\\frac{d}{d x} x \\left(2 x + 1\\right)^{3}=x 6 \\left(2 x + 1\\right)^{2} + 1 \\left(2 x + 1\\right)^{3}\\]

Simplify the products and collect like terms:

\\[\\frac{d}{d x} x \\left(2 x + 1\\right)^{3}=6 x \\left(2 x + 1\\right)^{2} + \\left(2 x + 1\\right)^{3}\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} 8 x \\left(2 x + 1\\right)^{3}=48 x \\left(2 x + 1\\right)^{2} + 8 \\left(2 x + 1\\right)^{3}\\]



This power has an inside expression. Set \\(u=2 x + 1\\). The outer power has exponent \\(4\\).

Use the sum rule: differentiate each term separately and keep its sign.

Keep the constant multiplier outside the derivative:

\\[\\frac{d}{d x} 2 x=2\\left(\\frac{d}{d x} x\\right)\\]

The input itself has derivative one:

\\[\\frac{d}{d x} x=1\\]

Multiply the result by the constant:

\\[\\frac{d}{d x} 2 x=2\\]



This term is constant with respect to \\(x\\), so its derivative is zero:

\\[\\frac{d}{d x} 1=0\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(2 x + 1\\right)=2\\]

Multiply the outer derivative by the inside derivative:

\\[\\frac{d}{d x} \\left(2 x + 1\\right)^{4}=4 \\left(2 x + 1\\right)^{3} \\cdot 2\\]

Simplify without dropping the inside-derivative factor:

\\[\\frac{d}{d x} \\left(2 x + 1\\right)^{4}=8 \\left(2 x + 1\\right)^{3}\\]

Now add these derivatives:

\\[\\frac{d}{d x} \\left(8 x \\left(2 x + 1\\right)^{3} + \\left(2 x + 1\\right)^{4}\\right)=48 x \\left(2 x + 1\\right)^{2} + 16 \\left(2 x + 1\\right)^{3}\\]

Write the simplified requested derivative:

\\[f''(x)=16 \\left(2 x + 1\\right)^{2} \\left(5 x + 1\\right)\\]

The first derivative used in the second differentiation is \\(\\left(2 x + 1\\right)^{3} \\left(10 x + 1\\right)\\).

**Answer**

\\(16 \\left(2 x + 1\\right)^{2} \\left(5 x + 1\\right)\\)
:::

:::mcq
id: thomas-3-6-65
title: Thomas §3.6 · Exercise 65
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 65 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which value answers the original question?
- [ ] a | \\(- \\frac{5}{2}\\)
- [ ] b | \\(5\\)
- [ ] c | \\(\\frac{5}{4}\\)
- [x] d | \\(\\frac{5}{2}\\)
explanation: For f(u)=u⁵+1 and g(x)=√x, (f∘g)′=5(√x)⁴/(2√x). At x=1 this equals 5/2.
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 65 · PDF p. 164](assets/recommended/math/thomas-3-6-65-context-1.webp)

![Thomas §3.6 · Exercise 65 · PDF p. 164](assets/recommended/math/thomas-3-6-65-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

For \\(f(u)=u^{5}+1\\) and \\(g(x)=\\sqrt{x}, (f\\)∘\\(g)'=5(\\sqrt{x})^{4}/(2\\sqrt{x}\\)).

At \\(x=1\\) this equals \\(5/2\\).

**Answer**

\\(\\frac{5}{2}\\)
:::

:::mcq
id: thomas-3-6-67
title: Thomas §3.6 · Exercise 67
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 67 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which value answers the original question?
- [ ] a | \\(- \\frac{\\pi}{8}\\)
- [x] b | \\(- \\frac{\\pi}{4}\\)
- [ ] c | \\(\\frac{\\pi}{4}\\)
- [ ] d | \\(- \\frac{\\pi}{2}\\)
explanation: For f(u)=cot(πu/10) and g(x)=5√x, f′(u)=−(π/10)csc²(πu/10) and g′(1)=5/2. At u=g(1)=5, csc²(π/2)=1, giving −π/4.
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 67 · PDF p. 164](assets/recommended/math/thomas-3-6-67-context-1.webp)

![Thomas §3.6 · Exercise 67 · PDF p. 164](assets/recommended/math/thomas-3-6-67-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

For \\(f(u)=\\cot (\\pi u/10)\\) and \\(g(x)=5\\sqrt{x}, f'(u)=-(\\pi /10)\\csc ^{2}(\\pi u/10)\\) and \\(g'(1)=5/2\\).

At \\(u=g(1)=5, \\csc ^{2}(\\pi /2)=1\\), giving \\(-\\pi /4\\).

**Answer**

\\(- \\frac{\\pi}{4}\\)
:::

:::mcq
id: thomas-3-6-69
title: Thomas §3.6 · Exercise 69
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 69 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which value answers the original question?
- [ ] a | \\(1\\)
- [ ] b | \\(-1\\)
- [ ] c | \\(2\\)
- [x] d | \\(0\\)
explanation: Here f(u)=2u/(u²+1), so f′(u)=2(1−u²)/(u²+1)². At x=0, u=g(0)=1 and g′(0)=1, hence (f∘g)′(0)=0.
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 69 · PDF p. 164](assets/recommended/math/thomas-3-6-69-context-1.webp)

![Thomas §3.6 · Exercise 69 · PDF p. 164](assets/recommended/math/thomas-3-6-69-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Here \\(f(u)=2u/(u^{2}+1)\\), so:

\\[f'(u)=2(1-u^{2})/(u^{2}+1)^{2}\\]

At \\(x=0, u=g(0)=1\\) and \\(g'(0)=1\\), hence (\\(f\\)∘\\(g)'(0)=0\\).

**Answer**

\\(0\\)
:::

:::mcq
id: thomas-3-6-71
title: Thomas §3.6 · Exercise 71
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 71 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which value answers the original question?
- [ ] a | \\(- \\frac{5}{2}\\)
- [x] b | \\(-5\\)
- [ ] c | \\(5\\)
- [ ] d | \\(-10\\)
explanation: For y=f(g(x)), y′(2)=f′(g(2))g′(2)=f′(3)·5=−1·5=−5.
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 71 · PDF p. 164](assets/recommended/math/thomas-3-6-71-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

For:

\\[y=f(g(x)), y'(2)=f'(g(2))g'(2)=f'(3)\\cdot 5=-1\\cdot 5=-5\\]

**Answer**

\\(-5\\)
:::

:::mcq
id: thomas-3-6-73
title: Thomas §3.6 · Exercise 73
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 73 · PDF p. 164](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the derivative of f(g(x)) at x=2 (part e)?
- [ ] a | −3
- [ ] b | 2/3
- [ ] c | 5
- [x] d | −1
explanation: Use the table exactly at the indicated argument. (a) (2f)′(2)=2/3. (b) (f+g)′(3)=2π+5. (c) (fg)′(3)=−8π+15. (d) (f/g)′(2)=[(1/3)2−8(−3)]/4=37/6. (e) (f∘g)′(2)=f′(g(2))g′(2)=f′(2)(−3)=−1. (f) (√f)′(2)=(1/3)/(2√8)=√2/24. (g) (1/g²)′(3)=−2g′(3)/g³(3)=5/32. (h) \\((\\sqrt{f^2+g^2})\\prime(2)=[8(1/3)+2(-3)]/\\sqrt{8^2+2^2}=-5/(3\\sqrt{17})\\).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 73 · PDF p. 164](assets/recommended/math/thomas-3-6-73-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

Use the table exactly at the indicated argument.

Part (a):

\\[(2f)'(2)=2/3\\]

Part (b):

\\[(f+g)'(3)=2\\pi +5\\]

(c) (fg:

\\[)'(3)=-8\\pi +15\\]

Part (d):

\\[(f/g)'(2)=[(1/3)2-8(-3)]/4=37/6\\]

(e) (\\(f\\)∘:

\\[g)'(2)=f'(g(2))g'(2)=f'(2)(-3)=-1\\]

Part (f):

\\[(\\sqrt{f})'(2)=(1/3)/(2\\sqrt{8})=\\sqrt{2}/24\\]

Part (g):

\\[(1/g^{2})'(3)=-2g'(3)/g^{3}(3)=5/32\\]

Part (h):

\\[(\\sqrt{f^2+g^2})\\prime(2)=[8(1/3)+2(-3)]/\\sqrt{8^2+2^2}=-5/(3\\sqrt{17})\\]

**Answer**

\\(-1\\)
:::

:::mcq
id: thomas-3-6-75
title: Thomas §3.6 · Exercise 75
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 75 · PDF p. 165](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which value answers the original question?
- [ ] a | \\(\\frac{5}{2}\\)
- [x] b | \\(5\\)
- [ ] c | \\(-5\\)
- [ ] d | \\(10\\)
explanation: For s=cos θ, ds/dt=−sin θ·dθ/dt. At θ=3π/2 and dθ/dt=5, this is −(−1)(5)=5.
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 75 · PDF p. 165](assets/recommended/math/thomas-3-6-75-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

For:

\\[s=\\cos  \\theta , ds/dt=-\\sin  \\theta \\cdot d\\theta /dt\\]

At \\(\\theta =3\\pi /2\\) and \\(d\\theta /dt=5\\), this is:

\\[-(-1)(5)=5\\]

**Answer**

\\(5\\)
:::

:::mcq
id: thomas-3-6-77
title: Thomas §3.6 · Exercise 77
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 77 · PDF p. 165](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What do the two chain-rule calculations give for dy/dx?
- [ ] a | 5 in (a), −1 in (b)
- [ ] b | 1/5 in (a), 1/(x−1)² in (b)
- [ ] c | 0 in both (a) and (b)
- [x] d | 1 in both (a) and (b)
explanation: (a) y=u/5+7 and u=5x−35 give dy/dx=(1/5)(5)=1. (b) y=1+1/u, u=1/(x−1), so dy/du=−1/u² and du/dx=−1/(x−1)². Their product is 1 for x≠1, where this composite representation is defined. Substitution makes y=x in both cases on their domains.
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 77 · PDF p. 165](assets/recommended/math/thomas-3-6-77-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

(a) \\(y=u/5+7\\) and \\(u=5x-35\\) give:

\\[dy/dx=(1/5)(5)=1\\]

(b) \\(y=1+1/u, u=1/(x-1)\\), so \\(dy/du=-1/u^{2}\\) and:

\\[du/dx=-1/(x-1)^{2}\\]

Their product is \\(1\\) for \\(x\\ne 1\\), where this composite representation is defined.

Substitution makes \\(y=x\\) in both cases on their domains.

**Answer**

**(a)**

\\(1\\) in both

**(b)**

and (b)
:::

:::mcq
id: thomas-3-6-79
title: Thomas §3.6 · Exercise 79
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 79 · PDF p. 165](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the tangent line at x=0?
- [ ] a | y=1−2x
- [x] b | y=1−4x
- [ ] c | y=1+4x
- [ ] d | y=−4x
explanation: For \\(y=[(x-1)/(x+1)]^2\\), y(0)=1 and \\(y\\prime=4(x-1)/(x+1)^3\\), so y′(0)=−4. The tangent is y−1=−4x.
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 79 · PDF p. 165](assets/recommended/math/thomas-3-6-79-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

For \\(y=[(x-1)/(x+1)]^2\\),\\(y(0)=1\\) and \\(y\\prime=4(x-1)/(x+1)^3\\), so \\(y'(0)=-4\\).

The tangent is \\(y-1=-4x\\).

**Answer**

\\[y=1-4x\\]
:::

:::mcq
id: thomas-3-6-81
title: Thomas §3.6 · Exercise 81
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 81 · PDF p. 165](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which tangent at x=1 and minimum tangent slope on (−2,2) are correct?
- [ ] a | \\(y=2x\\); minimum slope 0
- [ ] b | \\(y=\\pi x+2-\\pi\\); minimum slope \\(\\pi\\)
- [ ] c | \\(y=(\\pi/2)x+2-\\pi/2\\); minimum slope 1
- [x] d | \\(y=\\pi x+2-\\pi\\); minimum slope \\(\\pi/2\\)
explanation: For y=2tan(πx/4), \\(y\\prime=(\\pi/2)\\sec^2(\\pi x/4)\\). (a) At x=1, y=2 and y′=π, giving y=πx+2−π. (b) Since sec²≥1, the smallest slope is π/2, attained at x=0 in (−2,2).
hint: Work through every subpart in the original question.
example:
![Thomas §3.6 · Exercise 81 · PDF p. 165](assets/recommended/math/thomas-3-6-81-question.webp)
solution:
**What you need to know**

Use the **chain rule** when a function sits inside another function. Name the inside expression \\(u=g(x)\\), differentiate the outside while leaving \\(u\\) in place, then multiply by the inside derivative:

\\[\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\]

\\[\\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x).\\]

For multiple layers, work from the outside inward and include one derivative factor for every layer. Products still require \\((uv)'=u'v+uv'\\). For a second derivative, repeat the product and chain rules on the entire first derivative; do not just square it. Roots can be written as fractional powers.

**Step-by-step solution**

For \\(y=2 \\tan (\\pi x/4)\\),:

\\[y\\prime=(\\pi/2)\\sec^2(\\pi x/4)\\]

(a) At \\(x=1, y=2\\) and \\(y'=\\pi\\), giving:

\\[y=\\pi x+2-\\pi\\]

(b) Since \\(\\sec ^{2}\\ge 1\\), the smallest slope is \\(\\pi /2\\), attained at \\(x=0\\) in \\((-2,2)\\).

**Answer**

**(a)**

\\[y=\\pi x+2-\\pi\\]

**(b)**

minimum slope \\(\\pi/2\\)
:::`};export{e as default};