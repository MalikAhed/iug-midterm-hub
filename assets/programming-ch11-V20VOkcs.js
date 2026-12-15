var e={id:`programming-ch11`,title:`Chapter 11 · Multidimensional lists`,summary:`431–455 · Moodle textbook and lecture-slide MCQ practice.`,subjectId:`programming`,reward:0,status:`published`,authoringSource:`:::mcq
id: prog-ch11-01
title: Chapter 11 · matrix literal
kicker: Choose the correct answer
reference: [Local PDF, p. 432](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392376)
question: How is a 2×3 matrix commonly represented?
- [x] a | [[a, b, c], [d, e, f]]
- [ ] b | [a, b, c, d, e, f] only
- [ ] c | {[a, b], [c, d]}
- [ ] d | (a:b:c)
explanation: A list of two row lists represents two rows of three values.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch11-02
title: Chapter 11 · nested index
kicker: Choose the correct answer
reference: [Local PDF, p. 434](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392376)
question: For \`m = [[1,2],[3,4]]\`, what is \`m[1][0]\`?
- [x] a | 3
- [ ] b | 1
- [ ] c | 2
- [ ] d | 4
explanation: m[1] is [3,4], then index 0 selects 3.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch11-03
title: Chapter 11 · row traversal
kicker: Choose the correct answer
reference: [Local PDF, p. 436](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392376)
question: Which loop visits each row in matrix m?
- [x] a | for row in m:
- [ ] b | for row in m[0]:
- [ ] c | for row in len(m):
- [ ] d | for row in matrix:
explanation: Iterating over m yields each row list.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch11-04
title: Chapter 11 · rectangular shape
kicker: Choose the correct answer
reference: [Local PDF, p. 438](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392376)
question: A rectangular matrix has…
- [x] a | The same number of columns in every row
- [ ] b | Only one row
- [ ] c | No nested lists
- [ ] d | Different types only
explanation: Rectangular data has a consistent row width.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch11-05
title: Chapter 11 · aliasing rows
kicker: Choose the correct answer
reference: [Local PDF, p. 440](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392376)
question: Why is \`[[0] * 3] * 2\` risky for independent rows?
- [x] a | Both rows reference the same inner list
- [ ] b | It creates too many columns
- [ ] c | It is a tuple
- [ ] d | It cannot contain zero
explanation: Multiplication repeats references to one inner list.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch11-06
title: Chapter 11 · nested comprehension
kicker: Choose the correct answer
reference: [Local PDF, p. 443](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392376)
question: What does \`[[0 for c in range(2)] for r in range(3)]\` create?
- [x] a | Three independent rows of two zeros
- [ ] b | Two rows of three zeros sharing one list
- [ ] c | One row
- [ ] d | A dictionary
explanation: The outer comprehension creates a fresh row each time.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch11-07
title: Chapter 11 · dimensions
kicker: Choose the correct answer
reference: [Local PDF, p. 446](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392376)
question: How many elements are in a 3×4 matrix?
- [x] a | 12
- [ ] b | 7
- [ ] c | 9
- [ ] d | 34
explanation: Multiply rows by columns: 3×4 = 12.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch11-08
title: Chapter 11 · matrix update
kicker: Choose the correct answer
reference: [Local PDF, p. 448](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392376)
question: What does \`m[0][1] = 9\` change?
- [x] a | The second value in the first row
- [ ] b | The first value in the second row
- [ ] c | Every value
- [ ] d | The number of rows
explanation: Indexing selects row 0 then column 1.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch11-09
title: Chapter 11 · transpose idea
kicker: Choose the correct answer
reference: [Local PDF, p. 451](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392376)
question: A matrix transpose swaps…
- [x] a | Rows and columns
- [ ] b | Values and types
- [ ] c | Only diagonal values
- [ ] d | Lists and tuples
explanation: The transpose turns each column into a row.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch11-10
title: Chapter 11 · nested iteration
kicker: Choose the correct answer
reference: [Local PDF, p. 454](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392376)
question: Why are two loops often used to print a matrix?
- [x] a | One loop handles rows and one handles columns
- [ ] b | One loop compiles Python
- [ ] c | It avoids indexing
- [ ] d | It makes the matrix one-dimensional
explanation: Nested loops map naturally to row and column traversal.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-extra-ch11-01
title: Chapter 11 · nested indexing
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 435](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 11 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392376) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: For \`m=[[4,5,6],[7,8,9]]\`, what is \`m[1][2]\`?
- [x] a | 9
- [ ] b | 6
- [ ] c | 8
- [ ] d | 7
explanation: Row 1 is [7,8,9], and column 2 selects 9.
hint: Apply the outer index first, then the inner index.
:::

:::mcq
id: prog-extra-ch11-02
title: Chapter 11 · independent rows
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 441](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 11 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392376) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: Which expression creates three independent rows of two zeros?
- [x] a | [[0 for c in range(2)] for r in range(3)]
- [ ] b | [[0]*2]*3
- [ ] c | [0 for r in range(3)]
- [ ] d | [[0,0,0]]*2
explanation: The nested comprehension creates a new inner list for each row.
hint: Repeated list multiplication can alias the same inner list.
:::

:::mcq
id: prog-extra-ch11-03
title: Chapter 11 · matrix sum
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 445](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 11 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392376) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: What is the sum of all entries in \`[[1,2],[3,4]]\`?
- [x] a | 10
- [ ] b | 6
- [ ] c | 4
- [ ] d | 24
explanation: Add the four entries: 1+2+3+4 = 10.
hint: Traverse both rows and both columns.
:::

:::mcq
id: prog-extra-ch11-04
title: Chapter 11 · dimensions
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 447](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 11 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392376) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: How many entries are in a 4×3 matrix?
- [x] a | 12
- [ ] b | 7
- [ ] c | 16
- [ ] d | 43
explanation: Rows times columns gives 4×3 = 12 entries.
hint: A matrix dimension is row count multiplied by column count.
:::

:::mcq
id: prog-extra-ch11-05
title: Chapter 11 · row mutation
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 449](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 11 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392376) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: After \`m=[[1,2],[3,4]]; m[0].append(5)\`, what is \`m\`?
- [x] a | [[1,2,5],[3,4]]
- [ ] b | [[1,2],[3,4,5]]
- [ ] c | [[5,1,2],[3,4]]
- [ ] d | [[1,2],[3,4]]
explanation: \`m[0]\` is the first row, so append adds 5 to that row.
hint: Index the row before applying the list method.
:::

:::mcq
id: prog-extra-ch11-06
title: Chapter 11 · transpose shape
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 452](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 11 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392376) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: A 2×3 matrix has what shape after transposition?
- [x] a | 3×2
- [ ] b | 2×3
- [ ] c | 5×1
- [ ] d | 6×1
explanation: Transposition exchanges rows and columns.
hint: Swap the two dimensions.
:::

:::mcq
id: prog-book-checkpoint-11-1
title: Chapter 11 · Textbook checkpoint 11.1
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 11.1, p. 365](/library/392320.pdf#page=385)
question: ![Complete original checkpoint 11.1, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-11-1.webp) Select the correct response.
- [x] a | [[0 for _ in range(4)] for _ in range(3)]
- [ ] b | [[0 for _ in range(3)] for _ in range(4)]
- [ ] c | [0 for _ in range(12)]
- [ ] d | [[0, 0], [0, 0], [0, 0]]
explanation: The outer comprehension creates three independent rows, each containing four zeros.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-11-2
title: Chapter 11 · Textbook checkpoint 11.2
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 11.2, p. 365](/library/392320.pdf#page=385)
question: ![Complete original checkpoint 11.2, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-11-2.webp) Select the correct response.
- [x] a | Yes; different rows may contain different numbers of elements.
- [ ] b | No; every nested list must be rectangular.
- [ ] c | Only tuples can have different row lengths.
- [ ] d | Python lists cannot be nested.
explanation: A list of lists can be ragged because each row is a separate list.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-11-3
title: Chapter 11 · Textbook checkpoint 11.3
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 11.3, p. 365](/library/392320.pdf#page=385)
question: ![Complete original checkpoint 11.3, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-11-3.webp) Select the correct response.
- [x] a | [[2, 1, 1], [1, 1, 1], [1, 1, 1]]
- [ ] b | [[2, 1, 1], [2, 1, 1], [2, 1, 1]]
- [ ] c | [[1, 1, 1], [1, 1, 1], [1, 1, 1]]
- [ ] d | [2, 1, 1]
explanation: Each append creates a new row, so changing the first row does not change the others.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-11-4
title: Chapter 11 · Textbook checkpoint 11.4
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 11.4, p. 365](/library/392320.pdf#page=385)
question: ![Complete original checkpoint 11.4, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-11-4.webp) Select the correct response.
- [x] a | First [[[1, 1, 1]], [[1, 1, 1]], [[1, 1, 1]]]; then [3, [[1, 1, 1]], [[1, 1, 1]]].
- [ ] b | First a 3×3 matrix; then every element becomes 3.
- [ ] c | Both printouts are identical.
- [ ] d | An error occurs when assigning 3 to matrix[0].
explanation: The extra brackets create nested one-row lists. A list element can then be rebound to an integer.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-11-5
title: Chapter 11 · Textbook checkpoint 11.5
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 11.5, p. 365](/library/392320.pdf#page=385)
question: ![Complete original checkpoint 11.5, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-11-5.webp) Select the correct response.
- [x] a | [[1, 2, 3], [4, 5], [6, 7, 8, 9]]
- [ ] b | [[1, 2, 3], [4, 5, 0], [6, 7, 8]]
- [ ] c | An error because the row lengths differ.
- [ ] d | [1, 2, 3, 4, 5, 6, 7, 8, 9]
explanation: append adds each whole row as one list element; ragged rows are valid.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-11-6
title: Chapter 11 · Textbook checkpoint 11.6
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 11.6, p. 366](/library/392320.pdf#page=386)
question: ![Complete original checkpoint 11.6, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-11-6.webp) Select the correct response.
- [x] a | Lines: 00; 01; 11; 12
- [ ] b | Lines: 00; 01; 00; 01
- [ ] c | Lines: 11; 12; 22; 23
- [ ] d | Lines: 0 0; 0 1; 1 1; 1 2
explanation: printM uses an empty separator within rows; f increments every matrix entry once.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-11-7
title: Chapter 11 · Textbook checkpoint 11.7
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 11.7, p. 380](/library/392320.pdf#page=400)
question: ![Complete original checkpoint 11.7, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-11-7.webp) Select the correct response.
- [x] a | Lines: 00; 01; 00; 01; 11; 12; 11; 12
- [ ] b | Lines: 00; 01; 00; 01; 00; 01; 00; 01
- [ ] c | Lines: 11; 12; 11; 12; 22; 23; 22; 23
- [ ] d | An IndexError occurs for this specific 2×2×2 list.
explanation: Both 2×2 slices are printed before and after incrementing every entry once.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-11-3-independent-row
title: Chapter 11 · Textbook checkpoint 11.3 · independent row
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 11.3, p. 365](/library/392320.pdf#page=385)
question: ![Complete original checkpoint 11.3, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-11-3.webp) After the assignment shown, what is matrix[1][0]?
- [x] a | 1
- [ ] b | 2
- [ ] c | 0
- [ ] d | IndexError
explanation: The second row is independent of the first row.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-11-4-element-type
title: Chapter 11 · Textbook checkpoint 11.4 · element type
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 11.4, p. 365](/library/392320.pdf#page=385)
question: ![Complete original checkpoint 11.4, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-11-4.webp) After the last assignment shown, what is the type of matrix[0]?
- [x] a | int
- [ ] b | list
- [ ] c | tuple
- [ ] d | str
explanation: The assignment matrix[0] = 3 replaces the first outer element with an integer.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-11-5-row-lengths
title: Chapter 11 · Textbook checkpoint 11.5 · row lengths
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 11.5, p. 365](/library/392320.pdf#page=385)
question: ![Complete original checkpoint 11.5, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-11-5.webp) What are the lengths of the three rows, in order?
- [x] a | 3, 2, 4
- [ ] b | 3, 3, 3
- [ ] c | 1, 2, 3
- [ ] d | 3, 2, 3
explanation: The three appended rows have three, two, and four entries.
hint: Read the complete source prompt and trace the values in order.
:::`};export{e as default};