import mysql from 'mysql2/promise';

const affiliateParts = [
  { name: "Hooker LS Swap Motor Mounts - GM A-Body", category: "Engine Mounts", description: "Bolt-in motor mounts for 1964-1972 GM A-Body vehicles", manufacturer: "Hooker", partNumber: "71223006HKR", affiliateLink: "https://www.summitracing.com/parts/hkr-71223006hkr?utm_source=lsswappro&utm_medium=affiliate", affiliateProgram: "Summit Racing", estimatedPrice: 299.95, isRecommended: true },
  { name: "Sikky LS Swap Motor Mounts - 240SX", category: "Engine Mounts", description: "Complete motor mount kit for Nissan 240SX LS swap", manufacturer: "Sikky", partNumber: "SM-MM240", affiliateLink: "https://www.summitracing.com/search?keyword=sikky+240sx+ls+mount&utm_source=lsswappro&utm_medium=affiliate", affiliateProgram: "Summit Racing", estimatedPrice: 449.00, isRecommended: true },
  { name: "PSI Standalone LS Wiring Harness", category: "Wiring", description: "Complete standalone wiring harness for LS1/LS6 with 4L60E", manufacturer: "PSI Conversion", partNumber: "HAR-1014", affiliateLink: "https://www.psiconversion.com/collections/ls1-ls6-harnesses?utm_source=lsswappro&utm_medium=affiliate", affiliateProgram: "PSI Direct", estimatedPrice: 895.00, isRecommended: true },
  { name: "Holley Terminator X Max LS Kit", category: "Wiring", description: "Complete EFI system with ECU, harness, and sensors for LS engines", manufacturer: "Holley", partNumber: "550-916", affiliateLink: "https://www.holley.com/products/fuel_systems/fuel_injection/terminator_x/terminator_x_max?utm_source=lsswappro&utm_medium=affiliate", affiliateProgram: "Holley", estimatedPrice: 1499.95, isRecommended: true },
  { name: "Hooker BlackHeart LS Swap Headers", category: "Exhaust", description: "1-7/8 primary long tube headers for GM A-Body LS swap", manufacturer: "Hooker", partNumber: "70101507-RHKR", affiliateLink: "https://www.summitracing.com/parts/hkr-70101507-rhkr?utm_source=lsswappro&utm_medium=affiliate", affiliateProgram: "Summit Racing", estimatedPrice: 899.95, isRecommended: true },
  { name: "Holley LS Retro-Fit Oil Pan", category: "Oil System", description: "Front sump oil pan for LS swap into muscle cars", manufacturer: "Holley", partNumber: "302-2", affiliateLink: "https://www.holley.com/products/engine/oil_pans_and_pickups/ls_oil_pans?utm_source=lsswappro&utm_medium=affiliate", affiliateProgram: "Holley", estimatedPrice: 449.95, isRecommended: true },
  { name: "Mishimoto LS Swap Aluminum Radiator", category: "Cooling", description: "Universal aluminum radiator for LS swap applications", manufacturer: "Mishimoto", partNumber: "MMRAD-UNI-26", affiliateLink: "https://www.mishimoto.com/universal-aluminum-radiator.html?utm_source=lsswappro&utm_medium=affiliate", affiliateProgram: "Mishimoto", estimatedPrice: 399.95, isRecommended: true },
  { name: "SPAL Dual 12 Electric Fan Kit", category: "Cooling", description: "High-performance electric cooling fan kit", manufacturer: "SPAL", partNumber: "30102052", affiliateLink: "https://www.summitracing.com/parts/spa-30102052?utm_source=lsswappro&utm_medium=affiliate", affiliateProgram: "Summit Racing", estimatedPrice: 289.99, isRecommended: true },
  { name: "Quick Time LS to T56 Bellhousing", category: "Transmission", description: "SFI-approved bellhousing for LS to T56 swap", manufacturer: "Quick Time", partNumber: "RM-6023", affiliateLink: "https://www.summitracing.com/parts/qtr-rm-6023?utm_source=lsswappro&utm_medium=affiliate", affiliateProgram: "Summit Racing", estimatedPrice: 599.95, isRecommended: true },
  { name: "Aeromotive Stealth Fuel Pump", category: "Fuel System", description: "340 LPH in-tank fuel pump for LS swap", manufacturer: "Aeromotive", partNumber: "11541", affiliateLink: "https://www.summitracing.com/parts/aei-11541?utm_source=lsswappro&utm_medium=affiliate", affiliateProgram: "Summit Racing", estimatedPrice: 199.95, isRecommended: true }
];

async function seedParts() {
  const connection = await mysql.createConnection(process.env.DATABASE_URL);
  for (const part of affiliateParts) {
    await connection.execute(
      `INSERT INTO parts (name, category, description, manufacturer, partNumber, affiliateLink, affiliateProgram, estimatedPrice, isRecommended) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE affiliateLink=VALUES(affiliateLink)`,
      [part.name, part.category, part.description, part.manufacturer, part.partNumber, part.affiliateLink, part.affiliateProgram, part.estimatedPrice, part.isRecommended]
    );
    console.log(`Inserted: ${part.name}`);
  }
  await connection.end();
  console.log('Done!');
}
seedParts().catch(console.error);
