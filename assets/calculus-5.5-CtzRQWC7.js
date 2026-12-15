var e={id:`calculus-5.5`,title:`Thomas Calculus §5.5 Practice`,summary:`Thomas' Calculus §5.5 · original textbook exercises and verified practice.`,subjectId:`mathematics`,reward:0,status:`published`,authoringSource:`:::mcq
id: thomas-5-5-1
title: Thomas §5.5 · Exercise 1
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 1 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(- \\frac{\\left(2 x + 4\\right)^{6}}{6}+C\\)
- [ ] b | \\(\\frac{\\left(2 x + 4\\right)^{6}}{3}+C\\)
- [ ] c | \\(\\frac{\\left(2 x + 4\\right)^{6}}{12}+C\\)
- [x] d | \\(\\frac{\\left(2 x + 4\\right)^{6}}{6}+C\\)
explanation: Use u=2x+4, so du=2 dx. The integral becomes \\(\\int u^5\\,du=u^6/6+C\\).
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 1 · PDF p. 307](assets/recommended/math/thomas-5-5-1-context-1.webp)

![Thomas §5.5 · Exercise 1 · PDF p. 307](assets/recommended/math/thomas-5-5-1-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int 2 \\left(2 x + 4\\right)^{5}\\,dx\\]

Choose this inside expression and differentiate it:

\\[u=2 x + 4\\]



\\[du=2\\,dx\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int u^{5}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=\\frac{u^{6}}{6}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=\\frac{\\left(2 x + 4\\right)^{6}}{6}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dx}\\left(\\frac{\\left(2 x + 4\\right)^{6}}{6}+C\\right)=2 \\left(2 x + 4\\right)^{5}\\]

Use \\(u=2x+4\\), so \\(du=2 dx\\).

The integral becomes:

\\[\\int u^5\\,du=u^6/6+C\\]

**Answer**

\\(\\frac{\\left(2 x + 4\\right)^{6}}{6}+C\\)
:::

:::mcq
id: thomas-5-5-3
title: Thomas §5.5 · Exercise 3
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 3 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(- \\frac{1}{6 \\left(x^{2} + 5\\right)^{3}}+C\\)
- [x] b | \\(- \\frac{1}{3 \\left(x^{2} + 5\\right)^{3}}+C\\)
- [ ] c | \\(\\frac{1}{3 \\left(x^{2} + 5\\right)^{3}}+C\\)
- [ ] d | \\(- \\frac{2}{3 \\left(x^{2} + 5\\right)^{3}}+C\\)
explanation: Use u=x²+5 and du=2x dx. Integrate u^(−4) to obtain −u^(−3)/3+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 3 · PDF p. 307](assets/recommended/math/thomas-5-5-3-context-1.webp)

![Thomas §5.5 · Exercise 3 · PDF p. 307](assets/recommended/math/thomas-5-5-3-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\frac{2 x}{\\left(x^{2} + 5\\right)^{4}}\\,dx\\]

Choose this inside expression and differentiate it:

\\[u=x^{2} + 5\\]



\\[du=2 x\\,dx\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int \\frac{1}{u^{4}}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=- \\frac{1}{3 u^{3}}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=- \\frac{1}{3 \\left(x^{2} + 5\\right)^{3}}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dx}\\left(- \\frac{1}{3 \\left(x^{2} + 5\\right)^{3}}+C\\right)=\\frac{2 x}{\\left(x^{2} + 5\\right)^{4}}\\]

Use \\(u=x^{2}+5\\) and \\(du=2x dx\\).

Integrate \\(u^{-4}\\) to obtain \\(-u^{-3}/3+C\\).

**Answer**

\\(- \\frac{1}{3 \\left(x^{2} + 5\\right)^{3}}+C\\)
:::

:::mcq
id: thomas-5-5-5
title: Thomas §5.5 · Exercise 5
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 5 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(- \\frac{\\left(3 x^{2} + 4 x\\right)^{5}}{10}+C\\)
- [ ] b | \\(\\frac{\\left(3 x^{2} + 4 x\\right)^{5}}{5}+C\\)
- [ ] c | \\(\\frac{\\left(3 x^{2} + 4 x\\right)^{5}}{20}+C\\)
- [x] d | \\(\\frac{\\left(3 x^{2} + 4 x\\right)^{5}}{10}+C\\)
explanation: For u=3x²+4x, du=2(3x+2) dx. The integral is one half of \\(\\int u^4\\,du\\), giving u⁵/10+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 5 · PDF p. 307](assets/recommended/math/thomas-5-5-5-context-1.webp)

![Thomas §5.5 · Exercise 5 · PDF p. 307](assets/recommended/math/thomas-5-5-5-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\left(3 x + 2\\right) \\left(3 x^{2} + 4 x\\right)^{4}\\,dx\\]

Choose this inside expression and differentiate it:

\\[u=3 x^{2} + 4 x\\]



\\[du=6 x + 4\\,dx\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int \\frac{u^{4}}{2}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=\\frac{u^{5}}{10}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=\\frac{\\left(3 x^{2} + 4 x\\right)^{5}}{10}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dx}\\left(\\frac{\\left(3 x^{2} + 4 x\\right)^{5}}{10}+C\\right)=\\left(3 x + 2\\right) \\left(3 x^{2} + 4 x\\right)^{4}\\]

For:

\\[u=3x^{2}+4x, du=2(3x+2) dx\\]

The integral is one half of \\(\\int u^4\\,du\\), giving \\(u^{5}/10+C\\).

**Answer**

\\(\\frac{\\left(3 x^{2} + 4 x\\right)^{5}}{10}+C\\)
:::

:::mcq
id: thomas-5-5-7
title: Thomas §5.5 · Exercise 7
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 7 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(- \\frac{\\cos{\\left(3 x \\right)}}{6}+C\\)
- [x] b | \\(- \\frac{\\cos{\\left(3 x \\right)}}{3}+C\\)
- [ ] c | \\(\\frac{\\cos{\\left(3 x \\right)}}{3}+C\\)
- [ ] d | \\(- \\frac{2 \\cos{\\left(3 x \\right)}}{3}+C\\)
explanation: With u=3x, dx=du/3. Thus the integral is −cos(3x)/3+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 7 · PDF p. 307](assets/recommended/math/thomas-5-5-7-context-1.webp)

![Thomas §5.5 · Exercise 7 · PDF p. 307](assets/recommended/math/thomas-5-5-7-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\sin{\\left(3 x \\right)}\\,dx\\]

Choose this inside expression and differentiate it:

\\[u=3 x\\]



\\[du=3\\,dx\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int \\frac{\\sin{\\left(u \\right)}}{3}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=- \\frac{\\cos{\\left(u \\right)}}{3}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=- \\frac{\\cos{\\left(3 x \\right)}}{3}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dx}\\left(- \\frac{\\cos{\\left(3 x \\right)}}{3}+C\\right)=\\sin{\\left(3 x \\right)}\\]

With:

\\[u=3x, dx=du/3\\]

Thus the integral is \\(-\\cos (3x)/3+C\\).

**Answer**

\\(- \\frac{\\cos{\\left(3 x \\right)}}{3}+C\\)
:::

:::mcq
id: thomas-5-5-9
title: Thomas §5.5 · Exercise 9
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 9 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(- \\frac{\\sec{\\left(2 t \\right)}}{2}+C\\)
- [ ] b | \\(\\sec{\\left(2 t \\right)}+C\\)
- [ ] c | \\(\\frac{\\sec{\\left(2 t \\right)}}{4}+C\\)
- [x] d | \\(\\frac{\\sec{\\left(2 t \\right)}}{2}+C\\)
explanation: Use u=2t and dt=du/2. Since the derivative of sec u is sec u tan u, the result is sec(2t)/2+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 9 · PDF p. 307](assets/recommended/math/thomas-5-5-9-context-1.webp)

![Thomas §5.5 · Exercise 9 · PDF p. 307](assets/recommended/math/thomas-5-5-9-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\tan{\\left(2 t \\right)} \\sec{\\left(2 t \\right)}\\,dt\\]

Choose this inside expression and differentiate it:

\\[u=2 t\\]



\\[du=2\\,dt\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int \\frac{\\tan{\\left(u \\right)} \\sec{\\left(u \\right)}}{2}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=\\frac{1}{2 \\cos{\\left(u \\right)}}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=\\frac{\\sec{\\left(2 t \\right)}}{2}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dt}\\left(\\frac{\\sec{\\left(2 t \\right)}}{2}+C\\right)=\\tan{\\left(2 t \\right)} \\sec{\\left(2 t \\right)}\\]

Use \\(u=2t\\) and \\(dt=du/2\\).

Since the derivative of \\(\\sec  u\\) is \\(\\sec  u \\tan  u\\), the result is \\(\\sec (2t)/2+C\\).

**Answer**

\\(\\frac{\\sec{\\left(2 t \\right)}}{2}+C\\)
:::

:::mcq
id: thomas-5-5-11
title: Thomas §5.5 · Exercise 11
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 11 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(- 3 \\sqrt{1 - r^{3}}+C\\)
- [x] b | \\(- 6 \\sqrt{1 - r^{3}}+C\\)
- [ ] c | \\(6 \\sqrt{1 - r^{3}}+C\\)
- [ ] d | \\(- 12 \\sqrt{1 - r^{3}}+C\\)
explanation: With u=1−r³, du=−3r² dr, so 9r² dr=−3 du. Integrating −3u^(−1/2) gives −6√u+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 11 · PDF p. 307](assets/recommended/math/thomas-5-5-11-context-1.webp)

![Thomas §5.5 · Exercise 11 · PDF p. 307](assets/recommended/math/thomas-5-5-11-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\frac{9 r^{2}}{\\sqrt{1 - r^{3}}}\\,dr\\]

Choose this inside expression and differentiate it:

\\[u=1 - r^{3}\\]



\\[du=- 3 r^{2}\\,dr\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int - \\frac{3}{\\sqrt{u}}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=- 6 \\sqrt{u}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=- 6 \\sqrt{1 - r^{3}}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dr}\\left(- 6 \\sqrt{1 - r^{3}}+C\\right)=\\frac{9 r^{2}}{\\sqrt{1 - r^{3}}}\\]

With \\(u=1-r^{3}, du=-3r^{2} dr\\), so:

\\[9r^{2} dr=-3 du\\]

Integrating \\(-3u^{-1/2}\\) gives \\(-6\\sqrt{u}+C\\).

**Answer**

\\(- 6 \\sqrt{1 - r^{3}}+C\\)
:::

:::mcq
id: thomas-5-5-13
title: Thomas §5.5 · Exercise 13
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 13 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(- \\frac{x^{\\frac{3}{2}}}{3} + \\frac{\\sin{\\left(2 x^{\\frac{3}{2}} - 2 \\right)}}{6} + \\frac{1}{3}+C\\)
- [ ] b | \\(\\frac{2 x^{\\frac{3}{2}}}{3} - \\frac{\\sin{\\left(2 x^{\\frac{3}{2}} - 2 \\right)}}{3} - \\frac{2}{3}+C\\)
- [ ] c | \\(\\frac{x^{\\frac{3}{2}}}{6} - \\frac{\\sin{\\left(2 x^{\\frac{3}{2}} - 2 \\right)}}{12} - \\frac{1}{6}+C\\)
- [x] d | \\(\\frac{x^{\\frac{3}{2}}}{3} - \\frac{\\sin{\\left(2 x^{\\frac{3}{2}} - 2 \\right)}}{6} - \\frac{1}{3}+C\\)
explanation: Use u=x^(3/2)−1 and √x dx=(2/3)du. With sin²u=(1−cos2u)/2, the primitive is u/3−sin(2u)/6+C, then substitute back.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 13 · PDF p. 307](assets/recommended/math/thomas-5-5-13-context-1.webp)

![Thomas §5.5 · Exercise 13 · PDF p. 307](assets/recommended/math/thomas-5-5-13-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\sqrt{x} \\sin^{2}{\\left(x^{\\frac{3}{2}} - 1 \\right)}\\,dx\\]

Choose this inside expression and differentiate it:

\\[u=x^{\\frac{3}{2}} - 1\\]



\\[du=\\frac{3 \\sqrt{x}}{2}\\,dx\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int \\frac{2 \\sin^{2}{\\left(u \\right)}}{3}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=\\frac{u}{3} - \\frac{\\sin{\\left(u \\right)} \\cos{\\left(u \\right)}}{3}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=\\frac{x^{\\frac{3}{2}}}{3} - \\frac{\\sin{\\left(2 x^{\\frac{3}{2}} - 2 \\right)}}{6} - \\frac{1}{3}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dx}\\left(\\frac{x^{\\frac{3}{2}}}{3} - \\frac{\\sin{\\left(2 x^{\\frac{3}{2}} - 2 \\right)}}{6} - \\frac{1}{3}+C\\right)=\\sqrt{x} \\sin^{2}{\\left(x^{\\frac{3}{2}} - 1 \\right)}\\]

Use \\(u=x^{3/2}-1\\) and:

\\[\\sqrt{x} dx=(2/3)du\\]

With \\(\\sin ^{2}u=(1-\\cos  2u)/2\\), the primitive is \\(u/3-\\sin (2u)/6+C\\), then substitute back.

**Answer**

\\(\\frac{x^{\\frac{3}{2}}}{3} - \\frac{\\sin{\\left(2 x^{\\frac{3}{2}} - 2 \\right)}}{6} - \\frac{1}{3}+C\\)
:::

:::mcq
id: thomas-5-5-15
title: Thomas §5.5 · Exercise 15
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 15 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(- \\frac{\\cot^{2}{\\left(2 \\theta \\right)}}{8}+C\\)
- [x] b | \\(- \\frac{\\cot^{2}{\\left(2 \\theta \\right)}}{4}+C\\)
- [ ] c | \\(\\frac{\\cot^{2}{\\left(2 \\theta \\right)}}{4}+C\\)
- [ ] d | \\(- \\frac{\\cot^{2}{\\left(2 \\theta \\right)}}{2}+C\\)
explanation: (a) u=cot(2θ), du=−2csc²(2θ)dθ, giving −u²/4+C. (b) u=csc(2θ), du=−2csc(2θ)cot(2θ)dθ, giving −u²/4+C. Thus −cot²(2θ)/4 and −csc²(2θ)/4 differ only by a constant and both describe the same family.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 15 · PDF p. 307](assets/recommended/math/thomas-5-5-15-context-1.webp)

![Thomas §5.5 · Exercise 15 · PDF p. 307](assets/recommended/math/thomas-5-5-15-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\cot{\\left(2 \\theta \\right)} \\csc^{2}{\\left(2 \\theta \\right)}\\,d\\theta\\]

Choose this inside expression and differentiate it:

\\[u=\\cot{\\left(2 \\theta \\right)}\\]



\\[du=- 2 \\cot^{2}{\\left(2 \\theta \\right)} - 2\\,d\\theta\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int - \\frac{u}{2}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=- \\frac{u^{2}}{4}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=- \\frac{\\cot^{2}{\\left(2 \\theta \\right)}}{4}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{d\\theta}\\left(- \\frac{\\cot^{2}{\\left(2 \\theta \\right)}}{4}+C\\right)=\\cot{\\left(2 \\theta \\right)} \\csc^{2}{\\left(2 \\theta \\right)}\\]

(a) \\(u=\\cot (2\\theta ), du=-2 \\csc ^{2}(2\\theta )d\\theta\\), giving \\(-u^{2}/4+C\\).

(b) \\(u=\\csc (2\\theta ), du=-2 \\csc (2\\theta )\\cot (2\\theta )d\\theta\\), giving \\(-u^{2}/4+C\\).

Thus \\(-\\cot ^{2}(2\\theta )/4\\) and \\(-\\csc ^{2}(2\\theta )/4\\) differ only by a constant and both describe the same family.

**Answer**

\\(- \\frac{\\cot^{2}{\\left(2 \\theta \\right)}}{4}+C\\)
:::

:::mcq
id: thomas-5-5-17
title: Thomas §5.5 · Exercise 17
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 17 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(\\frac{\\left(3 - 2 s\\right)^{\\frac{3}{2}}}{3}+C\\)
- [ ] b | \\(- \\frac{2 \\left(3 - 2 s\\right)^{\\frac{3}{2}}}{3}+C\\)
- [ ] c | \\(- \\frac{\\left(3 - 2 s\\right)^{\\frac{3}{2}}}{6}+C\\)
- [x] d | \\(- \\frac{\\left(3 - 2 s\\right)^{\\frac{3}{2}}}{3}+C\\)
explanation: Let u=3−2s, so ds=−du/2. The primitive is −u^(3/2)/3+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 17 · PDF p. 307](assets/recommended/math/thomas-5-5-17-context-1.webp)

![Thomas §5.5 · Exercise 17 · PDF p. 307](assets/recommended/math/thomas-5-5-17-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\sqrt{3 - 2 s}\\,ds\\]

Choose this inside expression and differentiate it:

\\[u=3 - 2 s\\]



\\[du=-2\\,ds\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int - \\frac{\\sqrt{u}}{2}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=- \\frac{u^{\\frac{3}{2}}}{3}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=- \\frac{\\left(3 - 2 s\\right)^{\\frac{3}{2}}}{3}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{ds}\\left(- \\frac{\\left(3 - 2 s\\right)^{\\frac{3}{2}}}{3}+C\\right)=\\sqrt{3 - 2 s}\\]

Let \\(u=3-2s\\), so \\(ds=-du/2\\).

The primitive is \\(-u^{3/2}/3+C\\).

**Answer**

\\(- \\frac{\\left(3 - 2 s\\right)^{\\frac{3}{2}}}{3}+C\\)
:::

:::mcq
id: thomas-5-5-19
title: Thomas §5.5 · Exercise 19
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 19 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(- \\frac{\\left(1 - \\theta^{2}\\right)^{\\frac{5}{4}}}{5}+C\\)
- [x] b | \\(- \\frac{2 \\left(1 - \\theta^{2}\\right)^{\\frac{5}{4}}}{5}+C\\)
- [ ] c | \\(\\frac{2 \\left(1 - \\theta^{2}\\right)^{\\frac{5}{4}}}{5}+C\\)
- [ ] d | \\(- \\frac{4 \\left(1 - \\theta^{2}\\right)^{\\frac{5}{4}}}{5}+C\\)
explanation: Let u=1−θ², so θ dθ=−du/2. Integrate −u^(1/4)/2 to get −2u^(5/4)/5+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 19 · PDF p. 307](assets/recommended/math/thomas-5-5-19-context-1.webp)

![Thomas §5.5 · Exercise 19 · PDF p. 307](assets/recommended/math/thomas-5-5-19-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\theta \\sqrt[4]{1 - \\theta^{2}}\\,d\\theta\\]

Choose this inside expression and differentiate it:

\\[u=1 - \\theta^{2}\\]



\\[du=- 2 \\theta\\,d\\theta\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int - \\frac{\\sqrt[4]{u}}{2}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=- \\frac{2 u^{\\frac{5}{4}}}{5}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=- \\frac{2 \\left(1 - \\theta^{2}\\right)^{\\frac{5}{4}}}{5}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{d\\theta}\\left(- \\frac{2 \\left(1 - \\theta^{2}\\right)^{\\frac{5}{4}}}{5}+C\\right)=\\theta \\sqrt[4]{1 - \\theta^{2}}\\]

Let \\(u=1-\\theta ^{2}\\), so:

\\[\\theta  d\\theta =-du/2\\]

Integrate \\(-u^{1/4}/2\\) to get \\(-2u^{5/4}/5+C\\).

**Answer**

\\(- \\frac{2 \\left(1 - \\theta^{2}\\right)^{\\frac{5}{4}}}{5}+C\\)
:::

:::mcq
id: thomas-5-5-21
title: Thomas §5.5 · Exercise 21
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 21 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(\\frac{2}{\\sqrt{x} + 1}+C\\)
- [ ] b | \\(- \\frac{4}{\\sqrt{x} + 1}+C\\)
- [ ] c | \\(- \\frac{1}{\\sqrt{x} + 1}+C\\)
- [x] d | \\(- \\frac{2}{\\sqrt{x} + 1}+C\\)
explanation: Use u=1+√x and du=dx/(2√x). The integral becomes 2∫u^(−2)du=−2/u+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 21 · PDF p. 307](assets/recommended/math/thomas-5-5-21-context-1.webp)

![Thomas §5.5 · Exercise 21 · PDF p. 307](assets/recommended/math/thomas-5-5-21-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\frac{1}{\\sqrt{x} \\left(\\sqrt{x} + 1\\right)^{2}}\\,dx\\]

Choose this inside expression and differentiate it:

\\[u=\\sqrt{x} + 1\\]



\\[du=\\frac{1}{2 \\sqrt{x}}\\,dx\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int \\frac{2}{u^{2}}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=- \\frac{2}{u}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=- \\frac{2}{\\sqrt{x} + 1}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dx}\\left(- \\frac{2}{\\sqrt{x} + 1}+C\\right)=\\frac{1}{\\sqrt{x} \\left(\\sqrt{x} + 1\\right)^{2}}\\]

Use \\(u=1+\\sqrt{x}\\) and:

\\[du=dx/(2\\sqrt{x})\\]

The integral becomes:

\\[2\\int u^{-2}du=-2/u+C\\]

**Answer**

\\(- \\frac{2}{\\sqrt{x} + 1}+C\\)
:::

:::mcq
id: thomas-5-5-23
title: Thomas §5.5 · Exercise 23
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 23 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(\\frac{\\tan{\\left(3 x + 2 \\right)}}{6}+C\\)
- [x] b | \\(\\frac{\\tan{\\left(3 x + 2 \\right)}}{3}+C\\)
- [ ] c | \\(- \\frac{\\tan{\\left(3 x + 2 \\right)}}{3}+C\\)
- [ ] d | \\(\\frac{2 \\tan{\\left(3 x + 2 \\right)}}{3}+C\\)
explanation: Use u=3x+2 and dx=du/3. Integrate sec²u to tan u, including the factor1/3.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 23 · PDF p. 307](assets/recommended/math/thomas-5-5-23-context-1.webp)

![Thomas §5.5 · Exercise 23 · PDF p. 307](assets/recommended/math/thomas-5-5-23-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\sec^{2}{\\left(3 x + 2 \\right)}\\,dx\\]

Choose this inside expression and differentiate it:

\\[u=3 x + 2\\]



\\[du=3\\,dx\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int \\frac{\\sec^{2}{\\left(u \\right)}}{3}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=\\frac{\\sin{\\left(u \\right)}}{3 \\cos{\\left(u \\right)}}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=\\frac{\\tan{\\left(3 x + 2 \\right)}}{3}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dx}\\left(\\frac{\\tan{\\left(3 x + 2 \\right)}}{3}+C\\right)=\\sec^{2}{\\left(3 x + 2 \\right)}\\]

Use \\(u=3x+2\\) and \\(dx=du/3\\).

Integrate \\(\\sec ^{2}u\\) to \\(\\tan  u\\), including the factor \\(1/3\\).

**Answer**

\\(\\frac{\\tan{\\left(3 x + 2 \\right)}}{3}+C\\)
:::

:::mcq
id: thomas-5-5-25
title: Thomas §5.5 · Exercise 25
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 25 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(- \\frac{\\sin^{6}{\\left(\\frac{x}{3} \\right)}}{2}+C\\)
- [ ] b | \\(\\sin^{6}{\\left(\\frac{x}{3} \\right)}+C\\)
- [ ] c | \\(\\frac{\\sin^{6}{\\left(\\frac{x}{3} \\right)}}{4}+C\\)
- [x] d | \\(\\frac{\\sin^{6}{\\left(\\frac{x}{3} \\right)}}{2}+C\\)
explanation: Use u=sin(x/3), so du=cos(x/3)dx/3. The integral is3∫u⁵du=u⁶/2+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 25 · PDF p. 307](assets/recommended/math/thomas-5-5-25-context-1.webp)

![Thomas §5.5 · Exercise 25 · PDF p. 307](assets/recommended/math/thomas-5-5-25-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\sin^{5}{\\left(\\frac{x}{3} \\right)} \\cos{\\left(\\frac{x}{3} \\right)}\\,dx\\]

Choose this inside expression and differentiate it:

\\[u=\\sin{\\left(\\frac{x}{3} \\right)}\\]



\\[du=\\frac{\\cos{\\left(\\frac{x}{3} \\right)}}{3}\\,dx\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int 3 u^{5}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=\\frac{u^{6}}{2}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=\\frac{\\sin^{6}{\\left(\\frac{x}{3} \\right)}}{2}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dx}\\left(\\frac{\\sin^{6}{\\left(\\frac{x}{3} \\right)}}{2}+C\\right)=\\sin^{5}{\\left(\\frac{x}{3} \\right)} \\cos{\\left(\\frac{x}{3} \\right)}\\]

Use \\(u=\\sin (x/3)\\), so:

\\[du=\\cos (x/3)dx/3\\]

The integral is:

\\[3\\int u^{5}du=u^{6}/2+C\\]

**Answer**

\\(\\frac{\\sin^{6}{\\left(\\frac{x}{3} \\right)}}{2}+C\\)
:::

:::mcq
id: thomas-5-5-27
title: Thomas §5.5 · Exercise 27
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 27 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(\\frac{\\left(\\frac{r^{3}}{18} - 1\\right)^{6}}{2}+C\\)
- [x] b | \\(\\left(\\frac{r^{3}}{18} - 1\\right)^{6}+C\\)
- [ ] c | \\(- \\left(\\frac{r^{3}}{18} - 1\\right)^{6}+C\\)
- [ ] d | \\(2 \\left(\\frac{r^{3}}{18} - 1\\right)^{6}+C\\)
explanation: With u=r³/18−1, du=r²dr/6. Therefore the integral is6∫u⁵du=u⁶+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 27 · PDF p. 307](assets/recommended/math/thomas-5-5-27-context-1.webp)

![Thomas §5.5 · Exercise 27 · PDF p. 307](assets/recommended/math/thomas-5-5-27-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int r^{2} \\left(\\frac{r^{3}}{18} - 1\\right)^{5}\\,dr\\]

Choose this inside expression and differentiate it:

\\[u=\\frac{r^{3}}{18} - 1\\]



\\[du=\\frac{r^{2}}{6}\\,dr\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int 6 u^{5}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=u^{6}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=\\left(\\frac{r^{3}}{18} - 1\\right)^{6}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dr}\\left(\\left(\\frac{r^{3}}{18} - 1\\right)^{6}+C\\right)=r^{2} \\left(\\frac{r^{3}}{18} - 1\\right)^{5}\\]

With:

\\[u=r^{3}/18-1, du=r^{2}dr/6\\]

Therefore the integral is:

\\[6\\int u^{5}du=u^{6}+C\\]

**Answer**

\\(\\left(\\frac{r^{3}}{18} - 1\\right)^{6}+C\\)
:::

:::mcq
id: thomas-5-5-29
title: Thomas §5.5 · Exercise 29
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 29 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(\\frac{2 \\cos{\\left(x^{\\frac{3}{2}} + 1 \\right)}}{3}+C\\)
- [ ] b | \\(- \\frac{4 \\cos{\\left(x^{\\frac{3}{2}} + 1 \\right)}}{3}+C\\)
- [ ] c | \\(- \\frac{\\cos{\\left(x^{\\frac{3}{2}} + 1 \\right)}}{3}+C\\)
- [x] d | \\(- \\frac{2 \\cos{\\left(x^{\\frac{3}{2}} + 1 \\right)}}{3}+C\\)
explanation: Let u=x^(3/2)+1, so √x dx=(2/3)du. The primitive is−(2/3)cos u+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 29 · PDF p. 307](assets/recommended/math/thomas-5-5-29-context-1.webp)

![Thomas §5.5 · Exercise 29 · PDF p. 307](assets/recommended/math/thomas-5-5-29-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\sqrt{x} \\sin{\\left(x^{\\frac{3}{2}} + 1 \\right)}\\,dx\\]

Choose this inside expression and differentiate it:

\\[u=x^{\\frac{3}{2}} + 1\\]



\\[du=\\frac{3 \\sqrt{x}}{2}\\,dx\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int \\frac{2 \\sin{\\left(u \\right)}}{3}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=- \\frac{2 \\cos{\\left(u \\right)}}{3}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=- \\frac{2 \\cos{\\left(x^{\\frac{3}{2}} + 1 \\right)}}{3}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dx}\\left(- \\frac{2 \\cos{\\left(x^{\\frac{3}{2}} + 1 \\right)}}{3}+C\\right)=\\sqrt{x} \\sin{\\left(x^{\\frac{3}{2}} + 1 \\right)}\\]

Let \\(u=x^{3/2}+1\\), so:

\\[\\sqrt{x} dx=(2/3)du\\]

The primitive is \\(-(2/3)\\cos  u+C\\).

**Answer**

\\(- \\frac{2 \\cos{\\left(x^{\\frac{3}{2}} + 1 \\right)}}{3}+C\\)
:::

:::mcq
id: thomas-5-5-31
title: Thomas §5.5 · Exercise 31
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 31 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(\\frac{\\sec{\\left(2 t + 1 \\right)}}{4}+C\\)
- [x] b | \\(\\frac{\\sec{\\left(2 t + 1 \\right)}}{2}+C\\)
- [ ] c | \\(- \\frac{\\sec{\\left(2 t + 1 \\right)}}{2}+C\\)
- [ ] d | \\(\\sec{\\left(2 t + 1 \\right)}+C\\)
explanation: The integrand is sec(2t+1)tan(2t+1). Its primitive is sec(2t+1)/2+C by the chain rule.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 31 · PDF p. 307](assets/recommended/math/thomas-5-5-31-context-1.webp)

![Thomas §5.5 · Exercise 31 · PDF p. 307](assets/recommended/math/thomas-5-5-31-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\frac{\\sin{\\left(2 t + 1 \\right)}}{\\cos^{2}{\\left(2 t + 1 \\right)}}\\,dt\\]

Choose this inside expression and differentiate it:

\\[u=3 t + 2\\]



\\[du=3\\,dt\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int \\frac{\\sin{\\left(\\frac{2 u}{3} - \\frac{1}{3} \\right)}}{3 \\cos^{2}{\\left(\\frac{2 u}{3} - \\frac{1}{3} \\right)}}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=\\frac{1}{2 \\cos{\\left(\\frac{2 u}{3} - \\frac{1}{3} \\right)}}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=\\frac{\\sec{\\left(2 t + 1 \\right)}}{2}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dt}\\left(\\frac{\\sec{\\left(2 t + 1 \\right)}}{2}+C\\right)=\\frac{\\sin{\\left(2 t + 1 \\right)}}{\\cos^{2}{\\left(2 t + 1 \\right)}}\\]

The integrand is \\(\\sec (2t+1)\\tan (2t+1)\\).

Its primitive is \\(\\sec (2t+1)/2+C\\) by the chain rule.

**Answer**

\\(\\frac{\\sec{\\left(2 t + 1 \\right)}}{2}+C\\)
:::

:::mcq
id: thomas-5-5-33
title: Thomas §5.5 · Exercise 33
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 33 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(- \\sin{\\left(1 - \\frac{1}{t} \\right)}+C\\)
- [ ] b | \\(2 \\sin{\\left(1 - \\frac{1}{t} \\right)}+C\\)
- [ ] c | \\(\\frac{\\sin{\\left(1 - \\frac{1}{t} \\right)}}{2}+C\\)
- [x] d | \\(\\sin{\\left(1 - \\frac{1}{t} \\right)}+C\\)
explanation: Let u=1/t−1. Then du=−dt/t², so the integral is−sin u+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 33 · PDF p. 307](assets/recommended/math/thomas-5-5-33-context-1.webp)

![Thomas §5.5 · Exercise 33 · PDF p. 307](assets/recommended/math/thomas-5-5-33-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\frac{\\cos{\\left(1 - \\frac{1}{t} \\right)}}{t^{2}}\\,dt\\]

Choose this inside expression and differentiate it:

\\[u=-1 + \\frac{1}{t}\\]



\\[du=- \\frac{1}{t^{2}}\\,dt\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int - \\cos{\\left(u \\right)}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=- \\sin{\\left(u \\right)}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=\\sin{\\left(1 - \\frac{1}{t} \\right)}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dt}\\left(\\sin{\\left(1 - \\frac{1}{t} \\right)}+C\\right)=\\frac{\\cos{\\left(1 - \\frac{1}{t} \\right)}}{t^{2}}\\]

Let \\(u=1/t-1\\).

Then \\(du=-dt/t^{2}\\), so the integral is \\(-\\sin  u+C\\).

**Answer**

\\(\\sin{\\left(1 - \\frac{1}{t} \\right)}+C\\)
:::

:::mcq
id: thomas-5-5-35
title: Thomas §5.5 · Exercise 35
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 35 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(- \\frac{\\sin^{2}{\\left(\\frac{1}{\\theta} \\right)}}{4}+C\\)
- [x] b | \\(- \\frac{\\sin^{2}{\\left(\\frac{1}{\\theta} \\right)}}{2}+C\\)
- [ ] c | \\(\\frac{\\sin^{2}{\\left(\\frac{1}{\\theta} \\right)}}{2}+C\\)
- [ ] d | \\(- \\sin^{2}{\\left(\\frac{1}{\\theta} \\right)}+C\\)
explanation: Let u=sin(1/θ). Then du=−cos(1/θ)dθ/θ². The integral becomes−∫u du=−u²/2+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 35 · PDF p. 307](assets/recommended/math/thomas-5-5-35-context-1.webp)

![Thomas §5.5 · Exercise 35 · PDF p. 307](assets/recommended/math/thomas-5-5-35-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\frac{\\sin{\\left(\\frac{1}{\\theta} \\right)} \\cos{\\left(\\frac{1}{\\theta} \\right)}}{\\theta^{2}}\\,d\\theta\\]

Choose this inside expression and differentiate it:

\\[u=\\sin{\\left(\\frac{1}{\\theta} \\right)}\\]



\\[du=- \\frac{\\cos{\\left(\\frac{1}{\\theta} \\right)}}{\\theta^{2}}\\,d\\theta\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int - u\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=- \\frac{u^{2}}{2}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=- \\frac{\\sin^{2}{\\left(\\frac{1}{\\theta} \\right)}}{2}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{d\\theta}\\left(- \\frac{\\sin^{2}{\\left(\\frac{1}{\\theta} \\right)}}{2}+C\\right)=\\frac{\\sin{\\left(\\frac{1}{\\theta} \\right)} \\cos{\\left(\\frac{1}{\\theta} \\right)}}{\\theta^{2}}\\]

Let:

\\[u=\\sin (1/\\theta )\\]

Then:

\\[du=-\\cos (1/\\theta )d\\theta /\\theta ^{2}\\]

The integral becomes:

\\[-\\int u du=-u^{2}/2+C\\]

**Answer**

\\(- \\frac{\\sin^{2}{\\left(\\frac{1}{\\theta} \\right)}}{2}+C\\)
:::

:::mcq
id: thomas-5-5-39
title: Thomas §5.5 · Exercise 39
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 39 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(\\frac{\\left(2 - \\frac{1}{x}\\right)^{\\frac{3}{2}}}{3}+C\\)
- [x] b | \\(\\frac{2 \\left(2 - \\frac{1}{x}\\right)^{\\frac{3}{2}}}{3}+C\\)
- [ ] c | \\(- \\frac{2 \\left(2 - \\frac{1}{x}\\right)^{\\frac{3}{2}}}{3}+C\\)
- [ ] d | \\(\\frac{4 \\left(2 - \\frac{1}{x}\\right)^{\\frac{3}{2}}}{3}+C\\)
explanation: Use u=2−1/x and du=dx/x². Integrating √u gives(2/3)u^(3/2)+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 39 · PDF p. 307](assets/recommended/math/thomas-5-5-39-context-1.webp)

![Thomas §5.5 · Exercise 39 · PDF p. 307](assets/recommended/math/thomas-5-5-39-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\frac{\\sqrt{2 - \\frac{1}{x}}}{x^{2}}\\,dx\\]

Choose this inside expression and differentiate it:

\\[u=2 - \\frac{1}{x}\\]



\\[du=\\frac{1}{x^{2}}\\,dx\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int \\sqrt{u}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=\\frac{2 u^{\\frac{3}{2}}}{3}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=\\frac{2 \\left(2 - \\frac{1}{x}\\right)^{\\frac{3}{2}}}{3}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dx}\\left(\\frac{2 \\left(2 - \\frac{1}{x}\\right)^{\\frac{3}{2}}}{3}+C\\right)=\\frac{\\sqrt{2 - \\frac{1}{x}}}{x^{2}}\\]

Use \\(u=2-1/x\\) and:

\\[du=dx/x^{2}\\]

Integrating \\(\\sqrt{u}\\) gives \\((2/3)u^{3/2}+C\\).

**Answer**

\\(\\frac{2 \\left(2 - \\frac{1}{x}\\right)^{\\frac{3}{2}}}{3}+C\\)
:::

:::mcq
id: thomas-5-5-41
title: Thomas §5.5 · Exercise 41
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 41 · PDF p. 307](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(- \\frac{2 \\left(1 - \\frac{3}{x^{3}}\\right)^{\\frac{3}{2}}}{27}+C\\)
- [ ] b | \\(\\frac{4 \\left(1 - \\frac{3}{x^{3}}\\right)^{\\frac{3}{2}}}{27}+C\\)
- [ ] c | \\(\\frac{\\left(1 - \\frac{3}{x^{3}}\\right)^{\\frac{3}{2}}}{27}+C\\)
- [x] d | \\(\\frac{2 \\left(1 - \\frac{3}{x^{3}}\\right)^{\\frac{3}{2}}}{27}+C\\)
explanation: Rewrite the integrand as √(1−3/x³)/x⁴; √(x⁸)=x⁴. Now u=1−3/x³ has du=9dx/x⁴. The integral is(1/9)∫√u du=(2/27)u^(3/2)+C. This holds on each real interval of the original domain.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 41 · PDF p. 307](assets/recommended/math/thomas-5-5-41-context-1.webp)

![Thomas §5.5 · Exercise 41 · PDF p. 307](assets/recommended/math/thomas-5-5-41-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\frac{\\sqrt{1 - \\frac{3}{x^{3}}}}{x^{4}}\\,dx\\]

Choose this inside expression and differentiate it:

\\[u=1 - \\frac{3}{x^{3}}\\]



\\[du=\\frac{9}{x^{4}}\\,dx\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int \\frac{\\sqrt{u}}{9}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=\\frac{2 u^{\\frac{3}{2}}}{27}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=\\frac{2 \\left(1 - \\frac{3}{x^{3}}\\right)^{\\frac{3}{2}}}{27}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dx}\\left(\\frac{2 \\left(1 - \\frac{3}{x^{3}}\\right)^{\\frac{3}{2}}}{27}+C\\right)=\\frac{\\sqrt{1 - \\frac{3}{x^{3}}}}{x^{4}}\\]

Rewrite the integrand as \\(\\sqrt{1-3/x^{3}}/x^{4}\\).

\\[\\sqrt{x^{8}}=x^{4}\\]

Now \\(u=1-3/x^{3}\\) has:

\\[du=9dx/x^{4}\\]

The integral is:

\\[(1/9)\\int \\sqrt{u} du=(2/27)u^{3/2}+C\\]

This holds on each real interval of the original domain.

**Answer**

\\(\\frac{2 \\left(1 - \\frac{3}{x^{3}}\\right)^{\\frac{3}{2}}}{27}+C\\)
:::

:::mcq
id: thomas-5-5-43
title: Thomas §5.5 · Exercise 43
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 43 · PDF p. 308](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(\\frac{\\left(x - 1\\right)^{12}}{24} + \\frac{\\left(x - 1\\right)^{11}}{22}+C\\)
- [x] b | \\(\\frac{\\left(x - 1\\right)^{12}}{12} + \\frac{\\left(x - 1\\right)^{11}}{11}+C\\)
- [ ] c | \\(- \\frac{\\left(x - 1\\right)^{12}}{12} - \\frac{\\left(x - 1\\right)^{11}}{11}+C\\)
- [ ] d | \\(\\frac{\\left(x - 1\\right)^{12}}{6} + \\frac{2 \\left(x - 1\\right)^{11}}{11}+C\\)
explanation: Let u=x−1, so x=u+1. Expand only the extra factor: ∫(u+1)u¹⁰du=u¹²/12+u¹¹/11+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 43 · PDF p. 307](assets/recommended/math/thomas-5-5-43-context-1.webp)

![Thomas §5.5 · Exercise 43 · PDF p. 308](assets/recommended/math/thomas-5-5-43-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int x \\left(x - 1\\right)^{10}\\,dx\\]

Choose this inside expression and differentiate it:

\\[u=x - 1\\]



\\[du=1\\,dx\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int u^{10} \\left(u + 1\\right)\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=\\frac{u^{12}}{12} + \\frac{u^{11}}{11}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=\\frac{\\left(x - 1\\right)^{12}}{12} + \\frac{\\left(x - 1\\right)^{11}}{11}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dx}\\left(\\frac{\\left(x - 1\\right)^{12}}{12} + \\frac{\\left(x - 1\\right)^{11}}{11}+C\\right)=x \\left(x - 1\\right)^{10}\\]

Let \\(u=x-1\\), so \\(x=u+1\\).

Expand only the extra factor:

\\[\\int (u+1)u^{10}du=u^{12}/12+u^{11}/11+C\\]

**Answer**

\\(\\frac{\\left(x - 1\\right)^{12}}{12} + \\frac{\\left(x - 1\\right)^{11}}{11}+C\\)
:::

:::mcq
id: thomas-5-5-45
title: Thomas §5.5 · Exercise 45
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 45 · PDF p. 308](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(\\frac{\\left(1 - x\\right)^{8}}{8} - \\frac{4 \\left(1 - x\\right)^{7}}{7} + \\frac{2 \\left(1 - x\\right)^{6}}{3}+C\\)
- [ ] b | \\(- \\frac{\\left(1 - x\\right)^{8}}{4} + \\frac{8 \\left(1 - x\\right)^{7}}{7} - \\frac{4 \\left(1 - x\\right)^{6}}{3}+C\\)
- [ ] c | \\(- \\frac{\\left(1 - x\\right)^{8}}{16} + \\frac{2 \\left(1 - x\\right)^{7}}{7} - \\frac{\\left(1 - x\\right)^{6}}{3}+C\\)
- [x] d | \\(- \\frac{\\left(1 - x\\right)^{8}}{8} + \\frac{4 \\left(1 - x\\right)^{7}}{7} - \\frac{2 \\left(1 - x\\right)^{6}}{3}+C\\)
explanation: Let u=1−x. Then x+1=2−u and dx=−du. Expand −(2−u)²u⁵=−4u⁵+4u⁶−u⁷, integrate each term, and substitute u=1−x.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 45 · PDF p. 307](assets/recommended/math/thomas-5-5-45-context-1.webp)

![Thomas §5.5 · Exercise 45 · PDF p. 308](assets/recommended/math/thomas-5-5-45-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\left(1 - x\\right)^{5} \\left(x + 1\\right)^{2}\\,dx\\]

Choose this inside expression and differentiate it:

\\[u=1 - x\\]



\\[du=-1\\,dx\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int - u^{5} \\left(2 - u\\right)^{2}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=- \\frac{u^{8}}{8} + \\frac{4 u^{7}}{7} - \\frac{2 u^{6}}{3}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=- \\frac{\\left(1 - x\\right)^{8}}{8} + \\frac{4 \\left(1 - x\\right)^{7}}{7} - \\frac{2 \\left(1 - x\\right)^{6}}{3}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dx}\\left(- \\frac{\\left(1 - x\\right)^{8}}{8} + \\frac{4 \\left(1 - x\\right)^{7}}{7} - \\frac{2 \\left(1 - x\\right)^{6}}{3}+C\\right)=\\left(1 - x\\right)^{5} \\left(x + 1\\right)^{2}\\]

Let \\(u=1-x\\).

Then \\(x+1=2-u\\) and \\(dx=-du\\).

Expand \\(-(2-u)^{2}u^{5}=-4u^{5}+4u^{6}-u^{7}\\), integrate each term, and substitute \\(u=1-x\\).

**Answer**

\\(- \\frac{\\left(1 - x\\right)^{8}}{8} + \\frac{4 \\left(1 - x\\right)^{7}}{7} - \\frac{2 \\left(1 - x\\right)^{6}}{3}+C\\)
:::

:::mcq
id: thomas-5-5-47
title: Thomas §5.5 · Exercise 47
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 47 · PDF p. 308](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(\\frac{\\left(x^{2} + 1\\right)^{\\frac{5}{2}}}{10} - \\frac{\\left(x^{2} + 1\\right)^{\\frac{3}{2}}}{6}+C\\)
- [x] b | \\(\\frac{\\left(x^{2} + 1\\right)^{\\frac{5}{2}}}{5} - \\frac{\\left(x^{2} + 1\\right)^{\\frac{3}{2}}}{3}+C\\)
- [ ] c | \\(- \\frac{\\left(x^{2} + 1\\right)^{\\frac{5}{2}}}{5} + \\frac{\\left(x^{2} + 1\\right)^{\\frac{3}{2}}}{3}+C\\)
- [ ] d | \\(\\frac{2 \\left(x^{2} + 1\\right)^{\\frac{5}{2}}}{5} - \\frac{2 \\left(x^{2} + 1\\right)^{\\frac{3}{2}}}{3}+C\\)
explanation: Let u=x²+1. Since x³dx=(u−1)du/2, integrate(1/2)(u^(3/2)−u^(1/2)) to obtain u^(5/2)/5−u^(3/2)/3+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 47 · PDF p. 307](assets/recommended/math/thomas-5-5-47-context-1.webp)

![Thomas §5.5 · Exercise 47 · PDF p. 308](assets/recommended/math/thomas-5-5-47-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int x^{3} \\sqrt{x^{2} + 1}\\,dx\\]

Choose this inside expression and differentiate it:

\\[u=x^{2} + 1\\]



\\[du=2 x\\,dx\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int \\frac{\\sqrt{u} \\left(u - 1\\right)}{2}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=\\frac{\\sqrt{u} \\left(u - 1\\right)^{2}}{5} + \\frac{\\sqrt{u} \\left(u - 1\\right)}{15} - \\frac{2 \\sqrt{u}}{15}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=\\frac{\\left(x^{2} + 1\\right)^{\\frac{5}{2}}}{5} - \\frac{\\left(x^{2} + 1\\right)^{\\frac{3}{2}}}{3}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dx}\\left(\\frac{\\left(x^{2} + 1\\right)^{\\frac{5}{2}}}{5} - \\frac{\\left(x^{2} + 1\\right)^{\\frac{3}{2}}}{3}+C\\right)=x^{3} \\sqrt{x^{2} + 1}\\]

Let \\(u=x^{2}+1\\).

Since \\(x^{3}dx=(u-1)du/2\\), integrate \\((1/2)(u^{3/2}-u^{1/2})\\) to obtain \\(u^{5/2}/5-u^{3/2}/3+C\\).

**Answer**

\\(\\frac{\\left(x^{2} + 1\\right)^{\\frac{5}{2}}}{5} - \\frac{\\left(x^{2} + 1\\right)^{\\frac{3}{2}}}{3}+C\\)
:::

:::mcq
id: thomas-5-5-49
title: Thomas §5.5 · Exercise 49
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 49 · PDF p. 308](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(\\frac{1}{4 \\left(x^{2} - 4\\right)^{2}}+C\\)
- [ ] b | \\(- \\frac{1}{2 \\left(x^{2} - 4\\right)^{2}}+C\\)
- [ ] c | \\(- \\frac{1}{8 \\left(x^{2} - 4\\right)^{2}}+C\\)
- [x] d | \\(- \\frac{1}{4 \\left(x^{2} - 4\\right)^{2}}+C\\)
explanation: Let u=x²−4 and du=2x dx. Then the integral is(1/2)∫u^(−3)du=−1/(4u²)+C, on intervals avoidingx=±2.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 49 · PDF p. 307](assets/recommended/math/thomas-5-5-49-context-1.webp)

![Thomas §5.5 · Exercise 49 · PDF p. 308](assets/recommended/math/thomas-5-5-49-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\frac{x}{\\left(x^{2} - 4\\right)^{3}}\\,dx\\]

Choose this inside expression and differentiate it:

\\[u=x^{2} - 4\\]



\\[du=2 x\\,dx\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int \\frac{1}{2 u^{3}}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=- \\frac{1}{4 u^{2}}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=- \\frac{1}{4 \\left(x^{2} - 4\\right)^{2}}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dx}\\left(- \\frac{1}{4 \\left(x^{2} - 4\\right)^{2}}+C\\right)=\\frac{x}{\\left(x^{2} - 4\\right)^{3}}\\]

Let \\(u=x^{2}-4\\) and \\(du=2x dx\\).

Then the integral is \\((1/2)\\int u^{-3}du=-1/(4u^{2})+C\\), on intervals avoiding \\(x=\\pm 2\\).

**Answer**

\\(- \\frac{1}{4 \\left(x^{2} - 4\\right)^{2}}+C\\)
:::

:::mcq
id: thomas-5-5-51
title: Thomas §5.5 · Exercise 51
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 51 · PDF p. 308](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(- \\frac{3}{\\tan^{3}{\\left(x \\right)} + 2}+C\\)
- [x] b | \\(- \\frac{6}{\\tan^{3}{\\left(x \\right)} + 2}+C\\)
- [ ] c | \\(\\frac{6}{\\tan^{3}{\\left(x \\right)} + 2}+C\\)
- [ ] d | \\(- \\frac{12}{\\tan^{3}{\\left(x \\right)} + 2}+C\\)
explanation: (a) u=tan x gives18∫u²/(2+u³)²du; v=u³ then gives6∫(2+v)^(−2)dv; w=2+v gives−6/w+C. (b) u=tan³x directly gives6∫(2+u)^(−2)du, then v=2+u. (c) u=2+tan³x directly gives6∫u^(−2)du. All three methods give−6/(2+tan³x)+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 51 · PDF p. 308](assets/recommended/math/thomas-5-5-51-context-1.webp)

![Thomas §5.5 · Exercise 51 · PDF p. 308](assets/recommended/math/thomas-5-5-51-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\frac{18 \\tan^{2}{\\left(x \\right)} \\sec^{2}{\\left(x \\right)}}{\\left(\\tan^{3}{\\left(x \\right)} + 2\\right)^{2}}\\,dx\\]

Choose this inside expression and differentiate it:

\\[u=\\tan^{3}{\\left(x \\right)} + 2\\]



\\[du=\\left(3 \\tan^{2}{\\left(x \\right)} + 3\\right) \\tan^{2}{\\left(x \\right)}\\,dx\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int \\frac{6}{u^{2}}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=- \\frac{6}{u}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=- \\frac{6}{\\tan^{3}{\\left(x \\right)} + 2}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dx}\\left(- \\frac{6}{\\tan^{3}{\\left(x \\right)} + 2}+C\\right)=\\frac{18 \\tan^{2}{\\left(x \\right)} \\sec^{2}{\\left(x \\right)}}{\\left(\\tan^{3}{\\left(x \\right)} + 2\\right)^{2}}\\]

(a) \\(u=\\tan  x\\) gives \\(18\\int u^{2}/(2+u^{3})^{2}du\\).

\\(v=u^{3}\\) then gives \\(6\\int (2+v)^{-2}\\) dv.

\\(w=2+v\\) gives \\(-6/w+C\\).

(b) \\(u=\\tan ^{3}x\\) directly gives \\(6\\int (2+u)^{-2}du\\), then \\(v=2+u\\).

(c) \\(u=2+\\tan ^{3}x\\) directly gives \\(6\\int u^{-2}du\\).

All three methods give \\(-6/(2+\\tan ^{3}x)+C\\).

**Answer**

\\(- \\frac{6}{\\tan^{3}{\\left(x \\right)} + 2}+C\\)
:::

:::mcq
id: thomas-5-5-53
title: Thomas §5.5 · Exercise 53
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 53 · PDF p. 308](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which antiderivative answers the original exercise?
- [ ] a | \\(- \\frac{\\sin{\\left(\\sqrt{3 \\left(2 r - 1\\right)^{2} + 6} \\right)}}{6}+C\\)
- [ ] b | \\(\\frac{\\sin{\\left(\\sqrt{3 \\left(2 r - 1\\right)^{2} + 6} \\right)}}{3}+C\\)
- [ ] c | \\(\\frac{\\sin{\\left(\\sqrt{3 \\left(2 r - 1\\right)^{2} + 6} \\right)}}{12}+C\\)
- [x] d | \\(\\frac{\\sin{\\left(\\sqrt{3 \\left(2 r - 1\\right)^{2} + 6} \\right)}}{6}+C\\)
explanation: Use u=√(3(2r−1)²+6). Its differential is6(2r−1)dr/u, so the original integral is(1/6)∫cos u du=sin u/6+C.
hint: Work through every subpart in the original question.
example:
![Thomas §5.5 · Exercise 53 · PDF p. 308](assets/recommended/math/thomas-5-5-53-context-1.webp)

![Thomas §5.5 · Exercise 53 · PDF p. 308](assets/recommended/math/thomas-5-5-53-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Write the original integral, including its differential:

\\[I=\\int \\frac{\\left(2 r - 1\\right) \\cos{\\left(\\sqrt{3 \\left(2 r - 1\\right)^{2} + 6} \\right)}}{\\sqrt{3 \\left(2 r - 1\\right)^{2} + 6}}\\,dr\\]

Choose this inside expression and differentiate it:

\\[u=\\sqrt{3 \\left(2 r - 1\\right)^{2} + 6}\\]



\\[du=\\frac{12 r - 6}{\\sqrt{3 \\left(2 r - 1\\right)^{2} + 6}}\\,dr\\]

Replace both the inside expression and the complete differential factor. After cancelling common factors, the integral contains only the new variable:

\\[I=\\int \\frac{\\cos{\\left(u \\right)}}{6}\\,du\\]

Integrate in the new variable. For each power, increase the exponent by one and divide by that new exponent; keep all constant multipliers:

\\[I=\\frac{\\sin{\\left(u \\right)}}{6}+C\\]

Substitute the original inside expression back for the new variable.

\\[I=\\frac{\\sin{\\left(\\sqrt{3 \\left(2 r - 1\\right)^{2} + 6} \\right)}}{6}+C\\]

Check by differentiating the answer, using the chain rule. It returns the original integrand:

\\[\\frac{d}{dr}\\left(\\frac{\\sin{\\left(\\sqrt{3 \\left(2 r - 1\\right)^{2} + 6} \\right)}}{6}+C\\right)=\\frac{\\left(2 r - 1\\right) \\cos{\\left(\\sqrt{3 \\left(2 r - 1\\right)^{2} + 6} \\right)}}{\\sqrt{3 \\left(2 r - 1\\right)^{2} + 6}}\\]

Use:

\\[u=\\sqrt{3(2r-1)^{2}+6}\\]

Its differential is \\(6(2r-1)dr/u\\), so the original integral is:

\\[(1/6)\\int \\cos  u du=\\sin  u/6+C\\]

**Answer**

\\(\\frac{\\sin{\\left(\\sqrt{3 \\left(2 r - 1\\right)^{2} + 6} \\right)}}{6}+C\\)
:::`};export{e as default};