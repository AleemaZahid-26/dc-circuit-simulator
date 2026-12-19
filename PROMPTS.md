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

## 19 December 2026 (final week)

10. Deleting One Part
Issue: Teacher feedback (Issue #1): "Add a way to delete one part. Now the only choice is Clear All."
Prompt: Please add a way to delete one part, because the only choice is Clear All.
Result: Worked. A Delete Part button now deletes a source, resistor, wire or ground. I tested each part type myself.

11. Longer Parts
Issue: Teacher feedback (Issue #1): "A resistor can only join two dots next to each other. Longer parts would make drawing easier."
Prompt: Please let parts join dots that are not next to each other.
Result: Worked. Parts can join any two dots in the same row or column, and a long-part circuit gave 6 mA. The page was blank at first because I had named my file script (2).js instead of script.js. That was my mistake, not the code, and renaming the file fixed it.

12. Ground on a Wire
Issue: Found while testing: the simulator said "Cannot solve" when I put the ground on a middle dot of a wire.
Prompt: Fix this so that no matter on which place I put the ground on a node, it still shows the correct values.
Result: Worked. The AI explained that a part connects only at its end dots, then changed the code so every dot on a wire counts as part of the wire. I put the ground on several dots and got 12 V, 6 V and 6 mA each time.

13. Checking the Checklist Circuits
Issue: Teacher checklist for Part 1 (series-parallel, two sources, bridge), and his request to add a two-source circuit to TESTING.md.
Prompt: I drew the three checklist circuits and compared the results with the expected values.
Result: Worked after one fix. While testing two sources, the AI found that both were named Vs, and renamed the second one V2. My first series-parallel drawing was three resistors in series (4 mA), which was my own drawing mistake. After I redrew it, I got 8 mA, 4 mA and 4 mA. The two-source circuit gave A = 8.333 V and the bridge gave 6.857 V and 5.143 V. I did every hand calculation myself and recorded them in TESTING.md (circuits 11 to 16).

14. Missing Error Message
Issue: Teacher checklist: "Clear errors (no NaN or crash) for no ground, an unconnected resistor end, a shorted source." Found while testing: after I deleted R2 the simulator showed 0 mA and no error.
Prompt: After I deleted R2 it doesn't show any error.
Result: Worked after the fix. This was a real bug. The AI added clear messages for a loose resistor end, a shorted source, and a part not joined to the ground. I tested all three and recorded them in TESTING.md as error tests 1 to 3.

Feedback handled without a prompt:
- Teacher feedback: "There is no commit between 3 and 9 December." I cannot change the past, so I made a commit this week (19 December).
