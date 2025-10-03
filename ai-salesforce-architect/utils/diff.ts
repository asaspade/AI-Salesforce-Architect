import { SalesforceBuild, Instruction } from '../types';

// A helper to get a unique key for an instruction (assuming the title part is mostly unique)
const getInstructionKey = (instruction: Instruction) => instruction.text.split(':')[0].trim();

// A helper to get the name of an object from its XML content
const getObjectNameFromXml = (xml: string): string => {
  return xml.match(/<fullName>(.*?)<\/fullName>/)?.[1] || 'UnknownObject';
};

export type InstructionDiff = {
    type: 'added' | 'removed' | 'common' | 'changed';
    versionA?: Instruction;
    versionB?: Instruction;
};

export type ObjectXmlDiff = {
    type: 'added' | 'removed' | 'common' | 'changed';
    name: string;
    versionA?: string;
    versionB?: string;
};

export type DiffResult = {
    instructions: InstructionDiff[];
    metadata: {
        packageXml: { hasChanged: boolean };
        objectXml: ObjectXmlDiff[];
    };
    diagrams: {
        versionA: string;
        versionB: string;
    }
};


export function compareBuilds(buildA: SalesforceBuild, buildB: SalesforceBuild): DiffResult {
  // Diff instructions
  const instructionsA = new Map(buildA.instructions.map(inst => [getInstructionKey(inst), inst]));
  const instructionsB = new Map(buildB.instructions.map(inst => [getInstructionKey(inst), inst]));
  
  const instructionDiff: InstructionDiff[] = [];
  
  instructionsA.forEach((instA, key) => {
    if (instructionsB.has(key)) {
      const instB = instructionsB.get(key)!;
      // Simple text diff for change detection
      if (instA.text !== instB.text) {
        instructionDiff.push({ type: 'changed', versionA: instA, versionB: instB });
      } else {
        instructionDiff.push({ type: 'common', versionA: instA, versionB: instB });
      }
    } else {
      instructionDiff.push({ type: 'removed', versionA: instA });
    }
  });

  instructionsB.forEach((instB, key) => {
    if (!instructionsA.has(key)) {
      instructionDiff.push({ type: 'added', versionB: instB });
    }
  });

  // Diff metadata
  const metadataA = buildA.metadataExport;
  const metadataB = buildB.metadataExport;
  
  const packageXmlDiff = { hasChanged: metadataA.packageXml !== metadataB.packageXml };
  
  const objectsA = new Map(metadataA.objectXml.map(xml => [getObjectNameFromXml(xml), xml]));
  const objectsB = new Map(metadataB.objectXml.map(xml => [getObjectNameFromXml(xml), xml]));

  const objectXmlDiff: ObjectXmlDiff[] = [];

  objectsA.forEach((xmlA, name) => {
    if (objectsB.has(name)) {
      const xmlB = objectsB.get(name)!;
      if (xmlA !== xmlB) {
        objectXmlDiff.push({ type: 'changed', name, versionA: xmlA, versionB: xmlB });
      } else {
        objectXmlDiff.push({ type: 'common', name, versionA: xmlA, versionB: xmlB });
      }
    } else {
      objectXmlDiff.push({ type: 'removed', name, versionA: xmlA });
    }
  });

  objectsB.forEach((xmlB, name) => {
    if (!objectsA.has(name)) {
      objectXmlDiff.push({ type: 'added', name, versionB: xmlB });
    }
  });
  
  return {
    instructions: instructionDiff,
    metadata: {
      packageXml: packageXmlDiff,
      objectXml: objectXmlDiff,
    },
    diagrams: {
      versionA: buildA.diagram,
      versionB: buildB.diagram,
    }
  };
}
