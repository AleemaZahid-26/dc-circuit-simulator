# DC Circuit Simulator – Testing Record

## Overview
- Ten DC circuits were calculated by hand.
- The same circuits were tested in the DC Circuit Simulator.
- Goal: to check that the node voltages and branch currents are correct.

## Test Results

### Circuit 1: Series (1 kΩ, 1 kΩ)
- Supply voltage: 12 V
- Node voltages: 12 V, 6 V, 0 V
- Current: 6 mA
- Simulator result: Same
- Status: Passed

### Circuit 2: Parallel (1 kΩ, 2 kΩ)
- Supply voltage: 12 V
- Node voltages: 12 V, 0 V
- Branch currents: 12 mA, 6 mA
- Total current: 18 mA
- Simulator result: Same
- Status: Passed

### Circuit 3: Series (1 kΩ, 2 kΩ)
- Supply voltage: 12 V
- Node voltages: 12 V, 8 V, 0 V
- Current: 4 mA
- Simulator result: Same
- Status: Passed

### Circuit 4: Parallel (1 kΩ, 1 kΩ)
- Supply voltage: 12 V
- Node voltages: 12 V, 0 V
- Branch currents: 12 mA, 12 mA
- Total current: 24 mA
- Simulator result: Same
- Status: Passed

### Circuit 5: Parallel (1 kΩ, 1 kΩ)
- Supply voltage: 10 V
- Node voltages: 10 V, 0 V
- Branch currents: 10 mA, 10 mA
- Total current: 20 mA
- Simulator result: Same
- Status: Passed

### Circuit 6: Parallel (1 kΩ, 2 kΩ, 3 kΩ)
- Supply voltage: 12 V
- Node voltages: 12 V, 0 V
- Branch currents: 12 mA, 6 mA, 4 mA
- Total current: 22 mA
- Simulator result: Same
- Status: Passed

### Circuit 7: Series (1 kΩ, 2 kΩ, 3 kΩ)
- Supply voltage: 12 V
- Node voltages: 12 V, 10 V, 6 V, 0 V
- Current: 2 mA
- Simulator result: Same
- Status: Passed

### Circuit 8: Series and parallel
- Supply voltage: 10 V
- Resistors: 1 kΩ in series with two 1 kΩ in parallel
- Node voltages: 10 V, 3.33 V, 0 V
- Total current: 6.67 mA
- Parallel branch currents: 3.33 mA each
- Simulator result: Same
- Status: Passed

### Circuit 9: Series and parallel
- Supply voltage: 12 V
- Resistors: 2 kΩ in series with two 2 kΩ in parallel
- Node voltages: 12 V, 4 V, 0 V
- Total current: 4 mA
- Parallel branch currents: 2 mA each
- Simulator result: Same
- Status: Passed

### Circuit 10: Series (5 kΩ, 4 kΩ)
- Supply voltage: 3 V
- Node voltages: 3 V, 1.33 V, 0 V
- Current: 0.33 mA
- Simulator result: Same
- Status: Passed

## Conclusion
- All ten circuits passed.
- The simulator results matched the hand calculations.

## 19 December 2026

# Solver tests : More circuits 
Circuits from my teacher checklist, each checked against a hand calculation. 

## Circuit 11: Three resistors in series 
- Circuit: 12 V source, R1 = R2 = R3 = 1 kΩ in series, ground at the negative end of the source.
- Hand calculation: Total R = 1 kΩ + 1 kΩ + 1 kΩ = 3 kΩ. I = 12 V / 3 kΩ = 4 mA. Each resistor drops 4 mA × 1 kΩ = 4 V, so the nodes are 12 V, 8 V, 4 V and 0 V.
- Simulator result: Node 1 = 12.000 V, Node 2 = 8.000 V, Node 3 = 4.000 V. R1, R2, R3 and Vs are all 4.000 mA.
- Match: Yes

