var e={id:`calculus-5.6`,title:`Thomas Calculus §5.6 Practice`,summary:`Thomas' Calculus §5.6 · original textbook exercises and verified practice.`,subjectId:`mathematics`,reward:0,status:`published`,authoringSource:`:::mcq
id: thomas-5-6-1
title: Thomas §5.6 · Exercise 1
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 1 · PDF p. 314](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which answer matches the complete original exercise?
- [ ] a | (a) \\(\\frac{28}{3}\\); (b) \\(\\frac{4}{3}\\)
- [ ] b | (a) \\(\\frac{7}{3}\\); (b) \\(\\frac{1}{3}\\)
- [ ] c | (a) \\(- \\frac{14}{3}\\); (b) \\(- \\frac{2}{3}\\)
- [x] d | (a) \\(\\frac{14}{3}\\); (b) \\(\\frac{2}{3}\\)
explanation: Let u=y+1. The antiderivative is(2/3)(y+1)^(3/2). (a) The new limits are1 and4, giving(2/3)(8−1)=14/3. (b) They are0 and1, giving2/3.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 1 · PDF p. 314](assets/recommended/math/thomas-5-6-1-context-1.webp)

![Thomas §5.6 · Exercise 1 · PDF p. 314](assets/recommended/math/thomas-5-6-1-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Let \\(u=y+1\\).

The antiderivative is \\((2/3)(y+1)^{3/2}\\).

(a) The new limits are \\(1\\) and \\(4\\), giving:

\\[(2/3)(8-1)=14/3\\]

(b) They are \\(0\\) and \\(1\\), giving \\(2/3\\).

**Answer**

**(a)**

\\(\\frac{14}{3}\\)

**(b)**

\\(\\frac{2}{3}\\)
:::

:::mcq
id: thomas-5-6-3
title: Thomas §5.6 · Exercise 3
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 3 · PDF p. 314](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which answer matches the complete original exercise?
- [ ] a | (a) \\(- \\frac{1}{2}\\); (b) \\(\\frac{1}{2}\\)
- [x] b | (a) \\(\\frac{1}{2}\\); (b) \\(- \\frac{1}{2}\\)
- [ ] c | (a) \\(1\\); (b) \\(-1\\)
- [ ] d | (a) \\(\\frac{1}{4}\\); (b) \\(- \\frac{1}{4}\\)
explanation: Use u=tanx, du=sec²x dx. (a) u runs0→1: ∫u du=1/2. (b) u runs−1→0: ∫u du=−1/2.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 3 · PDF p. 314](assets/recommended/math/thomas-5-6-3-context-1.webp)

![Thomas §5.6 · Exercise 3 · PDF p. 314](assets/recommended/math/thomas-5-6-3-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Use:

\\[u=\\tan  x, du=\\sec ^{2}x dx\\]

(a) \\(u\\) runs \\(0\\to 1\\):

\\[\\int u du=1/2\\]

(b) \\(u\\) runs \\(-1\\to 0\\):

\\[\\int u du=-1/2\\]

**Answer**

**(a)**

\\(\\frac{1}{2}\\)

**(b)**

\\(- \\frac{1}{2}\\)
:::

:::mcq
id: thomas-5-6-5
title: Thomas §5.6 · Exercise 5
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 5 · PDF p. 314](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which answer matches the complete original exercise?
- [ ] a | (a) \\(\\frac{15}{8}\\); (b) \\(0\\)
- [ ] b | (a) \\(\\frac{15}{32}\\); (b) \\(0\\)
- [ ] c | (a) \\(- \\frac{15}{16}\\); (b) \\(0\\)
- [x] d | (a) \\(\\frac{15}{16}\\); (b) \\(0\\)
explanation: Use u=1+t⁴, du=4t³dt; the primitive is(1+t⁴)⁴/16. (a) Evaluate between0 and1 to get(16−1)/16=15/16. (b) The original integrand is odd on[−1,1], so the integral is0.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 5 · PDF p. 314](assets/recommended/math/thomas-5-6-5-context-1.webp)

![Thomas §5.6 · Exercise 5 · PDF p. 314](assets/recommended/math/thomas-5-6-5-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Use:

\\[u=1+t^{4}, du=4t^{3}dt\\]

the primitive is \\((1+t^{4})^{4}/16\\).

(a) Evaluate between \\(0\\) and \\(1\\) to get:

\\[(16-1)/16=15/16\\]

(b) The original integrand is odd on \\([-1,1]\\), so the integral is \\(0\\).

**Answer**

**(a)**

\\(\\frac{15}{16}\\)

**(b)**

\\(0\\)
:::

:::mcq
id: thomas-5-6-7
title: Thomas §5.6 · Exercise 7
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 7 · PDF p. 314](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which answer matches the complete original exercise?
- [ ] a | (a) \\(0\\); (b) \\(- \\frac{1}{8}\\)
- [x] b | (a) \\(0\\); (b) \\(\\frac{1}{8}\\)
- [ ] c | (a) \\(0\\); (b) \\(\\frac{1}{4}\\)
- [ ] d | (a) \\(0\\); (b) \\(\\frac{1}{16}\\)
explanation: Use u=4+r², so5r dr=(5/2)du. A primitive is−5/[2(4+r²)]. (a) Odd symmetry gives0. (b) The endpoint difference is−1/2+5/8=1/8.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 7 · PDF p. 314](assets/recommended/math/thomas-5-6-7-context-1.webp)

![Thomas §5.6 · Exercise 7 · PDF p. 314](assets/recommended/math/thomas-5-6-7-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Use \\(u=4+r^{2}\\), so:

\\[5r dr=(5/2)du\\]

A primitive is \\(-5/[2(4+r^{2})]\\).

(a) Odd symmetry gives \\(0\\).

(b) The endpoint difference is:

\\[-1/2+5/8=1/8\\]

**Answer**

**(a)**

\\(0\\)

**(b)**

\\(\\frac{1}{8}\\)
:::

:::mcq
id: thomas-5-6-9
title: Thomas §5.6 · Exercise 9
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 9 · PDF p. 314](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which answer matches the complete original exercise?
- [ ] a | (a) \\(8\\); (b) \\(0\\)
- [ ] b | (a) \\(2\\); (b) \\(0\\)
- [ ] c | (a) \\(-4\\); (b) \\(0\\)
- [x] d | (a) \\(4\\); (b) \\(0\\)
explanation: Let u=x²+1; the primitive is4√(x²+1). (a) The endpoint values are8 and4, giving4. (b) Odd symmetry gives0 on[−√3,√3].
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 9 · PDF p. 314](assets/recommended/math/thomas-5-6-9-context-1.webp)

![Thomas §5.6 · Exercise 9 · PDF p. 314](assets/recommended/math/thomas-5-6-9-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Let \\(u=x^{2}+1\\).

the primitive is \\(4\\sqrt{x^{2}+1}\\).

(a) The endpoint values are \\(8\\) and \\(4\\), giving \\(4\\).

(b) Odd symmetry gives \\(0\\) on \\([-\\sqrt{3},\\sqrt{3}]\\).

**Answer**

**(a)**

\\(4\\)

**(b)**

\\(0\\)
:::

:::mcq
id: thomas-5-6-11
title: Thomas §5.6 · Exercise 11
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 11 · PDF p. 314](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which answer matches the complete original exercise?
- [ ] a | (a) \\(- \\frac{1}{6}\\); (b) \\(- \\frac{1}{2}\\)
- [x] b | (a) \\(\\frac{1}{6}\\); (b) \\(\\frac{1}{2}\\)
- [ ] c | (a) \\(\\frac{1}{3}\\); (b) \\(1\\)
- [ ] d | (a) \\(\\frac{1}{12}\\); (b) \\(\\frac{1}{4}\\)
explanation: Let u=1−cos3t, du=3sin3t dt. The primitive is u²/6. (a) u runs0→1, giving1/6. (b) u runs1→2, giving(4−1)/6=1/2.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 11 · PDF p. 314](assets/recommended/math/thomas-5-6-11-context-1.webp)

![Thomas §5.6 · Exercise 11 · PDF p. 314](assets/recommended/math/thomas-5-6-11-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Let:

\\[u=1-\\cos  3t, du=3 \\sin  3t dt\\]

The primitive is \\(u^{2}/6\\).

(a) \\(u\\) runs \\(0\\to 1\\), giving \\(1/6\\).

(b) \\(u\\) runs \\(1\\to 2\\), giving:

\\[(4-1)/6=1/2\\]

**Answer**

**(a)**

\\(\\frac{1}{6}\\)

**(b)**

\\(\\frac{1}{2}\\)
:::

:::mcq
id: thomas-5-6-13
title: Thomas §5.6 · Exercise 13
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 13 · PDF p. 314](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which answer matches the complete original exercise?
- [ ] a | (a) \\(1\\); (b) \\(0\\)
- [ ] b | (a) \\(0\\); (b) \\(1\\)
- [ ] c | (a) \\(1\\); (b) \\(1\\)
- [x] d | (a) \\(0\\); (b) \\(0\\)
explanation: An antiderivative is(2/3)√(4+3sinz), by u=4+3sinz. For both pairs of original endpoints, sinz=0, so the endpoint values coincide and both integrals are0.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 13 · PDF p. 314](assets/recommended/math/thomas-5-6-13-context-1.webp)

![Thomas §5.6 · Exercise 13 · PDF p. 314](assets/recommended/math/thomas-5-6-13-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

An antiderivative is(\\(2/3)\\sqrt{(4+3}\\) sinz), by \\(u=4+3\\) sinz.

For both pairs of original endpoints, sinz \\(=0\\), so the endpoint values coincide and both integrals are \\(0\\).

**Answer**

**(a)**

\\(0\\)

**(b)**

\\(0\\)
:::

:::mcq
id: thomas-5-6-15
title: Thomas §5.6 · Exercise 15
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 15 · PDF p. 314](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the integral?
- [ ] a | \\(- 2 \\sqrt{3}\\)
- [x] b | \\(2 \\sqrt{3}\\)
- [ ] c | \\(\\sqrt{3}\\)
- [ ] d | \\(4 \\sqrt{3}\\)
explanation: Use u=t⁵+2t and du=(5t⁴+2)dt. The limits become0 and3, so the integral is[(2/3)u^(3/2)]₀³=2√3.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 15 · PDF p. 314](assets/recommended/math/thomas-5-6-15-context-1.webp)

![Thomas §5.6 · Exercise 15 · PDF p. 314](assets/recommended/math/thomas-5-6-15-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Use \\(u=t^{5}+2t\\) and:

\\[du=(5t^{4}+2)dt\\]

The limits become \\(0\\) and \\(3\\), so the integral is:

\\[[(2/3)u^{3/2}]_{0}^{3}=2\\sqrt{3}\\]

**Answer**

\\(2 \\sqrt{3}\\)
:::

:::mcq
id: thomas-5-6-17
title: Thomas §5.6 · Exercise 17
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 17 · PDF p. 314](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the integral?
- [ ] a | \\(\\frac{3}{8}\\)
- [ ] b | \\(\\frac{3}{2}\\)
- [ ] c | \\(- \\frac{3}{4}\\)
- [x] d | \\(\\frac{3}{4}\\)
explanation: Let u=cos2θ, du=−2sin2θ dθ. The primitive is1/(4cos²2θ). Between0 andπ/6 it gives1−1/4=3/4.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 17 · PDF p. 314](assets/recommended/math/thomas-5-6-17-context-1.webp)

![Thomas §5.6 · Exercise 17 · PDF p. 314](assets/recommended/math/thomas-5-6-17-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Let:

\\[u=\\cos  2\\theta , du=-2 \\sin  2\\theta  d\\theta\\]

The primitive is \\(1/(4 \\cos ^{2}2\\theta )\\).

Between \\(0\\) and \\(\\pi /6\\) it gives \\(1-1/4=3/4\\).

**Answer**

\\(\\frac{3}{4}\\)
:::

:::mcq
id: thomas-5-6-19
title: Thomas §5.6 · Exercise 19
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 19 · PDF p. 314](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the integral?
- [ ] a | \\(1 - 9 \\sqrt{3}\\)
- [x] b | \\(-1 + 9 \\sqrt{3}\\)
- [ ] c | \\(- \\frac{1}{2} + \\frac{9 \\sqrt{3}}{2}\\)
- [ ] d | \\(-2 + 18 \\sqrt{3}\\)
explanation: Let u=5−4cost, du=4sint dt. The new limits are1 and9. The integral is(5/4)∫u^(1/4)du=[u^(5/4)]₁⁹=9√3−1.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 19 · PDF p. 314](assets/recommended/math/thomas-5-6-19-context-1.webp)

![Thomas §5.6 · Exercise 19 · PDF p. 314](assets/recommended/math/thomas-5-6-19-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Let:

\\[u=5-4 \\cos  t, du=4 \\sin  t dt\\]

The new limits are \\(1\\) and \\(9\\).

The integral is:

\\[(5/4)\\int u^{1/4}du=[u^{5/4}]_{1}^{9}=9\\sqrt{3}-1\\]

**Answer**

\\(-1 + 9 \\sqrt{3}\\)
:::

:::mcq
id: thomas-5-6-21
title: Thomas §5.6 · Exercise 21
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 21 · PDF p. 314](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the integral?
- [ ] a | \\(\\frac{3}{2}\\)
- [ ] b | \\(6\\)
- [ ] c | \\(-3\\)
- [x] d | \\(3\\)
explanation: Let u=4y−y²+4y³+1. Its derivative is12y²−2y+4, and its endpoint values are1 and8. The integral is[3u^(1/3)]₁⁸=3.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 21 · PDF p. 314](assets/recommended/math/thomas-5-6-21-context-1.webp)

![Thomas §5.6 · Exercise 21 · PDF p. 314](assets/recommended/math/thomas-5-6-21-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Let:

\\[u=4y-y^{2}+4y^{3}+1\\]

Its derivative is \\(12y^{2}-2y+4\\), and its endpoint values are \\(1\\) and \\(8\\).

The integral is:

\\[[3u^{1/3}]_{1}^{8}=3\\]

**Answer**

\\(3\\)
:::

:::mcq
id: thomas-5-6-23
title: Thomas §5.6 · Exercise 23
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 23 · PDF p. 314](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the integral?
- [ ] a | \\(- \\frac{\\pi}{3}\\)
- [x] b | \\(\\frac{\\pi}{3}\\)
- [ ] c | \\(\\frac{\\pi}{6}\\)
- [ ] d | \\(\\frac{2 \\pi}{3}\\)
explanation: Let u=θ^(3/2), so√θ dθ=(2/3)du. The upper bound becomesπ. Then(2/3)∫₀^πcos²u du=(2/3)(π/2)=π/3.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 23 · PDF p. 314](assets/recommended/math/thomas-5-6-23-context-1.webp)

![Thomas §5.6 · Exercise 23 · PDF p. 314](assets/recommended/math/thomas-5-6-23-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Let \\(u=\\theta ^{3/2}\\), so:

\\[\\sqrt{\\theta}  d\\theta =(2/3)du\\]

The upper bound becomes \\(\\pi\\).

Then:

\\[(2/3)\\int _{0}^\\pi \\cos ^{2}u du=(2/3)(\\pi /2)=\\pi /3\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=1\\int_{0}^{\\pi}\\cos^{2}{\\left(u \\right)}\\,du\\]

An antiderivative of the integrand is:

\\[F(u)=\\frac{u}{2} + \\frac{\\sin{\\left(u \\right)} \\cos{\\left(u \\right)}}{2}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(\\pi)=\\frac{\\pi}{2}\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=1\\left[\\left(\\frac{\\pi}{2}\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{\\pi}{2}\\]



**Answer**

\\(\\frac{\\pi}{3}\\)
:::

:::mcq
id: thomas-5-6-25
title: Thomas §5.6 · Exercise 25
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 25 · PDF p. 314](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(\\frac{8}{3}\\)
- [ ] b | \\(\\frac{32}{3}\\)
- [ ] c | \\(- \\frac{16}{3}\\)
- [x] d | \\(\\frac{16}{3}\\)
explanation: The function x√(4−x²) is odd. The two shaded regions have equal unsigned area. Thus A=2∫₀²x√(4−x²)dx=2(8/3)=16/3; the signed integral over[−2,2] would be0.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 25 · PDF p. 314](assets/recommended/math/thomas-5-6-25-context-1.webp)

![Thomas §5.6 · Exercise 25 · PDF p. 314](assets/recommended/math/thomas-5-6-25-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The function \\(x\\sqrt{4-x^{2}}\\) is odd.

The two shaded regions have equal unsigned area.

Thus:

\\[A=2\\int _{0}^{2}x\\sqrt{4-x^{2}}dx=2(8/3)=16/3\\]

the signed integral over \\([-2,2]\\) would be \\(0\\).

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=2\\int_{0}^{2}x \\sqrt{4 - x^{2}}\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=\\frac{x^{2} \\sqrt{4 - x^{2}}}{3} - \\frac{4 \\sqrt{4 - x^{2}}}{3}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(2)=0\\]



\\[F(0)=- \\frac{8}{3}\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=2\\left[\\left(0\\right)-\\left(- \\frac{8}{3}\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{16}{3}\\]



**Answer**

\\(\\frac{16}{3}\\)
:::

:::mcq
id: thomas-5-6-27
title: Thomas §5.6 · Exercise 27
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 27 · PDF p. 314](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(- 4 \\sqrt{2}\\)
- [x] b | \\(4 \\sqrt{2}\\)
- [ ] c | \\(2 \\sqrt{2}\\)
- [ ] d | \\(8 \\sqrt{2}\\)
explanation: On[−π,0] the curve lies below the x-axis. A=−∫₋π⁰3sinx√(1+cosx)dx. With u=1+cosx, this becomes3∫₀²√u du=4√2.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 27 · PDF p. 314](assets/recommended/math/thomas-5-6-27-context-1.webp)

![Thomas §5.6 · Exercise 27 · PDF p. 314](assets/recommended/math/thomas-5-6-27-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

On \\([-\\pi ,0]\\) the curve lies below the \\(x\\)-axis. \\(A=-\\int\\)₋\\(\\pi ^{0}3 \\sin  x\\sqrt{1+\\cos  x}dx\\).

With \\(u=1+\\cos  x\\), this becomes:

\\[3\\int _{0}^{2}\\sqrt{u} du=4\\sqrt{2}\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=3\\int_{0}^{2}\\sqrt{u}\\,du\\]

An antiderivative of the integrand is:

\\[F(u)=\\frac{2 u^{\\frac{3}{2}}}{3}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(2)=\\frac{4 \\sqrt{2}}{3}\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=3\\left[\\left(\\frac{4 \\sqrt{2}}{3}\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=4 \\sqrt{2}\\]



**Answer**

\\(4 \\sqrt{2}\\)
:::

:::mcq
id: thomas-5-6-29
title: Thomas §5.6 · Exercise 29
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 29 · PDF p. 315](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(\\frac{\\pi}{4}\\)
- [ ] b | \\(\\pi\\)
- [ ] c | \\(- \\frac{\\pi}{2}\\)
- [x] d | \\(\\frac{\\pi}{2}\\)
explanation: The upper boundary is1 and the lower boundary iscos²x on[0,π]. The area is∫₀^πsin²x dx=π/2.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 29 · PDF p. 314](assets/recommended/math/thomas-5-6-29-context-1.webp)

![Thomas §5.6 · Exercise 29 · PDF p. 315](assets/recommended/math/thomas-5-6-29-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The upper boundary is \\(1\\) and the lower boundary iscos \\(^{2}x\\) on \\([0,\\pi ]\\).

The area is:

\\[\\int _{0}^\\pi \\sin ^{2}x dx=\\pi /2\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=1\\int_{0}^{\\pi}\\sin^{2}{\\left(x \\right)}\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=\\frac{x}{2} - \\frac{\\sin{\\left(x \\right)} \\cos{\\left(x \\right)}}{2}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(\\pi)=\\frac{\\pi}{2}\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=1\\left[\\left(\\frac{\\pi}{2}\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{\\pi}{2}\\]



**Answer**

\\(\\frac{\\pi}{2}\\)
:::

:::mcq
id: thomas-5-6-31
title: Thomas §5.6 · Exercise 31
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 31 · PDF p. 315](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(- \\frac{128}{15}\\)
- [x] b | \\(\\frac{128}{15}\\)
- [ ] c | \\(\\frac{64}{15}\\)
- [ ] d | \\(\\frac{256}{15}\\)
explanation: The upper curve is2x² and the lower isx⁴−2x² between−2 and2. Their difference is4x²−x⁴. Its integral is128/15. The contact at0 does not change which curve is on top.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 31 · PDF p. 314](assets/recommended/math/thomas-5-6-31-context-1.webp)

![Thomas §5.6 · Exercise 31 · PDF p. 315](assets/recommended/math/thomas-5-6-31-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The upper curve is \\(2x^{2}\\) and the lower is \\(x^{4}-2x^{2}\\) between \\(-2\\) and \\(2\\).

Their difference is \\(4x^{2}-x^{4}\\).

Its integral is \\(128/15\\).

The contact at \\(0\\) does not change which curve is on top.

**Answer**

\\(\\frac{128}{15}\\)
:::

:::mcq
id: thomas-5-6-33
title: Thomas §5.6 · Exercise 33
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 33 · PDF p. 315](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(\\frac{2}{3}\\)
- [ ] b | \\(\\frac{8}{3}\\)
- [ ] c | \\(- \\frac{4}{3}\\)
- [x] d | \\(\\frac{4}{3}\\)
explanation: Integrate horizontally fromy=0 to1. Right minus left is(12y²−12y³)−(2y²−2y)=10y²−12y³+2y. The integral is10/3−3+1=4/3.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 33 · PDF p. 314](assets/recommended/math/thomas-5-6-33-context-1.webp)

![Thomas §5.6 · Exercise 33 · PDF p. 315](assets/recommended/math/thomas-5-6-33-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

Integrate horizontally from \\(y=0\\) to \\(1\\).

Right minus left is:

\\[(12y^{2}-12y^{3})-(2y^{2}-2y)=10y^{2}-12y^{3}+2y\\]

The integral is:

\\[10/3-3+1=4/3\\]

**Answer**

\\(\\frac{4}{3}\\)
:::

:::mcq
id: thomas-5-6-35
title: Thomas §5.6 · Exercise 35
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 35 · PDF p. 315](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(- \\frac{5}{6}\\)
- [x] b | \\(\\frac{5}{6}\\)
- [ ] c | \\(\\frac{5}{12}\\)
- [ ] d | \\(\\frac{5}{3}\\)
explanation: The upper boundary changes fromy=x to y=1 atx=1; the lower boundary isx²/4. Area=∫₀¹(x−x²/4)dx+∫₁²(1−x²/4)dx=5/12+5/12=5/6.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 35 · PDF p. 314](assets/recommended/math/thomas-5-6-35-context-1.webp)

![Thomas §5.6 · Exercise 35 · PDF p. 315](assets/recommended/math/thomas-5-6-35-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The upper boundary changes from \\(y=x\\) to \\(y=1\\) at \\(x=1\\).

the lower boundary is \\(x^{2}/4\\).

Area:

\\[=\\int _{0}^{1}(x-x^{2}/4)dx+\\int _{1}^{2}(1-x^{2}/4)dx=5/12+5/12=5/6\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=1\\int_{0}^{1}- \\frac{x^{2}}{4} + x\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=- \\frac{x^{3}}{12} + \\frac{x^{2}}{2}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(1)=\\frac{5}{12}\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=1\\left[\\left(\\frac{5}{12}\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{5}{12}\\]



For the definite integral in this working, compute the endpoint values explicitly.

\\[I=1\\int_{1}^{2}1 - \\frac{x^{2}}{4}\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=- \\frac{x^{3}}{12} + x\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(2)=\\frac{4}{3}\\]



\\[F(1)=\\frac{11}{12}\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=1\\left[\\left(\\frac{4}{3}\\right)-\\left(\\frac{11}{12}\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{5}{12}\\]



**Answer**

\\(\\frac{5}{6}\\)
:::

:::mcq
id: thomas-5-6-37
title: Thomas §5.6 · Exercise 37
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 37 · PDF p. 315](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(\\frac{19}{3}\\)
- [ ] b | \\(\\frac{76}{3}\\)
- [ ] c | \\(- \\frac{38}{3}\\)
- [x] d | \\(\\frac{38}{3}\\)
explanation: The curves meet atx=−2 and1. On[−3,−2], x²−4 is above−x²−2x; on[−2,1], the order reverses. Integrate2x²+2x−4 over the first interval and its negative over the second:11/3+9=38/3.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 37 · PDF p. 314](assets/recommended/math/thomas-5-6-37-context-1.webp)

![Thomas §5.6 · Exercise 37 · PDF p. 315](assets/recommended/math/thomas-5-6-37-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The curves meet at \\(x=-2\\) and \\(1\\).

On \\([-3,-2], x^{2}-4\\) is above \\(-x^{2}-2x\\).

on \\([-2,1]\\), the order reverses.

Integrate \\(2x^{2}+2x-4\\) over the first interval and its negative over the second:

\\[11/3+9=38/3\\]

**Answer**

\\(\\frac{38}{3}\\)
:::

:::mcq
id: thomas-5-6-39
title: Thomas §5.6 · Exercise 39
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 39 · PDF p. 315](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(- \\frac{49}{6}\\)
- [x] b | \\(\\frac{49}{6}\\)
- [ ] c | \\(\\frac{49}{12}\\)
- [ ] d | \\(\\frac{49}{3}\\)
explanation: The crossings of4−x² and−x+2 occur at−1 and2. The indicated vertical boundaries are−2 and3. Integrate the absolute difference|2+x−x²| over[−2,−1], [−1,2], [2,3]:11/6+9/2+11/6=49/6.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 39 · PDF p. 314](assets/recommended/math/thomas-5-6-39-context-1.webp)

![Thomas §5.6 · Exercise 39 · PDF p. 315](assets/recommended/math/thomas-5-6-39-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The crossings of \\(4-x^{2}\\) and \\(-x+2\\) occur at \\(-1\\) and \\(2\\).

The indicated vertical boundaries are \\(-2\\) and \\(3\\).

Integrate the absolute difference \\(|2+x-x^{2}|\\) over \\([-2,-1], [-1,2], [2,3]\\):

\\[11/6+9/2+11/6=49/6\\]

**Answer**

\\(\\frac{49}{6}\\)
:::

:::mcq
id: thomas-5-6-41
title: Thomas §5.6 · Exercise 41
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 41 · PDF p. 315](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(\\frac{16}{3}\\)
- [ ] b | \\(\\frac{64}{3}\\)
- [ ] c | \\(- \\frac{32}{3}\\)
- [x] d | \\(\\frac{32}{3}\\)
explanation: Intersections satisfyx²−2=2, sox=±2. Top minus bottom is4−x². The area∫₋₂²(4−x²)dx=32/3.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 41 · PDF p. 315](assets/recommended/math/thomas-5-6-41-context-1.webp)

![Thomas §5.6 · Exercise 41 · PDF p. 315](assets/recommended/math/thomas-5-6-41-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

Intersections satisfyx \\(^{2}-2=2\\), so \\(x=\\pm 2\\).

Top minus bottom is \\(4-x^{2}\\).

The area \\(\\int\\)₋:

\\[_{2}^{2}(4-x^{2})dx=32/3\\]

**Answer**

\\(\\frac{32}{3}\\)
:::

:::mcq
id: thomas-5-6-43
title: Thomas §5.6 · Exercise 43
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 43 · PDF p. 315](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(- \\frac{48}{5}\\)
- [x] b | \\(\\frac{48}{5}\\)
- [ ] c | \\(\\frac{24}{5}\\)
- [ ] d | \\(\\frac{96}{5}\\)
explanation: The curvesx⁴ and8x meet at0 and2. On[0,2], the line is above the quartic. Area=∫₀²(8x−x⁴)dx=16−32/5=48/5.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 43 · PDF p. 315](assets/recommended/math/thomas-5-6-43-context-1.webp)

![Thomas §5.6 · Exercise 43 · PDF p. 315](assets/recommended/math/thomas-5-6-43-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The curvesx \\(^{4}\\) and \\(8x\\) meet at \\(0\\) and \\(2\\).

On \\([0,2]\\), the line is above the quartic.

Area:

\\[=\\int _{0}^{2}(8x-x^{4})dx=16-32/5=48/5\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=1\\int_{0}^{2}- x^{4} + 8 x\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=- \\frac{x^{5}}{5} + 4 x^{2}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(2)=\\frac{48}{5}\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=1\\left[\\left(\\frac{48}{5}\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{48}{5}\\]



**Answer**

\\(\\frac{48}{5}\\)
:::

:::mcq
id: thomas-5-6-45
title: Thomas §5.6 · Exercise 45
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 45 · PDF p. 315](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(\\frac{4}{3}\\)
- [ ] b | \\(\\frac{16}{3}\\)
- [ ] c | \\(- \\frac{8}{3}\\)
- [x] d | \\(\\frac{8}{3}\\)
explanation: The intersections arex=0 and2. The upper curve is−x²+4x; subtractx² to obtain4x−2x². Its integral from0 to2 is8/3.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 45 · PDF p. 315](assets/recommended/math/thomas-5-6-45-context-1.webp)

![Thomas §5.6 · Exercise 45 · PDF p. 315](assets/recommended/math/thomas-5-6-45-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The intersections are \\(x=0\\) and \\(2\\).

The upper curve is \\(-x^{2}+4x\\).

subtractx \\(^{2}\\) to obtain \\(4x-2x^{2}\\).

Its integral from \\(0\\) to \\(2\\) is \\(8/3\\).

**Answer**

\\(\\frac{8}{3}\\)
:::

:::mcq
id: thomas-5-6-47
title: Thomas §5.6 · Exercise 47
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 47 · PDF p. 315](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(-8\\)
- [x] b | \\(8\\)
- [ ] c | \\(4\\)
- [ ] d | \\(16\\)
explanation: The crossings solve(x²−1)(x²−4)=0, giving−2,−1,1,2. The quartic is above the parabola on[−1,1] and below on the two outer intervals. The central area is76/15 and each outer area is22/15, totaling8.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 47 · PDF p. 315](assets/recommended/math/thomas-5-6-47-context-1.webp)

![Thomas §5.6 · Exercise 47 · PDF p. 315](assets/recommended/math/thomas-5-6-47-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The crossings solve \\((x^{2}-1)(x^{2}-4)=0\\), giving \\(-2,-1,1,2\\).

The quartic is above the parabola on \\([-1,1]\\) and below on the two outer intervals.

The central area is \\(76/15\\) and each outer area is \\(22/15\\), totaling \\(8\\).

**Answer**

\\(8\\)
:::

:::mcq
id: thomas-5-6-49
title: Thomas §5.6 · Exercise 49
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 49 · PDF p. 315](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which answer matches the complete original exercise?
- [ ] a | Two intersections; total area \\(\\frac{5}{3}\\).
- [ ] b | Three intersections; total area \\(\\frac{5}{6}\\).
- [ ] c | Three intersections; total area \\(\\frac{10}{3}\\).
- [x] d | Three intersections; total area \\(\\frac{5}{3}\\).
explanation: There are three intersections:(−1,1),(4,2),(9,3). Forx<0 setu=√(−x); forx≥0 setu=√x to solve the line equation. The line lies above√|x| on[−1,4], and below it on[4,9]. Split also at0 to handle|x|. The total is\\(\\int_{-1}^0((x+6)/5-\\sqrt{-x})dx+\\int_0^4((x+6)/5-\\sqrt{x})dx+\\int_4^9(\\sqrt{x}-(x+6)/5)dx\\)=\\(\\frac{5}{3}\\).
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 49 · PDF p. 315](assets/recommended/math/thomas-5-6-49-context-1.webp)

![Thomas §5.6 · Exercise 49 · PDF p. 315](assets/recommended/math/thomas-5-6-49-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

There are three intersections:\\((-1,1),(4,2),(9,3)\\).

Forx \\(<0\\) setu:

\\[=\\sqrt{-x}\\]

for \\(x\\ge 0\\) setu \\(=\\sqrt{x}\\) to solve the line equation.

The line lies above \\(\\sqrt{|x|}\\) on \\([-1,4]\\), and below it on \\([4,9]\\).

Split also at \\(0\\) to handle \\(|x|\\).

The total is \\(\\int_{-1}^0((x+6)/5-\\sqrt{-x})dx+\\int_0^4((x+6)/5-\\sqrt{x})dx+\\int_4^9(\\sqrt{x}-(x+6)/5)dx\\)\\(=\\)\\(\\frac{5}{3}\\).

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=1\\int_{-1}^{0}\\frac{x}{5} - \\sqrt{- x} + \\frac{6}{5}\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=\\frac{x^{2}}{10} + \\frac{6 x}{5} + \\frac{2 \\left(- x\\right)^{\\frac{3}{2}}}{3}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(0)=0\\]



\\[F(-1)=- \\frac{13}{30}\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=1\\left[\\left(0\\right)-\\left(- \\frac{13}{30}\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{13}{30}\\]



For the definite integral in this working, compute the endpoint values explicitly.

\\[I=1\\int_{0}^{4}- \\sqrt{x} + \\frac{x}{5} + \\frac{6}{5}\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=- \\frac{2 x^{\\frac{3}{2}}}{3} + \\frac{x^{2}}{10} + \\frac{6 x}{5}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(4)=\\frac{16}{15}\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=1\\left[\\left(\\frac{16}{15}\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{16}{15}\\]



For the definite integral in this working, compute the endpoint values explicitly.

\\[I=1\\int_{4}^{9}\\sqrt{x} - \\frac{x}{5} - \\frac{6}{5}\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=\\frac{2 x^{\\frac{3}{2}}}{3} - \\frac{x^{2}}{10} - \\frac{6 x}{5}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(9)=- \\frac{9}{10}\\]



\\[F(4)=- \\frac{16}{15}\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=1\\left[\\left(- \\frac{9}{10}\\right)-\\left(- \\frac{16}{15}\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{1}{6}\\]



**Answer**

**(a)**

Three intersections

**(b)**

total area \\(\\frac{5}{3}\\).
:::

:::mcq
id: thomas-5-6-51
title: Thomas §5.6 · Exercise 51
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 51 · PDF p. 315](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(-18\\)
- [x] b | \\(18\\)
- [ ] c | \\(9\\)
- [ ] d | \\(36\\)
explanation: Use horizontal slices: leftx=0, rightx=2y², withy from0 to3. Area=∫₀³2y²dy=18.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 51 · PDF p. 315](assets/recommended/math/thomas-5-6-51-context-1.webp)

![Thomas §5.6 · Exercise 51 · PDF p. 315](assets/recommended/math/thomas-5-6-51-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

Use horizontal slices: leftx \\(=0\\), rightx \\(=2y^{2}\\), withy from \\(0\\) to \\(3\\).

Area:

\\[=\\int _{0}^{3}2y^{2}dy=18\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=1\\int_{0}^{3}2 y^{2}\\,dy\\]

An antiderivative of the integrand is:

\\[F(y)=\\frac{2 y^{3}}{3}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(3)=18\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=1\\left[\\left(18\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=18\\]



**Answer**

\\(18\\)
:::

:::mcq
id: thomas-5-6-53
title: Thomas §5.6 · Exercise 53
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 53 · PDF p. 316](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(\\frac{243}{16}\\)
- [ ] b | \\(\\frac{243}{4}\\)
- [ ] c | \\(- \\frac{243}{8}\\)
- [x] d | \\(\\frac{243}{8}\\)
explanation: Rewrite the curves asx=y²/4−1 andx=y/4+4. Intersections satisfyy²−y−20=0, soy=−4,5. The line is to the right. Area=∫₋₄⁵(5+y/4−y²/4)dy=243/8.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 53 · PDF p. 315](assets/recommended/math/thomas-5-6-53-context-1.webp)

![Thomas §5.6 · Exercise 53 · PDF p. 316](assets/recommended/math/thomas-5-6-53-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

Rewrite the curves asx \\(=y^{2}/4-1\\) and \\(x=y/4+4\\).

Intersections satisfyy \\(^{2}-y-20=0\\), so \\(y=-4,5\\).

The line is to the right.

Area \\(=\\int\\)₋:

\\[_{4}^{5}(5+y/4-y^{2}/4)dy=243/8\\]

**Answer**

\\(\\frac{243}{8}\\)
:::

:::mcq
id: thomas-5-6-55
title: Thomas §5.6 · Exercise 55
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 55 · PDF p. 316](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(- \\frac{125}{6}\\)
- [x] b | \\(\\frac{125}{6}\\)
- [ ] c | \\(\\frac{125}{12}\\)
- [ ] d | \\(\\frac{125}{3}\\)
explanation: The intersections satisfyy²−y−6=0, soy=−2,3. The right curve isy²−y, and the left curve is2y²−2y−6. Integrate−y²+y+6 from−2 to3 to get125/6.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 55 · PDF p. 315](assets/recommended/math/thomas-5-6-55-context-1.webp)

![Thomas §5.6 · Exercise 55 · PDF p. 316](assets/recommended/math/thomas-5-6-55-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The intersections satisfyy \\(^{2}-y-6=0\\), so \\(y=-2,3\\).

The right curve is \\(y^{2}-y\\), and the left curve is \\(2y^{2}-2y-6\\).

Integrate \\(-y^{2}+y+6\\) from \\(-2\\) to \\(3\\) to get \\(125/6\\).

**Answer**

\\(\\frac{125}{6}\\)
:::

:::mcq
id: thomas-5-6-57
title: Thomas §5.6 · Exercise 57
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 57 · PDF p. 316](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(1\\)
- [ ] b | \\(4\\)
- [ ] c | \\(-2\\)
- [x] d | \\(2\\)
explanation: For−1≤y≤1, the left boundary isy²−1 and the right is|y|√(1−y²). The region is symmetric about the x-axis. Area=2∫₀¹[y√(1−y²)−y²+1]dy=2(1/3−1/3+1)=2.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 57 · PDF p. 315](assets/recommended/math/thomas-5-6-57-context-1.webp)

![Thomas §5.6 · Exercise 57 · PDF p. 316](assets/recommended/math/thomas-5-6-57-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

For \\(-1\\le y\\le 1\\), the left boundary is \\(y^{2}-1\\) and the right is \\(|y|\\sqrt{1-y^{2}}\\).

The region is symmetric about the \\(x\\)-axis.

Area:

\\[=2\\int _{0}^{1}[y\\sqrt{1-y^{2}}-y^{2}+1]dy=2(1/3-1/3+1)=2\\]

**Answer**

\\(2\\)
:::

:::mcq
id: thomas-5-6-59
title: Thomas §5.6 · Exercise 59
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 59 · PDF p. 316](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(- \\frac{104}{15}\\)
- [x] b | \\(\\frac{104}{15}\\)
- [ ] c | \\(\\frac{52}{15}\\)
- [ ] d | \\(\\frac{208}{15}\\)
explanation: The curves arey=4−4x² andy=x⁴−1. Their intersections arex=±1, from(x²−1)(x²+5)=0. The upper-minus-lower difference is5−4x²−x⁴. Integrating from−1 to1 gives104/15.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 59 · PDF p. 316](assets/recommended/math/thomas-5-6-59-context-1.webp)

![Thomas §5.6 · Exercise 59 · PDF p. 316](assets/recommended/math/thomas-5-6-59-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The curves are \\(y=4-4x^{2}\\) and \\(y=x^{4}-1\\).

Their intersections are \\(x=\\pm 1\\), from:

\\[(x^{2}-1)(x^{2}+5)=0\\]

The upper-minus-lower difference is \\(5-4x^{2}-x^{4}\\).

Integrating from \\(-1\\) to \\(1\\) gives \\(104/15\\).

**Answer**

\\(\\frac{104}{15}\\)
:::

:::mcq
id: thomas-5-6-61
title: Thomas §5.6 · Exercise 61
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 61 · PDF p. 316](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(\\frac{28}{15}\\)
- [ ] b | \\(\\frac{112}{15}\\)
- [ ] c | \\(- \\frac{56}{15}\\)
- [x] d | \\(\\frac{56}{15}\\)
explanation: Use horizontal slices:x=4−4y² is the right boundary andx=1−y⁴ the left. The restrictionx≥0 selects−1≤y≤1; the other intersectionsy=±√3 have negative x and are excluded. Area=∫₋₁¹(3−4y²+y⁴)dy=56/15.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 61 · PDF p. 316](assets/recommended/math/thomas-5-6-61-context-1.webp)

![Thomas §5.6 · Exercise 61 · PDF p. 316](assets/recommended/math/thomas-5-6-61-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

Use horizontal slices:\\(x=4-4y^{2}\\) is the right boundary and \\(x=1-y^{4}\\) the left.

The restrictionx \\(\\ge 0\\) selects \\(-1\\le y\\le 1\\).

the other intersectionsy \\(=\\pm \\sqrt{3}\\) have negative \\(x\\) and are excluded.

Area \\(=\\int\\)₋:

\\[_{1}^{1}(3-4y^{2}+y^{4})dy=56/15\\]

**Answer**

\\(\\frac{56}{15}\\)
:::

:::mcq
id: thomas-5-6-63
title: Thomas §5.6 · Exercise 63
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 63 · PDF p. 316](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(-4\\)
- [x] b | \\(4\\)
- [ ] c | \\(2\\)
- [ ] d | \\(8\\)
explanation: On[0,π], 2sinx−sin2x=2sinx(1−cosx)≥0. Thus the requested area is∫₀^π(2sinx−sin2x)dx=4.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 63 · PDF p. 316](assets/recommended/math/thomas-5-6-63-context-1.webp)

![Thomas §5.6 · Exercise 63 · PDF p. 316](assets/recommended/math/thomas-5-6-63-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

On:

\\[[0,\\pi ], 2 \\sin  x-\\sin  2x=2 \\sin  x(1-\\cos  x)\\ge 0\\]

Thus the requested area is:

\\[\\int _{0}^\\pi (2 \\sin  x-\\sin  2x)dx=4\\]

**Answer**

\\(4\\)
:::

:::mcq
id: thomas-5-6-65
title: Thomas §5.6 · Exercise 65
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 65 · PDF p. 316](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(\\frac{2}{3} - \\frac{2}{\\pi}\\)
- [ ] b | \\(\\frac{8}{3} - \\frac{8}{\\pi}\\)
- [ ] c | \\(- \\frac{4}{3} + \\frac{4}{\\pi}\\)
- [x] d | \\(\\frac{4}{3} - \\frac{4}{\\pi}\\)
explanation: The intersections arex=−1,0,1. On[−1,1], 1−x² is at leastcos(πx/2); the touch at0 splits two equal enclosed regions. Total area=∫₋₁¹[1−x²−cos(πx/2)]dx=4/3−4/π.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 65 · PDF p. 316](assets/recommended/math/thomas-5-6-65-context-1.webp)

![Thomas §5.6 · Exercise 65 · PDF p. 316](assets/recommended/math/thomas-5-6-65-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The intersections are \\(x=-1,0,1\\).

On \\([-1,1], 1-x^{2}\\) is at least \\(\\cos (\\pi x/2)\\).

the touch at \\(0\\) splits two equal enclosed regions.

Total area \\(=\\int\\)₋:

\\[_{1}^{1}[1-x^{2}-\\cos (\\pi x/2)]dx=4/3-4/\\pi\\]

**Answer**

\\(\\frac{4}{3} - \\frac{4}{\\pi}\\)
:::

:::mcq
id: thomas-5-6-67
title: Thomas §5.6 · Exercise 67
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 67 · PDF p. 316](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(- \\frac{\\pi}{2}\\)
- [x] b | \\(\\frac{\\pi}{2}\\)
- [ ] c | \\(\\frac{\\pi}{4}\\)
- [ ] d | \\(\\pi\\)
explanation: The identitysec²x−tan²x=1 gives a constant vertical gap. The interval[−π/4,π/4] has lengthπ/2, so its area isπ/2.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 67 · PDF p. 316](assets/recommended/math/thomas-5-6-67-context-1.webp)

![Thomas §5.6 · Exercise 67 · PDF p. 316](assets/recommended/math/thomas-5-6-67-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The identitysec \\(^{2}x-\\tan ^{2}x=1\\) gives a constant vertical gap.

The interval \\([-\\pi /4,\\pi /4]\\) has length \\(\\pi /2\\), so its area is \\(\\pi /2\\).

**Answer**

\\(\\frac{\\pi}{2}\\)
:::

:::mcq
id: thomas-5-6-69
title: Thomas §5.6 · Exercise 69
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 69 · PDF p. 316](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(1\\)
- [ ] b | \\(4\\)
- [ ] c | \\(-2\\)
- [x] d | \\(2\\)
explanation: The curve is nonnegative on0≤y≤π/2. Integrate horizontally: area=∫₀^(π/2)3siny√cosy dy. Withu=cosy, this is3∫₀¹√u du=2.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 69 · PDF p. 316](assets/recommended/math/thomas-5-6-69-context-1.webp)

![Thomas §5.6 · Exercise 69 · PDF p. 316](assets/recommended/math/thomas-5-6-69-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The curve is nonnegative on \\(0\\le y\\le \\pi /2\\).

Integrate horizontally: area:

\\[=\\int _{0}^{\\pi /2}3 \\sin  y\\sqrt{\\cos}  y dy\\]

With \\(u=\\cos  y\\), this is:

\\[3\\int _{0}^{1}\\sqrt{u} du=2\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=3\\int_{0}^{1}\\sqrt{u}\\,du\\]

An antiderivative of the integrand is:

\\[F(u)=\\frac{2 u^{\\frac{3}{2}}}{3}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(1)=\\frac{2}{3}\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=3\\left[\\left(\\frac{2}{3}\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=2\\]



**Answer**

\\(2\\)
:::

:::mcq
id: thomas-5-6-71
title: Thomas §5.6 · Exercise 71
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 71 · PDF p. 316](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(- \\frac{1}{2}\\)
- [x] b | \\(\\frac{1}{2}\\)
- [ ] c | \\(\\frac{1}{4}\\)
- [ ] d | \\(1\\)
explanation: The curves arex=y³ andx=y. Their crossings arey=−1,0,1. The two lobes have equal area, so totalA=2∫₀¹(y−y³)dy=1/2.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 71 · PDF p. 316](assets/recommended/math/thomas-5-6-71-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The curves are \\(x=y^{3}\\) and \\(x=y\\).

Their crossings are \\(y=-1,0,1\\).

The two lobes have equal area, so totalA:

\\[=2\\int _{0}^{1}(y-y^{3})dy=1/2\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=2\\int_{0}^{1}- y^{3} + y\\,dy\\]

An antiderivative of the integrand is:

\\[F(y)=- \\frac{y^{4}}{4} + \\frac{y^{2}}{2}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(1)=\\frac{1}{4}\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=2\\left[\\left(\\frac{1}{4}\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{1}{2}\\]



**Answer**

\\(\\frac{1}{2}\\)
:::

:::mcq
id: thomas-5-6-73
title: Thomas §5.6 · Exercise 73
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 73 · PDF p. 316](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(\\frac{1}{2}\\)
- [ ] b | \\(2\\)
- [ ] c | \\(-1\\)
- [x] d | \\(1\\)
explanation: The liney=x and curvey=1/x² meet at(1,1). With the x-axis below, the top boundary isx on[0,1] and1/x² on[1,2]. Area=∫₀¹x dx+∫₁²x^(−2)dx=1/2+1/2=1.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 73 · PDF p. 316](assets/recommended/math/thomas-5-6-73-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The line \\(y=x\\) and curvey \\(=1/x^{2}\\) meet at \\((1,1)\\).

With the \\(x\\)-axis below, the top boundary isx on \\([0,1]\\) and \\(1/x^{2}\\) on \\([1,2]\\).

Area:

\\[=\\int _{0}^{1}x dx+\\int _{1}^{2}x^{-2}dx=1/2+1/2=1\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=1\\int_{0}^{1}x\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=\\frac{x^{2}}{2}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(1)=\\frac{1}{2}\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=1\\left[\\left(\\frac{1}{2}\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{1}{2}\\]



For the definite integral in this working, compute the endpoint values explicitly.

\\[I=1\\int_{1}^{2}\\frac{1}{x^{2}}\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=- \\frac{1}{x}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(2)=- \\frac{1}{2}\\]



\\[F(1)=-1\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=1\\left[\\left(- \\frac{1}{2}\\right)-\\left(-1\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{1}{2}\\]



**Answer**

\\(1\\)
:::

:::mcq
id: thomas-5-6-75
title: Thomas §5.6 · Exercise 75
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 75 · PDF p. 316](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: At what height c does the horizontal line bisect the region’s area?
- [ ] a | \\(2 \\sqrt{2}\\)
- [x] b | \\(2 \\sqrt[3]{2}\\)
- [ ] c | \\(2\\)
- [ ] d | \\(\\frac{4}{3}\\)
explanation: (a) The cutting liney=c meets the parabola at(−√c,c),(√c,c). (b) Total area=∫₀⁴2√y dy=32/3. Equate the lower half∫₀ᶜ2√y dy=(4/3)c^(3/2) to16/3, givingc=2^(4/3). (c) With respect tox, the lower area is∫₋√c^√c(c−x²)dx=(4/3)c^(3/2), yielding the same value. The marked intersection coordinates are(±2^(2/3),2^(4/3)).

![Equal-area subdivision](assets/lessons/mathematics/integral-solutions/5-6-75.png)
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 75 · PDF p. 316](assets/recommended/math/thomas-5-6-75-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The horizontal line \\(y=c\\) meets the parabola \\(y=x^2\\) where \\(x^2=c\\). Since \\(c\\ge0\\), both square-root branches are needed:

\\[x=-\\sqrt c\\]

\\[x=\\sqrt c.\\]

Thus the two intersections are \\((-\\sqrt c,c)\\) and \\((\\sqrt c,c)\\).

The full region extends from \\(y=0\\) to \\(y=4\\). At height \\(y\\), its horizontal width is right minus left:

\\[\\sqrt y-(-\\sqrt y)=2\\sqrt y.\\]

Integrate that width to find the total area:

\\[A=\\int_0^4 2y^{1/2}\\,dy=\\left[\\frac43y^{3/2}\\right]_0^4=\\frac43(8)-0=\\frac{32}3.\\]

Half the area is therefore \\(16/3\\). The area below the cutting line must equal that number:

\\[\\int_0^c2\\sqrt y\\,dy=\\frac{16}3.\\]
\\[\\frac43c^{3/2}=\\frac{16}3.\\]

Multiply both sides by \\(3/4\\), then raise both sides to the power \\(2/3\\):

\\[c^{3/2}=4\\]

\\[c=4^{2/3}=2^{4/3}=2\\sqrt[3]2.\\]

For a check using vertical strips, the height between the line and parabola is \\(c-x^2\\). Symmetry allows doubling the right half:

\\[A_{\\rm lower}=2\\int_0^{\\sqrt c}(c-x^2)\\,dx=2\\left[cx-\\frac{x^3}3\\right]_0^{\\sqrt c}.\\]
\\[=2\\left(c^{3/2}-\\frac{c^{3/2}}3\\right)=\\frac43c^{3/2}=\\frac{16}3.\\]

The intersection coordinates are \\((\\pm2^{2/3},2^{4/3})\\).

![Equal-area subdivision](assets/lessons/mathematics/integral-solutions/5-6-75.png)

**Answer**

\\(2 \\sqrt[3]{2}\\)
:::

:::mcq
id: thomas-5-6-77
title: Thomas §5.6 · Exercise 77
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 77 · PDF p. 316](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested area?
- [ ] a | \\(\\frac{11}{6}\\)
- [ ] b | \\(\\frac{22}{3}\\)
- [ ] c | \\(- \\frac{11}{3}\\)
- [x] d | \\(\\frac{11}{3}\\)
explanation: The upper curves meet atx=1,y=2. The right curve2/√x meets the lower linex/4 atx=4,y=1. The y-axis closes the left side. Area=∫₀¹(1+√x−x/4)dx+∫₁⁴(2/√x−x/4)dx=37/24+17/8=11/3.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 77 · PDF p. 316](assets/recommended/math/thomas-5-6-77-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The upper curves meet at \\(x=1,y=2\\).

The right curve \\(2/\\sqrt{x}\\) meets the lower linex \\(/4\\) at \\(x=4,y=1\\).

The \\(y\\)-axis closes the left side.

Area:

\\[=\\int _{0}^{1}(1+\\sqrt{x}-x/4)dx+\\int _{1}^{4}(2/\\sqrt{x}-x/4)dx=37/24+17/8=11/3\\]

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=1\\int_{0}^{1}\\sqrt{x} - \\frac{x}{4} + 1\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=\\frac{2 x^{\\frac{3}{2}}}{3} - \\frac{x^{2}}{8} + x\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(1)=\\frac{37}{24}\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=1\\left[\\left(\\frac{37}{24}\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{37}{24}\\]



For the definite integral in this working, compute the endpoint values explicitly.

\\[I=1\\int_{1}^{4}- \\frac{x}{4} + \\frac{2}{\\sqrt{x}}\\,dx\\]

An antiderivative of the integrand is:

\\[F(x)=4 \\sqrt{x} - \\frac{x^{2}}{8}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(4)=6\\]



\\[F(1)=\\frac{31}{8}\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=1\\left[\\left(6\\right)-\\left(\\frac{31}{8}\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{17}{8}\\]



**Answer**

\\(\\frac{11}{3}\\)
:::

:::mcq
id: thomas-5-6-79
title: Thomas §5.6 · Exercise 79
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 79 · PDF p. 316](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What is the requested limiting area ratio?
- [ ] a | \\(- \\frac{3}{4}\\)
- [x] b | \\(\\frac{3}{4}\\)
- [ ] c | \\(\\frac{3}{8}\\)
- [ ] d | \\(\\frac{3}{2}\\)
explanation: The triangle has base2a and heighta², hence areaa³. The parabolic cap has area∫₋ₐᵃ(a²−x²)dx=4a³/3. Their ratio is3/4 for everya>0, so its limit as a→0 is3/4.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 79 · PDF p. 316](assets/recommended/math/thomas-5-6-79-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The triangle has base \\(2a\\) and heighta \\(^{2}\\), hence areaa \\(^{3}\\).

The parabolic cap has area \\(\\int\\)₋\\(_{a}\\)ᵃ:

\\[(a^{2}-x^{2})dx=4a^{3}/3\\]

Their ratio is \\(3/4\\) for everya \\(>0\\), so its limit as \\(a\\to 0\\) is \\(3/4\\).

**Answer**

\\(\\frac{3}{4}\\)
:::

:::mcq
id: thomas-5-6-81
title: Thomas §5.6 · Exercise 81
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 81 · PDF p. 316](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: What area results for every z?
- [ ] a | \\(\\frac{1}{12}\\)
- [ ] b | \\(\\frac{1}{3}\\)
- [ ] c | \\(- \\frac{1}{6}\\)
- [x] d | \\(\\frac{1}{6}\\)
explanation: The chord through(z,1−z²) and(z+1,1−(z+1)²) has slope−2z−1. Write t=x−z. The parabola minus the chord simplifies tot(1−t). Its area is∫₀¹(t−t²)dt=1/6, independent ofz.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 81 · PDF p. 316](assets/recommended/math/thomas-5-6-81-question.webp)
solution:
**What you need to know**

For an area between curves, use thin strips: strip area is **height times width**. Vertical strips use upper curve minus lower curve; horizontal strips use right curve minus left curve.

\\[A=\\int_a^b\\bigl(f_{\\rm upper}(x)-f_{\\rm lower}(x)\\bigr)\\,dx\\]
\\[A=\\int_c^d\\bigl(x_{\\rm right}(y)-x_{\\rm left}(y)\\bigr)\\,dy.\\]

Find the intersections to determine the bounds. Test which boundary is above/right on each interval; split whenever that order changes. For total area against an axis, integrate the absolute value rather than allowing cancellation. If substitution is useful, transform the differential and both bounds together.

**Step-by-step solution**

The chord through \\((z,1-z^{2})\\) and \\((z+1,1-(z+1)^{2})\\) has slope \\(-2z-1\\).

Write \\(t=x-z\\).

The parabola minus the chord simplifies tot \\((1-t)\\).

Its area is \\(\\int _{0}^{1}(t-t^{2})dt=1/6\\), independent ofz.

For the definite integral in this working, compute the endpoint values explicitly.

\\[I=1\\int_{0}^{1}- t^{2} + t\\,dt\\]

An antiderivative of the integrand is:

\\[F(t)=- \\frac{t^{3}}{3} + \\frac{t^{2}}{2}\\]

Substitute the upper bound first, then the lower bound separately:

\\[F(1)=\\frac{1}{6}\\]



\\[F(0)=0\\]

Subtract the whole lower-bound value and include the constant multiplier outside the integral:

\\[I=1\\left[\\left(\\frac{1}{6}\\right)-\\left(0\\right)\\right]\\]

Simplify this contribution:

\\[I=\\frac{1}{6}\\]



**Answer**

\\(\\frac{1}{6}\\)
:::

:::mcq
id: thomas-5-6-85
title: Thomas §5.6 · Exercise 85
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 85 · PDF p. 317](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Which answer matches the complete original exercise?
- [ ] a | (a) \\(-6\\); (b) \\(6\\)
- [ ] b | (a) \\(- \\frac{3}{2}\\); (b) \\(\\frac{3}{2}\\)
- [ ] c | (a) \\(3\\); (b) \\(-3\\)
- [x] d | (a) \\(-3\\); (b) \\(3\\)
explanation: (a) Odd symmetry makes the integral on[−1,0] the negative of the integral on[0,1], so−3. (b) Even symmetry makes the two integrals equal, so3.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 85 · PDF p. 317](assets/recommended/math/thomas-5-6-85-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

(a) Odd symmetry makes the integral on \\([-1,0]\\) the negative of the integral on \\([0,1]\\), so \\(-3\\).

(b) Even symmetry makes the two integrals equal, so \\(3\\).

**Answer**

**(a)**

\\(-3\\)

**(b)**

\\(3\\)
:::

:::mcq
id: thomas-5-6-87
title: Thomas §5.6 · Exercise 87
kicker: Assigned textbook exercise
reference: [Thomas' Calculus 12e · Exercise 87 · PDF p. 317](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395608)
question: Assuming the displayed integral is well-defined, what is I?
- [ ] a | \\(- \\frac{a}{2}\\)
- [x] b | \\(\\frac{a}{2}\\)
- [ ] c | \\(a\\)
- [ ] d | \\(2 a\\)
explanation: Assume the displayed integral is defined (the denominator must not create a nonintegrable singularity). Substituteu=a−x to obtainI=∫₀ᵃf(a−u)/[f(u)+f(a−u)]du. Adding the two versions gives2I=∫₀ᵃ1du=a, soI=a/2. Continuity of f alone does not guarantee the denominator is nonzero.
hint: Work through every subpart in the original question.
example:
![Thomas §5.6 · Exercise 87 · PDF p. 317](assets/recommended/math/thomas-5-6-87-question.webp)
solution:
**What you need to know**

**Substitution** reverses the chain rule. Choose an inside expression \\(u=g(x)\\), differentiate it, and rewrite the entire differential factor before integrating.

\\[u=g(x)\\]

\\[du=g'(x)\\,dx\\]

\\[\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.\\]

If the needed derivative differs by a constant, balance that constant explicitly. No original input variable should remain in the new integral. For powers use \\(\\int u^n\\,du=u^{n+1}/(n+1)+C\\), with \\(n\\ne-1\\). For an indefinite integral substitute back and add \\(C\\); for a definite integral, change both bounds to \\(u\\)-values and evaluate there. Never mix old bounds with the new variable.

**Step-by-step solution**

Assume the displayed integral is defined (the denominator must not create a nonintegrable singularity).

Substituteu \\(=a-x\\) to obtainI \\(=\\int _{0}\\)ᵃ\\(f(a-u)/[f(u)+f(a-u)]du\\).

Adding the two versions gives \\(2I=\\int _{0}\\)ᵃ\\(1du=a\\), soI \\(=a/2\\).

Continuity of \\(f\\) alone does not guarantee the denominator is nonzero.

**Answer**

\\(\\frac{a}{2}\\)
:::`};export{e as default};