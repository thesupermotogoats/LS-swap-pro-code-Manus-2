import axios from "axios";

const NHTSA_API_BASE = "https://vpic.nhtsa.dot.gov/api";

export interface DrivetrainSpecs {
  engine?: string;
  engineDisplacement?: string;
  engineCylinders?: string;
  engineHP?: string;
  transmissionSpeeds?: string;
  rearAxle?: string;
  wheelbase?: string;
  tireSize?: string;
  frontTireSize?: string;
  rearTireSize?: string;
}

export interface VehicleSpec extends DrivetrainSpecs {
  vin?: string;
  year?: number;
  make?: string;
  model?: string;
  trim?: string;
  engineType?: string;
  transmission?: string;
  manufacturer?: string;
  bodyClass?: string;
  driveType?: string;
  fuelType?: string;
  displacement?: string;
  cylinders?: number;
  doors?: number;
  vehicleType?: string;
  plantCountry?: string;
  errorCode?: string;
  errorText?: string;
  rawData?: Record<string, any>;
}

/**
 * Decode VIN using NHTSA vPIC API
 * Returns comprehensive vehicle specifications
 */
export async function decodeVIN(vin: string): Promise<VehicleSpec> {
  try {
    // Validate VIN format (17 characters, alphanumeric, no I, O, Q)
    const vinRegex = /^[A-HJ-NPR-Z0-9]{17}$/i;
    if (!vinRegex.test(vin)) {
      return {
        errorCode: "INVALID_VIN",
        errorText: "VIN must be 17 characters and cannot contain I, O, or Q"
      };
    }

    const url = `${NHTSA_API_BASE}/vehicles/DecodeVinValues/${vin}?format=json`;
    const response = await axios.get(url);

    if (!response.data || !response.data.Results || response.data.Results.length === 0) {
      return {
        errorCode: "NO_DATA",
        errorText: "No vehicle data found for this VIN"
      };
    }

    const data = response.data.Results[0];

    // Check for API errors - only fail on critical errors, not minor ones
    // ErrorCode 0 = no error, other codes may still have valid data
    const criticalErrorCodes = ['6', '7', '8']; // Only fail on truly invalid VINs
    if (data.ErrorCode && criticalErrorCodes.some(c => data.ErrorCode.includes(c)) && !data.Make) {
      return {
        errorCode: data.ErrorCode,
        errorText: data.ErrorText || "Unknown error from NHTSA API"
      };
    }

    // Extract and normalize data
    const spec: VehicleSpec = {
      vin: vin.toUpperCase(),
      year: parseInt(data.ModelYear) || undefined,
      make: data.Make || undefined,
      model: data.Model || undefined,
      trim: data.Trim || undefined,
      manufacturer: data.Manufacturer || data.ManufacturerName || undefined,
      bodyClass: data.BodyClass || undefined,
      driveType: data.DriveType || undefined,
      fuelType: data.FuelTypePrimary || undefined,
      vehicleType: data.VehicleType || undefined,
      plantCountry: data.PlantCountry || undefined,
      doors: parseInt(data.Doors) || undefined,
      rawData: data
    };

    // Engine information
    if (data.EngineModel || data.EngineCylinders || data.DisplacementL) {
      spec.engineType = data.EngineModel || 
        (data.EngineCylinders ? `${data.EngineCylinders} Cylinder` : undefined);
      spec.displacement = data.DisplacementL ? `${data.DisplacementL}L` : undefined;
      spec.cylinders = parseInt(data.EngineCylinders) || undefined;
    }

    // Transmission
    if (data.TransmissionStyle) {
      spec.transmission = data.TransmissionStyle;
    }

    // Complete drivetrain specifications
    spec.engine = data.EngineModel || data.EngineConfiguration || 'Unknown';
    spec.engineDisplacement = data.DisplacementL ? `${data.DisplacementL}L` : data.DisplacementCC ? `${data.DisplacementCC}cc` : 'Unknown';
    spec.engineCylinders = data.EngineCylinders || 'Unknown';
    spec.engineHP = data.EngineHP || data.EngineBrakeHP || 'Unknown';
    spec.transmissionSpeeds = data.TransmissionSpeeds || 'Unknown';
    spec.rearAxle = data.AxleConfiguration || data.AxleRatio || 'Unknown';
    spec.wheelbase = data.WheelBaseShort || data.WheelBaseLong || 'Unknown';
    spec.tireSize = data.Wheels || 'Unknown';
    spec.frontTireSize = data.WheelSizeFront || undefined;
    spec.rearTireSize = data.WheelSizeRear || undefined;

    return spec;
  } catch (error: any) {
    console.error("[VIN Decoder] Error:", error.message);
    return {
      errorCode: "API_ERROR",
      errorText: `Failed to decode VIN: ${error.message}`
    };
  }
}

