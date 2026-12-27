Prompt Log
Project: DC Circuit Simulator
AI Assistant Used: Claude
Date: 27 November 2026
Note: This log doesn't yet include basic click-by-click help questions. Some prompts have been reworded or shortened. 

1. Initial Project Development

Prompt: I want to build a single-page DC circuit simulator using plain HTML, CSS and JavaScript. The application should have a grid where I can place different circuit components, such as a DC voltage source, resistors and ground, and connect them using wires. First, help me understand how we can structure and develop this application.

Result: Worked. The AI explained the code structure and basic plan before writing code.

2. Understanding the Project Requirements

Prompt: Can you explain again what exactly we are supposed to do in this project? I'm still a little confused about the overall idea. Please explain the main purpose of the simulator and what we are expected to create in simple words.

Result: Worked. I got a simpler explanation of the project plan.

3. Understanding the Three Files

Prompt: Can you explain the index.html file and the other two files again? I'm still having difficulty understanding their purpose. Please explain each file separately in simple English and tell me how they work together to make the simulator function.

Result: Worked. I got an explanation of the three files and their purposes.

4. Writing the Code

Prompt: Okay, now that I have a basic understanding of the project structure, let's start writing the code. Create the required HTML, CSS and JavaScript files and implement the basic simulator that we discussed.

Result: Worked for the series test. It created index.html, style.css and script.js. With 12 V and two 1000 Ω resistors in series, it showed 6 mA and node voltages of 12 V, 6 V and 0 V.

5. Removing a Resistor

Prompt: I want to remove only the second resistor from my circuit while keeping the first resistor and the rest of the circuit unchanged. How can I do this? Is there a way to remove an individual component without affecting everything else?

Result: Tested. Worked. The AI suggested replacing the resistor with a wire. There was no delete button yet.The circuit showed the values for a single resistor when connected in series with the source.

6. Understanding How the Simulator Was Made

Prompt: I want to understand how you actually created this application. Is this type of application called a DC circuit simulator? Can you explain what makes it a simulator and how the different parts work together?

Result: Worked. I got an explanation of the simulator and its files.

7. Reading the Code

Prompt: How can I open and read the code you wrote to make this simulator work? Please guide me on how to access the code files.

Result: Worked. I got instructions for opening the code files.

8. Understanding Prompts

Prompt: One more thing: what exactly is a prompt when we use an AI assistant? Can you explain what it means, why we write prompts and how they help the AI understand what we want it to do?

Result: Worked. I got an explanation of what a prompt is.

9. Preparing the Prompt List

Prompt: Can you prepare a complete list of all the main prompts I used during this project? Keep them in the same order so I can include them in my project documentation.

Result: Worked. I got a list of the prompts used.

## 19 December 2026
10. Deleting a Single Part

Issue: My teacher's Week 1 review (Issue #1) stated that the only way to remove anything from the drawing was the "Clear All" button, and asked for a way to delete one part.

Prompt: My teacher has pointed out that the simulator currently offers only "Clear All" and no way to remove a single component. Please add a tool that allows me to delete one individual part (a source, a resistor, a wire or the ground) without affecting the rest of the circuit.

Result: Worked. The AI added a "Delete Part" button. When it is selected, clicking a part removes only that part. I replaced my files and tested the button on each type of part, and it worked as expected.

11. Longer Parts

Issue: My teacher's Week 1 review (Issue #1) stated: "A resistor can only join two dots next to each other. Longer parts would make drawing easier."

Prompt: Currently, a resistor, a source or a wire can only connect two dots that are directly next to each other. Please change the editor so that a part can connect any two dots in the same row or column, even when they are far apart, to make drawing circuits easier.

Result: Worked. Parts can now join any two dots in the same row or column, and a circuit built from long parts gave the correct 6 mA. The page was blank at first because I had saved my file as script (2).js instead of script.js. That was my own mistake and not an error in the code, and renaming the file fixed it.

12. Ground on a Wire

Issue: Found during my own testing: the simulator displayed "Cannot solve" when I placed the ground on a middle dot of a wire instead of at its end.

Prompt: When I place the ground on a middle point of a wire, the simulator shows an error. Please fix this so that, no matter on which point of a node I place the ground, the simulator still shows the correct values.

Result: Worked. The AI explained that a part connects only at its end dots, so a ground on a middle dot was not joined to anything. It then changed the code so that every dot lying on a wire is treated as part of that wire. I placed the ground on several different dots and obtained 12 V, 6 V and 6 mA every time.

