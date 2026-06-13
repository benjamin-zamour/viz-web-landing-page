import { EditorView } from '@codemirror/view';
import { HighlightStyle } from '@codemirror/language';
import { CompletionContext, CompletionResult } from '@codemirror/autocomplete';
import { tags } from '@lezer/highlight';

/**
 * JSON highlight style for syntax coloring.
 * @internal
 */
export const jsonHighlightStyle = HighlightStyle.define([
  { tag: tags.propertyName, color: '#e06c75' },
  { tag: tags.string, color: '#98c379' },
  { tag: tags.number, color: '#d19a66' },
  { tag: tags.bool, color: '#d19a66' },
  { tag: tags.null, color: '#c678dd' },
  { tag: tags.punctuation, color: '#abb2bf' },
  { tag: tags.bracket, color: '#abb2bf' },
]);

/**
 * Dark theme for the JSON editor.
 * @internal
 */
export const jsonDarkTheme = EditorView.theme(
  {
    '&': {
      backgroundColor: '#282c34',
      color: '#abb2bf',
      height: '100%',
    },
    '.cm-content': {
      caretColor: '#528bff',
      fontFamily: "'Fira Code', 'Consolas', 'Monaco', monospace",
      fontSize: '14px',
    },
    '.cm-cursor, .cm-dropCursor': {
      borderLeftColor: '#528bff',
    },
    '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': {
      backgroundColor: '#3e4451',
    },
    '.cm-activeLine': {
      backgroundColor: '#2c313c',
    },
    '.cm-gutters': {
      backgroundColor: '#282c34',
      color: '#4b5263',
      border: 'none',
    },
    '.cm-activeLineGutter': {
      backgroundColor: '#2c313c',
      color: '#abb2bf',
    },
    '.cm-lineNumbers .cm-gutterElement': {
      padding: '0 8px',
    },
    '.cm-tooltip': {
      backgroundColor: '#21252b',
      border: '1px solid #181a1f',
    },
    '.cm-tooltip-autocomplete': {
      '& > ul > li[aria-selected]': {
        backgroundColor: '#2c313c',
        color: '#abb2bf',
      },
    },
  },
  { dark: true },
);

/**
 * Uniform type names supported by SetShaderOptions.
 * @internal
 */
export const uniformTypeNames = [
  'bool',
  'int',
  'uint',
  'float',
  'bvec2',
  'bvec3',
  'bvec4',
  'ivec2',
  'ivec3',
  'ivec4',
  'uvec2',
  'uvec3',
  'uvec4',
  'vec2',
  'vec3',
  'vec4',
  'mat2',
  'mat3',
  'mat4',
  'texture2D',
] as const;

/**
 * JSON completions for SetShaderOptions.
 * @internal
 */
export const shaderOptionsCompletions = [
  // Root level
  { label: '"uniforms"', type: 'property', detail: 'Uniform definitions' },

  // Uniform types
  ...uniformTypeNames.map((type) => ({
    label: `"${type}"`,
    type: 'keyword',
    detail: `Uniform type: ${type}`,
  })),

  // Common property names
  { label: '"type"', type: 'property', detail: 'Uniform type' },
  { label: '"values"', type: 'property', detail: 'Uniform value(s)' },
  { label: '"isArray"', type: 'property', detail: 'Whether uniform is an array' },
];

/**
 * JSON completion function for SetShaderOptions.
 * @internal
 */
export function jsonCompletionSource(context: CompletionContext): CompletionResult | null {
  const word = context.matchBefore(/["\w]*/);
  if (!word || (word.from === word.to && !context.explicit)) {
    return null;
  }
  return {
    from: word.from,
    options: shaderOptionsCompletions,
    validFor: /^["\w]*$/,
  };
}
