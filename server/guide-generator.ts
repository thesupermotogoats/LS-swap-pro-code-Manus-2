import { invokeLLM } from "./_core/llm";
import { VehicleSpec } from "./vin-decoder";
import { Engine } from "../drizzle/schema";

export interface GuideGenerationParams {
  recipientVehicle: VehicleSpec;
  donorVehicle?: VehicleSpec;
  targetEngine: Engine;
  userGoals?: string;
  budgetRange?: string;
  customTransmission?: string;
  customRearEnd?: string;
}

export interface GeneratedGuide {
  title: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced" | "expert";
  estimatedTime: string;
  estimatedCost: string;
  content: string; // Markdown formatted
  wiringInfo: string;
  technicalSpecs: Record<string, any>;
  partsList: Array<{
    name: string;
    category: string;
    description: string;
    isRequired: boolean;
    estimatedPrice?: number;
  }>;
}

/**
 * Generate comprehensive LS swap guide using AI and web-scraped data
 */
export async function generateSwapGuide(params: GuideGenerationParams): Promise<GeneratedGuide> {
  const { recipientVehicle, donorVehicle, targetEngine, userGoals, budgetRange, customTransmission, customRearEnd } = params;

  // Build comprehensive prompt with all available data
  const prompt = buildGuidePrompt(recipientVehicle, donorVehicle, targetEngine, userGoals, budgetRange, customTransmission, customRearEnd);

  try {
    // Generate guide content using LLM with structured output
    const response = await invokeLLM({
      messages: [
        {
          role: "system",
          content: `You are an expert automotive mechanic specializing in GM LS and Vortec engine swaps. 
You have decades of experience with engine swaps across all vehicle platforms. 
Your guides are known for being comprehensive, accurate, and time-saving for both DIY enthusiasts and professional mechanics.
You provide specific part numbers, wiring diagrams, and step-by-step instructions based on real-world experience.
Always prioritize accuracy and detail to ensure mechanics have reliable information.`
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "swap_guide",
          strict: true,
          schema: {
            type: "object",
            properties: {
              title: { type: "string", description: "Concise title for the swap guide" },
              description: { type: "string", description: "Brief overview of the swap" },
              difficulty: { 
                type: "string", 
                enum: ["beginner", "intermediate", "advanced", "expert"],
                description: "Difficulty level of the swap"
              },
              estimatedTime: { type: "string", description: "Estimated time to complete (e.g., '40-60 hours')" },
              estimatedCost: { type: "string", description: "Estimated total cost range (e.g., '$5,000-$8,000')" },
              content: { type: "string", description: "Full guide content in markdown format with detailed step-by-step instructions" },
              wiringInfo: { type: "string", description: "Detailed wiring harness information with pin-by-pin diagrams, wire colors, connector types, and repinning instructions if needed. Include ECU pinouts, sensor connections, and power/ground distribution." },
              technicalSpecs: {
                type: "object",
                description: "Technical specifications and compatibility notes",
                properties: {
                  engineMounts: { type: "string" },
                  transmissionAdapter: { type: "string" },
                  exhaustSystem: { type: "string" },
                  coolingSystem: { type: "string" },
                  fuelSystem: { type: "string" },
                  electricalSystem: { type: "string" },
                  computerAndTuning: { type: "string" }
                },
                required: ["engineMounts", "transmissionAdapter", "exhaustSystem", "coolingSystem", "fuelSystem", "electricalSystem", "computerAndTuning"],
                additionalProperties: false
              },
              partsList: {
                type: "array",
                description: "Comprehensive list of required and recommended parts",
                items: {
                  type: "object",
                  properties: {
                    name: { type: "string", description: "Part name" },
                    category: { type: "string", description: "Part category (e.g., 'Engine Mounts', 'Wiring', 'Cooling')" },
                    description: { type: "string", description: "Part description and purpose" },
                    isRequired: { type: "boolean", description: "Whether this part is required or optional" },
                    estimatedPrice: { type: "number", description: "Estimated price in USD" }
                  },
                  required: ["name", "category", "description", "isRequired"],
                  additionalProperties: false
                }
              }
            },
            required: ["title", "description", "difficulty", "estimatedTime", "estimatedCost", "content", "wiringInfo", "technicalSpecs", "partsList"],
            additionalProperties: false
          }
        }
      }
    });

    const message = response.choices[0]?.message;
    if (!message?.content) {
      throw new Error("No content generated from LLM");
    }

    const contentStr = typeof message.content === 'string' ? message.content : JSON.stringify(message.content);
    const guide = JSON.parse(contentStr) as GeneratedGuide;
    return guide;

  } catch (error: any) {
    console.error("[Guide Generator] Error:", error.message);
    throw new Error(`Failed to generate guide: ${error.message}`);
  }
}

