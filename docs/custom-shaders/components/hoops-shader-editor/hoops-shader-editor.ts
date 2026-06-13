import { LitElement, html, css, PropertyValues } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import {
  EditorView,
  keymap,
  lineNumbers,
  highlightActiveLine,
  drawSelection,
} from '@codemirror/view';
import { EditorState, Extension } from '@codemirror/state';
import { defaultKeymap, history, historyKeymap } from '@codemirror/commands';
import { syntaxHighlighting } from '@codemirror/language';
import { autocompletion, completionKeymap } from '@codemirror/autocomplete';
import { glslCompletionSource, glslDarkTheme, glslHighlightStyle, glslLanguage } from './utils';

/**
 * A GLSL shader code editor component based on CodeMirror 6.
 *
 * This component provides a full-featured code editor optimized for editing GLSL
 * shader code with syntax highlighting, autocompletion, line numbers, and a
 * dark theme designed for shader development.
 *
 * Key features:
 * - GLSL syntax highlighting with support for all GLSL types, qualifiers, and built-in functions
 * - Autocompletion for GLSL keywords, types, functions, and built-in variables
 * - Line numbers and active line highlighting
 * - History (undo/redo) support
 * - Dark theme optimized for code editing
 * - Read-only mode support
 * - Change events for integration with external systems
 *
 * @element hoops-shader-editor
 *
 * @cssprop --hoops-shader-editor-height - Height of the editor container
 * @cssprop --hoops-shader-editor-min-height - Minimum height of the editor
 * @cssprop --hoops-shader-editor-max-height - Maximum height of the editor
 * @cssprop --hoops-shader-editor-border-radius - Border radius of the editor
 *
 * @fires hoops-shader-editor-change - Emitted when the shader code content changes. Detail contains the new code string.
 *
 * @example
 * ```html
 * <hoops-shader-editor
 *   language="glsl"
 *   .value=${fragmentShaderCode}>
 * </hoops-shader-editor>
 *
 * <script>
 *   const editor = document.getElementsByTagName("hoops-shader-editor")[0];
 *   editor.addEventListener("hoops-shader-editor-change", (e) => {
 *     console.log("New shader code:", e.detail);
 *   });
 *   editor.value = "void main() { gl_FragColor = vec4(1.0); }";
 * </script>
 * ```
 *
 * @since 2026.2.0
 */
@customElement('hoops-shader-editor')
export class HoopsShaderEditorElement extends LitElement {
  /** @internal */
  static styles = [
    css`
      :host {
        display: block;
        height: var(--hoops-shader-editor-height, 100%);
        min-height: var(--hoops-shader-editor-min-height, 100px);
        max-height: var(--hoops-shader-editor-max-height, none);
        border-radius: 0 0 0.25rem 0.25rem;
        overflow: hidden;
      }

      .editor-container {
        width: 100%;
        height: 100%;
        overflow: auto;
      }

      .cm-editor {
        height: 100%;
      }

      .cm-scroller {
        overflow: auto;
      }
    `,
  ];

  /**
   * The current shader code content of the editor.
   * Setting this property will update the editor content.
   *
   * @default ''
   */
  @property({ type: String })
  get value(): string {
    return this._editorView?.state.doc.toString() ?? this._pendingValue;
  }

  set value(newValue: string) {
    const oldValue = this._pendingValue;
    this._pendingValue = newValue;
    if (this._editorView && newValue !== this._editorView.state.doc.toString()) {
      this._editorView.dispatch({
        changes: {
          from: 0,
          to: this._editorView.state.doc.length,
          insert: newValue,
        },
      });
    }
    this.requestUpdate('value', oldValue);
  }

  /**
   * The language mode for syntax highlighting.
   * Currently only 'glsl' is supported.
   *
   * @default 'glsl'
   */
  @property({ type: String }) language = 'glsl' as const;

  /**
   * Whether the editor is in read-only mode.
   * When true, users cannot modify the content.
   *
   * @default false
   */
  @property({ type: Boolean, attribute: 'read-only' }) readOnly = false;

