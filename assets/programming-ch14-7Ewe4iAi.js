var e={id:`programming-ch14`,title:`Chapter 14 · Tuples, sets, and dictionaries`,summary:`491–525 · Moodle textbook and lecture-slide MCQ practice.`,subjectId:`programming`,reward:0,status:`published`,authoringSource:`:::mcq
id: prog-ch14-01
title: Chapter 14 · tuple
kicker: Choose the correct answer
reference: [Local PDF, p. 492](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392380)
question: Which creates a one-element tuple?
- [x] a | (5,)
- [ ] b | (5)
- [ ] c | [5]
- [ ] d | {5}
explanation: The trailing comma distinguishes a one-element tuple from parentheses.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch14-02
title: Chapter 14 · immutability
kicker: Choose the correct answer
reference: [Local PDF, p. 495](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392380)
question: What is a key property of tuples?
- [x] a | Their elements cannot be changed in place
- [ ] b | They are always sorted
- [ ] c | They contain only strings
- [ ] d | They cannot be iterated
explanation: Tuples are immutable sequences.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch14-03
title: Chapter 14 · set
kicker: Choose the correct answer
reference: [Local PDF, p. 499](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392380)
question: What does a set guarantee about duplicate values?
- [x] a | Duplicates are removed
- [ ] b | Duplicates are counted twice
- [ ] c | Values stay sorted
- [ ] d | Every value has an index
explanation: Sets store unique elements.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch14-04
title: Chapter 14 · set union
kicker: Choose the correct answer
reference: [Local PDF, p. 502](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392380)
question: Which operation combines all elements of sets A and B?
- [x] a | A | B
- [ ] b | A & B
- [ ] c | A - B
- [ ] d | A / B
explanation: | is set union; & is intersection.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch14-05
title: Chapter 14 · set intersection
kicker: Choose the correct answer
reference: [Local PDF, p. 504](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392380)
question: Which operation keeps elements common to A and B?
- [x] a | A & B
- [ ] b | A | B
- [ ] c | A ^ B
- [ ] d | A + B
explanation: & computes intersection.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch14-06
title: Chapter 14 · dictionary
kicker: Choose the correct answer
reference: [Local PDF, p. 507](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392380)
question: A dictionary stores data as…
- [x] a | Key–value pairs
- [ ] b | Only positional values
- [ ] c | Rows and columns only
- [ ] d | Characters and bytes only
explanation: Mappings retrieve values by keys.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch14-07
title: Chapter 14 · dictionary lookup
kicker: Choose the correct answer
reference: [Local PDF, p. 510](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392380)
question: For \`d={'id':7}\`, what is \`d['id']\`?
- [x] a | 7
- [ ] b | 'id'
- [ ] c | True
- [ ] d | None always
explanation: The key id maps to the value 7.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch14-08
title: Chapter 14 · missing key
kicker: Choose the correct answer
reference: [Local PDF, p. 513](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392380)
question: What does \`d['missing']\` normally raise?
- [x] a | KeyError
- [ ] b | IndexError
- [ ] c | ValueError
- [ ] d | NameError
explanation: Bracket lookup requires an existing key.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch14-09
title: Chapter 14 · get
kicker: Choose the correct answer
reference: [Local PDF, p. 517](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392380)
question: Why use \`d.get('x', 0)\`?
- [x] a | It supplies 0 if x is absent
- [ ] b | It deletes x
- [ ] c | It sorts d
- [ ] d | It forces x to be an integer
explanation: get avoids KeyError by providing a default.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch14-10
title: Chapter 14 · unpacking
kicker: Choose the correct answer
reference: [Local PDF, p. 522](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392380)
question: What does \`a, b = (1, 2)\` do?
- [x] a | Assigns 1 to a and 2 to b
- [ ] b | Creates a set
- [ ] c | Swaps names automatically
- [ ] d | Raises TypeError
explanation: Sequence unpacking assigns corresponding elements.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-extra-ch14-01
title: Chapter 14 · tuple unpacking
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 493](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 14 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392380) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: What are \`x\` and \`y\` after \`x, y = (8, 3)\`?
- [x] a | x=8, y=3
- [ ] b | x=3, y=8
- [ ] c | x=(8,3), y=None
- [ ] d | A ValueError
explanation: Unpacking assigns corresponding tuple positions from left to right.
hint: Match the first element to the first name.
:::

:::mcq
id: prog-extra-ch14-02
title: Chapter 14 · set intersection
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 505](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 14 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392380) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: If \`A={1,2,3}\` and \`B={2,3,4}\`, what is \`A & B\`?
- [x] a | {2, 3}
- [ ] b | {1, 2, 3, 4}
- [ ] c | {1}
- [ ] d | {4}
explanation: Intersection keeps values present in both sets.
hint: Use \`&\` for common elements and \`|\` for all elements.
:::

:::mcq
id: prog-extra-ch14-03
title: Chapter 14 · set uniqueness
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 500](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 14 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392380) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: What is \`len({2,2,4,5,5})\`?
- [x] a | 3
- [ ] b | 5
- [ ] c | 2
- [ ] d | 0
explanation: A set stores each distinct value once: {2,4,5}.
hint: Remove duplicate literals before counting.
:::

:::mcq
id: prog-extra-ch14-04
title: Chapter 14 · dictionary update
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 508](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 14 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392380) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: After \`d={'a':1}; d['b']=2\`, what is \`len(d)\`?
- [x] a | 2
- [ ] b | 1
- [ ] c | 3
- [ ] d | 0
explanation: The assignment adds a second key–value pair.
hint: Count keys, not characters or values.
:::

:::mcq
id: prog-extra-ch14-05
title: Chapter 14 · safe lookup
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 518](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 14 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392380) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: What does \`{'a':1}.get('b', 0)\` return?
- [x] a | 0
- [ ] b | 1
- [ ] c | None always
- [ ] d | KeyError
explanation: get returns the supplied default when the key is absent.
hint: Bracket lookup raises; get can provide a fallback.
:::

:::mcq
id: prog-extra-ch14-06
title: Chapter 14 · dictionary membership
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 511](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 14 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392380) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: For \`d={'id':7}\`, what does \`'id' in d\` test?
- [x] a | Whether 'id' is a key
- [ ] b | Whether 7 is a key
- [ ] c | Whether d has one value
- [ ] d | Whether the dictionary is sorted
explanation: Membership on a dictionary tests keys by default.
hint: Dictionary membership differs from searching its values.
:::

:::mcq
id: prog-book-checkpoint-14-1
title: Chapter 14 · Textbook checkpoint 14.1
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 14.1, p. 478](/library/392320.pdf#page=498)
question: ![Complete original checkpoint 14.1, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-14-1.webp) Select the correct response.
- [x] a | Lists are mutable; tuples are immutable. Convert with tuple(a_list) and list(a_tuple).
- [ ] b | Lists and tuples are both immutable.
- [ ] c | Convert with set only.
- [ ] d | Tuples cannot contain numbers.
explanation: The constructors convert an iterable while the container types differ in mutability.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-14-2
title: Chapter 14 · Textbook checkpoint 14.2
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 14.2, p. 478](/library/392320.pdf#page=498)
question: ![Complete original checkpoint 14.2, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-14-2.webp) Select the correct response.
- [x] a | Tuples have no append or remove methods and do not allow item assignment.
- [ ] b | All three operations are valid.
- [ ] c | Only append is valid.
- [ ] d | Only item assignment is valid.
explanation: All three proposed mutations conflict with tuple immutability.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-14-3
title: Chapter 14 · Textbook checkpoint 14.3
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 14.3, p. 478](/library/392320.pdf#page=498)
question: ![Complete original checkpoint 14.3, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-14-3.webp) Select the correct response.
- [x] a | Yes; t1 is rebound to the tuple referenced by t2.
- [ ] b | No; tuple names cannot be reassigned.
- [ ] c | It concatenates the two tuples.
- [ ] d | It changes the contents of the first tuple.
explanation: Immutability restricts object contents, not rebinding a variable name.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-14-4
title: Chapter 14 · Textbook checkpoint 14.4
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 14.4, p. 478](/library/392320.pdf#page=498)
question: ![Complete original checkpoint 14.4, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-14-4.webp) Choose all six printed results in order.
- [x] a | (1, 2, 3, 7, 9, 0, 5); 1; (2, 3); 5; (1, 2, 3, 7, 9, 0); (2, 3, 7, 9, 0)
- [ ] b | (1, 2, 3, 7, 9, 0, 5); 1; (2, 3, 7); 5; (1, 2, 3, 7, 9, 0); (2, 3, 7, 9, 0)
- [ ] c | (1, 2, 3, 7, 9, 0, 5); 2; (2, 3); 0; (1, 2, 3, 7, 9, 0); (2, 3, 7, 9, 0)
- [ ] d | An error occurs because tuples do not support slices.
explanation: Tuple indexing starts at zero, negative indices count backward, and slices exclude their stop.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-14-5
title: Chapter 14 · Textbook checkpoint 14.5
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 14.5, p. 478](/library/392320.pdf#page=498)
question: ![Complete original checkpoint 14.5, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-14-5.webp) Select the correct response.
- [x] a | 9, 0, 27, 7
- [ ] b | 9, 1, 27, 7
- [ ] c | 9, 0, 28, 7
- [ ] d | 7, 0, 27, 6
explanation: The maximum is 9, minimum 0, total 27, and length 7.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-14-6
title: Chapter 14 · Textbook checkpoint 14.6
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 14.6, p. 478](/library/392320.pdf#page=498)
question: ![Complete original checkpoint 14.6, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-14-6.webp) Select the correct response.
- [x] a | False, True, False, True
- [ ] b | True, False, True, False
- [ ] c | False, True, True, False
- [ ] d | False, False, False, False
explanation: The first different elements are 2 and 3, so t1 is lexicographically smaller than t2.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-14-7
title: Chapter 14 · Textbook checkpoint 14.7
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 14.7, p. 483](/library/392320.pdf#page=503)
question: ![Complete original checkpoint 14.7, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-14-7.webp) Select the correct response.
- [x] a | set()
- [ ] b | {}
- [ ] c | []
- [ ] d | ()
explanation: An empty brace literal is a dictionary; set() creates an empty set.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-14-8
title: Chapter 14 · Textbook checkpoint 14.8
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 14.8, p. 483](/library/392320.pdf#page=503)
question: ![Complete original checkpoint 14.8, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-14-8.webp) Select the correct response.
- [x] a | Yes. Lists and tuples can mix types; set elements must additionally be hashable.
- [ ] b | No container may mix types.
- [ ] c | Only lists may mix types.
- [ ] d | Every set element must be an integer.
explanation: Mixed types are allowed, but mutable lists and sets cannot be elements of a set.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-14-9
title: Chapter 14 · Textbook checkpoint 14.9
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 14.9, p. 483](/library/392320.pdf#page=503)
question: ![Complete original checkpoint 14.9, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-14-9.webp) Select the correct response.
- [x] a | The first and fourth set constructions are valid.
- [ ] b | All four are valid.
- [ ] c | Only the second is valid.
- [ ] d | Only the third is valid.
explanation: Integers and tuples of integers are hashable; lists and sets are not.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-14-10
title: Chapter 14 · Textbook checkpoint 14.10
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 14.10, p. 483](/library/392320.pdf#page=503)
question: ![Complete original checkpoint 14.10, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-14-10.webp) Select the correct response.
- [x] a | Lists preserve sequence and duplicates; sets hold distinct hashable elements. Convert with set(lst), list(s), and tuple(s).
- [ ] b | Sets preserve duplicates and indexed positions.
- [ ] c | Use list to create every container type.
- [ ] d | A set cannot be converted to a tuple.
explanation: Set conversion removes duplicates and does not provide list-like positional indexing.
hint: Read the complete source prompt and trace the values in order.
:::`};export{e as default};