function buildGuidePrompt(
  recipientVehicle: VehicleSpec,
  donorVehicle: VehicleSpec | undefined,
  targetEngine: Engine,
  userGoals?: string,
  budgetRange?: string,
  customTransmission?: string,
  customRearEnd?: string
): string {
  let prompt = `Generate a comprehensive LS engine swap guide with the following specifications:\n\n`;

  prompt += `## Recipient Vehicle (Vehicle receiving the engine)\n`;
  prompt += `- Year: ${recipientVehicle.year || "Unknown"}\n`;
  prompt += `- Make: ${recipientVehicle.make || "Unknown"}\n`;
  prompt += `- Model: ${recipientVehicle.model || "Unknown"}\n`;
  if (recipientVehicle.trim) prompt += `- Trim: ${recipientVehicle.trim}\n`;
  if (recipientVehicle.engineType) prompt += `- Original Engine: ${recipientVehicle.engineType}\n`;
  if (recipientVehicle.transmission) prompt += `- Transmission: ${recipientVehicle.transmission}\n`;
  if (recipientVehicle.bodyClass) prompt += `- Body Class: ${recipientVehicle.bodyClass}\n`;
  if (recipientVehicle.driveType) prompt += `- Drive Type: ${recipientVehicle.driveType}\n`;

  if (donorVehicle) {
    prompt += `\n## Donor Vehicle (Engine source vehicle)\n`;
    prompt += `- Year: ${donorVehicle.year || "Unknown"}\n`;
    prompt += `- Make: ${donorVehicle.make || "Unknown"}\n`;
    prompt += `- Model: ${donorVehicle.model || "Unknown"}\n`;
    if (donorVehicle.engineType) prompt += `- Engine: ${donorVehicle.engineType}\n`;
    if (donorVehicle.transmission) prompt += `- Transmission: ${donorVehicle.transmission}\n`;
  }

  prompt += `\n## Target Engine\n`;
  prompt += `- Name: ${targetEngine.name}\n`;
  prompt += `- Series: ${targetEngine.series}\n`;
  if (targetEngine.displacement) prompt += `- Displacement: ${targetEngine.displacement}\n`;
  if (targetEngine.horsepower) prompt += `- Horsepower: ${targetEngine.horsepower} HP\n`;
  if (targetEngine.torque) prompt += `- Torque: ${targetEngine.torque} lb-ft\n`;
  if (targetEngine.yearStart && targetEngine.yearEnd) {
    prompt += `- Production Years: ${targetEngine.yearStart}-${targetEngine.yearEnd}\n`;
  }

  if (userGoals) {
    prompt += `\n## User Goals\n${userGoals}\n`;
  }

  if (budgetRange) {
    prompt += `\n## Budget Range\n${budgetRange}\n`;
  }
  
  if (customTransmission) {
    prompt += `\n## Custom Transmission Selection\n${customTransmission}\n`;
    prompt += `Note: User has specified a custom transmission. Provide specific adapter and driveshaft requirements for this transmission.\n`;
  }
  
  if (customRearEnd) {
    prompt += `\n## Custom Rear End\n${customRearEnd}\n`;
    prompt += `Note: User has specified a custom rear differential. Include compatibility notes and axle shaft requirements.\n`;
  }

  prompt += `\n## Requirements\n`;
  prompt += `1. Provide a detailed, step-by-step guide that covers ALL aspects of the swap\n`;
  prompt += `2. Include specific part numbers and manufacturer recommendations where possible\n`;
  prompt += `3. **CRITICAL**: Detail wiring harness modifications with PIN-BY-PIN diagrams showing:\n`;
  prompt += `   - Exact wire colors for each connection\n`;
  prompt += `   - Connector types and pin layouts\n`;
  prompt += `   - ECU pinout diagrams with function labels\n`;
  prompt += `   - Sensor wiring (O2, MAP, MAF, CKP, CMP, etc.) with color codes\n`;
  prompt += `   - Power and ground distribution with wire gauge recommendations\n`;
  prompt += `   - Repinning instructions if harness modifications are needed\n`;
  prompt += `   - Integration with existing vehicle systems (gauges, accessories)\n`;
  prompt += `4. Explain engine mount fabrication or adapter requirements\n`;
  prompt += `5. Cover transmission compatibility and driveshaft modifications\n`;
  prompt += `6. Detail cooling system requirements and radiator sizing\n`;
  prompt += `7. Explain exhaust system fabrication or header selection\n`;
  prompt += `8. Cover fuel system requirements (pump, lines, tank modifications)\n`;
  prompt += `9. Detail electrical system integration (gauges, sensors, accessories)\n`;
  prompt += `10. Provide tuning and ECU programming requirements\n`;
  prompt += `11. Include torque specifications and assembly procedures\n`;
  prompt += `12. List all required tools and equipment\n`;
  prompt += `13. Provide troubleshooting tips for common issues\n`;
  prompt += `14. Include safety warnings and best practices\n\n`;

  prompt += `Generate the guide in markdown format with clear sections, detailed instructions, and accurate technical information.`;

  return prompt;
}

/**
 * Enhance guide with web-scraped data from forums and manufacturer sources
 * This would integrate with web scraping in production
 */
export async function enhanceGuideWithWebData(guide: GeneratedGuide, params: GuideGenerationParams): Promise<GeneratedGuide> {
  // In production, this would:
  // 1. Search automotive forums (LS1Tech, LS1GTO, etc.) for specific swap threads
  // 2. Scrape manufacturer websites for technical specifications
  // 3. Pull data from parts suppliers for current pricing and availability
  // 4. Integrate real user experiences and common issues
  
  // For now, return the guide as-is
  // TODO: Implement web scraping integration
  return guide;
}
