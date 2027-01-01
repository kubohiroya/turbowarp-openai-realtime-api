import { createFixedInputOwnerEditors } from "@kubohiroya/turbowarp-extension-data-editor";
import schemas from "../schemas/block-editor-fixed-inputs.schema.json" with { type: "json" };

const editors = createFixedInputOwnerEditors({
  extensionId: "kubohiroyaopenairealtime",
  repository: "turbowarp-openai-realtime-api",
  schemas,
});

export const fixedInputEditorOptions = editors.options;
export const registerFixedInputEditors = editors.register;
