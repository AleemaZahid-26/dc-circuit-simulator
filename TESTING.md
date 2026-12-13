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