  /**
   * Placeholder text shown when the editor is empty.
   *
   * @default ''
   */
  @property({ type: String }) placeholder = '';

  /**
   * Reference to the editor container element.
   * @internal
   */
  @query('.editor-container') private _editorContainer!: HTMLDivElement;

  /**
   * The CodeMirror EditorView instance.
   * @internal
   */
  private _editorView: EditorView | null = null;

  /**
   * Pending value to be set when the editor is ready.
   * @internal
   */
  private _pendingValue = '';

  /**
   * Lifecycle callback when the component is connected to the DOM.
   * Initializes the CodeMirror editor instance.
   * @internal
   */
  connectedCallback(): void {
    super.connectedCallback();
  }

  /**
   * Lifecycle callback when the component is disconnected from the DOM.
   * Cleans up the CodeMirror editor instance.
   * @internal
   */
  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._destroyEditor();
  }

  /**
   * Lifecycle callback called after the first render.
   * Creates and configures the CodeMirror editor.
   *
   * @param changedProperties - Map of changed properties
   * @internal
   */
  protected firstUpdated(changedProperties: PropertyValues): void {
    super.firstUpdated(changedProperties);
    this._createEditor();
  }

  /**
   * Lifecycle callback called when properties change.
   * Updates editor configuration based on property changes.
   *
   * @param changedProperties - Map of changed properties
   * @internal
   */
  protected updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);

    if (changedProperties.has('readOnly') && this._editorView) {
      // Recreate editor with new read-only state
      const currentValue = this._editorView.state.doc.toString();
      this._destroyEditor();
      this._pendingValue = currentValue;
      this._createEditor();
    }
  }

  /**
   * Creates the CodeMirror editor instance with GLSL configuration.
   * @internal
   */
  private _createEditor(): void {
    if (this._editorView || !this._editorContainer) {
      return;
    }

    const extensions: Extension[] = [
      lineNumbers(),
      highlightActiveLine(),
      drawSelection(),
      history(),
      glslLanguage,
      syntaxHighlighting(glslHighlightStyle),
      glslDarkTheme,
      autocompletion({
        override: [glslCompletionSource],
      }),
      keymap.of([...defaultKeymap, ...historyKeymap, ...completionKeymap]),
      EditorView.updateListener.of((update) => {
        if (update.docChanged) {
          this._handleChange();
        }
      }),
      EditorState.readOnly.of(this.readOnly),
    ];

    const state = EditorState.create({
      doc: this._pendingValue,
      extensions,
    });

    this._editorView = new EditorView({
      state,
      parent: this._editorContainer,
    });
  }

  /**
   * Destroys the CodeMirror editor instance.
   * @internal
   */
  private _destroyEditor(): void {
    if (this._editorView) {
      this._editorView.destroy();
      this._editorView = null;
    }
  }

  /**
   * Handles changes to the editor content.
   * Dispatches a change event with the new content.
   * @internal
   */
  private _handleChange(): void {
    const newValue = this._editorView?.state.doc.toString() ?? '';
    this._pendingValue = newValue;

    this.dispatchEvent(
      new CustomEvent<string>('hoops-shader-editor-change', {
        detail: newValue,
        bubbles: true,
        composed: true,
      }),
    );
  }

  /**
   * Focuses the editor.
   */
  focus(): void {
    this._editorView?.focus();
  }

  /**
   * Gets the current selection range in the editor.
   *
   * @returns The selection range with from and to positions, or null if no editor exists
   */
  getSelection(): { from: number; to: number } | null {
    if (!this._editorView) {
      return null;
    }
    const { from, to } = this._editorView.state.selection.main;
    return { from, to };
  }

  /**
   * Inserts text at the current cursor position or replaces the current selection.
   *
   * @param text - The text to insert
   */
  insertText(text: string): void {
    if (!this._editorView) {
      return;
    }
    const { from, to } = this._editorView.state.selection.main;
    this._editorView.dispatch({
      changes: { from, to, insert: text },
    });
  }

  /** @internal */
  protected override render(): unknown {
    return html`<div class="editor-container"></div>`;
  }
}
