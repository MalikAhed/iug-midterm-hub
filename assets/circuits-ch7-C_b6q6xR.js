var e={id:`circuits-ch7`,title:`Chapter 7 · First-order RC and RL circuits`,summary:`261–315 · Moodle textbook and lecture-slide MCQ practice.`,subjectId:`circuits`,reward:0,status:`published`,authoringSource:`:::mcq
id: circ-ch7-01
title: Chapter 7 · time constant RC
kicker: Choose the correct answer
reference: [Local PDF, p. 262](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395309) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395312)
question: The time constant of a source-free RC circuit is…
- [x] a | Rth C
- [ ] b | Rth/C
- [ ] c | C/Rth
- [ ] d | 1/(Rth C)
explanation: τ = R_eq C.
hint: Label the circuit quantities before selecting an answer.
:::

:::mcq
id: circ-ch7-02
title: Chapter 7 · time constant RL
kicker: Choose the correct answer
reference: [Local PDF, p. 266](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395309) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395312)
question: The time constant of a source-free RL circuit is…
- [x] a | L/Rth
- [ ] b | Rth/L
- [ ] c | LRth
- [ ] d | 1/(LRth)
explanation: τ = L/R_eq.
hint: Label the circuit quantities before selecting an answer.
:::

:::mcq
id: circ-ch7-03
title: Chapter 7 · capacitor response
kicker: Choose the correct answer
reference: [Local PDF, p. 270](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395309) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395312)
question: A source-free capacitor voltage follows…
- [x] a | v(t)=V0 e^(−t/τ)
- [ ] b | v(t)=V0 t
- [ ] c | v(t)=V0/τ
- [ ] d | v(t)=0 for all t
explanation: Stored energy decays exponentially through the resistance.
hint: Label the circuit quantities before selecting an answer.
:::

:::mcq
id: circ-ch7-04
title: Chapter 7 · inductor response
kicker: Choose the correct answer
reference: [Local PDF, p. 274](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395309) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395312)
question: A source-free inductor current follows…
- [x] a | i(t)=I0 e^(−t/τ)
- [ ] b | i(t)=I0 t
- [ ] c | i(t)=I0/τ
- [ ] d | i(t)=0 instantly
explanation: The RL natural response is exponential.
hint: Label the circuit quantities before selecting an answer.
:::

:::mcq
id: circ-ch7-05
title: Chapter 7 · 5τ
kicker: Choose the correct answer
reference: [Local PDF, p. 278](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395309) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395312)
question: After approximately 5 time constants, a first-order natural response is…
- [x] a | within about 1% of its final value
- [ ] b | exactly double
- [ ] c | still at 50%
- [ ] d | undefined
explanation: e^-5 ≈ 0.0067, so less than 1% remains.
hint: Label the circuit quantities before selecting an answer.
:::

:::mcq
id: circ-ch7-06
title: Chapter 7 · initial capacitor
kicker: Choose the correct answer
reference: [Local PDF, p. 282](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395309) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395312)
question: To find the initial capacitor voltage, use…
- [x] a | continuity: vC(0+) = vC(0−)
- [ ] b | vC(0+) = 0 always
- [ ] c | the final current
- [ ] d | Rth only
explanation: Capacitor voltage is continuous across switching.
hint: Label the circuit quantities before selecting an answer.
:::

:::mcq
id: circ-ch7-07
title: Chapter 7 · initial inductor
kicker: Choose the correct answer
reference: [Local PDF, p. 286](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395309) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395312)
question: To find the initial inductor current, use…
- [x] a | continuity: iL(0+) = iL(0−)
- [ ] b | iL(0+) = 0 always
- [ ] c | the final voltage
- [ ] d | C only
explanation: Inductor current is continuous across switching.
hint: Label the circuit quantities before selecting an answer.
:::

:::mcq
id: circ-ch7-08
title: Chapter 7 · final value
kicker: Choose the correct answer
reference: [Local PDF, p. 290](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395309) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395312)
question: The final value in a stable first-order circuit is found from…
- [x] a | the DC steady-state circuit
- [ ] b | the zero-time circuit only
- [ ] c | the time constant alone
- [ ] d | the source frequency
explanation: At t→∞, capacitor and inductor models become their DC equivalents.
hint: Label the circuit quantities before selecting an answer.
:::

:::mcq
id: circ-ch7-09
title: Chapter 7 · complete response
kicker: Choose the correct answer
reference: [Local PDF, p. 296](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395309) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395312)
question: A first-order step response can be written as…
- [x] a | final + (initial − final)e^(−t/τ)
- [ ] b | initial + final only
- [ ] c | τ/(t+1)
- [ ] d | a sinusoid always
explanation: The natural error from the final value decays exponentially.
hint: Label the circuit quantities before selecting an answer.
:::

:::mcq
id: circ-ch7-10
title: Chapter 7 · switching
kicker: Choose the correct answer
reference: [Local PDF, p. 304](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395309) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395312)
question: A switch changes the topology at…
- [x] a | t = 0
- [ ] b | t = τ only
- [ ] c | t = ∞ before the circuit exists
- [ ] d | every time step
explanation: Initial and final circuits are analyzed on either side of the switching instant.
hint: Label the circuit quantities before selecting an answer.
:::

:::mcq
id: circ-extra-ch7-01
title: Chapter 7 · RC time constant
kicker: Choose the correct answer
reference: [Electric Circuits I textbook · local PDF p. 263](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395309) · [Chapter slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395312) · [MIT OCW 6.002 exams](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/exams/)
question: A source-free RC circuit has Rth=2 kΩ and C=5 μF. Its time constant is…
- [x] a | 10 ms
- [ ] b | 0.4 ms
- [ ] c | 2.5 ms
- [ ] d | 100 ms
explanation: τ=RthC=(2000)(5×10⁻⁶)=0.010 s=10 ms.
hint: Convert kΩ and μF to base SI units before multiplying.
:::

:::mcq
id: circ-extra-ch7-02
title: Chapter 7 · RL time constant
kicker: Choose the correct answer
reference: [Electric Circuits I textbook · local PDF p. 267](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395309) · [Chapter slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395312) · [MIT OCW 6.002 exams](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/exams/)
question: An RL circuit has L=3 H and Rth=6 Ω. Its time constant is…
- [x] a | 0.5 s
- [ ] b | 18 s
- [ ] c | 2 s
- [ ] d | 0.05 s
explanation: τ=L/Rth=3/6=0.5 s.
hint: For RL, divide inductance by the resistance seen by the inductor.
:::

:::mcq
id: circ-extra-ch7-03
title: Chapter 7 · natural response
kicker: Choose the correct answer
reference: [Electric Circuits I textbook · local PDF p. 271](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395309) · [Chapter slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395312) · [MIT OCW 6.002 exams](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/exams/)
question: A capacitor starts at 12 V with τ=2 s. What is vC(2 s) for a source-free response?
- [x] a | 12/e V
- [ ] b | 12e V
- [ ] c | 6 V
- [ ] d | 0 V
explanation: vC(t)=V0e^(−t/τ); at t=τ, vC=12e⁻¹ V.
hint: Substitute t/τ=1 into the exponential.
:::

:::mcq
id: circ-extra-ch7-04
title: Chapter 7 · continuity
kicker: Choose the correct answer
reference: [Electric Circuits I textbook · local PDF p. 283](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395309) · [Chapter slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395312) · [MIT OCW 6.002 exams](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/exams/)
question: A switch opens at t=0. If vC(0−)=5 V, then vC(0+) is…
- [x] a | 5 V
- [ ] b | 0 V
- [ ] c | infinite
- [ ] d | the final voltage
explanation: Capacitor voltage cannot change instantaneously, so the initial value is continuous.
hint: Use the pre-switch state to set the post-switch initial condition.
:::

:::mcq
id: circ-extra-ch7-05
title: Chapter 7 · final-value circuit
kicker: Choose the correct answer
reference: [Electric Circuits I textbook · local PDF p. 291](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395309) · [Chapter slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395312) · [MIT OCW 6.002 exams](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/exams/)
question: To find the t→∞ voltage of an ideal capacitor in a DC circuit, model the capacitor as…
- [x] a | an open circuit
- [ ] b | a short circuit
- [ ] c | a 1 Ω resistor
- [ ] d | a current source
explanation: At DC steady state dv/dt=0, so capacitor current is zero.
hint: Use the steady-state equivalent only after determining the initial state separately.
:::

:::mcq
id: circ-extra-ch7-06
title: Chapter 7 · five time constants
kicker: Choose the correct answer
reference: [Electric Circuits I textbook · local PDF p. 279](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395309) · [Chapter slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=395312) · [MIT OCW 6.002 exams](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/exams/)
question: For a first-order response moving from 0 toward a final value, the value at 5τ is approximately…
- [x] a | 99.3% of the final value
- [ ] b | 50% of the final value
- [ ] c | 36.8% of the final value
- [ ] d | 5% of the final value
explanation: The remaining error is e⁻⁵≈0.0067, so the response is about 99.3% complete.
hint: Compute 1−e⁻⁵ for a rising response.
:::

:::mcq
id: circ-book-review-7-1
title: Chapter 7 · Textbook review 7.1
kicker: Choose the correct answer
reference: [Original textbook · review 7.1, p. 300](/library/395309.pdf#page=323)
question: ![Complete original review question 7.1 with all printed choices and any required diagram](assets/lessons/circuits/source-crops/circ-book-review-7-1.webp) Select the correct answer.
- [ ] a | (a)
- [ ] b | (b)
- [ ] c | (c)
- [x] d | (d)
- [ ] e | (e)
explanation: τ = RC = 2 × 4 = 8 s.
hint: Use the labels and reference directions in the original question.
:::

:::mcq
id: circ-book-review-7-2
title: Chapter 7 · Textbook review 7.2
kicker: Choose the correct answer
reference: [Original textbook · review 7.2, p. 300](/library/395309.pdf#page=323)
question: ![Complete original review question 7.2 with all printed choices and any required diagram](assets/lessons/circuits/source-crops/circ-book-review-7-2.webp) Select the correct answer.
- [ ] a | (a)
- [x] b | (b)
- [ ] c | (c)
- [ ] d | (d)
- [ ] e | (e)
explanation: τ = L/R = 4/2 = 2 s.
hint: Use the labels and reference directions in the original question.
:::

:::mcq
id: circ-book-review-7-3
title: Chapter 7 · Textbook review 7.3
kicker: Choose the correct answer
reference: [Original textbook · review 7.3, p. 300](/library/395309.pdf#page=323)
question: ![Complete original review question 7.3 with all printed choices and any required diagram](assets/lessons/circuits/source-crops/circ-book-review-7-3.webp) Select the correct answer.
- [ ] a | (a)
- [ ] b | (b)
- [x] c | (c)
- [ ] d | (d)
- [ ] e | (e)
explanation: A charging capacitor reaches 1 − e⁻¹ ≈ 63.2% after one time constant: 8 s.
hint: Use the labels and reference directions in the original question.
:::

:::mcq
id: circ-book-review-7-4
title: Chapter 7 · Textbook review 7.4
kicker: Choose the correct answer
reference: [Original textbook · review 7.4, p. 300](/library/395309.pdf#page=323)
question: ![Complete original review question 7.4 with all printed choices and any required diagram](assets/lessons/circuits/source-crops/circ-book-review-7-4.webp) Select the correct answer.
- [ ] a | (a)
- [x] b | (b)
- [ ] c | (c)
- [ ] d | (d)
- [ ] e | (e)
explanation: t = −(L/R) ln(0.6) ≈ 1.02 s, matching the 1 s choice.
hint: Use the labels and reference directions in the original question.
:::

:::mcq
id: circ-book-review-7-5
title: Chapter 7 · Textbook review 7.5
kicker: Choose the correct answer
reference: [Original textbook · review 7.5, p. 300](/library/395309.pdf#page=323)
question: ![Complete original review question 7.5 with all printed choices and any required diagram](assets/lessons/circuits/source-crops/circ-book-review-7-5.webp) Select the correct answer.
- [ ] a | (a)
- [ ] b | (b)
- [ ] c | (c)
- [x] d | (d)
- [ ] e | (e)
explanation: Before switching, the capacitor is open at DC; the resistor divider gives 10 × 2/(3 + 2) = 4 V.
hint: Use the labels and reference directions in the original question.
:::

:::mcq
id: circ-book-review-7-6
title: Chapter 7 · Textbook review 7.6
kicker: Choose the correct answer
reference: [Original textbook · review 7.6, p. 300](/library/395309.pdf#page=323)
question: ![Complete original review question 7.6 with all printed choices and any required diagram](assets/lessons/circuits/source-crops/circ-book-review-7-6.webp) Select the correct answer.
- [x] a | (a)
- [ ] b | (b)
- [ ] c | (c)
- [ ] d | (d)
- [ ] e | (e)
explanation: After the switch opens and the capacitor charges fully, the current through 3 Ω is zero, so v(∞) = 10 V.
hint: Use the labels and reference directions in the original question.
:::

:::mcq
id: circ-book-review-7-7
title: Chapter 7 · Textbook review 7.7
kicker: Choose the correct answer
reference: [Original textbook · review 7.7, p. 300](/library/395309.pdf#page=323)
question: ![Complete original review question 7.7 with all printed choices and any required diagram](assets/lessons/circuits/source-crops/circ-book-review-7-7.webp) Select the correct answer.
- [ ] a | (a)
- [ ] b | (b)
- [x] c | (c)
- [ ] d | (d)
- [ ] e | (e)
explanation: Before switching, the inductor is a short at DC; current division gives 10 × 2/(2 + 3) = 4 A.
hint: Use the labels and reference directions in the original question.
:::

:::mcq
id: circ-book-review-7-8
title: Chapter 7 · Textbook review 7.8
kicker: Choose the correct answer
reference: [Original textbook · review 7.8, p. 300](/library/395309.pdf#page=323)
question: ![Complete original review question 7.8 with all printed choices and any required diagram](assets/lessons/circuits/source-crops/circ-book-review-7-8.webp) Select the correct answer.
- [ ] a | (a)
- [ ] b | (b)
- [ ] c | (c)
- [ ] d | (d)
- [x] e | (e)
explanation: After switching, the parallel short leaves the inductor current to decay to zero.
hint: Use the labels and reference directions in the original question.
:::

:::mcq
id: circ-book-review-7-9
title: Chapter 7 · Textbook review 7.9
kicker: Choose the correct answer
reference: [Original textbook · review 7.9, p. 300](/library/395309.pdf#page=323)
question: ![Complete original review question 7.9 with all printed choices and any required diagram](assets/lessons/circuits/source-crops/circ-book-review-7-9.webp) Select the correct answer combination.
- [x] a | (c) and (d)
- [ ] b | (b) only
- [ ] c | (c) only
- [ ] d | (a) and (e)
explanation: Both 2u(−t) + 4u(t) and 2 + 2u(t) represent 2 V before switching and 4 V after switching.
hint: Use the labels and reference directions in the original question.
:::

:::mcq
id: circ-book-review-7-10
title: Chapter 7 · Textbook review 7.10
kicker: Choose the correct answer
reference: [Original textbook · review 7.10, p. 300](/library/395309.pdf#page=323)
question: ![Complete original review question 7.10 with all printed choices and any required diagram](assets/lessons/circuits/source-crops/circ-book-review-7-10.webp) Select the correct answer.
- [ ] a | (a)
- [x] b | (b)
- [ ] c | (c)
- [ ] d | (d)
explanation: A height-2 pulse from t = 0 to t = 1 is 2u(t) − 2u(t − 1).
hint: Use the labels and reference directions in the original question.
:::`};export{e as default};