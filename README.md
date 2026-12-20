# DC Circuit Simulator

A browser-based simulator for DC (direct current) circuits. The user draws a circuit on a grid, and the program calculates every node voltage and branch current and shows the current flowing as moving dots.

Semester project. Teacher: Habib Wajid. Author: Aleema Zahid.

Live link: https://aleemazahid-26.github.io/dc-circuit-simulator/

## Features

- Parts: DC source, current source, resistor, wire, switch and ground, placed on a grid.
- Parts can be long and can run in any direction, so a resistor or wire can span several grid dots, even diagonally.
- Change Value, Delete Part, Undo (button or Ctrl+Z) and Clear All.
- A switch that can be opened and closed, even while the simulator is running.
- Save a circuit to a file (circuit.json) and Load it again.
- Animation: moving dots show the direction and size of the current. Live labels show the current and voltage of each part. The animation can be turned off.
- Results: node voltages, branch currents and a power table. The total power supplied equals the total power used.
- Clear error messages instead of crashes, for example: no ground, a loose part end, a shorted source, or an open switch cutting the circuit.
- Light and dark mode.

## How to use

1. Open index.html in a browser, or open the live link above.
2. Choose a tool from the toolbar. Click two dots to place a part.
3. Place a ground, then press Run.
4. Click a switch to open or close it. Press Stop to end the live mode.

The value box sets volts for a source, ohms for a resistor and milliamps for a current source. For a source, click the + end first. For a current source, click the tail first and the arrow end second.

## How the solver works

The solver uses nodal analysis:

1. Dots joined by wires, and by closed switches, are merged into one node.
2. The ground node is set to 0 V.
3. Each resistor adds its conductance (G = 1 / R) to the equations. Each current source adds a fixed current into a node. Each voltage source adds one extra equation that fixes the voltage between its two nodes.
4. The equations are solved with Gaussian elimination.
5. Branch currents come from Ohm's law, and the power table is calculated from them.

## Limits

- DC circuits only. There are no capacitors, inductors or AC sources.
- The grid has 8 columns and 5 rows. A part can join any two dots, including diagonally.

## Testing

Every test circuit is compared with a hand calculation. See TESTING.md.

## Use of AI

The prompts used to build this project are listed in PROMPTS.md.

## Files

- index.html: the page
- script.js: the editor, the solver and the animation
- style.css: the appearance, including light and dark mode
- TESTING.md: tests and hand calculations
- PROMPTS.md: the AI prompt log

## Test example

A 12 V battery with two 1000 ohm resistors in series:

- Current: 6 mA
- Voltages at the three points: 12 V, 6 V, 0 V

More circuits, all checked by hand, are in TESTING.md.