/**
 * Get vehicle makes for a specific year
 */
export async function getVehicleMakes(year: number): Promise<string[]> {
  try {
    const url = `${NHTSA_API_BASE}/vehicles/GetMakesForVehicleType/car?format=json`;
    const response = await axios.get(url);
    
    if (response.data && response.data.Results) {
      return response.data.Results.map((item: any) => item.MakeName).filter(Boolean);
    }
    
    return [];
  } catch (error) {
    console.error("[VIN Decoder] Error fetching makes:", error);
    return [];
  }
}

/**
 * Get vehicle models for a specific make and year
 */
export async function getVehicleModels(make: string, year: number): Promise<string[]> {
  try {
    const url = `${NHTSA_API_BASE}/vehicles/GetModelsForMakeYear/make/${encodeURIComponent(make)}/modelyear/${year}?format=json`;
    const response = await axios.get(url);
    
    if (response.data && response.data.Results) {
      return response.data.Results.map((item: any) => item.Model_Name).filter(Boolean);
    }
    
    return [];
  } catch (error) {
    console.error("[VIN Decoder] Error fetching models:", error);
    return [];
  }
}

/**
 * Check if a vehicle is compatible with LS/Vortec swaps
 * This is a basic check - actual compatibility depends on many factors
 */
export function checkLSCompatibility(spec: VehicleSpec): {
  compatible: boolean;
  notes: string[];
  difficulty: "easy" | "moderate" | "difficult" | "expert";
} {
  const notes: string[] = [];
  let compatible = true;
  let difficulty: "easy" | "moderate" | "difficult" | "expert" = "moderate";

  // Check if it's already an LS/Vortec engine
  if (spec.engineType) {
    const engineLower = spec.engineType.toLowerCase();
    if (engineLower.includes("ls") || engineLower.includes("vortec")) {
      notes.push("Vehicle already has an LS or Vortec engine");
      difficulty = "easy";
      return { compatible: true, notes, difficulty };
    }
  }

  // Check vehicle type
  if (spec.bodyClass) {
    const bodyLower = spec.bodyClass.toLowerCase();
    if (bodyLower.includes("truck") || bodyLower.includes("suv")) {
      notes.push("Truck/SUV platforms typically have good LS swap support");
      difficulty = "moderate";
    } else if (bodyLower.includes("coupe") || bodyLower.includes("sedan")) {
      notes.push("Passenger car - may require custom mounts and modifications");
      difficulty = "difficult";
    }
  }

  // Check make for common swap platforms
  if (spec.make) {
    const makeLower = spec.make.toLowerCase();
    const easySwapMakes = ["chevrolet", "gmc", "pontiac", "oldsmobile", "buick", "cadillac"];
    const moderateSwapMakes = ["ford", "dodge", "jeep", "nissan", "mazda"];
    
    if (easySwapMakes.some(m => makeLower.includes(m))) {
      notes.push("GM platform - excellent LS swap compatibility");
      difficulty = "easy";
    } else if (moderateSwapMakes.some(m => makeLower.includes(m))) {
      notes.push("Common swap platform with available kits");
      difficulty = "moderate";
    } else {
      notes.push("Less common platform - may require custom fabrication");
      difficulty = "difficult";
    }
  }

  // Check year
  if (spec.year) {
    if (spec.year < 1970) {
      notes.push("Classic vehicle - extensive modifications likely required");
      difficulty = "expert";
    } else if (spec.year < 1990) {
      notes.push("Older vehicle - good swap candidate with available kits");
      difficulty = "moderate";
    } else if (spec.year >= 2010) {
      notes.push("Modern vehicle - complex electronics may complicate swap");
      difficulty = "difficult";
    }
  }

  return { compatible, notes, difficulty };
}
