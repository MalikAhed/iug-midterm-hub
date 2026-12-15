var e={id:`programming-ch10`,title:`Chapter 10 · Lists`,summary:`381–430 · Moodle textbook and lecture-slide MCQ practice.`,subjectId:`programming`,reward:0,status:`published`,authoringSource:`:::mcq
id: prog-ch10-01
title: Chapter 10 · list literal
kicker: Choose the correct answer
reference: [Local PDF, p. 382](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370)
question: Which creates a list containing 2, 4, and 6?
- [x] a | [2, 4, 6]
- [ ] b | (2, 4, 6)
- [ ] c | {2, 4, 6}
- [ ] d | <2, 4, 6>
explanation: Square brackets create a list.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch10-02
title: Chapter 10 · append
kicker: Choose the correct answer
reference: [Local PDF, p. 386](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370)
question: What does \`items.append(x)\` do?
- [x] a | Adds x at the end of items
- [ ] b | Adds x at the beginning only
- [ ] c | Sorts items
- [ ] d | Removes x
explanation: append mutates the list by adding one element at its end.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch10-03
title: Chapter 10 · indexing
kicker: Choose the correct answer
reference: [Local PDF, p. 390](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370)
question: What is \`nums[-1]\`?
- [x] a | The last element
- [ ] b | The first element
- [ ] c | The list length
- [ ] d | An invalid index always
explanation: Negative indices count from the end.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch10-04
title: Chapter 10 · slicing
kicker: Choose the correct answer
reference: [Local PDF, p. 395](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370)
question: What does \`a[1:3]\` contain?
- [x] a | Elements at indices 1 and 2
- [ ] b | Indices 1 through 3
- [ ] c | Only index 3
- [ ] d | The whole list
explanation: The stop index is excluded.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch10-05
title: Chapter 10 · aliasing
kicker: Choose the correct answer
reference: [Local PDF, p. 400](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370)
question: After \`b = a\`, what does b reference?
- [x] a | The same list object as a
- [ ] b | A guaranteed deep copy
- [ ] c | An integer length
- [ ] d | Nothing
explanation: Assignment copies the reference, so mutating b can mutate a.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch10-06
title: Chapter 10 · copy
kicker: Choose the correct answer
reference: [Local PDF, p. 405](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370)
question: Which makes a shallow copy of list a?
- [x] a | a.copy()
- [ ] b | copy(a, deep=True)
- [ ] c | a.clone(deep)
- [ ] d | list.share(a)
explanation: copy() creates a new outer list.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch10-07
title: Chapter 10 · membership
kicker: Choose the correct answer
reference: [Local PDF, p. 410](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370)
question: What does \`x in items\` test?
- [x] a | Whether x occurs as an element
- [ ] b | Whether x is the list length
- [ ] c | Whether items is sorted
- [ ] d | Whether x is a dictionary key only
explanation: in performs a membership test on the list.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch10-08
title: Chapter 10 · sort
kicker: Choose the correct answer
reference: [Local PDF, p. 415](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370)
question: What does \`items.sort()\` return?
- [x] a | None while sorting the list in place
- [ ] b | A new sorted list always
- [ ] c | The largest element
- [ ] d | A Boolean
explanation: sort mutates the list and returns None.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch10-09
title: Chapter 10 · comprehension
kicker: Choose the correct answer
reference: [Local PDF, p. 421](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370)
question: What does \`[x * 2 for x in [1, 2, 3]]\` produce?
- [x] a | [2, 4, 6]
- [ ] b | [1, 2, 3, 2]
- [ ] c | [1, 4, 9]
- [ ] d | 6
explanation: The comprehension doubles each source element.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch10-10
title: Chapter 10 · list length
kicker: Choose the correct answer
reference: [Local PDF, p. 427](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370)
question: What is \`len([10, 20, 30, 40])\`?
- [x] a | 4
- [ ] b | 3
- [ ] c | 40
- [ ] d | 0
explanation: len counts elements, not the final value.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-search-linear
title: Linear search
kicker: Choose the correct answer
reference: [Lecture slides · p. 50](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370)
question: A linear search scans [9, 2, 7, 2] from the left and stops at the first 2. How many elements does it inspect?
- [x] a | 2
- [ ] b | 1
- [ ] c | 3
- [ ] d | 4
explanation: It compares 9 and then 2, where the search stops.
hint: Linear search
:::

:::mcq
id: prog-search-binary
title: Binary search
kicker: Choose the correct answer
reference: [Lecture slides · p. 58](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370)
question: In [2, 5, 8, 11, 14, 17, 20], binary search first compares 17 with 11. Which sublist can still contain 17?
- [ ] a | [2, 5, 8, 11]
- [x] b | [14, 17, 20]
- [ ] c | [2, 5, 8]
- [ ] d | [8, 11, 14]
explanation: The list is sorted and 17 exceeds 11, so only positions to the right are candidates.
hint: Binary search
:::

:::mcq
id: prog-sort-selection
title: Selection sort
kicker: Choose the correct answer
reference: [Lecture slides · p. 67](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370)
question: Starting with [4, 2, 3, 1], selection sort swaps the smallest remaining element into the first position. What is the list after this pass?
- [ ] a | [2, 3, 1, 4]
- [ ] b | [4, 2, 1, 3]
- [x] c | [1, 2, 3, 4]
- [ ] d | [2, 4, 3, 1]
explanation: The minimum is 1 at index 3. Swapping it with 4 leaves the two middle positions unchanged.
hint: Selection sort
:::

:::mcq
id: prog-sort-insertion
title: Insertion sort
kicker: Choose the correct answer
reference: [Lecture slides · p. 91](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370)
question: The sorted prefix is [2, 6, 9] and the next item is 5. Which values shift right when insertion sort inserts 5?
- [ ] a | 2 and 6
- [ ] b | Only 9
- [ ] c | 2, 6 and 9
- [x] d | 6 and 9
explanation: Only prefix values greater than 5 shift right. The new prefix is [2, 5, 6, 9].
hint: Insertion sort
:::

:::mcq
id: prog-extra-ch10-01
title: Chapter 10 · list mutation
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 387](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 10 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: After \`a=[1,2]; a.append(3)\`, what is \`a\`?
- [x] a | [1, 2, 3]
- [ ] b | [1, 2]
- [ ] c | [3, 1, 2]
- [ ] d | None
explanation: append mutates the existing list by adding one element at its end.
hint: \`append\` changes the list in place.
:::

:::mcq
id: prog-extra-ch10-02
title: Chapter 10 · aliasing trace
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 401](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 10 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: After \`a=[1,2]; b=a; b[0]=9\`, what is \`a[0]\`?
- [x] a | 9
- [ ] b | 1
- [ ] c | 0
- [ ] d | An error
explanation: b and a refer to the same list object, so the mutation is visible through both names.
hint: Assignment copies a reference, not a list.
:::

:::mcq
id: prog-extra-ch10-03
title: Chapter 10 · slice copy
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 396](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 10 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: What is \`a[1:4]\` for \`a=[0,1,2,3,4]\`?
- [x] a | [1, 2, 3]
- [ ] b | [1, 2, 3, 4]
- [ ] c | [0, 1, 2]
- [ ] d | [2, 3, 4]
explanation: The start index is included and the stop index 4 is excluded.
hint: Write the selected indices explicitly.
:::

:::mcq
id: prog-extra-ch10-04
title: Chapter 10 · sort versus sorted
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 416](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 10 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: Which expression returns a new sorted list while leaving \`a\` unchanged?
- [x] a | sorted(a)
- [ ] b | a.sort()
- [ ] c | a.order()
- [ ] d | sort(a, in_place=True)
explanation: \`sorted\` creates a new list; \`list.sort()\` mutates the original and returns None.
hint: Look for the operation that returns a value instead of mutating in place.
:::

:::mcq
id: prog-extra-ch10-05
title: Chapter 10 · comprehension filter
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 423](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 10 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: What is \`[x for x in range(6) if x % 2]\`?
- [x] a | [1, 3, 5]
- [ ] b | [0, 2, 4]
- [ ] c | [2, 4, 6]
- [ ] d | [0, 1, 2, 3, 4, 5]
explanation: Odd integers have a nonzero remainder when divided by 2.
hint: The expression after \`if\` is a truth test.
:::

:::mcq
id: prog-extra-ch10-06
title: Chapter 10 · pop result
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 408](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 10 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392370) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: For \`a=['x','y','z']\`, what does \`a.pop(1)\` return?
- [x] a | 'y'
- [ ] b | 'x'
- [ ] c | ['x','z']
- [ ] d | None
explanation: Index 1 contains 'y'; pop removes and returns that element.
hint: Distinguish the returned element from the list left behind.
:::

:::mcq
id: prog-book-checkpoint-10-1
title: Chapter 10 · Textbook checkpoint 10.1
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 10.1, p. 323](/library/392320.pdf#page=343)
question: ![Complete original checkpoint 10.1, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-10-1.webp) Select the correct response.
- [x] a | [] and [1, 32, 2]
- [ ] b | {} and {1, 32, 2}
- [ ] c | () and (1, 32, 2)
- [ ] d | list and list(1, 32, 2)
explanation: Square brackets construct list literals, including the empty list.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-10-2
title: Chapter 10 · Textbook checkpoint 10.2
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 10.2, p. 323](/library/392320.pdf#page=343)
question: ![Complete original checkpoint 10.2, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-10-2.webp) Select the correct response.
- [x] a | 6 elements; first index 0; last index 5; lst[2] = 12; lst[-2] = 10.
- [ ] b | 6 elements; first 1; last 6; lst[2] = 1; lst[-2] = 14.
- [ ] c | 5 elements; first 0; last 4; lst[2] = 12; lst[-2] = 0.
- [ ] d | 6 elements; first 0; last 6; lst[2] = 14; lst[-2] = 1.
explanation: Indexing starts at zero; a negative index counts back from the end.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-10-4
title: Chapter 10 · Textbook checkpoint 10.4
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 10.4, p. 323](/library/392320.pdf#page=343)
question: ![Complete original checkpoint 10.4, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-10-4.webp) Choose the six results in the printed order.
- [x] a | 1, 2, 5, 30, 0, 34
- [ ] b | 2, 1, 5, 30, 0, 34
- [ ] c | 1, 2, 4, 30, 1, 34
- [ ] d | 1, 2, 5, 30, 0, 33
explanation: The first 1 is at index 1, it occurs twice, and the five values sum to 34.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-10-6
title: Chapter 10 · Textbook checkpoint 10.6
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 10.6, p. 324](/library/392320.pdf#page=344)
question: ![Complete original checkpoint 10.6, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-10-6.webp) Select the correct response.
- [x] a | [30, 2]; [0, 2, 4, 6, 8]; [10, 8, 6, 4, 2]
- [ ] b | [30, 1, 2]; [0, 2, 4, 6, 8, 10]; [10, 8, 6, 4, 2, 0]
- [ ] c | [2]; [2, 4, 6, 8]; [8, 6, 4, 2]
- [ ] d | [30, 2]; [0, 1, 2, 3, 4]; [10, 9, 8, 7, 6]
explanation: The filter keeps values strictly greater than 1, and each range excludes its stop.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-10-7
title: Chapter 10 · Textbook checkpoint 10.7
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 10.7, p. 324](/library/392320.pdf#page=344)
question: ![Complete original checkpoint 10.7, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-10-7.webp) Choose the six Boolean results in the printed order.
- [x] a | False, False, False, True, True, True
- [ ] b | True, True, False, True, False, False
- [ ] c | False, True, True, False, True, False
- [ ] d | True, False, True, False, True, False
explanation: Lists compare lexicographically; the first values 30 and 1 determine their ordering.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-10-8
title: Chapter 10 · Textbook checkpoint 10.8
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 10.8, p. 324](/library/392320.pdf#page=344)
question: ![Complete original checkpoint 10.8, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-10-8.webp) Select the correct response.
- [x] a | (a) False, (b) False, (c) True, (d) True
- [ ] b | True, True, False, False
- [ ] c | False, True, True, False
- [ ] d | True, False, False, True
explanation: Lists may contain mixed types and duplicates, can resize, and support indexing.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-10-9
title: Chapter 10 · Textbook checkpoint 10.9
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 10.9, p. 324](/library/392320.pdf#page=344)
question: ![Complete original checkpoint 10.9, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-10-9.webp) Select the correct response.
- [x] a | Both list1 and list2 are [22, 43].
- [ ] b | list1 is [22, 43]; list2 is [1, 43].
- [ ] c | Both remain [1, 43].
- [ ] d | list1 is [1, 43]; list2 is [22, 43].
explanation: The assignment shares the same list object, so mutation is visible through both names.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-10-10
title: Chapter 10 · Textbook checkpoint 10.10
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 10.10, p. 324](/library/392320.pdf#page=344)
question: ![Complete original checkpoint 10.10, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-10-10.webp) Select the correct response.
- [x] a | list1 is [22, 43]; list2 is [1, 43].
- [ ] b | Both are [22, 43].
- [ ] c | Both remain [1, 43].
- [ ] d | list1 is [1, 43]; list2 is [22, 43].
explanation: The comprehension creates a separate list before list1 is changed.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-10-11
title: Chapter 10 · Textbook checkpoint 10.11
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 10.11, p. 324](/library/392320.pdf#page=344)
question: ![Complete original checkpoint 10.11, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-10-11.webp) Select the correct response.
- [x] a | Use split for separated substrings; 'welcome'.split('o') is ['welc', 'me'].
- [ ] b | The result is ['welcome'].
- [ ] c | The result is ['wel', 'come'].
- [ ] d | The result is ['w', 'e', 'l', 'c', 'o', 'm', 'e'].
explanation: The separator o is removed and the remaining two substrings form the list.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-10-13
title: Chapter 10 · Textbook checkpoint 10.13
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 10.13, p. 324](/library/392320.pdf#page=344)
question: ![Complete original checkpoint 10.13, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-10-13.webp) Select the correct response.
- [x] a | IndexError
- [ ] b | The list automatically grows.
- [ ] c | None is returned.
- [ ] d | The last element is returned.
explanation: An out-of-range integer subscript raises IndexError.
hint: Read the complete source prompt and trace the values in order.
:::`};export{e as default};