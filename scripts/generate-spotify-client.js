import { mkdir, writeFile } from "fs/promises";

import openapi from "../openapi.json" assert { type: 'json' };
import { type } from "os";
import { types } from "util";

const targetDirectory = "src/lib/spotify/model";

async function generateSpotifyClient() {
  console.log("\nLaunched generate-spotify-client script");
  console.log('Generating Spotify client from OpenApi spec file...\n')
  await mkdir(targetDirectory, { recursive: true }); // Generate target directory

  const schemas = openapi.components.schemas;
  const typesToGenerate = Object.keys(schemas);

  for (const typeName of typesToGenerate) {
    const typeSchema = schemas[typeName];
    generateType(typeName, typeSchema);
  }
}

function generateType(typeName, typeSchema) {  
  console.log(`Generating type ${typeName}...`);

  const generatedCode = getGeneratedCode(typeName, typeSchema);

  writeFile(`${targetDirectory}/${typeName}.ts`, generatedCode);
}

function getGeneratedCode(typeName, typeSchema) {
  const generatedType = getGeneratedType(typeSchema);

  var imports = "";
  if (generatedType[1] != "") {
    var split_imports = new Set(String(generatedType[1]).split("\n"));
    for (var it = split_imports.values(), val= null; val=it.next().value; ) {
      imports += val + "\n";
    }
  }

  return `${imports}\nexport type ${typeName} = ${generatedType[0]};`;
}

function getGeneratedType(typeSchema) {
  const schemaType = typeSchema.type;

  // TO DO: Generate typescript code from schema
  switch (schemaType) {
    case "number":
      return ["Number", ""];
    case "integer":
      return ["Number", ""];
    case "string":
      if (typeSchema.enum != undefined) {
        var result = "";
        var first_loop = true;
        for (const [key, value] of Object.entries(typeSchema.enum)) {
          if (first_loop) {
            first_loop = false;
            result += "\"" + value + "\""
          }
          else {
            result += " | \"" + value + "\""
          }
        }
        return [result, ""]
      }
      return ["String", ""];
    case "boolean":
      return ["Boolean", ""];
    case "array":
      if (typeSchema.items.type != undefined) {
        return [`${getGeneratedType(typeSchema.items)[0]}[]`, ""]
      }
      if (typeSchema.items.$ref != undefined) {
        var ref_array = String(typeSchema.items.$ref).split("/");
        return [ref_array[ref_array.length - 1] + "[]", "import { " + ref_array[ref_array.length - 1] + " } from \"./" + ref_array[ref_array.length - 1] + "\";\n"]
      }
      if (typeSchema.items.oneOf != undefined) {
        var result = "(";
        var imports = "";
        var first_loop = true;
        for (const [key, value] of Object.entries(typeSchema.items.oneOf)) {
          var ref_array = String(value.$ref).split("/");
          imports += "import { " + ref_array[ref_array.length - 1] + " } from \"./" + ref_array[ref_array.length - 1] + "\";\n";
          if (first_loop) {
            result += ref_array[ref_array.length - 1];
            first_loop = false;
          } else {
            result += " | " + ref_array[ref_array.length - 1];
          }
        }
        result += ")[]";
        return [result, imports];
      }
      return ["", ""]
    case "object":
      if (typeSchema.properties != undefined) {
        var result = "{\n";
        var imports = "";
        var temp_key = "";
        for (const [key, value] of Object.entries(typeSchema.properties)) {
          if (value.$ref != undefined) {
            var ref_array = String(value.$ref).split("/");
            imports += "import { " + ref_array[ref_array.length - 1] + " } from \"./" + ref_array[ref_array.length - 1] + "\";\n";
            temp_key = ref_array[ref_array.length - 1]
          }

          var recGeneratedType = getGeneratedType(value)[0];
          var recGeneratedImport = getGeneratedType(value)[1];
          imports += recGeneratedImport;

          if (typeSchema.required != undefined && Array.from(typeSchema.required).includes(String(key))) {
            result += "\t" + String(key) + ": " + ((recGeneratedType != "") ? recGeneratedType : temp_key) + ";\n";
          } else {
            result += "\t" + String(key) + "?: " + ((recGeneratedType != "") ? recGeneratedType : temp_key) + ";\n";
          } 
        }
        result += "}";
        return [result, imports];
      }
      return ["", ""];
    default:
      if (typeSchema.oneOf != undefined) {
        var result = "(";
        var imports = "";
        var first_loop = true;
        for (const [key, value] of Object.entries(typeSchema.oneOf)) {
          var ref_array = String(value.$ref).split("/");
          imports += "import { " + ref_array[ref_array.length - 1] + " } from \"./" + ref_array[ref_array.length - 1] + "\";\n";
          if (first_loop) {
            result += ref_array[ref_array.length - 1];
            first_loop = false;
          } else {
            result += " | " + ref_array[ref_array.length - 1];
          }
        }
        result += ")";
        return [result, imports];
      }
      if (typeSchema.allOf != undefined) {
        var result = "";
        var imports = "";
        for (const [key, value] of Object.entries(typeSchema.allOf)) {
          if (value.$ref != undefined) {
            var ref_array = String(value.$ref).split("/");
            result += ref_array[ref_array.length - 1];
            imports += "import { " + ref_array[ref_array.length - 1] + " } from \"./" + ref_array[ref_array.length - 1] + "\";\n";
          } else {
            var generatedType = getGeneratedType(value);
            result += " & " + String(generatedType[0]);
            imports += String(generatedType[1]);
          }
        }
        return [result, imports];
      }
      return ["", ""];
      // Super travail, félicitations à moi-même
  }
}

generateSpotifyClient();