13. Checking the Checklist Circuits

Issue: My teacher's Part 1 checklist asked me to build and verify a series-parallel circuit, a two-source circuit and a bridge circuit, and his review asked me to add a circuit with two sources to TESTING.md.

Prompt: I have drawn the three circuits from my teacher's Part 1 checklist (series-parallel, two sources and bridge). Please help me confirm that the simulator's results match the expected values, and tell me if any of them reveal a problem.

Result: Worked after one fix. While testing two sources, the AI found that both sources were given the same name, Vs, and renamed the second one V2. My first series-parallel drawing contained three resistors in series (4 mA), which was my own drawing mistake. After I redrew it, I obtained 8 mA, 4 mA and 4 mA. The two-source circuit gave A = 8.333 V and the bridge circuit gave 6.857 V and 5.143 V. I carried out every hand calculation myself and recorded them in TESTING.md (circuits 11 to 16).

14. Missing Error Message

Issue: My teacher's checklist required clear error messages (no NaN and no crash) for a missing ground, an unconnected resistor end and a shorted source. During my own testing, the simulator displayed 0 mA and no error after I deleted R2.

Prompt: After I deleted resistor R2, the simulator does not show any error, even though R1 now has one end that is connected to nothing. Please make the simulator display a clear error message in this situation.

Result: Worked after the fix. This was a real defect. The AI added clear messages for an unconnected part end, for a shorted source, and for a part that is not joined to the ground. I tested all three cases and recorded them in TESTING.md as error tests 1 to 3.

15. Light and Dark Mode

Issue: My teacher asked for light and dark modes for the convenience of the users.

Prompt: Please add a light mode and a dark mode to my simulator, with a button to switch between them. The choice should be remembered, and every existing feature must continue to work in both modes.

Result: Worked. A new button switches between light and dark mode and remembers my choice after the page is reloaded. The wires, labels and dots of the circuit remain clearly visible in both modes. I tested drawing and running a circuit in each mode.

16. Undo

Issue: My teacher's Week 1 review (Issue #1) suggested, under "Next week, try", that I add rotate and undo.

Prompt: Please add an Undo button, and the Ctrl+Z shortcut, so that I can take back my last action without clearing the whole circuit.

Result: Worked. The Undo button and Ctrl+Z take back placing a part, deleting a part, changing a value, placing the ground and Clear All, and can be repeated many times. While testing, the AI found that clicking the centre of a part sitting on a dot did nothing, and fixed it. I tested undo in the browser myself.

Feedback handled without a prompt:
- Teacher feedback: "There is no commit between 3 and 9 December." I cannot change the past, so I committed my work during the final week (19 December).


## 20 December 2026
17. Switch 

Issue: The project brief requires a switch that the user can open and close while the circuit is running. The simulator did not have one yet.

Prompt: "After building the simulator and testing ten circuits against hand calculations, what is the next step in completing the project?" Claude proposed adding a switch first. I then approved that step: "Ok."

Result: A Switch tool was added to the toolbar. Clicking the switch on the grid opens or closes it. The solver treats a closed switch as a plain connection and an open switch as no connection, so no current flows through it. A "SWITCHES" section in the results shows the state of each switch. Undo, Delete Part and the light and dark modes all work with the switch. The new error messages mention an open switch when it may be cutting the circuit.


18. Animation and Animation On/Off Button

Issue: The project brief requires moving dots on the wires that show the direction and size of the current, live voltage and current labels, and a switch that can be flipped while the simulator is running. After the animation was added, some users may also not want moving dots, for example people who find motion distracting or whose computer is set to reduce motion.

Prompts:
(a) After the switch was added, I asked what the next step was. Claude proposed the animation, and I approved it: "Ok."
(b) "What if someone doesn't want the animation?"

Result: The Run button now starts a live mode. Moving dots travel along the wires and through the parts in the direction of the current. Bigger currents make the dots faster and larger. Each source and resistor shows its current and voltage live, and the circuit is solved again after every change, so the switch can be flipped while it runs. A Stop button ends the live mode. In answer to prompt (b), an "Animation: On/Off" button was added. When the animation is off, the dots are hidden but the live results and labels remain. The animation also starts off automatically for users whose computer is set to reduce motion.

19. Save and Load 

Issue: The project brief requires the user to be able to save a circuit and load it again later. The simulator had no way to keep a circuit after the page was closed.

Prompt: "Okay, now what is the next step?" Claude proposed Save and Load next, and I continued with that plan.

