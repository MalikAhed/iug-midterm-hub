var e={id:`programming-ch13`,title:`Chapter 13 · Files and exception handling`,summary:`456–490 · Moodle textbook and lecture-slide MCQ practice.`,subjectId:`programming`,reward:0,status:`published`,authoringSource:`:::mcq
id: prog-ch13-01
title: Chapter 13 · open
kicker: Choose the correct answer
reference: [Local PDF, p. 457](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379)
question: Which mode opens a text file for reading?
- [x] a | 'r'
- [ ] b | 'w'
- [ ] c | 'a'
- [ ] d | 'x'
explanation: r is the read mode.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch13-02
title: Chapter 13 · write mode
kicker: Choose the correct answer
reference: [Local PDF, p. 460](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379)
question: What is a risk of opening an existing file with mode 'w'?
- [x] a | Its previous contents are truncated
- [ ] b | It becomes read-only
- [ ] c | It is appended only
- [ ] d | It cannot be closed
explanation: w creates or truncates the file before writing.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch13-03
title: Chapter 13 · with
kicker: Choose the correct answer
reference: [Local PDF, p. 464](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379)
question: Why use \`with open(...) as f\`?
- [x] a | The file is closed automatically
- [ ] b | It disables exceptions
- [ ] c | It converts text to integers
- [ ] d | It keeps a file open forever
explanation: The context manager closes the file even if an error occurs.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch13-04
title: Chapter 13 · read
kicker: Choose the correct answer
reference: [Local PDF, p. 468](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379)
question: What does \`f.read()\` return for a text file?
- [x] a | A string containing the remaining contents
- [ ] b | A list of integers always
- [ ] c | Only the first character
- [ ] d | The file name
explanation: read consumes and returns text from the current position.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch13-05
title: Chapter 13 · exception
kicker: Choose the correct answer
reference: [Local PDF, p. 472](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379)
question: Which block handles an exception?
- [x] a | except
- [ ] b | catch
- [ ] c | handle
- [ ] d | rescue
explanation: Python uses try/except for exception handling.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch13-06
title: Chapter 13 · finally
kicker: Choose the correct answer
reference: [Local PDF, p. 476](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379)
question: When does a \`finally\` suite execute?
- [x] a | Whether or not an exception occurred
- [ ] b | Only when no exception occurs
- [ ] c | Only after return is removed
- [ ] d | Never with files
explanation: finally is used for cleanup that must happen.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch13-07
title: Chapter 13 · ValueError
kicker: Choose the correct answer
reference: [Local PDF, p. 479](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379)
question: Which error is likely from \`int('abc')\`?
- [x] a | ValueError
- [ ] b | IndexError
- [ ] c | KeyError
- [ ] d | IndentationError
explanation: The text has the right general type but invalid numeric content.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch13-08
title: Chapter 13 · file position
kicker: Choose the correct answer
reference: [Local PDF, p. 482](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379)
question: What does \`f.readline()\` return?
- [x] a | One line, usually including its newline
- [ ] b | Every line as a dictionary
- [ ] c | Only the file size
- [ ] d | A file handle
explanation: readline advances to the next line.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch13-09
title: Chapter 13 · append mode
kicker: Choose the correct answer
reference: [Local PDF, p. 485](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379)
question: What does mode 'a' do?
- [x] a | Writes at the end while preserving existing content
- [ ] b | Always truncates
- [ ] c | Reads only
- [ ] d | Creates a binary executable
explanation: Append mode positions writes at the end.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-ch13-10
title: Chapter 13 · raise
kicker: Choose the correct answer
reference: [Local PDF, p. 488](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Moodle activity](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379)
question: What does \`raise\` do?
- [x] a | Explicitly signals an exception
- [ ] b | Silently ignores errors
- [ ] c | Closes all files
- [ ] d | Repeats a loop
explanation: raise lets code report a chosen error condition.
hint: Recall the chapter definition, then trace the code carefully.
:::

:::mcq
id: prog-pickle-dump
title: Writing a pickle
kicker: Choose the correct answer
reference: [Lecture slides · p. 52](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379)
question: Which pair writes a Python list to a new binary pickle file?
- [x] a | Open with wb and call pickle.dump(items, file)
- [ ] b | Open with rb and call pickle.dump(items, file)
- [ ] c | Open with w and call pickle.load(file)
- [ ] d | Open with rb and call file.write(str(items))
explanation: Pickle writes bytes. The wb mode opens the file for binary writing and dump serializes the object.
hint: Writing a pickle
:::

:::mcq
id: prog-pickle-load
title: Reading pickled objects
kicker: Choose the correct answer
reference: [Lecture slides · p. 55](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379)
question: Two lists were written using two consecutive pickle.dump calls. With the file reopened in rb mode, how do you recover both lists in order?
- [ ] a | Call pickle.dump(file) twice
- [x] b | Call pickle.load(file) twice
- [ ] c | Call pickle.load(file) once and split the returned string
- [ ] d | Use file.readline() twice
explanation: Each load reads one serialized object and leaves the file positioned for the next one.
hint: Reading pickled objects
:::

:::mcq
id: prog-extra-ch13-01
title: Chapter 13 · file mode
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 458](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 13 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: Which mode appends new text while preserving existing file contents?
- [x] a | 'a'
- [ ] b | 'w'
- [ ] c | 'r'
- [ ] d | 'x'
explanation: Append mode writes at the end and does not truncate existing content.
hint: Compare append with write mode, which truncates.
:::

:::mcq
id: prog-extra-ch13-02
title: Chapter 13 · context manager
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 465](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 13 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: What is guaranteed after leaving \`with open('data.txt') as f:\`?
- [x] a | The file is closed
- [ ] b | The file is deleted
- [ ] c | All text is converted to numbers
- [ ] d | Exceptions are impossible
explanation: The context manager closes the handle during cleanup.
hint: \`with\` manages resources; it does not suppress every exception.
:::

:::mcq
id: prog-extra-ch13-03
title: Chapter 13 · line reading
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 469](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 13 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: If a file has three lines, what type does \`f.readlines()\` return?
- [x] a | list of strings
- [ ] b | one integer
- [ ] c | a set of bytes
- [ ] d | the file object
explanation: readlines returns a list whose elements are the lines of text.
hint: Compare \`read\`, \`readline\`, and \`readlines\`.
:::

:::mcq
id: prog-extra-ch13-04
title: Chapter 13 · exception class
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 473](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 13 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: Which exception is raised by \`values[10]\` when \`values\` has length 3?
- [x] a | IndexError
- [ ] b | KeyError
- [ ] c | ValueError
- [ ] d | FileNotFoundError
explanation: The integer index is outside the list bounds.
hint: Use IndexError for a sequence index outside its range.
:::

:::mcq
id: prog-extra-ch13-05
title: Chapter 13 · cleanup order
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 477](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 13 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: Which suite runs whether or not an exception is raised in a \`try\` statement?
- [x] a | finally
- [ ] b | except
- [ ] c | else
- [ ] d | raise
explanation: finally is intended for cleanup on both success and failure paths.
hint: \`except\` handles selected errors; \`finally\` always performs its cleanup.
:::

:::mcq
id: prog-extra-ch13-06
title: Chapter 13 · file position
kicker: Choose the correct answer
reference: [Liang Python textbook · local PDF p. 483](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392320) · [Chapter 13 slides · local PDF](https://moodle.iugaza.edu.ps/mod/resource/view.php?id=392379) · [MIT OCW 6.0001 assignments](https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/pages/assignments/) · [Berkeley CS 61A exams](https://cs61a.org/exams/)
question: After \`f.readline()\` reads one line, the next \`f.readline()\` starts at…
- [x] a | the beginning of the next line
- [ ] b | the beginning of the same line
- [ ] c | the end of the file always
- [ ] d | a random byte
explanation: A file object maintains a cursor that advances after each read.
hint: Reading is sequential unless \`seek\` moves the cursor.
:::

:::mcq
id: prog-book-checkpoint-13-1
title: Chapter 13 · Textbook checkpoint 13.1
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 13.1, p. 448](/library/392320.pdf#page=468)
question: ![Complete original checkpoint 13.1, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-13-1.webp) Select the correct response.
- [x] a | open(path, 'r'), open(path, 'w'), open(path, 'a')
- [ ] b | open(path, 'w'), open(path, 'r'), open(path, 'a')
- [ ] c | read(path), write(path), append(path)
- [ ] d | open(path, 'a'), open(path, 'r'), open(path, 'w')
explanation: r reads, w writes with truncation, and a appends.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-13-2
title: Chapter 13 · Textbook checkpoint 13.2
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 13.2, p. 448](/library/392320.pdf#page=468)
question: ![Complete original checkpoint 13.2, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-13-2.webp) Select the correct response.
- [x] a | Backslashes start escape sequences; use a raw path literal or escape the backslashes.
- [ ] b | The path cannot contain a drive letter.
- [ ] c | Reading mode must be uppercase R.
- [ ] d | The .txt suffix is invalid.
explanation: In this path, \\b and \\t are interpreted as control escapes unless protected.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-13-3
title: Chapter 13 · Textbook checkpoint 13.3
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 13.3, p. 448](/library/392320.pdf#page=468)
question: ![Complete original checkpoint 13.3, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-13-3.webp) Select the correct response.
- [x] a | Reading a missing file raises FileNotFoundError; writing an existing file with w truncates it.
- [ ] b | Reading creates the file; writing appends.
- [ ] c | Both operations always append.
- [ ] d | Neither operation can raise an error.
explanation: Read mode requires an existing path; write mode recreates the contents.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-13-4
title: Chapter 13 · Textbook checkpoint 13.4
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 13.4, p. 448](/library/392320.pdf#page=468)
question: ![Complete original checkpoint 13.4, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-13-4.webp) Select the correct response.
- [x] a | os.path.isfile(path) for an existing regular file, or os.path.exists(path) for any existing path.
- [ ] b | path.exists without creating a Path object
- [ ] c | open(path, "w") is a harmless existence test.
- [ ] d | len(path) > 0 proves the file exists.
explanation: The filesystem must be queried; testing a path string alone does not inspect the file.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-13-5
title: Chapter 13 · Textbook checkpoint 13.5
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 13.5, p. 448](/library/392320.pdf#page=468)
question: ![Complete original checkpoint 13.5, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-13-5.webp) Select the correct response.
- [x] a | infile.read(30)
- [ ] b | infile.readline(30) always reads exactly 30 characters.
- [ ] c | infile.readlines(30) returns 30 characters.
- [ ] d | infile.write(30)
explanation: read(n) returns up to n characters in text mode.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-13-6
title: Chapter 13 · Textbook checkpoint 13.6
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 13.6, p. 448](/library/392320.pdf#page=468)
question: ![Complete original checkpoint 13.6, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-13-6.webp) Select the correct response.
- [x] a | infile.read()
- [ ] b | infile.readline()
- [ ] c | infile.readlines()
- [ ] d | str(infile)
explanation: read with no size consumes the remaining contents as one string.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-13-7
title: Chapter 13 · Textbook checkpoint 13.7
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 13.7, p. 448](/library/392320.pdf#page=468)
question: ![Complete original checkpoint 13.7, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-13-7.webp) Select the correct response.
- [x] a | infile.readline()
- [ ] b | infile.readall()
- [ ] c | infile.readlines(1)[1]
- [ ] d | infile.write()
explanation: readline returns the next line, normally retaining its newline.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-13-8
title: Chapter 13 · Textbook checkpoint 13.8
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 13.8, p. 448](/library/392320.pdf#page=468)
question: ![Complete original checkpoint 13.8, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-13-8.webp) Select the correct response.
- [x] a | infile.readlines()
- [ ] b | infile.readline()
- [ ] c | infile.read()
- [ ] d | infile.list()
explanation: readlines returns a list of the remaining lines.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-13-10
title: Chapter 13 · Textbook checkpoint 13.10
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 13.10, p. 448](/library/392320.pdf#page=468)
question: ![Complete original checkpoint 13.10, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-13-10.webp) Select the correct response.
- [x] a | A text read or readline returns an empty string '' at end of file.
- [ ] b | It returns -1.
- [ ] c | It returns the string EOF.
- [ ] d | It returns a single space.
explanation: An empty string signals no more text; a blank line ordinarily contains a newline character.
hint: Read the complete source prompt and trace the values in order.
:::

:::mcq
id: prog-book-checkpoint-13-11
title: Chapter 13 · Textbook checkpoint 13.11
kicker: Choose the correct answer
reference: [Liang · complete original checkpoint 13.11, p. 448](/library/392320.pdf#page=468)
question: ![Complete original checkpoint 13.11, including all code and continuation](assets/lessons/programming/source-crops/prog-book-checkpoint-13-11.webp) Select the correct response.
- [x] a | outfile.write(text)
- [ ] b | outfile.read(text)
- [ ] c | outfile.appendline(text)
- [ ] d | write(outfile)
explanation: The file object write method writes the supplied text.
hint: Read the complete source prompt and trace the values in order.
:::`};export{e as default};