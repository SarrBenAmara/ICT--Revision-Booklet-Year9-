/* Exercise pages – Year 9 ICT Revision Booklet (Mrs Sarra Ben Amara) */
window.BOOK = (() => {
const sh = (l, t, m) => `<div class="sh" data-m="${m}"><b>${l}</b><span>${t}</span><em>${m} mark${m > 1 ? 's' : ''}</em></div>`;
const esc = s => s.replace(/"/g, '&quot;');
const bl = (a, w, acc) => `<span class="bl" contenteditable spellcheck="false" autocapitalize="off" data-a="${esc(a)}"${acc ? ` data-acc="${esc(acc)}"` : ''}${w ? ` style="min-width:${w}px"` : ''}></span>`;
const opts = (arr) => `<span class="opts">${arr.map(o => o.startsWith('*') ? `<span class="opt" data-ok>${o.slice(1)}</span>` : `<span class="opt">${o}</span>`).join('')}</span>`;
const q = (n, t, rest = '') => `<div class="q"><span class="n">${n}</span><div>${t}${rest}</div></div>`;
const bank = (w) => `<div class="bank"><span>Word bank</span>${w.map(x => `<i>${x}</i>`).join('')}</div>`;
const tick = (cols, rows, cls = '') => `<table class="tt ${cls}"><tr><th></th>${cols.map(c => `<th>${c}</th>`).join('')}</tr>${rows.map(([name, ok]) => `<tr><td>${name}</td>${cols.map((c, i) => `<td class="tk"${i === ok ? ' data-ok' : ''}></td>`).join('')}</tr>`).join('')}</table>`;
const tf = (n, t, ok) => q(n, t, opts(ok ? ['*True', 'False'] : ['True', '*False']));
const pseudo = (lines) => `<div class="pseudo">${lines.join('<br>')}</div>`;
const K = w => `<b>${w}</b>`;
const order = (items) => `<div class="order">${items.map(([n, t]) => `<div>${bl(String(n), 54)}${t}</div>`).join('')}</div>`;
const match = (pairs, defs) => `<div class="match">${pairs.map(([w, a]) => `<div><b>${w}</b>${bl(a, 54)}</div>`).join('')}</div><ol class="abc">${defs.map(d => `<li>${d}</li>`).join('')}</ol>`;
const flow = (items) => `<div class="flow">${items.map(([c, t]) => `<span class="fw"><span class="${c}">${t}</span></span>`).join('')}</div>`;

const UNITS = [
/* 1 */ { title: 'Introduction to Algorithms', short: 'Algorithms', body: `
<div class="card w1">${sh('A', 'Circle the correct answer', 3)}
${q(1, 'An algorithm is…', opts(['*a set of clear, ordered steps', 'a programming language', 'a piece of hardware']))}
${q(2, 'Which is <b>not</b> a feature of a good algorithm?', opts(['Clear', 'Finite', '*Endless']))}
${q(3, '<b>Finite</b> means the algorithm…', opts(['*has a limited number of steps', 'gives the right result']))}
</div>
<div class="card w1">${sh('B', 'Match each characteristic', 5)}
${match([['Clear', 'c'], ['Ordered', 'e'], ['Correct', 'a'], ['Finite', 'd'], ['Effective', 'b']],
 ['gives the right result', 'solves the problem properly', 'easy to understand', 'has a limited number of steps', 'in the right sequence'])}
</div>
<div class="card w2">${sh('C', 'Order the algorithm (1–5)', 5)}
<p class="hint">Algorithm: make a cup of tea</p>
${order([[3, 'Pour the hot water.'], [1, 'Boil water.'], [5, 'Remove the tea bag.'], [2, 'Put a tea bag in a cup.'], [4, 'Wait a few minutes.']])}
</div>
<div class="card w2">${sh('D', 'True or false?', 3)}
${tf(1, 'Algorithms help plan a task before programming.', 1)}
${tf(2, 'The steps can be in any order.', 0)}
${tf(3, 'Algorithms help solve problems efficiently.', 1)}
</div>` },

/* 2 */ { title: 'Flowcharts and Flowchart Symbols', short: 'Flowcharts', body: `
<div class="card w2">${sh('A', 'Name each symbol', 5)}
<div class="syms">
  <div><span class="s-term"></span>${bl('Terminator', 190, 'start end|start/end|terminal|start or end')}</div>
  <div><span class="s-io"></span>${bl('Input / Output', 190, 'input output|input|output|io|input or output')}</div>
  <div><span class="s-proc"></span>${bl('Process', 190, 'action|calculation')}</div>
  <div><span class="s-dec"></span>${bl('Decision', 190, 'condition|question')}</div>
  <div><span class="s-arrow"><svg viewBox="0 0 120 30"><path d="M4 15h100" stroke="#1d2b4f" stroke-width="5"/><path d="M98 5l16 10-16 10z" fill="#1d2b4f"/></svg></span>${bl('Flow line', 190, 'arrow|flowline|line|flow')}</div>
</div></div>
<div class="card w2">${sh('B', 'Which symbol?', 4)}
${q(1, '“Is the number even?”', opts(['*Decision', 'Process']))}
${q(2, 'Display “Odd”', opts(['*Input / Output', 'Terminator']))}
${q(3, 'total ← a + b', opts(['*Process', 'Decision']))}
${q(4, '“Start”', opts(['*Terminator', 'Process']))}
</div>
<div class="card w1">${sh('C', 'Trace the example flowchart', 3)}
<div class="split">
  ${pseudo(['Start', 'Input a number', `${K('Is the number even?')}`, '&nbsp;&nbsp;Yes → Display “Even”', '&nbsp;&nbsp;No → Display “Odd”', 'End'])}
  <div>
    ${q(1, `number = 8 → ${bl('Even', 110)}`)}
    ${q(2, `number = 15 → ${bl('Odd', 110)}`)}
    ${q(3, `number = 0 → ${bl('Even', 110)}`)}
  </div>
</div></div>
<div class="card w1">${sh('D', 'Fill in the gaps', 2)}
${bank(['graphical', 'symbols'])}
${q('', `A flowchart is a ${bl('graphical', 150, 'visual|graphic')} representation of an algorithm using standard ${bl('symbols', 140, 'symbol|shapes')}.`)}
</div>
<div class="card w1">${sh('E', 'True or false?', 3)}
${tf(1, 'Arrows show the order of the steps.', 1)}
${tf(2, 'A decision has a Yes/No (True/False) answer.', 1)}
${tf(3, 'Flowcharts are only drawn after the program is written.', 0)}
</div>` },

/* 3 */ { title: 'Writing and Understanding Pseudocode', short: 'Pseudocode', body: `
<div class="card w1">${sh('A', 'Which keyword?', 6)}
${bank(['START', 'END', 'INPUT', 'OUTPUT', 'SET', 'WHILE'])}
<div class="cols2">
${q(1, `Gets data from the user: ${bl('INPUT', 120)}`)}
${q(2, `Displays a result: ${bl('OUTPUT', 120)}`)}
${q(3, `Assigns a value: ${bl('SET', 120)}`)}
${q(4, `Repeats while true: ${bl('WHILE', 120)}`)}
${q(5, `Marks the beginning: ${bl('START', 120)}`)}
${q(6, `Marks the end: ${bl('END', 120)}`)}
</div></div>
<div class="card w1">${sh('B', 'Circle the correct answer', 3)}
${q(1, 'Pseudocode is…', opts(['*an algorithm written in structured plain English', 'a real programming language']))}
${q(2, 'We use pseudocode to…', opts(['*focus on the logic', 'make programs run faster']))}
${q(3, '<b>FOR … TO …</b> is…', opts(['*a counting loop', 'a decision', 'an input']))}
</div>
<div class="card w1">${sh('C', 'Trace the Even or Odd pseudocode', 4)}
<div class="split">
  ${pseudo([K('START'), `${K('INPUT')} number`, `${K('IF')} number MOD 2 = 0 ${K('THEN')}`, `&nbsp;&nbsp;${K('OUTPUT')} “Even”`, K('ELSE'), `&nbsp;&nbsp;${K('OUTPUT')} “Odd”`, K('END')])}
  <div class="cols2 tight">
    ${q(1, `10 → ${bl('Even', 100)}`)}
    ${q(2, `3 → ${bl('Odd', 100)}`)}
    ${q(3, `25 → ${bl('Odd', 100)}`)}
    ${q(4, `100 → ${bl('Even', 100)}`)}
  </div>
</div></div>
<div class="card w1">${sh('D', 'Complete the pseudocode', 4)}
<p class="hint" style="margin-top:0">Input a price and a quantity, then output the total cost.</p>
${pseudo([K('START'), `${bl('INPUT', 110, 'read')} price, quantity`, `total ← price × ${bl('quantity', 140)}`, `${bl('OUTPUT', 120, 'display|print')} total`, bl('END', 90, 'stop')])}
</div>` },

/* 4 */ { title: 'Variables and Data Types', short: 'Variables & Data Types', body: `
<div class="card w1">${sh('A', 'Which data type is it?', 6)}
${tick(['Integer', 'Real', 'String', 'Boolean'], [['100', 0], ['-2.75', 1], ['“Sarra”', 2], ['False', 3], ['0', 0], ['“Year 9”', 2]], 'sm')}
</div>
<div class="card w1">${sh('B', 'Choose the best data type', 4)}
<div class="cols2">
${q(1, 'Students in a class', opts(['*Integer', 'Real']))}
${q(2, 'A temperature of 36.6', opts(['*Real', 'Integer']))}
${q(3, 'An email address', opts(['*String', 'Real']))}
${q(4, 'Passed the test?', opts(['*Boolean', 'String']))}
</div></div>
<div class="card w2">${sh('C', 'Complete the declarations', 4)}
${pseudo([`${K('Declare')} age : ${bl('Integer', 120)}`, `${K('Declare')} average : ${bl('Real', 120, 'float')}`, `${K('Declare')} name : ${bl('String', 120)}`, `${K('Declare')} passed : ${bl('Boolean', 120)}`])}
<p class="hint">Example values: age = 15, average = 14.5, name = “Ali”, passed = True</p>
</div>
<div class="card w2">${sh('D', 'True or false?', 3)}
${tf(1, 'In Flowgorithm you must declare a variable before using it.', 1)}
${tf(2, 'A variable can change while the program runs.', 1)}
${tf(3, '“total score” (with a space) is a good variable name.', 0)}
</div>` },

/* 5 */ { title: 'Input, Output and Assignment', short: 'Input, Output & Assignment', notes: 'n5', body: `
<div class="card w1">${sh('A', 'Circle the correct answer', 3)}
${q(1, '<b>INPUT</b> is used to…', opts(['*get data from the user', 'display a result']))}
${q(2, '<b>OUTPUT</b> is used to…', opts(['*display information', 'store a value permanently']))}
${q(3, '<b>total ← a + b</b> means…', opts(['*work out a + b and store it in total', 'compare total with a + b']))}
</div>
<div class="card w1">${sh('B', 'Trace the assignments', 4)}
<div class="split">
  ${pseudo(['x ← 5', 'y ← x + 3', 'x ← y × 2', 'y ← y − 1', `${K('OUTPUT')} x & " and " & y`])}
  <div class="cols2 tight">
    ${q(1, `Final x = ${bl('16', 70)}`)}
    ${q(2, `Final y = ${bl('7', 70)}`)}
    ${q(3, `x + y = ${bl('23', 70)}`)}
    ${q(4, `Output: ${bl('16 and 7', 130, '16and7')}`)}
  </div>
</div></div>
<div class="card w2">${sh('C', 'Which symbol?', 3)}
${tick(['Input / Output', 'Process'], [['INPUT name', 0], ['area ← length × width', 1], ['OUTPUT area', 0]], 'sm')}
</div>
<div class="card w2">${sh('D', 'True or false?', 2)}
${tf(1, 'A program can have many inputs.', 1)}
${tf(2, 'OUTPUT changes a variable’s value.', 0)}
</div>
<div class="card w1">${sh('E', 'Complete the program', 4)}
<p class="hint" style="margin-top:0">Ask for the length and width of a rectangle, then display its area.</p>
${pseudo([`${bl('INPUT', 110, 'read')} length`, `${K('INPUT')} width`, `${bl('area', 110)} ← length × width`, `${bl('OUTPUT', 120, 'display|print')} "Area = " & ${bl('area', 100)}`])}
</div>` },

/* 6 */ { title: 'Arithmetic, Comparison and Logical Operators', short: 'Operators', notes: 'n6', body: `
<div class="card w1">${sh('A', 'Calculate', 5)}
<div class="cols2">
${q(1, `7 + 3 × 2 = ${bl('13', 80)}`)}
${q(2, `(7 + 3) × 2 = ${bl('20', 80)}`)}
${q(3, `17 MOD 5 = ${bl('2', 80)}`)}
${q(4, `17 DIV 5 = ${bl('3', 80)}`)}
${q(5, `2 ^ 3 = ${bl('8', 80)}`)}
</div></div>
<div class="card w2">${sh('B', 'True or false?', 4)}
${q(1, '8 > 5', opts(['*True', 'False']))}
${q(2, '4 = 7', opts(['True', '*False']))}
${q(3, '10 ≤ 10', opts(['*True', 'False']))}
${q(4, '3 ≠ 3', opts(['True', '*False']))}
</div>
<div class="card w2">${sh('C', 'Logical operators', 4)}
<p class="hint" style="margin-top:0">age = 15, raining = True, cold = False</p>
${q(1, 'age ≥ 13 AND age ≤ 19', opts(['*True', 'False']))}
${q(2, 'age < 12 OR age > 18', opts(['True', '*False']))}
${q(3, 'NOT (age = 15)', opts(['True', '*False']))}
${q(4, 'raining AND cold', opts(['True', '*False']))}
</div>
<div class="card w1">${sh('D', 'What type of operator is it?', 4)}
${tick(['Arithmetic', 'Comparison', 'Logical'], [['MOD', 0], ['≥', 1], ['AND', 2], ['≠', 1]], 'sm')}
</div>` },

/* 7 */ { title: 'Selection: Decision Structures', short: 'Selection: Even/Odd', body: `
<div class="card w1">${sh('A', 'Fill in the gaps', 3)}
${bank(['condition', 'THEN', 'ELSE'])}
${q(1, `Selection chooses between actions based on a ${bl('condition', 150)}.`)}
${q(2, `IF condition ${bl('THEN', 100)} do this action ${bl('ELSE', 100)} do this other action.`)}
</div>
<div class="card w1">${sh('B', 'Trace the Flowgorithm example', 4)}
<div class="split">
  ${pseudo([`${K('IF')} number > 0`, `&nbsp;&nbsp;${K('OUTPUT')} “Positive”`, K('ELSE'), `&nbsp;&nbsp;${K('OUTPUT')} “Not Positive”`])}
  <div class="cols2 tight">
    ${q(1, `5 → ${bl('Positive', 150)}`)}
    ${q(2, `0 → ${bl('Not Positive', 150, 'not positive')}`)}
    ${q(3, `-3 → ${bl('Not Positive', 150, 'not positive')}`)}
    ${q(4, `100 → ${bl('Positive', 150)}`)}
  </div>
</div></div>
<div class="card w1">${sh('C', 'Complete the Even or Odd program', 4)}
${pseudo([`${K('INPUT')} number`, `${bl('IF', 70)} number MOD 2 = ${bl('0', 60, 'zero')} ${K('THEN')}`, `&nbsp;&nbsp;${K('OUTPUT')} “Even”`, bl('ELSE', 90), `&nbsp;&nbsp;${K('OUTPUT')} “Odd”`, bl('END IF', 120, 'endif|end')])}
</div>
<div class="card w2">${sh('D', 'Real-life selection', 3)}
${q(1, '“If the age is 16 or more, you can watch.” Condition?', opts(['*age ≥ 16', 'age > 16']))}
${q(2, 'Age 16: can they watch?', opts(['*Yes', 'No']))}
${q(3, 'Age 15: can they watch?', opts(['Yes', '*No']))}
</div>
<div class="card w2">${sh('E', 'True or false?', 3)}
${tf(1, 'A decision is drawn as a diamond.', 1)}
${tf(2, 'A condition is a true/false question.', 1)}
${tf(3, 'ELSE runs when the condition is true.', 0)}
</div>` },

/* 8 */ { title: 'Selection: Pass or Fail', short: 'Selection: Pass/Fail', body: `
<div class="card w1">${sh('A', 'Trace: Pass or Fail', 4)}
<div class="split">
  ${pseudo([`${K('IF')} mark ≥ 50 ${K('THEN')}`, `&nbsp;&nbsp;Output “Pass”`, K('ELSE'), `&nbsp;&nbsp;Output “Fail”`, K('END IF')])}
  <div class="cols2 tight">
    ${q(1, `85 → ${bl('Pass', 100)}`)}
    ${q(2, `50 → ${bl('Pass', 100)}`)}
    ${q(3, `49 → ${bl('Fail', 100)}`)}
    ${q(4, `12 → ${bl('Fail', 100)}`)}
  </div>
</div></div>
<div class="card w1">${sh('B', 'Choose the correct condition', 3)}
${q(1, 'Cinema: entry allowed from age 18.', opts(['*age ≥ 18', 'age > 18', 'age ≤ 18']))}
${q(2, 'Game: “Level Up” from 1000 points.', opts(['*score ≥ 1000', 'score < 1000', 'score = 999']))}
${q(3, 'It is hot when the temperature is over 30.', opts(['*temp > 30', 'temp ≥ 30', 'temp < 30']))}
</div>
<div class="card w1">${sh('C', 'Trace the grade program', 4)}
<div class="split">
  ${pseudo([`${K('IF')} mark ≥ 85 ${K('THEN')} Output “A”`, `${K('ELSE IF')} mark ≥ 70 ${K('THEN')} Output “B”`, `${K('ELSE IF')} mark ≥ 50 ${K('THEN')} Output “C”`, `${K('ELSE')} Output “D”`, K('END IF')])}
  <div class="cols2 tight">
    ${q(1, `90 → ${bl('A', 70)}`)}
    ${q(2, `70 → ${bl('B', 70)}`)}
    ${q(3, `69 → ${bl('C', 70)}`)}
    ${q(4, `40 → ${bl('D', 70)}`)}
  </div>
</div></div>
<div class="card w1">${sh('D', 'True or false?', 3)}
${tf(1, 'The condition mark ≥ 50 is true when mark is 50.', 1)}
${tf(2, 'Selection can only choose between exactly two actions.', 0)}
${tf(3, 'A selection is shown with a diamond in Flowgorithm.', 1)}
</div>` },

/* 9 */ { title: 'Loops (Repetition)', short: 'Loops: Repetition', body: `
<div class="card w1">${sh('A', 'Which loop type?', 3)}
${tick(['FOR', 'WHILE', 'REPEAT…UNTIL'], [['Repeat exactly 10 times', 0], ['Repeat while the password is wrong', 1], ['Run at least once, then stop when a condition becomes true', 2]], 'sm wide')}
</div>
<div class="card w1">${sh('B', 'Trace the FOR loop', 4)}
<div class="split">
  ${pseudo(['SET sum = 0', `${K('FOR')} i = 1 ${K('TO')} 5`, '&nbsp;&nbsp;SET sum = sum + i', K('END FOR'), `${K('OUTPUT')} sum`])}
  <div>
    ${q(1, `Output: ${bl('15', 80)}`)}
    ${q(2, `How many times does it repeat? ${bl('5', 70, 'five')}`)}
    ${q(3, `With TO 3 instead, output = ${bl('6', 70)}`)}
    ${q(4, `With TO 10 instead, output = ${bl('55', 70)}`)}
  </div>
</div></div>
<div class="card w1">${sh('C', 'Trace the WHILE loop', 4)}
<div class="split">
  ${pseudo(['SET n = 1', `${K('WHILE')} n <= 5 ${K('DO')}`, `&nbsp;&nbsp;${K('OUTPUT')} n`, '&nbsp;&nbsp;SET n = n + 1', K('END WHILE')])}
  <div>
    ${q(1, `Output: ${bl('1 2 3 4 5', 150, '12345|1,2,3,4,5|1, 2, 3, 4, 5')}`)}
    ${q(2, `Value of n after the loop: ${bl('6', 70)}`)}
    ${q(3, `How many numbers are output? ${bl('5', 70, 'five')}`)}
    ${q(4, `Remove “SET n = n + 1”. What happens? ${bl('infinite loop', 190, 'never stops|it never stops|infinite|forever|loops forever|never ends|it never ends|endless loop|endless')}`)}
  </div>
</div></div>
<div class="card w1">${sh('D', 'True or false?', 3)}
${tf(1, 'Use FOR when the number of repetitions is known.', 1)}
${tf(2, 'REPEAT…UNTIL always runs at least once.', 1)}
${tf(3, 'Loops make programs longer and slower.', 0)}
</div>` },

/* 10 */ { title: 'Loops (Iteration)', short: 'Loops: Iteration', body: `
<div class="card w1">${sh('A', 'Fill in the gaps', 3)}
${bank(['counted', 'condition', 'Loop'])}
${q(1, `A FOR loop is a ${bl('counted', 130, 'count|counting')} loop. A WHILE loop repeats while a ${bl('condition', 140)} is true.`)}
${q(2, `In Flowgorithm both use the ${bl('Loop', 100)} symbol.`)}
</div>
<div class="card w2">${sh('B', 'What is the output?', 3)}
${q(1, `FOR i ← 1 TO 5: OUTPUT i<br>${bl('1 2 3 4 5', 170, '12345|1,2,3,4,5|1, 2, 3, 4, 5')}`)}
${q(2, `FOR i ← 3 TO 6: OUTPUT i<br>${bl('3 4 5 6', 170, '3456|3,4,5,6|3, 4, 5, 6')}`)}
${q(3, `FOR i ← 1 TO 4: OUTPUT i × i<br>${bl('1 4 9 16', 170, '14916|1,4,9,16|1, 4, 9, 16')}`)}
</div>
<div class="card w2">${sh('C', 'Count the numbers > 0', 4)}
${pseudo(['count ← 0', `${K('INPUT')} n`, `${K('WHILE')} n > 0`, '&nbsp;&nbsp;count ← count + 1', `&nbsp;&nbsp;${K('INPUT')} n`, K('END WHILE'), `${K('OUTPUT')} count`])}
${q(1, `Inputs 4, 7, 2, 0 → ${bl('3', 60)}`)}
${q(2, `Inputs 5, -1 → ${bl('1', 60)}`)}
${q(3, `Input 0 → ${bl('0', 60, 'zero')}`)}
${q(4, `Inputs 9, 9, 9, 9, -5 → ${bl('4', 60)}`)}
</div>
<div class="card w1">${sh('D', 'Circle the correct answer', 2)}
${q(1, 'The Flowgorithm loop symbol is a…', opts(['*hexagon', 'diamond', 'oval']))}
${q(2, 'Keep asking until the user types 0:', opts(['*WHILE loop', 'FOR loop']))}
</div>
<div class="card w1">${sh('E', 'True or false?', 3)}
${tf(1, 'A WHILE loop can run zero times.', 1)}
${tf(2, 'A FOR loop needs a counter variable.', 1)}
${tf(3, 'END FOR closes a WHILE loop.', 0)}
</div>` },

/* 11 */ { title: 'Programming in Flowgorithm', short: 'Programming in Flowgorithm', body: `
<div class="card w1">${sh('A', 'Name the part of the interface', 5)}
${bank(['Menu Bar', 'Toolbar', 'Flowchart Area', 'Variable List', 'Output Window'])}
<div class="cols2">
${q(1, `Shows the results: ${bl('Output Window', 170, 'output|console')}`)}
${q(2, `Where you build: ${bl('Flowchart Area', 170, 'flowchart|work area')}`)}
${q(3, `Shows variables: ${bl('Variable List', 170, 'variables|variable watch')}`)}
${q(4, `File, Edit, Help: ${bl('Menu Bar', 170, 'menu')}`)}
${q(5, `New, Open, Run: ${bl('Toolbar', 170, 'tool bar')}`)}
</div></div>
<div class="card w2">${sh('B', 'Which button?', 4)}
${bank(['New', 'Open', 'Save', 'Run', 'Stop'])}
${q(1, `Create a new program: ${bl('New', 100)}`)}
${q(2, `Test the program: ${bl('Run', 100)}`)}
${q(3, `Keep your work: ${bl('Save', 100)}`)}
${q(4, `End a running program: ${bl('Stop', 100)}`)}
</div>
<div class="card w2">${sh('C', 'Order the steps (1–4)', 4)}
${order([[3, 'Click Run to test it.'], [1, 'Create a new program.'], [4, 'Check the output and fix errors.'], [2, 'Build the flowchart.']])}
</div>
<div class="card w1">${sh('D', 'Trace: Add Two Numbers', 3)}
<div class="split">
  ${pseudo([`${K('INPUT')} a, b`, 'sum = a + b', `${K('OUTPUT')} sum`])}
  <div>
    ${q(1, `a = 7, b = 8 → ${bl('15', 80)}`)}
    ${q(2, `a = 12, b = 30 → ${bl('42', 80)}`)}
    ${q(3, `a = 0, b = 0 → ${bl('0', 80, 'zero')}`)}
  </div>
</div></div>` },

/* 12 */ { title: 'Creating Programs with Flowgorithm', short: 'Creating Programs', body: `
<div class="card w2">${sh('A', 'Order the steps (1–5)', 5)}
${order([[4, 'Run and test the program.'], [1, 'Plan the algorithm.'], [3, 'Enter it in Flowgorithm.'], [5, 'Check the output and improve.'], [2, 'Design the flowchart.']])}
</div>
<div class="card w2">${sh('B', 'Which symbol?', 4)}
${q(1, 'Input a, b', opts(['*Input / Output', 'Process']))}
${q(2, 'sum = a + b', opts(['*Process', 'Decision']))}
${q(3, 'Is a > b?', opts(['*Decision', 'Terminator']))}
${q(4, 'End', opts(['*Terminator', 'Process']))}
</div>
<div class="card w1">${sh('C', 'Sample runs', 3)}
<div class="split">
  ${pseudo([`${K('INPUT')} a, b`, 'sum = a + b', `${K('OUTPUT')} "Sum = " + sum`])}
  <div>
    ${q(1, `a = 5, b = 3 → ${bl('Sum = 8', 140, 'sum 8|8|sum=8')}`)}
    ${q(2, `a = 10, b = 4 → ${bl('Sum = 14', 140, 'sum 14|14|sum=14')}`)}
    ${q(3, `a = 2.5, b = 2.5 → ${bl('Sum = 5', 140, 'sum 5|5|sum=5|sum = 5.0|5.0|sum 5 0|5 0')}`)}
  </div>
</div></div>
<div class="card w1">${sh('D', 'True or false?', 4)}
${tf(1, 'Declare variables before using them.', 1)}
${tf(2, 'Test with just one input value to be sure.', 0)}
${tf(3, 'OUTPUT "Sum = " + sum shows text and a value.', 1)}
${tf(4, 'The terminator starts and ends the program.', 1)}
</div>` },

/* 13 */ { title: 'Functions and Procedures', short: 'Functions & Procedures', body: `
<div class="card w1">${sh('A', 'Function or procedure?', 5)}
${tick(['Function', 'Procedure'], [['Returns a value', 0], ['Does not return a value', 1], ['Can be used in a calculation', 0], ['Performs an action, e.g. displays a message', 1], ['total = Add(a, b)', 0]], 'sm wide')}
</div>
<div class="card w1">${sh('B', 'Trace the functions', 4)}
<div class="split">
  ${pseudo([`${K('FUNCTION')} Add(a, b)`, `&nbsp;&nbsp;${K('RETURN')} a + b`, K('END FUNCTION'), `${K('FUNCTION')} Square(n)`, `&nbsp;&nbsp;${K('RETURN')} n × n`, K('END FUNCTION')])}
  <div>
    ${q(1, `Add(5, 3) = ${bl('8', 70)}`)}
    ${q(2, `Add(10, 20) = ${bl('30', 70)}`)}
    ${q(3, `Add(2, 3) + Add(1, 1) = ${bl('7', 70)}`)}
    ${q(4, `Square(6) = ${bl('36', 70)}`)}
  </div>
</div></div>
<div class="card w1">${sh('C', 'Fill in the gaps', 4)}
${bank(['reusable', 'RETURN', 'call', 'procedure'])}
${q(1, `Functions and procedures are ${bl('reusable', 140)} blocks of instructions.`)}
${q(2, `A function sends back its result with ${bl('RETURN', 120)}. ShowMessage() is a ${bl('procedure', 140)}.`)}
${q(3, `To use a function, we ${bl('call', 90, 'calls')} it.`)}
</div>
<div class="card w1">${sh('D', 'True or false?', 4)}
${tf(1, 'A procedure always returns a value.', 0)}
${tf(2, 'They make programs modular and organised.', 1)}
${tf(3, 'A function can be called many times.', 1)}
${tf(4, 'They make us repeat the same code more.', 0)}
</div>` },

/* 14 */ { title: 'Arrays', short: 'Arrays', body: `
<div class="card w1">${sh('A', 'Circle the correct answer', 3)}
${q(1, 'An array is…', opts(['*one variable holding many values of the same type', 'a loop']))}
${q(2, 'The index of the first value is…', opts(['*0', '1']))}
${q(3, 'DECLARE scores : Integer[5] holds…', opts(['*5 values', '4 values', '6 values']))}
</div>
<div class="card w1">${sh('B', 'Use the array', 5)}
<div class="nums">${['78', '85', '90', '72', '88'].map((x, i) => `<i>${x}<small>[${i}]</small></i>`).join('')}</div>
<div class="cols2">
${q(1, `scores[0] = ${bl('78', 70)}`)}
${q(2, `scores[2] = ${bl('90', 70)}`)}
${q(3, `scores[4] = ${bl('88', 70)}`)}
${q(4, `Index of 72: ${bl('3', 60)}`)}
${q(5, `After scores[1] = 86, scores[1] = ${bl('86', 70)}`)}
</div></div>
<div class="card w1">${sh('C', 'Loop through the array', 4)}
<div class="split">
  ${pseudo(['total ← 0', `${K('FOR')} i ← 0 ${K('TO')} 4`, '&nbsp;&nbsp;total ← total + scores[i]', K('END FOR'), 'average ← total / 5'])}
  <div>
    ${q(1, `total = ${bl('413', 80)}`)}
    ${q(2, `average = ${bl('82.6', 90, '82,6')}`)}
    ${q(3, `Times the loop runs: ${bl('5', 60, 'five')}`)}
    ${q(4, `Largest value: ${bl('90', 70)}`)}
  </div>
</div></div>
<div class="card w1">${sh('D', 'True or false?', 3)}
${tf(1, 'All values in an array have the same type.', 1)}
${tf(2, 'scores[5] exists in an array of size 5.', 0)}
${tf(3, 'Arrays help organise large amounts of data.', 1)}
</div>` },

/* 15 */ { title: 'Testing, Debugging and Trace Tables', short: 'Testing & Debugging', body: `
<div class="card w1">${sh('A', 'Which type of error?', 5)}
${tick(['Syntax', 'Logic', 'Runtime'], [['sum = a +', 0], ['average = total * 5 (should be / 5)', 1], ['Dividing a number by 0', 2], ['OUTPUT "Hello (missing quote)', 0], ['The program says 3 + 4 = 12', 1]], 'sm wide')}
</div>
<div class="card w1">${sh('B', 'Fill in the gaps', 3)}
${bank(['Testing', 'Debugging', 'trace table'])}
${q(1, `${bl('Testing', 140)} means running a program with different inputs. ${bl('Debugging', 150)} is finding and fixing errors.`)}
${q(2, `A ${bl('trace table', 160, 'trace')} follows the values of variables step by step.`)}
</div>
<div class="card w1">${sh('C', 'Complete the trace table', 5)}
<div class="split">
  ${pseudo(['x ← 2', 'y ← x + 3', 'x ← x × y', 'y ← x − y', `${K('OUTPUT')} x + y`])}
  <table class="trace2"><tr><th>Step</th><th>x</th><th>y</th></tr>
   <tr><td>1</td><td>${bl('2', 60)}</td><td>–</td></tr>
   <tr><td>2</td><td>2</td><td>${bl('5', 60)}</td></tr>
   <tr><td>3</td><td>${bl('10', 60)}</td><td>5</td></tr>
   <tr><td>4</td><td>10</td><td>${bl('5', 60)}</td></tr>
   <tr><td>Output</td><td colspan="2">${bl('15', 70)}</td></tr></table>
</div></div>
<div class="card w1">${sh('D', 'Circle the correct answer', 2)}
${q(1, 'Good test data includes…', opts(['*small, large and boundary values', 'only one value']))}
${q(2, 'Best boundary test for “mark ≥ 50”:', opts(['*50', '25', '100']))}
</div>` },

/* 16 */ { title: 'Introduction to AI and Automation', short: 'AI & Automation', body: `
<div class="card w1">${sh('A', 'AI or automation?', 5)}
${tick(['AI', 'Automation'], [['A robot vacuum following a cleaning route', 1], ['A voice assistant answering questions', 0], ['A machine packing boxes on a production line', 1], ['A chatbot that understands questions', 0], ['A washing machine running a set programme', 1]], 'sm wide')}
</div>
<div class="card w2">${sh('B', 'How AI works (1–4)', 4)}
${order([[2, 'Learn (find patterns)'], [1, 'Data (pictures, text…)'], [4, 'Act (give a result)'], [3, 'Decide (make a prediction)']])}
</div>
<div class="card w2">${sh('C', 'Benefit or challenge?', 4)}
${tick(['Benefit', 'Challenge'], [['Saves time and effort', 0], ['May replace some jobs', 1], ['Improves accuracy', 0], ['Privacy concerns', 1]], 'sm')}
</div>
<div class="card w1">${sh('D', 'Circle the correct answer', 2)}
${q(1, 'A self-driving car uses…', opts(['*AI + automation', 'automation only']))}
${q(2, 'The key idea of automation is…', opts(['*doing and repeating', 'thinking and learning']))}
</div>
<div class="card w1">${sh('E', 'Fill in the gaps', 2)}
${bank(['learn', 'automatically'])}
${q('', `AI lets machines ${bl('learn', 100)} from data. Automation performs tasks ${bl('automatically', 160, 'automatic')}.`)}
</div>` },

/* 17 */ { title: 'Machine Learning and Teachable Models', short: 'ML & Teachable Models', body: `
<div class="card w1">${sh('A', 'Circle the correct answer', 3)}
${q(1, 'Machine learning lets a computer…', opts(['*learn from data and improve', 'run without electricity']))}
${q(2, 'A teachable model is…', opts(['*an ML model you train with your own data', 'a type of robot']))}
${q(3, 'Training data for a cat/dog model is…', opts(['*labelled images', 'random numbers']))}
</div>
<div class="card w2">${sh('B', 'Order the steps (1–4)', 4)}
${order([[2, 'Train the model'], [1, 'Collect data'], [4, 'Use the model'], [3, 'Test the model']])}
</div>
<div class="card w2">${sh('C', 'Which model?', 3)}
${bank(['Image', 'Sound', 'Maths'])}
${q(1, `Recognise a clap: ${bl('Sound', 100)}`)}
${q(2, `Recognise a dog: ${bl('Image', 100)}`)}
${q(3, `Even or odd: ${bl('Maths', 100, 'math|number')}`)}
</div>
<div class="card w1">${sh('D', 'Benefit or limitation?', 4)}
${tick(['Benefit', 'Limitation'], [['Gets better with more data', 0], ['Needs good and varied data', 1], ['Can make mistakes', 1], ['Easy to create and test in class', 0]], 'sm wide')}
</div>
<div class="card w1">${sh('E', 'Think about it', 3)}
${q(1, 'A cat/dog model sees a rabbit. It will probably…', opts(['*make a wrong prediction', 'say “rabbit”']))}
${q(2, 'To make a model more accurate…', opts(['*add more varied training data', 'delete the test data']))}
${q(3, 'A model trained on 2 photos only has…', opts(['*not enough data', 'perfect accuracy']))}
</div>` },

/* 18 */ { title: 'Revision Test: Answer Sheet', short: 'Revision Test', body: `
<p class="hint sheet-hint">Answer the questions from the <b>Theoretical Revision Exercises</b> page on the left.</p>
<div class="card w2">${sh('A', 'Multiple choice', 5)}
${q(1, 'A function…', opts(['*returns a value', 'stores data']))}
${q(2, 'Decision symbol:', opts(['rectangle', '*diamond', 'oval']))}
${q(3, 'A loop is used to…', opts(['*repeat instructions', 'stop a program']))}
${q(4, 'An example of AI:', opts(['*a voice assistant', 'a calculator']))}
${q(5, 'A teachable model can…', opts(['*learn from data', 'fix errors']))}
</div>
<div class="card w2">${sh('B', 'True or false', 5)}
${tf(1, 'A procedure always returns a value.', 0)}
${tf(2, 'A loop repeats instructions.', 1)}
${tf(3, 'Debugging finds and fixes errors.', 1)}
${tf(4, 'A trace table follows values.', 1)}
${tf(5, 'ML lets a computer learn from data.', 1)}
</div>
<div class="card w2">${sh('C', 'Fill in the blanks', 5)}
${q(1, bl('Function', 160))}${q(2, bl('Loop', 160))}${q(3, bl('Debugging', 160))}${q(4, bl('Trace Table', 160, 'trace'))}${q(5, bl('Teachable', 160, 'teachable model'))}
</div>
<div class="card w2">${sh('D', 'Match the columns', 5)}
<div class="match">
  <div><b>Function</b>${bl('c', 54)}</div><div><b>Procedure</b>${bl('d', 54)}</div><div><b>Loop</b>${bl('a', 54)}</div><div><b>Decision</b>${bl('b', 54)}</div><div><b>ML</b>${bl('e', 54)}</div>
</div>
<p class="hint">a = repeats · b = choice · c = returns a value · d = action, no return · e = learns from data</p>
</div>
<div class="card w1">${sh('E', 'Short answers', 3)}
${q(1, `Function vs procedure: ${bl('a function returns a value, a procedure does not', 470, 'v:funcdiff')}`)}
${q(2, `Benefits of automation: ${bl('saves time and improves accuracy', 470, 'v:autoben')}`)}
${q(3, `A teachable model: ${bl('an image model that recognises cats and dogs', 470, 'v:teach')}`)}
</div>
<div class="card w1">${sh('F', 'Flowchart and trace table', 6)}
<div class="cols2">
${q('a', `What does it do? ${bl('checks if n is positive', 260, 'v:posneg')}`)}
${q('b', `n = 5 → ${bl('Positive', 150)}`)}
${q('c', `n = -3 → ${bl('Zero or Negative', 200, 'zero or negative|negative|zero/negative')}`)}
${q('', `Trace sum: i=1 → ${bl('1', 50)} i=2 → ${bl('3', 50)} i=3 → ${bl('6', 50)}`)}
</div></div>` },

/* 19 */ { title: 'Flowgorithm Lab', short: 'Flowgorithm Lab', lab: true, body: '' },
];

const LAB = [
  {id: 1, title: 'Even or Odd Checker', brief: 'Ask the user to enter a whole number. Display “Even” if the number is even, or “Odd” if it is odd.', hint: 'Use MOD: n MOD 2 = 0 means the number is even. In Flowgorithm you can write n % 2 == 0 or n MOD 2 = 0.', sample: 'Enter a number: 7 → Odd'},
  {id: 2, title: 'Grade Classifier', brief: 'Ask for a student’s mark (0 – 100). Display the grade: A for 85 or more, B for 70 – 84, C for 50 – 69, D below 50.', hint: 'Use IF … ELSE IF … ELSE (nested If symbols). Output just the letter, e.g. “Grade: A”.', sample: 'Enter a mark: 72 → Grade: B'},
  {id: 3, title: 'Sum of N Numbers', brief: 'Ask the user for a positive integer n. Calculate the sum 1 + 2 + … + n and display the result.', hint: 'Set sum to 0, then use a For loop from 1 to n adding i each time.', sample: 'Enter n: 5 → Sum = 15'},
  {id: 4, title: 'Number Guessing Game', brief: 'The secret number is 7. Ask the user to guess. Keep asking (“Try again!”) until they type 7, then display “Correct!”.', hint: 'Input a guess, then use a While loop: while guess != 7 → Output “Try again!” and Input guess again.', sample: '4 → Try again! … 7 → Correct!'},
  {id: 5, title: 'Multiplication Table', brief: 'Ask the user to enter a number. Display its multiplication table from 1 to 10.', hint: 'Use a For loop i = 1 to 10 and output n & " x " & i & " = " & n * i.', sample: 'Enter a number: 6 → 6 x 1 = 6 … 6 x 10 = 60'},
  {id: 6, title: 'Simple Calculator', brief: 'Ask for two numbers and an operation (type + - * or /). Do the calculation and display the result.', hint: 'Declare the operation as a String and use If blocks: If op == "+" …', sample: '8, 4, * → Result: 32'},
];
UNITS[18].body = `<div class="card w1 lab-intro"><h4>Build and test your programs</h4><p>Open the <b>Flowgorithm Lab</b> to build each challenge with flowchart blocks, just like Flowgorithm. Press <b>Run</b> to try it, then <b>Check my program</b>: it is tested with secret values. Each challenge is worth <b>3 marks</b>.</p></div>
<div class="card w1 lab-list">${LAB.map(c => `<div class="labrow"><span class="lb">${c.id}</span><div class="lt"><b>${c.title}</b><small>${c.sample}</small></div><span class="labst" data-c="${c.id}">Not started</span><button class="lab-open" data-c="${c.id}">Open</button></div>`).join('')}</div>
<div class="card w1 lab-big"><button class="lab-open big" data-c="1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M10 9l-2 2 2 2M14 9l2 2-2 2"/></svg>Open the Flowgorithm Lab</button><button class="lab-open free" data-c="0">Free practice (no marks)</button></div>
<div class="sh" data-m="18" style="display:none"></div>`;

/* Notes pages designed for units 5 and 6 (no notes images supplied) */
const nhead = (t) => `<div class="nt-top"><img src="img/sarra9.jpg" alt=""><span class="nt-chip">Mrs Sarra Ben Amara</span><h2 class="nt-title">${t}</h2></div>`;
const nsec = (n, t, body, cls = '') => `<div class="nt-sec ${cls}"><h3><b>${n}.</b> ${t}</h3>${body}</div>`;
const NOTES = {
 n5: `<div class="nt">${nhead('Input, Output<br>and Assignment')}
  <div class="nt-grid">
  ${nsec(1, 'What is Input?', `<p>Input means getting <em>data from the user</em> (usually typed on the keyboard) and storing it in a <em>variable</em> while the program runs.</p><div class="nt-code">INPUT name</div>`)}
  ${nsec(2, 'What is Output?', `<p>Output means <em>showing information</em> to the user on the screen, such as a message or a result.</p><div class="nt-code">OUTPUT "Hello " &amp; name</div>`)}
  ${nsec(3, 'What is Assignment?', `<p>Assignment <em>stores a value</em> in a variable. The right side is worked out <em>first</em>, then the answer is stored in the variable on the left.</p><div class="nt-code">total ← a + b &nbsp;&nbsp;<span>“total gets a + b”</span></div>`, 'wide')}
  ${nsec(4, 'In Pseudocode and Flowgorithm', `<table class="nt-tab"><tr><th>Statement</th><th>Pseudocode</th><th>Symbol</th><th>What happens</th></tr>
    <tr><td><b>Input</b></td><td>INPUT age</td><td><span class="mini-io"></span></td><td>The user types 14, age = 14</td></tr>
    <tr><td><b>Output</b></td><td>OUTPUT "Age: " &amp; age</td><td><span class="mini-io"></span></td><td>Shows <i>Age: 14</i></td></tr>
    <tr><td><b>Assignment</b></td><td>age ← age + 1</td><td><span class="mini-proc"></span></td><td>age becomes 15</td></tr></table>`, 'wide')}
  ${nsec(5, 'Example: Area of a Rectangle', `<div class="nt-ex"><div class="nt-code big">START<br>INPUT length<br>INPUT width<br>area ← length × width<br>OUTPUT "Area = " &amp; area<br>END</div>
    <div class="nt-flow"><span class="t">Start</span><span class="io">Input length</span><span class="io">Input width</span><span class="p">area = length × width</span><span class="io">Output "Area = " &amp; area</span><span class="t">End</span></div>
    <div class="nt-run"><b>Sample run</b>length: 5<br>width: 3<br><i>Area = 15</i></div></div>`, 'wide')}
  ${nsec(6, 'Key Points to Remember', `<ul class="nt-key"><li><b>Input</b> gets data from the user into a variable.</li><li><b>Output</b> displays messages and results.</li><li><b>Assignment (←)</b> stores a value: the right side is calculated first.</li><li>Use <b>&amp;</b> to join text and values in an output.</li></ul>`, 'wide')}
  </div></div>`,
 n6: `<div class="nt">${nhead('Arithmetic, Comparison<br>and Logical Operators')}
  <div class="nt-grid">
  ${nsec(1, 'What are Operators?', `<p>Operators are symbols that tell the computer to <em>calculate</em>, <em>compare</em> or <em>combine</em> values.</p>`, 'wide')}
  ${nsec(2, 'Arithmetic Operators', `<table class="nt-tab"><tr><th>Operator</th><th>Meaning</th><th>Example</th></tr>
    <tr><td>+</td><td>Addition</td><td>7 + 3 = 10</td></tr><tr><td>−</td><td>Subtraction</td><td>7 − 3 = 4</td></tr>
    <tr><td>× ( * )</td><td>Multiplication</td><td>7 × 3 = 21</td></tr><tr><td>/</td><td>Division</td><td>7 / 2 = 3.5</td></tr>
    <tr><td>MOD ( % )</td><td>Remainder</td><td>7 MOD 2 = 1</td></tr><tr><td>DIV</td><td>Whole-number division</td><td>7 DIV 2 = 3</td></tr>
    <tr><td>^</td><td>Power</td><td>2 ^ 3 = 8</td></tr></table><p class="nt-small">Order: brackets first, then ^, then × / MOD, then + −.</p>`)}
  ${nsec(3, 'Comparison Operators', `<table class="nt-tab"><tr><th>Operator</th><th>Meaning</th><th>Flowgorithm</th></tr>
    <tr><td>=</td><td>equal to</td><td>==</td></tr><tr><td>≠</td><td>not equal to</td><td>!=</td></tr>
    <tr><td>&lt;</td><td>less than</td><td>&lt;</td></tr><tr><td>&gt;</td><td>greater than</td><td>&gt;</td></tr>
    <tr><td>≤</td><td>less than or equal</td><td>&lt;=</td></tr><tr><td>≥</td><td>greater than or equal</td><td>&gt;=</td></tr></table><p class="nt-small">The result is always <b>True</b> or <b>False</b>, e.g. 8 &gt; 5 → True.</p>`)}
  ${nsec(4, 'Logical Operators', `<div class="nt-logic"><div><b>AND</b>True only if <em>both</em> are true.</div><div><b>OR</b>True if <em>at least one</em> is true.</div><div><b>NOT</b><em>Reverses</em> True and False.</div></div>
    <table class="nt-tab tt4"><tr><th>A</th><th>B</th><th>A AND B</th><th>A OR B</th></tr><tr><td>True</td><td>True</td><td>True</td><td>True</td></tr><tr><td>True</td><td>False</td><td>False</td><td>True</td></tr><tr><td>False</td><td>False</td><td>False</td><td>False</td></tr></table>`, 'wide')}
  ${nsec(5, 'Example: Is it a Teenager?', `<div class="nt-ex two"><div class="nt-code big">INPUT age<br>IF age ≥ 13 AND age ≤ 19 THEN<br>&nbsp;&nbsp;OUTPUT "Teenager"<br>ELSE<br>&nbsp;&nbsp;OUTPUT "Not a teenager"<br>END IF</div><div class="nt-run"><b>Sample runs</b>age 15 → <i>Teenager</i><br>age 25 → <i>Not a teenager</i></div></div>`, 'wide')}
  ${nsec(6, 'Key Points to Remember', `<ul class="nt-key"><li><b>Arithmetic</b> operators calculate; <b>MOD</b> gives the remainder.</li><li><b>Comparison</b> operators give True or False.</li><li><b>AND, OR, NOT</b> combine conditions.</li></ul>`, 'wide')}
  </div></div>`,
};
const stars = (cls = '', ro) => `<span class="stars ${cls}">${[1, 2, 3].map(i => `<i class="${ro ? 'rstar' : 'star'}" data-s="${i}"><svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg></i>`).join('')}</span>`;
const waves = `<svg class="wv top" viewBox="0 0 1055 90" preserveAspectRatio="none"><path d="M0 0h1055v38C860 70 700 18 520 34S180 74 0 40z" fill="#1d4fb8"/><path d="M0 40c180 34 340-6 520-6s340 36 535 4" stroke="#ffc83d" stroke-width="7" fill="none"/></svg>
<svg class="wv bot" viewBox="0 0 1055 90" preserveAspectRatio="none"><path d="M0 90h1055V46C880 14 700 70 520 52S170 14 0 48z" fill="#1d4fb8"/><path d="M0 48c170-34 340 4 520 4s360-56 535-6" stroke="#ffc83d" stroke-width="7" fill="none"/></svg>`;
const head = (small, title) => `<div class="hd"><img class="av" src="img/sarra.jpg" alt=""><div class="rib"><small>${small}</small><h2>${title}</h2></div></div>`;
const chkIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>`;
const UC = ['#1d5fd0', '#f08a12', '#d6337a', '#2f9e3c', '#7b4ddb'];
const ub = i => `<span class="ub" style="background:${UC[i % UC.length]}">${i + 1}</span>`;

function exPage(u, d) {
  const total = [...d.body.matchAll(/data-m="(\d+)"/g)].reduce((s, m) => s + +m[1], 0);
  d.total = total;
  if (d.lab) return `<div class="ex prac lab" data-u="${u}">${waves}${head(`Unit ${u} · Practical`, d.title)}
  <div class="bd">${d.body}</div>
  <div class="ft"><span class="labnote">Marks come from the Lab</span><span class="res">Score <b class="sc">–</b> / ${total}<i class="pc"></i></span><span class="conf">Confidence ${stars()}</span></div></div>`;
  return `<div class="ex prac" data-u="${u}">${waves}${head(`Unit ${u} · Practice`, d.title)}
  <div class="bd">${d.body}</div>
  <div class="ft"><button class="chk" data-u="${u}">${chkIcon}<span>Check my answers</span></button><span class="res">Score <b class="sc">–</b> / ${total}<i class="pc"></i></span><span class="conf">Confidence ${stars()}</span></div></div>`;
}
UNITS.forEach((d, i) => { d.html = exPage(i + 1, d); });
const N = UNITS.length;

function contents() {
  return `<div class="ex">${waves}${head('Year 9 · ICT', 'Contents')}
  <div class="bd"><div class="card w1 toc-card">
   <div class="toc-h"><span>Unit</span><span>Topic</span><span>Page</span></div>
   ${UNITS.map((u, i) => `<button class="toc" data-u="${i + 1}">${ub(i)}<span class="tt2">${u.title}</span><span class="pg2">${2 * i + 6}</span></button>`).join('')}
  </div></div></div>`;
}

function howTo() {
  const steps = [['Read', 'Read the lesson notes on the left-hand page. Look at the examples and key takeaways.'], ['Practise', 'Answer the practice page on the right without looking back at the notes.'], ['Check', 'Press <strong>Check my answers</strong>. Green means correct, red shows you the right answer.'], ['Improve', 'Read the notes again, press <strong>Try again</strong> and fix your mistakes.']];
  const auto = [['1:00', 'Stay on a notes page for <b>1 minute</b> and it is ticked as read in your tracker.'], [chkIcon, 'Your practice page is <b>marked instantly</b> and your score goes into your tracker.'], ['★', `Finish all ${N} practice pages to unlock your <b>certificate</b>. Your results are sent to Mrs Sarra.`]];
  return `<div class="ex">${waves}${head('Before you start', 'How to Use This Booklet')}
  <div class="bd">
   <div class="card w1"><div class="steps">${steps.map((s, i) => `<div><b>${i + 1}</b><h4>${s[0]}</h4><p>${s[1]}</p></div>`).join('')}</div></div>
   <div class="card w1 auto">${sh('', 'Your booklet works for you', 0).replace(/<em>.*?<\/em>/, '').replace('<b></b>', '')}
    ${auto.map(a => `<div class="au-row"><span class="au-ic">${a[0]}</span><p>${a[1]}</p></div>`).join('')}</div>
   <div class="card w1 tips"><h4>Top revision tips</h4><ul><li>Revise a little every day: one or two units at a time.</li><li><b>Cover, say, check:</b> cover the notes, explain the key words out loud, then check.</li><li>Use the <b>Flowgorithm Lab</b> (Unit 19) to build and test real programs.</li><li>Stuck? Write your question down and ask Mrs Sarra in class.</li></ul></div>
  </div></div>`;
}

function tracker() {
  return `<div class="ex">${waves}${head('Fills in by itself', 'My Revision Tracker')}
  <div class="bd">
   <div class="card w1 who"><span>Name: <b class="js-name wl"></b></span><span>Class: <b class="js-class wl sm"></b></span><button class="edit-name">Change</button></div>
   <div class="card w1">
    <table class="trk trk17"><tr><th>Unit</th><th>Topic</th><th>Notes</th><th>Practice</th><th>Score</th><th>Confidence</th></tr>
    ${UNITS.map((u, i) => `<tr><td>${ub(i)}</td><td>${u.short}</td><td class="auto" data-tr="nr" data-u="${i + 1}"></td><td class="auto" data-tr="pd" data-u="${i + 1}"></td><td class="auto scr" data-tr="sc" data-u="${i + 1}">– / ${u.total}</td><td data-tr="cf" data-u="${i + 1}">${stars('sm', 1)}</td></tr>`).join('')}</table>
   </div>
   <div class="card w1 prog-card"><div class="pl"><b>Booklet progress</b><span class="js-prog">0 of ${2 * N} tasks done</span></div><div class="bar"><i class="js-progbar"></i></div></div>
  </div></div>`;
}

function cert() {
  return `<div class="ex cert">${waves}${head('All your hard work', 'My Results')}
  <div class="bd">
   <div class="card w1 c-top"><div><small>Well done,</small><b class="js-name big"></b><span>Class <b class="js-class"></b></span></div>
     <div class="c-score"><b class="js-total">–</b><span>out of <i class="js-max"></i></span><em class="js-pct"></em></div></div>
   <div class="card w1"><div class="cgrid">${UNITS.map((u, i) => `<div class="crow">${ub(i)}<span class="cn">${u.short}</span><span class="cbar"><i data-cb="${i + 1}"></i></span><span class="cs" data-cs="${i + 1}">– / ${u.total}</span></div>`).join('')}</div></div>
   <div class="card w1 c-msg"><span class="bigstars">${stars('', 1)}</span><p class="js-msg">Complete the practice pages to see your results here.</p>
     <div class="c-act"><button class="cbtn send-res"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-8-8 18-2-8z"/></svg>Send my results to Mrs Sarra</button><button class="cbtn gold open-cert"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7"/></svg><span class="js-certlbl">My certificate</span></button></div>
     <p class="js-sendst sendst"></p></div>
  </div></div>`;
}

const plate = (inner) => `<div class="endp"><div class="plate">${inner}</div></div>`;
const endFront = () => plate(`<small>This booklet belongs to</small><b class="js-name wl"></b><span>Class: <b class="js-class wl sm"></b></span><em>Year 9 ICT · Mrs Sarra Ben Amara</em>`);
const endBack = () => plate(`<small>Keep practising!</small><b class="kp">Every expert was once a beginner.</b><em>Year 9 ICT · Mrs Sarra Ben Amara</em>`);

return { UNITS, howTo, tracker, cert, contents, endFront, endBack, NOTES, LAB, SHORT: UNITS.map(u => u.short) };
})();
