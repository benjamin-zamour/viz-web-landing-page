import { CompletionContext, CompletionResult } from '@codemirror/autocomplete';
import { HighlightStyle, StreamLanguage } from '@codemirror/language';
import { EditorView } from '@codemirror/view';
import { tags } from '@lezer/highlight';

/**
 * GLSL language definition using StreamLanguage for CodeMirror 6.
 * Provides syntax highlighting for GLSL shader code.
 * @internal
 */
export const glslLanguage = StreamLanguage.define({
  name: 'glsl',
  startState: () => ({
    inComment: false,
    inString: false,
  }),
  token(stream, state) {
    // Handle whitespace
    if (stream.eatSpace()) return null;

    // Multi-line comment
    if (state.inComment) {
      if (stream.match('*/')) {
        state.inComment = false;
      } else {
        stream.next();
      }
      return 'comment';
    }

    // Start multi-line comment
    if (stream.match('/*')) {
      state.inComment = true;
      return 'comment';
    }

    // Single line comment
    if (stream.match('//')) {
      stream.skipToEnd();
      return 'comment';
    }

    // Preprocessor directives
    if (
      stream.sol() &&
      stream.match(
        /#\s*(define|undef|if|ifdef|ifndef|else|elif|endif|error|pragma|extension|version|line)\b/,
      )
    ) {
      stream.skipToEnd();
      return 'meta';
    }

    // Strings (rare in GLSL, but supported)
    if (stream.match(/"[^"]*"/)) {
      return 'string';
    }

    // Numbers (including floats with suffixes)
    if (
      stream.match(/\b\d+\.?\d*([eE][+-]?\d+)?[fFuUlL]?\b/) ||
      stream.match(/\b\.\d+([eE][+-]?\d+)?[fFuUlL]?\b/) ||
      stream.match(/\b0[xX][0-9a-fA-F]+[uUlL]?\b/)
    ) {
      return 'number';
    }

    // Built-in types
    if (
      stream.match(
        /\b(void|bool|int|uint|float|double|vec2|vec3|vec4|dvec2|dvec3|dvec4|bvec2|bvec3|bvec4|ivec2|ivec3|ivec4|uvec2|uvec3|uvec4|mat2|mat3|mat4|mat2x2|mat2x3|mat2x4|mat3x2|mat3x3|mat3x4|mat4x2|mat4x3|mat4x4|dmat2|dmat3|dmat4|dmat2x2|dmat2x3|dmat2x4|dmat3x2|dmat3x3|dmat3x4|dmat4x2|dmat4x3|dmat4x4|sampler1D|sampler2D|sampler3D|samplerCube|sampler1DShadow|sampler2DShadow|samplerCubeShadow|sampler1DArray|sampler2DArray|sampler1DArrayShadow|sampler2DArrayShadow|isampler1D|isampler2D|isampler3D|isamplerCube|isampler1DArray|isampler2DArray|usampler1D|usampler2D|usampler3D|usamplerCube|usampler1DArray|usampler2DArray|sampler2DRect|sampler2DRectShadow|isampler2DRect|usampler2DRect|samplerBuffer|isamplerBuffer|usamplerBuffer|sampler2DMS|isampler2DMS|usampler2DMS|sampler2DMSArray|isampler2DMSArray|usampler2DMSArray|samplerCubeArray|samplerCubeArrayShadow|isamplerCubeArray|usamplerCubeArray|image1D|iimage1D|uimage1D|image2D|iimage2D|uimage2D|image3D|iimage3D|uimage3D|image2DRect|iimage2DRect|uimage2DRect|imageCube|iimageCube|uimageCube|imageBuffer|iimageBuffer|uimageBuffer|image1DArray|iimage1DArray|uimage1DArray|image2DArray|iimage2DArray|uimage2DArray|imageCubeArray|iimageCubeArray|uimageCubeArray|image2DMS|iimage2DMS|uimage2DMS|image2DMSArray|iimage2DMSArray|uimage2DMSArray|struct)\b/,
      )
    ) {
      return 'typeName';
    }

    // Storage qualifiers
    if (
      stream.match(
        /\b(const|in|out|inout|centroid|patch|sample|uniform|buffer|shared|coherent|volatile|restrict|readonly|writeonly|flat|smooth|noperspective|layout|attribute|varying|highp|mediump|lowp|precision|invariant|precise)\b/,
      )
    ) {
      return 'modifier';
    }

    // Control flow keywords
    if (
      stream.match(/\b(if|else|for|while|do|switch|case|default|break|continue|return|discard)\b/)
    ) {
      return 'keyword';
    }

    // Built-in functions
    if (
      stream.match(
        /\b(radians|degrees|sin|cos|tan|asin|acos|atan|sinh|cosh|tanh|asinh|acosh|atanh|pow|exp|log|exp2|log2|sqrt|inversesqrt|abs|sign|floor|trunc|round|roundEven|ceil|fract|mod|modf|min|max|clamp|mix|step|smoothstep|isnan|isinf|floatBitsToInt|floatBitsToUint|intBitsToFloat|uintBitsToFloat|fma|frexp|ldexp|packUnorm2x16|packSnorm2x16|packUnorm4x8|packSnorm4x8|unpackUnorm2x16|unpackSnorm2x16|unpackUnorm4x8|unpackSnorm4x8|packHalf2x16|unpackHalf2x16|packDouble2x32|unpackDouble2x32|length|distance|dot|cross|normalize|faceforward|reflect|refract|matrixCompMult|outerProduct|transpose|determinant|inverse|lessThan|lessThanEqual|greaterThan|greaterThanEqual|equal|notEqual|any|all|not|uaddCarry|usubBorrow|umulExtended|imulExtended|bitfieldExtract|bitfieldInsert|bitfieldReverse|bitCount|findLSB|findMSB|textureSize|textureQueryLod|textureQueryLevels|textureSamples|texture|textureProj|textureLod|textureOffset|texelFetch|texelFetchOffset|textureProjOffset|textureLodOffset|textureProjLod|textureProjLodOffset|textureGrad|textureGradOffset|textureProjGrad|textureProjGradOffset|textureGather|textureGatherOffset|textureGatherOffsets|texture1D|texture1DProj|texture1DLod|texture1DProjLod|texture2D|texture2DProj|texture2DLod|texture2DProjLod|texture3D|texture3DProj|texture3DLod|texture3DProjLod|textureCube|textureCubeLod|shadow1D|shadow2D|shadow1DProj|shadow2DProj|shadow1DLod|shadow2DLod|shadow1DProjLod|shadow2DProjLod|dFdx|dFdy|dFdxFine|dFdyFine|dFdxCoarse|dFdyCoarse|fwidth|fwidthFine|fwidthCoarse|interpolateAtCentroid|interpolateAtSample|interpolateAtOffset|noise1|noise2|noise3|noise4|EmitStreamVertex|EndStreamPrimitive|EmitVertex|EndPrimitive|barrier|memoryBarrier|memoryBarrierAtomicCounter|memoryBarrierBuffer|memoryBarrierShared|memoryBarrierImage|groupMemoryBarrier|imageSize|imageSamples|imageLoad|imageStore|imageAtomicAdd|imageAtomicMin|imageAtomicMax|imageAtomicAnd|imageAtomicOr|imageAtomicXor|imageAtomicExchange|imageAtomicCompSwap|atomicCounterIncrement|atomicCounterDecrement|atomicCounter|atomicCounterAdd|atomicCounterSubtract|atomicCounterMin|atomicCounterMax|atomicCounterAnd|atomicCounterOr|atomicCounterXor|atomicCounterExchange|atomicCounterCompSwap|atomicAdd|atomicMin|atomicMax|atomicAnd|atomicOr|atomicXor|atomicExchange|atomicCompSwap)\b/,
      )
    ) {
      return 'variableName.function';
    }

    // Built-in variables
    if (
      stream.match(
        /\b(gl_Position|gl_PointSize|gl_ClipDistance|gl_CullDistance|gl_VertexID|gl_InstanceID|gl_DrawID|gl_BaseVertex|gl_BaseInstance|gl_PrimitiveIDIn|gl_InvocationID|gl_TessLevelOuter|gl_TessLevelInner|gl_TessCoord|gl_PatchVerticesIn|gl_PrimitiveID|gl_Layer|gl_ViewportIndex|gl_FragCoord|gl_FrontFacing|gl_PointCoord|gl_SampleID|gl_SamplePosition|gl_SampleMaskIn|gl_FragDepth|gl_SampleMask|gl_NumWorkGroups|gl_WorkGroupSize|gl_WorkGroupID|gl_LocalInvocationID|gl_GlobalInvocationID|gl_LocalInvocationIndex|gl_HelperInvocation|gl_NumSamples|gl_MaxVertexAttribs|gl_MaxVertexUniformVectors|gl_MaxVertexUniformComponents|gl_MaxVertexOutputComponents|gl_MaxVaryingComponents|gl_MaxVaryingVectors|gl_MaxVertexTextureImageUnits|gl_MaxCombinedTextureImageUnits|gl_MaxTextureImageUnits|gl_MaxFragmentUniformVectors|gl_MaxFragmentUniformComponents|gl_MaxFragmentInputComponents|gl_MaxDrawBuffers|gl_MaxClipDistances|gl_MaxGeometryInputComponents|gl_MaxGeometryOutputComponents|gl_MaxGeometryOutputVertices|gl_MaxGeometryTotalOutputComponents|gl_MaxGeometryUniformComponents|gl_MaxGeometryVaryingComponents|gl_MaxTessControlInputComponents|gl_MaxTessControlOutputComponents|gl_MaxTessControlTextureImageUnits|gl_MaxTessControlUniformComponents|gl_MaxTessControlTotalOutputComponents|gl_MaxTessEvaluationInputComponents|gl_MaxTessEvaluationOutputComponents|gl_MaxTessEvaluationTextureImageUnits|gl_MaxTessEvaluationUniformComponents|gl_MaxTessPatchComponents|gl_MaxPatchVertices|gl_MaxTessGenLevel|gl_MaxViewports|gl_MaxVertexAtomicCounters|gl_MaxTessControlAtomicCounters|gl_MaxTessEvaluationAtomicCounters|gl_MaxGeometryAtomicCounters|gl_MaxFragmentAtomicCounters|gl_MaxCombinedAtomicCounters|gl_MaxAtomicCounterBindings|gl_MaxVertexAtomicCounterBuffers|gl_MaxTessControlAtomicCounterBuffers|gl_MaxTessEvaluationAtomicCounterBuffers|gl_MaxGeometryAtomicCounterBuffers|gl_MaxFragmentAtomicCounterBuffers|gl_MaxCombinedAtomicCounterBuffers|gl_MaxAtomicCounterBufferSize|gl_MinProgramTexelOffset|gl_MaxProgramTexelOffset|gl_MaxTransformFeedbackBuffers|gl_MaxTransformFeedbackInterleavedComponents|gl_MaxCullDistances|gl_MaxCombinedClipAndCullDistances|gl_MaxSamples|gl_MaxVertexImageUniforms|gl_MaxTessControlImageUniforms|gl_MaxTessEvaluationImageUniforms|gl_MaxGeometryImageUniforms|gl_MaxFragmentImageUniforms|gl_MaxCombinedImageUniforms|gl_MaxComputeWorkGroupCount|gl_MaxComputeWorkGroupSize|gl_MaxComputeUniformComponents|gl_MaxComputeTextureImageUnits|gl_MaxComputeImageUniforms|gl_MaxComputeAtomicCounters|gl_MaxComputeAtomicCounterBuffers)\b/,
      )
    ) {
      return 'variableName.special';
    }

    // Boolean literals
    if (stream.match(/\b(true|false)\b/)) {
      return 'bool';
    }

    // Operators
    if (stream.match(/[+\-*/%&|^~<>=!?:]+/)) {
      return 'operator';
    }

    // Brackets and punctuation
    if (stream.match(/[{}()[\];,]/)) {
      return 'punctuation';
    }

    // Identifiers
    if (stream.match(/[a-zA-Z_]\w*/)) {
      return 'variableName';
    }

    // Consume any unmatched character
    stream.next();
    return null;
  },
  languageData: {
    commentTokens: { line: '//', block: { open: '/*', close: '*/' } },
  },
});

