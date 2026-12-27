# DC Circuit Simulator

Semester project for Electric Circuits Lab, by Aleema Zahid.

A browser-based simulator for direct-current (DC) circuits, written in plain HTML, CSS and JavaScript. Draw a circuit on the dot grid, press Run, and the simulator solves every node voltage and branch current, shows live labels, and animates the current.

- Live simulator: https://aleemazahid-26.github.io/dc-circuit-simulator/
- Release: v1.0

## How to run

Open the live link above, or download the files and double-click `index.html`. No installation is needed.

## How to use

1. Choose a tool, then click two dots on the grid to place a part between them. For the Ground, click one dot.
2. Type values in the Value box with prefixes: 4.7k, 2.2M, 500m or 10u.
3. Press Run. The simulator keeps solving while you change the circuit. Press Stop to end.

| Tool | What it does |
| --- | --- |
| DC Source | Voltage source. The red + marks the first dot you click. |
| Current Source | Pushes its current out of the arrow end. Value is in amps (2m = 2 mA). |
| Resistor | Value in ohms. |
| Wire | Joins dots. Every dot lying on the wire is joined too. |
| Switch | Click it to open or close it, also while running. |
| Ground | Sets the 0 V reference. Only one ground is allowed. |
| Ammeter | Place it in the path of the current. Reads the current from its first dot to its second. |
| Voltmeter | Place it across a part. Reads the voltage of its first dot minus its second dot. It does not change the circuit. |
| Rotate Right / Left / 180° | Turns a part. Rotate 180° keeps the part on the same two dots. |
| Change Value | Click a part to give it the value in the Value box. |
| Delete Part | Click a part to remove it. |
| Undo | Undoes the last change (also Ctrl+Z). |
| Clear All | Removes everything (Undo brings it back). |
| Save / Load | Save writes circuit.json. Load restores the same circuit and the same answer. |
| Dark Mode / Animation | Switch the colour theme and the moving dots. |

## Features

- Series, parallel, multi-source and bridge circuits
- Parts can join any two dots, including diagonals (12 x 8 grid)
- Current source, switch, ammeter and voltmeter
- Moving current dots (direction shows the current, speed and size grow with it) and live V and I labels
- Results box with node voltages, branch currents, switch states, meter readings and a power table
- Clear error messages: no ground, no source, no resistor, an unconnected end, a shorted source, a part not connected to the ground
- Unit prefixes in the Value box and on the labels
- Undo, Delete, Rotate, Save and Load

## How the solver works

The solver uses modified nodal analysis (MNA).

1. Dots joined by wires or closed switches become one node (union-find). Ground is the reference node, 0 V.
2. The circuit is checked and a clear message is given for common mistakes.
3. Every non-ground node gets one equation: the currents leaving the node add up to zero. A resistor adds its conductance G = 1/R to the matrix. A voltage source adds an extra unknown (its current) and the equation V(+) - V(-) = V. A current source adds its current to the right-hand side. An ammeter is a voltage source of 0 V.
4. The system A x = z is solved by Gaussian elimination.
5. Resistor current = (Va - Vb) / R and power = V x I. The power supplied always equals the power used by the resistors, which is a check on every circuit.
6. A voltmeter only subtracts two node voltages. For the animation, wire currents are found with a current balance at every dot.

## Testing

Every demo circuit is compared with a hand calculation in TESTING.md (26 circuits, all matching). Examples: 12 V with two 1 kΩ resistors gives 6 mA; the bridge circuit gives 6.86 V, 5.14 V, 1.71 mA and 8.57 mA; a switch gives 6 mA closed and 0 mA open.

## Limits

- DC only: no capacitors, inductors, AC or dependent sources.
- Rotating a part that is already wired does not move its wires. Rotate before wiring, or use Undo.
- Results are shown to three decimals.

## Files

| File | Purpose |
| --- | --- |
| index.html | The page and its buttons |
| script.js | The drawing, the solver, the animation, Save and Load |
| style.css | The look, including light and dark mode |
| TESTING.md | Hand calculations compared with simulator results |
| PROMPTS.md | Log of the AI prompts used, with results |