Result: A Save button downloads the circuit as a file called circuit.json, including whether each switch is open or closed. A Load button opens a saved file and puts the circuit back on the grid. Loading can be undone with Undo. Every loaded file is checked, so a wrong file shows a clear message and leaves the current circuit unchanged.

20. Extra Features: Current Source and Power Table 

Issue: The project brief asks for two extra features of my choice, and my teacher had asked for more circuit components. The simulator only had a voltage source, resistors and a switch.

Prompt: "Okay, what is the next step?" Claude proposed two extras: a current source, which is a new component, and a power table that checks that the power supplied equals the power used. I continued with that plan.

Result: A Current Source tool was added, with its value in mA and an arrow showing the direction of the current. It works with Change Value, Delete Part, Undo, Save and Load and the animation. The solver adds the current source to the equations as a fixed current into the node at the arrow end. A POWER section was added to the results. It lists the power used by each resistor and supplied by each source, and shows that the total supplied equals the total used. Two new circuits were checked against hand calculations.

## 21 December 2026

21. Diagonal Placement of Parts 

Issue: The simulator only allowed parts and wires to be placed along rows or columns of the grid. Parts could not be placed or attached diagonally between dots, which made some circuits impossible to draw.

Prompt: "We can't place and attach resistors or anything diagonally along the dots."

Result: A part can now join any two different dots, including diagonal connections. The solver finds every dot that lies exactly on a wire's line, so a ground or part can connect at those dots. The animation, Undo, Delete, Save and Load, the switch and the current source all work with diagonal parts. The new behaviour was checked with diagonal resistors, a diagonal switch, a diagonal current source and a ground placed on a diagonal wire.

## 21 December 2026
22. README, GitHub Pages and v1.0 Release (21 December 2026)

Issue: The project brief requires a README, a hosted link using GitHub Pages and a repository tagged v1.0. The README only had a title, there was no hosted link, and the repository was private, so GitHub Pages could not be enabled.

Prompt: I asked whether the simulator project was complete. Claude listed the items still missing: the README, the hosted link, the v1.0 tag, the report, the recording and the viva preparation. I then asked to begin with these items.

Result: A full README was written, with the features, how to use the simulator, how the solver works, the limits and the file list. The repository was made public and GitHub Pages was enabled from the main branch, giving the hosted link https://aleemazahid-26.github.io/dc-circuit-simulator/. The hosted simulator was tested with a 12 V source and a 1000 Ω resistor, and it gave the hand-calculated 12 mA. The repository was tagged v1.0 with a release, and a comment was posted on my teacher's feedback issue with the link.
## 26 December 2026
23. Values with Kilo, Mega, Milli and Micro Units

Issue: The Value box only accepted plain numbers, so a value such as 4.7 kΩ had to be typed as 4700, and small values such as 500 mV or 10 µA could not be typed easily.

Prompt: I pointed out that the simulator did not let me enter values in kilo or milli units and asked for this to be supported.

Result: The Value box now accepts a unit letter after the number: k for kilo, M for mega, m for milli and u for micro (for example 4.7k, 2.2M, 500m and 10u). A unit letter such as V, A or Ω after the number is allowed. Labels on the grid now show neat units, such as R1 = 4.7 kΩ and I1 = 2 mA. A wrong entry shows a clear message. The current source value is now entered in amps (2m means 2 mA). The feature was checked with a 12 V source and resistors of 4.7 kΩ and 2.2 kΩ, which gave the hand-calculated 1.739 mA.

24. Rotate Tool 

Issue: My teacher's Part 2 checklist asks for rotate, delete, undo, save and load. The simulator had delete, undo, save and load, but no way to rotate a part. The first version only turned a part a quarter turn clockwise, which was not enough, because I wanted a part to be able to face all four directions.

Prompt: After checking my teacher's Part 2 checklist, I asked for the remaining item to be completed. After testing the first version, I explained that the rotation only turned a quarter turn to the right and asked for a simulator that can rotate a part in all four directions.

Result: Rotate Right and Rotate Left tools were added. Clicking a part turns it a quarter turn clockwise or anticlockwise, and clicking again keeps turning it through all four directions. A part spins around its middle where possible. Otherwise it turns around its first dot, or takes the next turn that fits inside the grid. A clear message shows if there is no room at all. Rotating works with Undo, Save and Load, and the live results. A part was tested going through all four directions with four clicks, and Undo restored each turn.

## 27 December 2026