/**
 * GLSL highlight style for syntax coloring.
 * @internal
 */
export const glslHighlightStyle = HighlightStyle.define([
  { tag: tags.keyword, color: '#c678dd' },
  { tag: tags.typeName, color: '#e5c07b' },
  { tag: tags.modifier, color: '#c678dd' },
  { tag: tags.variableName, color: '#e06c75' },
  { tag: tags.function(tags.variableName), color: '#61afef' },
  { tag: tags.special(tags.variableName), color: '#56b6c2' },
  { tag: tags.number, color: '#d19a66' },
  { tag: tags.string, color: '#98c379' },
  { tag: tags.bool, color: '#d19a66' },
  { tag: tags.comment, color: '#5c6370', fontStyle: 'italic' },
  { tag: tags.meta, color: '#61afef' },
  { tag: tags.operator, color: '#56b6c2' },
  { tag: tags.punctuation, color: '#abb2bf' },
]);

/**
 * Dark theme for the GLSL editor.
 * @internal
 */
export const glslDarkTheme = EditorView.theme(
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
 * GLSL autocompletion data.
 * @internal
 */
export const glslCompletions = [
  // Types
  { label: 'void', type: 'type', detail: 'No return type' },
  { label: 'bool', type: 'type', detail: 'Boolean type' },
  { label: 'int', type: 'type', detail: 'Signed integer' },
  { label: 'uint', type: 'type', detail: 'Unsigned integer' },
  { label: 'float', type: 'type', detail: 'Floating-point number' },
  { label: 'vec2', type: 'type', detail: '2-component float vector' },
  { label: 'vec3', type: 'type', detail: '3-component float vector' },
  { label: 'vec4', type: 'type', detail: '4-component float vector' },
  { label: 'mat2', type: 'type', detail: '2x2 float matrix' },
  { label: 'mat3', type: 'type', detail: '3x3 float matrix' },
  { label: 'mat4', type: 'type', detail: '4x4 float matrix' },
  { label: 'sampler2D', type: 'type', detail: '2D texture sampler' },
  { label: 'samplerCube', type: 'type', detail: 'Cube map texture sampler' },
  { label: 'sampler3D', type: 'type', detail: '3D texture sampler' },

  // Qualifiers
  { label: 'uniform', type: 'keyword', detail: 'Uniform variable qualifier' },
  { label: 'attribute', type: 'keyword', detail: 'Vertex attribute qualifier' },
  { label: 'varying', type: 'keyword', detail: 'Varying variable qualifier' },
  { label: 'in', type: 'keyword', detail: 'Input variable qualifier' },
  { label: 'out', type: 'keyword', detail: 'Output variable qualifier' },
  { label: 'inout', type: 'keyword', detail: 'In/out parameter qualifier' },
  { label: 'const', type: 'keyword', detail: 'Constant qualifier' },
  { label: 'precision', type: 'keyword', detail: 'Precision qualifier' },
  { label: 'highp', type: 'keyword', detail: 'High precision' },
  { label: 'mediump', type: 'keyword', detail: 'Medium precision' },
  { label: 'lowp', type: 'keyword', detail: 'Low precision' },

  // Control flow
  { label: 'if', type: 'keyword', detail: 'Conditional statement' },
  { label: 'else', type: 'keyword', detail: 'Else clause' },
  { label: 'for', type: 'keyword', detail: 'For loop' },
  { label: 'while', type: 'keyword', detail: 'While loop' },
  { label: 'do', type: 'keyword', detail: 'Do-while loop' },
  { label: 'switch', type: 'keyword', detail: 'Switch statement' },
  { label: 'case', type: 'keyword', detail: 'Switch case' },
  { label: 'default', type: 'keyword', detail: 'Default case' },
  { label: 'break', type: 'keyword', detail: 'Break statement' },
  { label: 'continue', type: 'keyword', detail: 'Continue statement' },
  { label: 'return', type: 'keyword', detail: 'Return statement' },
  { label: 'discard', type: 'keyword', detail: 'Discard fragment' },

  // Common functions
  { label: 'texture', type: 'function', detail: 'Sample a texture' },
  { label: 'texture2D', type: 'function', detail: 'Sample a 2D texture (deprecated)' },
  { label: 'textureCube', type: 'function', detail: 'Sample a cube texture' },
  { label: 'mix', type: 'function', detail: 'Linear interpolation' },
  { label: 'clamp', type: 'function', detail: 'Clamp value to range' },
  { label: 'step', type: 'function', detail: 'Step function' },
  { label: 'smoothstep', type: 'function', detail: 'Smooth Hermite interpolation' },
  { label: 'length', type: 'function', detail: 'Vector length' },
  { label: 'distance', type: 'function', detail: 'Distance between two points' },
  { label: 'dot', type: 'function', detail: 'Dot product' },
  { label: 'cross', type: 'function', detail: 'Cross product' },
  { label: 'normalize', type: 'function', detail: 'Normalize vector' },
  { label: 'reflect', type: 'function', detail: 'Reflection vector' },
  { label: 'refract', type: 'function', detail: 'Refraction vector' },
  { label: 'sin', type: 'function', detail: 'Sine' },
  { label: 'cos', type: 'function', detail: 'Cosine' },
  { label: 'tan', type: 'function', detail: 'Tangent' },
  { label: 'asin', type: 'function', detail: 'Arc sine' },
  { label: 'acos', type: 'function', detail: 'Arc cosine' },
  { label: 'atan', type: 'function', detail: 'Arc tangent' },
  { label: 'pow', type: 'function', detail: 'Power function' },
  { label: 'exp', type: 'function', detail: 'Exponential' },
  { label: 'log', type: 'function', detail: 'Natural logarithm' },
  { label: 'exp2', type: 'function', detail: 'Base-2 exponential' },
  { label: 'log2', type: 'function', detail: 'Base-2 logarithm' },
  { label: 'sqrt', type: 'function', detail: 'Square root' },
  { label: 'inversesqrt', type: 'function', detail: 'Inverse square root' },
  { label: 'abs', type: 'function', detail: 'Absolute value' },
  { label: 'sign', type: 'function', detail: 'Sign function' },
  { label: 'floor', type: 'function', detail: 'Floor function' },
  { label: 'ceil', type: 'function', detail: 'Ceiling function' },
  { label: 'fract', type: 'function', detail: 'Fractional part' },
  { label: 'mod', type: 'function', detail: 'Modulo operation' },
  { label: 'min', type: 'function', detail: 'Minimum value' },
  { label: 'max', type: 'function', detail: 'Maximum value' },
  { label: 'radians', type: 'function', detail: 'Degrees to radians' },
  { label: 'degrees', type: 'function', detail: 'Radians to degrees' },
  { label: 'dFdx', type: 'function', detail: 'Partial derivative in x' },
  { label: 'dFdy', type: 'function', detail: 'Partial derivative in y' },
  { label: 'fwidth', type: 'function', detail: 'Sum of absolute derivatives' },

  // Built-in variables
  { label: 'gl_Position', type: 'variable', detail: 'Vertex position output' },
  { label: 'gl_FragCoord', type: 'variable', detail: 'Fragment coordinates' },
  { label: 'gl_FragColor', type: 'variable', detail: 'Fragment color output (deprecated)' },
  { label: 'gl_FragData', type: 'variable', detail: 'Fragment data output' },
  { label: 'gl_PointSize', type: 'variable', detail: 'Point size' },
  { label: 'gl_VertexID', type: 'variable', detail: 'Vertex index' },
  { label: 'gl_InstanceID', type: 'variable', detail: 'Instance index' },
  { label: 'gl_FrontFacing', type: 'variable', detail: 'Front-facing fragment' },
  { label: 'gl_PointCoord', type: 'variable', detail: 'Point sprite coordinates' },
  {
    label: 'tc_um4_projection_matrix',
    type: 'variable',
    detail:
      'Projection matrix - Transforms from view space to clip space (perspective or orthographic)',
  },
  {
    label: 'tc_um4_view_matrix',
    type: 'variable',
    detail: 'View matrix - Transforms from world space to view/camera space',
  },
  {
    label: `tc_um4_model_matrix`,
    type: 'variable',
    detail:
      'Model matrix - Transforms from object space to world space (single matrix mode, used on Safari) ',
  },
  {
    label: `tc_um3_normal_matrix`,
    type: 'variable',
    detail: 'Normal matrix - Inverse transpose of model matrix for correct normal transformation',
  },
  {
    label: `tc_uv4_model_matrices[]`,
    type: 'variable',
    detail:
      'Batch model matrices - Array of packed model matrices for batched rendering (3 vec4 per matrix)',
  },
  {
    label: `tc_uiv2_matrix_offsets`,
    type: 'variable',
    detail: 'Matrix offsets - Start/end indices in the model matrices array',
  },
  {
    label: `tc_uv3_explode_translation`,
    type: 'variable',
    detail: 'Explode translation - Translation offset for exploded view mode',
  },
  {
    label: `tc_uf_light_mix`,
    type: 'variable',
    detail: 'Light mix factor - Blend factor between lit and unlit color',
  },
  {
    label: `tc_uv3_ambient_light_color`,
    type: 'variable',
    detail: 'Ambient light color - Global ambient illumination color',
  },
  {
    label: `tc_uv3_dir_light_position[]`,
    type: 'variable',
    detail: 'Light directions - Normalized direction vectors pointing toward the light source',
  },
  {
    label: `tc_uv3_dir_light_color[]`,
    type: 'variable',
    detail: 'Light colors - RGB color and intensity of each directional light',
  },
  {
    label: `tc_uv3_point_light_position[]`,
    type: 'variable',
    detail: 'Light positions - World-space position of each point light',
  },
  {
    label: `tc_uv3_point_light_color[]`,
    type: 'variable',
    detail: 'Light colors - RGB color of each point light',
  },
  {
    label: `tc_uf_point_light_power[]`,
    type: 'variable',
    detail: 'Light power/intensity - Brightness multiplier for each point light',
  },
  {
    label: `tc_uf_point_light_decay[]`,
    type: 'variable',
    detail: 'Light decay - Distance attenuation exponent for each point light',
  },
  {
    label: `tc_us2_light_depth_map[]`,
    type: 'variable',
    detail: 'Shadow depth maps - Depth textures for shadow calculations',
  },
  {
    label: `tc_um4_light_view_projection_matrix[]`,
    type: 'variable',
    detail: 'Light VP matrices - View-projection matrices for projecting into shadow map space',
  },

  // Attributes (Vertex Inputs)
  {
    label: 'tc_av4_vertex',
    type: 'variable',
    detail: 'Vertex position - 3D coordinates of the vertex (w=1.0)',
  },
  {
    label: 'tc_av3_normal',
    type: 'variable',
    detail: 'Vertex normal - Normal vector for lighting calculations',
  },
  {
    label: 'tc_av4_base_color',
    type: 'variable',
    detail: 'Per-vertex color - RGBA color attached to the vertex',
  },
  {
    label: 'tc_av2_texture_coords',
    type: 'variable',
    detail: 'Texture coordinates - UV mapping coordinates',
  },
  {
    label: 'tc_af_batch_index',
    type: 'variable',
    detail: 'Batch index - Index into the model matrix array for batching',
  },
  {
    label: 'tc_av4_matrix_col1',
    type: 'variable',
    detail: 'Instance matrix column 1 - First column of per-instance transform',
  },
  {
    label: 'tc_av4_matrix_col2',
    type: 'variable',
    detail: 'Instance matrix column 2 - Second column of per-instance transform',
  },
  {
    label: 'tc_av4_matrix_col3',
    type: 'variable',
    detail: 'Instance matrix column 3 - Third column of per-instance transform',
  },
  {
    label: 'tc_af_line_pattern_offset',
    type: 'variable',
    detail: 'Line pattern offset - Position within the line stipple pattern',
  },
  {
    label: 'tc_af_line_jitter_offset',
    type: 'variable',
    detail: 'Jitter offset - Offset for line jitter effect',
  },

  // Phong Material
  {
    label: 'tc_uv4_base_color',
    type: 'variable',
    detail: 'Base/diffuse color - Primary surface color (RGB) with alpha',
  },
  {
    label: 'tc_uf_opacity',
    type: 'variable',
    detail: 'Opacity - Overall material transparency (0.0 = transparent, 1.0 = opaque)',
  },
  {
    label: 'tc_uv2_specular_mix_and_gloss',
    type: 'variable',
    detail: 'Specular parameters - x = specular intensity, y = glossiness/shininess',
  },
  {
    label: 'tc_uv3_specular_color_factor',
    type: 'variable',
    detail: 'Specular color - Tint color for specular highlights',
  },
  {
    label: 'tc_uv3_emissive_color',
    type: 'variable',
    detail: 'Emissive color - Self-illumination color (not affected by lighting)',
  },
  {
    label: 'tc_uv3_ambient_color',
    type: 'variable',
    detail: "Material's response to ambient light",
  },
  {
    label: 'tc_uf_ambient_mix',
    type: 'variable',
    detail: 'Ambient mix - Blend factor for ambient contribution',
  },
  {
    label: 'tc_ub_flat',
    type: 'variable',
    detail: 'Flat shading - Use face normal instead of interpolated vertex normals',
  },
  {
    label: 'tc_ub_auto_flip',
    type: 'variable',
    detail: 'Auto-flip normals - Automatically flip back-facing normals toward camera',
  },

  // PBR Metallic-Roughness
  {
    label: 'tc_uv2_metallic_roughness',
    type: 'variable',
    detail: 'Metallic/Roughness factors - x = metallic (0=dielectric, 1=metal), y = roughness',
  },
  {
    label: 'tc_us2_metallic_roughness_map',
    type: 'variable',
    detail: 'Metallic-roughness texture - G channel = roughness, B channel = metallic',
  },
  {
    label: 'tc_uf_alpha_cutoff',
    type: 'variable',
    detail: 'Alpha cutoff threshold - Pixels with alpha below this value are discarded',
  },

  // Occlusion
  {
    label: 'tc_us2_occlusion_map',
    type: 'variable',
    detail: 'Ambient occlusion texture - R channel contains occlusion data',
  },
  {
    label: 'tc_uf_occlusion_strength',
    type: 'variable',
    detail: 'Occlusion strength - Multiplier for occlusion effect (0.0-1.0)',
  },

  // Clearcoat Extension (KHR_materials_clearcoat)
  {
    label: 'tc_uv2_clearcoat_intensity_roughness',
    type: 'variable',
    detail: 'Clearcoat parameters - x = intensity (0-1), y = roughness factor',
  },
  {
    label: 'tc_us2_clearcoat_intensity_map',
    type: 'variable',
    detail: 'Clearcoat intensity texture',
  },
  {
    label: 'tc_us2_clearcoat_roughness_map',
    type: 'variable',
    detail: 'Clearcoat roughness texture',
  },
  {
    label: 'tc_us2_clearcoat_normal_map',
    type: 'variable',
    detail: 'Clearcoat normal map - Independent normal map for clearcoat layer',
  },

  // Specular Extension (KHR_materials_specular)
  {
    label: 'tc_uf_specular_factor',
    type: 'variable',
    detail: 'Specular factor - Strength of specular reflection',
  },
  {
    label: 'tc_us2_specular_map',
    type: 'variable',
    detail: 'Specular texture - Alpha channel contains specular factor',
  },
  {
    label: 'tc_us2_specular_color_map',
    type: 'variable',
    detail: 'Specular color texture',
  },

  // Specular-Glossiness Workflow (KHR_materials_pbrSpecularGlossiness)
  {
    label: 'tc_uf_glossiness_factor',
    type: 'variable',
    detail: 'Glossiness factor - Surface smoothness (0=rough, 1=smooth)',
  },
  {
    label: 'tc_uv4_glossiness_diffuse_factor',
    type: 'variable',
    detail: 'Diffuse factor - Base diffuse color (RGBA)',
  },
  {
    label: 'tc_uv3_glossiness_specular_factor',
    type: 'variable',
    detail: 'Specular factor - Specular reflection color',
  },
  {
    label: 'tc_us2_glossiness_diffuse_map',
    type: 'variable',
    detail: 'Diffuse texture - sRGB diffuse color map',
  },
  {
    label: 'tc_us2_glossiness_specular_map',
    type: 'variable',
    detail: 'Specular-glossiness texture - RGB = specular, A = glossiness',
  },

  // Image Based Lighting (IBL)
  {
    label: 'tc_uv3_ibl_diffuse_sh[9]',
    type: 'variable',
    detail: 'Diffuse spherical harmonics - 9 SH coefficients for irradiance',
  },
  {
    label: 'tc_us2_ibl_specular_brdf',
    type: 'variable',
    detail: 'BRDF LUT - Pre-integrated BRDF lookup table',
  },
  {
    label: 'tc_usc_ibl_specular_map',
    type: 'variable',
    detail: 'Specular environment map - Pre-filtered cubemap for reflections',
  },
  {
    label: 'tc_uf_ibl_specular_map_levels',
    type: 'variable',
    detail: 'Mipmap levels - Number of mip levels in specular cubemap',
  },
  {
    label: 'tc_uf_ibl_intensity',
    type: 'variable',
    detail: 'IBL intensity - Overall brightness multiplier for environment lighting',
  },
  {
    label: 'tc_um3_ibl_matrix',
    type: 'variable',
    detail: 'Environment rotation - Rotation matrix for the environment map',
  },

  // Textures - Diffuse/Albedo
  {
    label: 'tc_us2_texture',
    type: 'variable',
    detail: 'Diffuse/albedo texture - Base color texture map',
  },
  {
    label: 'tc_uv3_texture_matrix_row0',
    type: 'variable',
    detail: 'Texture matrix row 0 - First row of 2D texture transform',
  },
  {
    label: 'tc_uv3_texture_matrix_row1',
    type: 'variable',
    detail: 'Texture matrix row 1 - Second row of 2D texture transform',
  },

  // Additional Texture Maps
  {
    label: 'tc_us2_normal_map',
    type: 'variable',
    detail: 'Normal map - Tangent-space normal texture for surface detail',
  },
  {
    label: 'tc_us2_emissive_map',
    type: 'variable',
    detail: 'Emissive texture - Self-illumination color map',
  },
  {
    label: 'tc_us2_sphere_map',
    type: 'variable',
    detail: 'Sphere/environment map - Spherical reflection texture',
  },
  {
    label: 'tc_uf_mirror',
    type: 'variable',
    detail: 'Mirror factor - Reflection intensity for sphere mapping',
  },

  // Cutting Planes
  {
    label: 'tc_ui_cutting_sections',
    type: 'variable',
    detail: 'Active sections count - Number of active cutting sections',
  },
  {
    label: 'tc_uv4_cutting_planes[]',
    type: 'variable',
    detail: 'Cutting plane equations - Array of plane equations (ax + by + cz + d = 0)',
  },

  // Point Rendering
  {
    label: 'tc_uf_point_size',
    type: 'variable',
    detail: 'Point size - Size of rendered points in pixels (sets gl_PointSize)',
  },

  // Line Rendering
  {
    label: 'tc_us2_line_pattern',
    type: 'variable',
    detail: 'Line pattern texture - 1D texture for stipple/dash pattern',
  },
  {
    label: 'tc_uf_line_pattern_inverse_length',
    type: 'variable',
    detail: 'Pattern scale - Inverse of pattern length for UV calculation',
  },

  // Line Jitter
  {
    label: 'tc_uv2_jitter_diameter_and_frequency',
    type: 'variable',
    detail: 'Jitter parameters - x = jitter diameter, y = frequency',
  },

  // Gooch Shading
  {
    label: 'tc_uf_gooch_blue',
    type: 'variable',
    detail: 'Cool color factor - Intensity of blue/cool tones in shadows',
  },
  {
    label: 'tc_uf_gooch_yellow',
    type: 'variable',
    detail: 'Warm color factor - Intensity of yellow/warm tones in lit areas',
  },
  {
    label: 'tc_uf_gooch_base_color_prominence',
    type: 'variable',
    detail: 'Base color mix - How much the original color shows through',
  },
  {
    label: 'tc_uf_gooch_luminance_shift_strength',
    type: 'variable',
    detail: 'Luminance shift - Strength of luminance-based color shifting',
  },

  // Toon/Cel Shading
  {
    label: 'tc_us2_toon_map',
    type: 'variable',
    detail: 'Toon ramp texture - 1D gradient texture defining shading bands',
  },
  {
    label: 'tc_uf_toon_specular_factor',
    type: 'variable',
    detail: 'Toon specular - Specular highlight intensity',
  },

  // Miscellaneous
  {
    label: 'tc_uv2_viewport_size',
    type: 'variable',
    detail: 'Viewport dimensions - Width and height in pixels',
  },
  {
    label: 'tc_ub_projection_is_ortho',
    type: 'variable',
    detail: 'Projection type - True for orthographic, false for perspective',
  },
  {
    label: 'tc_uv4_ground_plane',
    type: 'variable',
    detail: 'Ground plane equation - Plane for planar reflections',
  },
  {
    label: 'tc_uv2_reflection_attenuation',
    type: 'variable',
    detail: 'Reflection falloff - Attenuation parameters for reflections',
  },
];

/**
 * GLSL completion function for CodeMirror.
 * @internal
 */
export function glslCompletionSource(context: CompletionContext): CompletionResult | null {
  const word = context.matchBefore(/\w*/);
  if (!word || (word.from === word.to && !context.explicit)) {
    return null;
  }
  return {
    from: word.from,
    options: glslCompletions,
    validFor: /^\w*$/,
  };
}