## Circuit 12: Series-parallel 
- Circuit: 12 V source, R1 = 1 kΩ in series with R2 and R3 (1 kΩ each) in parallel, ground at the negative end of the source.
- Hand calculation: R2 || R3 = 1 kΩ / 2 = 500 Ω. Total R = 1 kΩ + 500 Ω = 1.5 kΩ. I = 12 V / 1.5 kΩ = 8 mA. Voltage across the pair = 8 mA × 500 Ω = 4 V. Each parallel branch carries 4 mA.
- Simulator result: Node 1 = 12.000 V, Node 2 = 4.000 V. R1 = 8.000 mA, R2 = 4.000 mA, R3 = 4.000 mA, Vs = 8.000 mA.
- Match: Yes

## Circuit 13: Two sources
- Circuit: Vs = 10 V and V2 = 15 V, R1 = R2 = R3 = 1 kΩ. R1 joins Vs to point A, R2 joins V2 to point A, R3 joins A to ground. Both sources have their negative ends on ground.
- Hand calculation: The currents into A equal the current out: (10 - A)/1000 + (15 - A)/1000 = A/1000. So 25 - 2A = A and A = 25/3 = 8.333 V. R1 = (10 - 8.333)/1 kΩ = 1.667 mA. R2 = (15 - 8.333)/1 kΩ = 6.667 mA. R3 = 8.333 V / 1 kΩ = 8.333 mA (1.667 + 6.667 = 8.333).
- Simulator result: Node 3 (A) = 8.333 V. R1 = 1.667 mA, R2 = 6.667 mA, R3 = 8.333 mA, Vs = 1.667 mA, V2 = 6.667 mA.
- Match: Yes

## Circuit 14: Bridge circuit 
- Circuit: 12 V source. Left side: R1 = 1 kΩ on top and R2 = 2 kΩ at the bottom, meeting at point A. Right side: R3 = 2 kΩ on top and R4 = 1 kΩ at the bottom, meeting at point B. R5 = 1 kΩ joins A to B. Ground at the negative end of the source.
- Hand calculation (resistances in kΩ, currents in mA): At A: (12 - A)/1 + (B - A)/1 = A/2, so 12 + B = 2.5A. At B: (12 - B)/2 + (A - B)/1 = B/1, so 6 + A = 2.5B. Substituting B = 2.5A - 12 gives 6 + A = 6.25A - 30, so 5.25A = 36 and A = 6.857 V. Then B = 2.5 × 6.857 - 12 = 5.143 V. R1 = 5.143 mA, R2 = 3.429 mA, R3 = 3.429 mA, R4 = 5.143 mA, R5 = (6.857 - 5.143)/1 = 1.714 mA. Total from the source = 5.143 + 3.429 = 8.571 mA.
- Simulator result: Node 2 = 6.857 V, Node 3 = 5.143 V. R1 = 5.143 mA, R2 = 3.429 mA, R3 = 3.429 mA, R4 = 5.143 mA, R5 = 1.714 mA, Vs = 8.571 mA.
- Match: Yes

## Circuit 15: Ground moved to a different node (19 December 2026)
- Circuit: 12 V source with two 1 kΩ resistors in series. The ground is placed at the point between the two resistors.
- Hand calculation: I = 12 V / 2 kΩ = 6 mA. Each resistor drops 6 V. With the ground between them, the positive end of the source is at +6 V and the negative end is at -6 V. The currents do not change when the ground moves.
- Simulator result: Node 1 = 6.000 V, Node 2 = -6.000 V. R1 = 6.000 mA, R2 = 6.000 mA, Vs = 6.000 mA.
- Match: Yes
- ## Circuit 16: Edit a value
- Circuit: 12 V source, R1 = 1 kΩ and R2 = 1 kΩ in series. Then R1 changed to 2 kΩ with the Change Value tool.
- Hand calculation: Before: I = 12 V / 2 kΩ = 6 mA. After: I = 12 V / (2 kΩ + 1 kΩ) = 4 mA.
- Simulator result: 6.000 mA before the change, 4.000 mA after it.
- Match: Yes

# Error handling tests 

Tests that check the simulator shows a clear message, with no NaN or crash, when the circuit is wrong.

