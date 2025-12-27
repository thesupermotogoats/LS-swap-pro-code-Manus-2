import mysql from 'mysql2/promise';

const sampleGuides = [
  {
    title: "LS3 Swap into 1987-1998 Chevrolet C/K 1500",
    description: "Complete guide for swapping an LS3 6.2L V8 into classic Chevy trucks. Includes motor mounts, wiring, cooling, and exhaust solutions.",
    difficulty: "intermediate",
    estimatedTime: "40-60 hours",
    estimatedCost: "$8,000 - $15,000",
    content: `# LS3 Swap into 1987-1998 Chevrolet C/K 1500

## Overview
This comprehensive guide covers the complete process of swapping an LS3 6.2L V8 engine into your classic Chevy truck. The LS3 produces 430HP and 424 lb-ft of torque, providing a significant performance upgrade.

## Required Parts
- LS3 Engine (complete with accessories)
- Holley or Hooker LS swap motor mounts
- Custom or aftermarket oil pan (truck-style)
- LS3 wiring harness (standalone or modified)
- PCM/ECU with custom tune
- Cooling system upgrade (aluminum radiator recommended)
- Headers or exhaust manifolds
- Transmission adapter if keeping TH700R4

## Step 1: Engine Removal
1. Disconnect battery and drain all fluids
2. Remove hood and mark hinge locations
3. Disconnect all electrical connections
4. Remove radiator and cooling system
5. Disconnect exhaust at manifolds
6. Support transmission and remove engine mounts
7. Lift engine using cherry picker

## Step 2: Motor Mount Installation
The Holley 71223006HKR swap mounts bolt directly to the factory frame locations. These mounts position the LS3 in the optimal location for hood clearance and driveline angles.

## Step 3: Engine Installation
1. Install motor mounts on frame
2. Attach engine brackets to LS3
3. Lower engine into position
4. Verify clearances on all sides
5. Torque motor mount bolts to 65 ft-lbs

## Wiring Harness Information
**ECU Connector Pinout:**
- Pin A1: Pink/Black - Fuel Pump Relay
- Pin A2: Dark Green - Fuel Injector 1
- Pin A3: Light Green - Fuel Injector 2
- Pin A4: Dark Blue - Fuel Injector 3
- Pin A5: Light Blue - Fuel Injector 4
- Pin B1: Orange - Fuel Injector 5
- Pin B2: Yellow - Fuel Injector 6
- Pin B3: Red/Black - Fuel Injector 7
- Pin B4: Brown - Fuel Injector 8

**Ignition Coil Wiring:**
- Coil 1: Pink wire to PCM Pin C12
- Coil 2: Light Blue wire to PCM Pin C13
- Coil 3: White wire to PCM Pin C14
- Coil 4: Dark Green wire to PCM Pin C15

## Cooling System
Install a 3-row aluminum radiator with dual electric fans. The stock mechanical fan will not clear the LS3 accessories.

## Transmission Considerations
The 4L60E is a direct bolt-on. For manual transmission, the T56 requires a hydraulic clutch conversion.

*This is a sample guide preview. Subscribe for full access to detailed instructions, complete wiring diagrams, and parts lists with affiliate links.*`,
    wiringInfo: "LS3 uses 58x reluctor wheel. Requires standalone harness or factory harness modification. Key wires: Pink/Black (fuel pump), Purple (ignition), Orange (starter signal).",
    technicalSpecs: JSON.stringify({ engine: "LS3 6.2L", hp: 430, torque: 424, compression: "10.7:1" }),
    isPremium: false,
    isPublished: true,
    generatedBy: "manual"
  },
  {
    title: "5.3L LM7 Swap into 1990-2005 Mazda Miata",
    description: "Budget-friendly LS swap for the popular Miata platform. Covers subframe modification, steering clearance, and compact exhaust routing.",
    difficulty: "advanced",
    estimatedTime: "80-120 hours",
    estimatedCost: "$6,000 - $12,000",
    content: `# 5.3L LM7 Swap into 1990-2005 Mazda Miata

## Overview
The LS-swapped Miata is one of the most popular engine swaps in the enthusiast community. This guide covers installing a 5.3L LM7 truck engine, which offers excellent value and 300+ HP potential.

## Why the LM7?
- Abundant in junkyards ($500-1500 complete)
- Iron block handles boost well
- Same dimensions as LS1/LS6
- Easy to find parts

## Required Parts
- LM7 5.3L engine
- T56 or CD009 transmission
- Sikky or similar swap kit
- Custom driveshaft
- Oil pan modification or swap
- Headers (Sikky, ISR, or custom)
- Standalone ECU (MS3, Holley, etc.)

## Subframe Modifications
The Miata subframe requires notching for oil pan clearance. Mark and cut 2" x 4" section from the front crossmember.

## Steering Clearance
The LS engine requires steering shaft modification. Options:
1. Reroute steering shaft around engine
2. Use Woodward steering column
3. Electric power steering conversion

## Wiring Simplified
**Essential Connections:**
- 12V ignition switched power
- Ground to block and chassis
- Fuel pump trigger (relay required)
- Tachometer signal
- Check engine light
- Cooling fan trigger

**Sensor Wiring Colors:**
- Coolant Temp: Yellow/Black
- Oil Pressure: Tan
- MAF Signal: Yellow
- TPS: Dark Blue
- IAT: Tan/Black

## Exhaust Routing
Long tube headers exit below the car. Recommended: Sikky LS headers with V-band collectors for easy removal.

*This is a sample guide preview. Subscribe for complete step-by-step instructions with photos and full wiring diagrams.*`,
    wiringInfo: "LM7 uses 24x reluctor wheel. Can use truck PCM with tune or standalone ECU. Recommend MS3 or Holley Terminator for full control.",
    technicalSpecs: JSON.stringify({ engine: "LM7 5.3L", hp: 295, torque: 335, compression: "9.5:1" }),
    isPremium: false,
    isPublished: true,
    generatedBy: "manual"
  },
  {
    title: "LS1 Swap into 1979-1993 Ford Mustang (Fox Body)",
    description: "Cross-platform swap guide for installing GM's LS1 into the iconic Fox Body Mustang. Covers motor plates, transmission options, and fuel system.",
    difficulty: "advanced",
    estimatedTime: "60-100 hours",
    estimatedCost: "$10,000 - $18,000",
    content: `# LS1 Swap into 1979-1993 Ford Mustang (Fox Body)

## Overview
The LS-swapped Fox Body combines the lightweight Mustang chassis with GM's legendary LS1 power. This swap produces a lightweight, powerful car capable of 12-second quarter miles in stock form.

## Engine Selection
The LS1 (1997-2004) produces 345-350HP and fits well in the Fox Body engine bay. Key considerations:
- F-body LS1 has rear-sump oil pan (preferred)
- Corvette LS1 requires oil pan swap
- All LS1s use 24x reluctor wheel

## Swap Kit Components
- Motor plates (Hooker, Sikky, or custom)
- Transmission crossmember
- Oil pan (F-body style or Canton road race)
- Headers (Hooker, Hedman, or custom)
- K-member (optional, for suspension upgrade)

## Motor Plate Installation
1. Remove factory K-member and engine
2. Install LS swap K-member or motor plates
3. Position engine for optimal weight distribution
4. Verify steering shaft clearance
5. Check header fitment before final positioning

## Transmission Options
**Automatic:**
- 4L60E: Direct bolt-on to LS1
- 4L80E: Requires adapter, handles more power

**Manual:**
- T56: Factory LS1 trans, requires tunnel modification
- TR6060: Stronger, same fitment as T56
- TKO 600: Fits without tunnel work

## Wiring Harness Guide
**PCM Connector C1 (Blue):**
- Pin 1: Pink - Ignition 1V
- Pin 4: Orange - Battery
- Pin 16: Black/White - Ground
- Pin 33: Purple - Fuel Pump

**PCM Connector C2 (Green):**
- Pin 2: Light Blue - VSS Signal
- Pin 21: Yellow - O2 Sensor Bank 1
- Pin 22: Tan - O2 Sensor Bank 2

## Fuel System
The Fox Body fuel system requires upgrade:
- 255 LPH in-tank pump minimum
- Return-style fuel system recommended
- -6AN feed, -4AN return lines
- Adjustable fuel pressure regulator

## Cooling System
Install aluminum radiator with dual 12" electric fans. The stock mechanical fan will not fit.

*This is a sample guide preview. Full subscribers get complete wiring diagrams, torque specs, and recommended parts with purchase links.*`,
    wiringInfo: "LS1 uses 24x reluctor wheel. Factory PCM works with custom tune. Key delete and VATS disable required for standalone operation.",
    technicalSpecs: JSON.stringify({ engine: "LS1 5.7L", hp: 350, torque: 365, compression: "10.25:1" }),
    isPremium: false,
    isPublished: true,
    generatedBy: "manual"
  }
];

async function seedSampleGuides() {
  const connection = await mysql.createConnection(process.env.DATABASE_URL);
  
  for (const guide of sampleGuides) {
    await connection.execute(
      `INSERT INTO swapGuides (title, description, difficulty, estimatedTime, estimatedCost, content, wiringInfo, technicalSpecs, isPremium, isPublished, generatedBy) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE title=title`,
      [guide.title, guide.description, guide.difficulty, guide.estimatedTime, guide.estimatedCost, guide.content, guide.wiringInfo, guide.technicalSpecs, guide.isPremium, guide.isPublished, guide.generatedBy]
    );
    console.log(`Inserted: ${guide.title}`);
  }
  
  await connection.end();
  console.log('Sample guides seeded successfully!');
}

seedSampleGuides().catch(console.error);