25. Bigger Grid, Ammeter, Voltmeter and Readouts

Issue: My teacher's Part 2 checklist asks for one extra feature, and my own list of additions included live readouts, unit prefixes, more dots on the grid, and an ammeter and a voltmeter. The grid only had 8 by 5 dots, which limited the size of circuits, and the simulator could not measure current or voltage at a chosen point.

Prompt: I asked for the items on my own list of additions to be built: live readouts, unit prefixes, more dots for the grid, and an ammeter and a voltmeter.

Result: The grid was enlarged to 12 by 8 dots, and circuits saved earlier still load. An Ammeter was added: it is placed in the path of the current, is solved as a source of 0 V, and reads the current from its first dot to its second. A Voltmeter was added: it is placed across a part, is drawn beside the part it measures, does not change the circuit, and reads the voltage of its first dot minus its second. Both meters work with Undo, Delete, Rotate, Save and Load, and a voltmeter with an end that is not on the circuit shows a clear message. The live labels now use unit prefixes, such as 6 mA or 500 µA. The meters were checked on a 12 V source with two 1 kΩ resistors in series: the ammeter read 6 mA, a voltmeter across one resistor read 6 V, and a voltmeter across both read 12 V, which match the hand calculations.

26. Prefixes in the Results Box

Issue: The Results box always showed currents in mA with three decimals. A small current from an earlier hand calculation, 0.00000427 A, appeared as 0.004 mA, so most of the value was lost.

Prompt: I explained that a small value I had calculated by hand was shown as almost zero, and asked whether the display should be changed. Claude suggested using a suitable prefix for each value, and I asked for this to be done.

Result: The Results box still shows three decimals, but now chooses the prefix by size: normal values stay as mA, V and mW, while very small or very large values change to µA, nA, A, mV, µW and so on. A test with a 12 V source, 1 kΩ and 2.8 MΩ in series gave 4.284 µA, which matches the hand calculation of 12 / 2 801 000 A. Normal circuits show the same numbers as before, such as 6.000 mA and 12.000 V.


27. Rotate 180 Degrees Tool

Issue: After a voltage source was rotated onto the same line as a resistor, the parts overlapped. Clicking the source again to rotate it back turned the resistor instead, because the resistor was on top.

Prompt: I described this behaviour and asked whether it was normal. I then requested one more rotate button that turns a part by 180 degrees while its two ends stay on the same dots.

Result: The behaviour was explained as an overlap of two parts. A Rotate 180° tool was added. It swaps the two ends of a part, so the part stays on the same two dots and never lands on another part. For a source the + moves to the other end, and the current in the circuit reverses. It was tested with a source and a resistor, and Undo restored each turn.

28. Switch Click While Another Tool Is Selected

Issue: With the Ground tool selected and the circuit running, clicking the switch placed a ground at that spot instead of flipping the switch. On the larger grid the switch is long, and only a small area in its middle responded to clicks.

Prompt: I reported that the switch could not be pressed while the circuit was running, and that a ground appeared when I pressed it with the Ground tool selected.

Result: The whole length of the switch can now be clicked, whichever tool is selected. The two end dots still work normally, so wires can be attached. It was tested with clicks at the middle, near the dots, between the dots and near both ends, and the switch flipped every time with no extra ground.

29. Values Hidden Behind Parts

Issue: Labels and live readouts were drawn together with their own part, so parts, wires and dots drawn later covered them.

Prompt: I reported that I sometimes could not see the values because they were behind the elements.

Result: All labels and readouts are now drawn last, on top of the circuit, with a thin outline in the page colour. A voltmeter is drawn farther from the part it measures, with its reading beside it, and it moves to the other side if there is no room. A screenshot with an ammeter, a voltmeter, a switch and two resistors showed every value readable.

30. Report, Testing Notes and README

Issue: The project needed a report of up to eight pages, extra circuits in TESTING.md for the new features, and an updated README.

Prompt: I asked for a report written from my real tests, then asked for it to be laid out like a report I showed as an example, with a cover page, a border, and blue headings and tables. I also asked for the README and TESTING.md to be completed and for the prompts to be added.

Result: A four-page report was written with an introduction, features, the solver steps, a table comparing hand calculations with simulator results, the editor and animation, limitations and the use of AI. Circuits 23 to 26 (kilo units, microamps, ammeter and voltmeter) were added to TESTING.md, and the README was rewritten with a tool table, the solver steps and the limits. I checked the report and added my own details.