## Error 1: No ground
- Circuit: A complete loop of a source and resistors, but no ground placed.
- Expected: A clear message and no NaN or crash.
- Simulator result: "Add a ground."
- Match: Yes

## Error 2: Unconnected resistor end
- Circuit: The 6 mA circuit with R2 deleted, so R1 has one end connected to nothing.
- Expected: A clear message that names the part. Before my fix the simulator wrongly showed 0 mA and no error.
- Simulator result: "R1 has an end that is not connected to anything. Connect both ends of every part."
- Match: Yes (after the fix)

## Error 3: Shorted source
- Circuit: A source whose two ends are joined by wires.
- Expected: A clear message and no crash.
- Simulator result: "Vs is shorted: its two ends are joined by a wire. Put a resistor between them."
- Match: Yes

## 20 December 2026

## Circuit 17: Series circuit with a switch 

Circuit: a 12 V source, R1 = 1 kΩ, switch S1 and R2 = 1 kΩ, all in series, with the ground at the bottom-left of the source.

Hand calculation (switch closed):
I = V / (R1 + R2) = 12 / (1000 + 1000) = 0.006 A = 6 mA
Voltage across R1 = 6 V, voltage across R2 = 6 V

Hand calculation (switch open):
An open switch breaks the circuit, so I = 0 mA.

Simulator result:
Switch closed: R1 = 6.000 mA, R2 = 6.000 mA, source = 6.000 mA
Switch open: R1 = 0.000 mA, R2 = 0.000 mA, source = 0.000 mA

Match: Yes

## Circuit 18: Animation check on a series-parallel circuit 

Circuit: a 12 V source, R1 = 1 kΩ in series with R2 = 2 kΩ and R3 = 2 kΩ in parallel.

Hand calculation:
R2 and R3 in parallel = (2000 x 2000) / (2000 + 2000) = 1000 Ω
Total resistance = 1000 + 1000 = 2000 Ω
Total current I = 12 / 2000 = 6 mA
Voltage across R1 = 6 V, voltage across R2 and R3 = 6 V
Current in R2 = 6 / 2000 = 3 mA, current in R3 = 3 mA

Simulator result:
R1 = 6.000 mA, R2 = 3.000 mA, R3 = 3.000 mA, source = 6.000 mA
The moving dots travel from the + end of the source through R1 and then split into the two branches.

Match: Yes

## Circuit 19: Save and Load check

Circuit: the series circuit with a switch from Circuit 17: a 12 V source, R1 = 1 kΩ, switch S1 and R2 = 1 kΩ.

Test steps:
1. Draw the circuit with the switch open and click Save. The file circuit.json was downloaded.
2. Click Clear All. The grid was empty.
3. Click Load and choose circuit.json. All 6 parts came back, with the switch still open.
4. Close the switch and press Run.

Hand calculation (switch closed):
I = 12 / (1000 + 1000) = 0.006 A = 6 mA

Simulator result: R1 = 6.000 mA, R2 = 6.000 mA, source = 6.000 mA. With the switch open, all currents were 0.000 mA, the same as before saving.

Wrong files: a text file that is not a circuit, a part of an unknown type, a part outside the grid and a negative resistor value each showed a clear message and left the circuit unchanged.

Match: Yes


## Circuit 20: Current source with two resistors in parallel 

Circuit: a 3 mA current source pushing current into R1 = 1 kΩ and R2 = 2 kΩ in parallel to the ground.

Hand calculation:
R parallel = (1000 x 2000) / (1000 + 2000) = 667 Ω
V = I x R = 0.003 x 667 = 2 V
Current in R1 = 2 / 1000 = 2 mA, current in R2 = 2 / 2000 = 1 mA
Power used = 4 mW + 2 mW = 6 mW. Power supplied = 3 mA x 2 V = 6 mW.

Simulator result:
Node voltage 2.000 V, R1 = 2.000 mA, R2 = 1.000 mA, I1 = 3.000 mA
Total supplied 6.000 mW, total used 6.000 mW

Match: Yes

## Circuit 21: Voltage source and current source together

Circuit: a 12 V source, R1 = 1 kΩ in series, then a junction with R2 = 2 kΩ to the ground and a 1 mA current source pushing into the junction.

Hand calculation:
Current into the junction through R1 = (12 - V) / 1000. The current source adds 1 mA. R2 takes V / 2000.
(12 - V) / 1000 + 0.001 = V / 2000
0.013 = V x 0.0015, so V = 8.667 V
Current in R1 = (12 - 8.667) / 1000 = 3.333 mA, current in R2 = 8.667 / 2000 = 4.333 mA

Simulator result:
Junction 8.667 V, R1 = 3.333 mA, R2 = 4.333 mA, Vs = 3.333 mA, I1 = 1.000 mA
Total supplied 48.667 mW, total used 48.667 mW

Match: Yes



## Circuit 22: Diagonal resistors in series 

Circuit: a 12 V source on the left edge, R1 = 1 kΩ drawn diagonally from the top-left dot to a dot two columns across and two rows down, and R2 = 1 kΩ drawn diagonally from that dot back to the bottom-left dot, with the ground at the bottom-left.

Hand calculation:
R total = 1000 + 1000 = 2000 Ω
I = 12 / 2000 = 6 mA
Voltage across each resistor = 6 mA x 1000 Ω = 6 V

Simulator result:
R1 = 6.000 mA, R2 = 6.000 mA, source = 6.000 mA, middle node = 6.000 V
Power used 36 mW + 36 mW = 72 mW, power supplied = 72 mW

Match: Yes


## Circuit 23: Resistor values with kilo units

Date tested: 27 December 2026

Circuit: a 12 V source with R1 = 4.7k and R2 = 2.2k in series, typed in the Value box as 4.7k and 2.2k, with the ground at the bottom-left.

Hand calculation: R total = 4700 + 2200 = 6900 ohm. I = 12 / 6900 = 1.739 mA. Voltage across R1 = 1.739 mA x 4700 = 8.174 V. Voltage across R2 = 1.739 mA x 2200 = 3.826 V.

Simulator result: R1 = 1.739 mA, R2 = 1.739 mA, source = 1.739 mA. The labels show R1 = 4.7 kΩ and R2 = 2.2 kΩ. Power used 14.216 mW + 6.654 mW = 20.870 mW, power supplied = 20.870 mW.

Match: Yes

## Circuit 24: Very small current (microamps)

Date tested: 27 December 2026

Circuit: a 12 V source with R1 = 1k and R2 = 2.8M in series, with the ground at the bottom-left.

Hand calculation: R total = 1000 + 2800000 = 2801000 ohm. I = 12 / 2801000 = 4.284 microamps. The voltage across R1 is 4.284 mV, so the node after it is 12 - 0.004284 = 11.996 V.

Simulator result: R1 = 4.284 µA, R2 = 4.284 µA, source = 4.284 µA, node 2 = 11.996 V. The Results box now changes the prefix for small values, so the current is not shown as almost zero.

Match: Yes

## Circuit 25: Ammeter

Date tested: 27 December 2026

Circuit: a 12 V source, R1 = 1 kΩ and R2 = 1 kΩ in series, with an ammeter placed in the same loop and the ground at the bottom-left.

Hand calculation: I = 12 / (1000 + 1000) = 6 mA. An ideal ammeter has no resistance, so it reads 6 mA and does not change the circuit.

Simulator result: A1 reads 6.000 mA. R1 and R2 still carry 6.000 mA each. Placed the other way round, the ammeter reads -6.000 mA.

Match: Yes

## Circuit 26: Voltmeter

Date tested: 27 December 2026

Circuit: the same 12 V circuit with R1 = 1 kΩ and R2 = 1 kΩ in series, with a voltmeter placed across R1, then across R2, then across both resistors.

Hand calculation: the voltage across R1 = 6 mA x 1000 = 6 V. The voltage across R2 = 6 V. The voltage across both = 12 V. An ideal voltmeter takes no current, so the circuit does not change.

Simulator result: VM1 across R1 = 6.000 V, VM2 across R2 = 6.000 V, VM3 across both = 12.000 V. The current stays at 6.000 mA.

Match: Yes
