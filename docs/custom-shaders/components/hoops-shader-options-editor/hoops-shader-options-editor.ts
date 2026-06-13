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
import { json } from '@codemirror/lang-json';
import { jsonCompletionSource, jsonDarkTheme, jsonHighlightStyle } from './utils';

/**
 * A JSON editor component for editing SetShaderOptions.
 *
 * This component provides a code editor optimized for editing shader uniform
 * configuration as JSON. It includes syntax highlighting, autocompletion for
 * uniform types, and validation feedback.
 *
 * Key features:
 * - JSON syntax highlighting
 * - Autocompletion for uniform type names
 * - Real-time JSON validation
 * - Dark theme optimized for code editing
 * - Change events for integration with external systems
 *
 * @element hoops-shader-options-editor
 *
 * @cssprop --hoops-shader-options-editor-height - Height of the editor container
 * @cssprop --hoops-shader-options-editor-min-height - Minimum height of the editor
 * @cssprop --hoops-shader-options-editor-max-height - Maximum height of the editor
 * @cssprop --hoops-shader-options-editor-border-radius - Border radius of the editor
 *
 * @fires hoops-shader-options-editor-change - Emitted when the JSON content changes. Detail contains the new JSON string.
 * @fires hoops-shader-options-editor-valid - Emitted when the JSON is valid. Detail contains the parsed SetShaderOptions object.
 * @fires hoops-shader-options-editor-error - Emitted when the JSON is invalid. Detail contains the error message.
 *
 * @example
 * ```html
 * <hoops-shader-options-editor>
 * </hoops-shader-options-editor>
 *
 * <script>
 *   const editor = document.getElementsByTagName("hoops-shader-options-editor")[0];
 *   editor.addEventListener("hoops-shader-options-editor-valid", (e) => {
 *     console.log("Valid options:", e.detail);
 *     hwv.model.setNodesShader([nodeId], vertexShader, fragmentShader, e.detail);
 *   });
 *   editor.addEventListener("hoops-shader-options-editor-error", (e) => {
 *     console.error("JSON error:", e.detail);
 *   });
 * </script>
 * ```
 *
 * @since 2026.2.0
 */
@customElement('hoops-shader-options-editor')
export class HoopsShaderOptionsEditorElement extends LitElement {
  /** @internal */
  static styles = [
    css`
      :host {
        display: block;
        height: var(--hoops-shader-options-editor-height, 100%);
        min-height: var(--hoops-shader-options-editor-min-height, 100px);
        max-height: var(--hoops-shader-options-editor-max-height, none);
        border-radius: var(--hoops-shader-options-editor-border-radius, 4px);
        overflow: hidden;
      }

      .editor-wrapper {
        display: flex;
        flex-direction: column;
        height: 100%;
      }

      .editor-container {
        flex: 1;
        overflow: auto;
      }

      .cm-editor {
        height: 100%;
      }

      .cm-scroller {
        overflow: auto;
      }

      .status-bar {
        display: flex;
        align-items: center;
        padding: 0.25rem 0.5rem;
        background: var(--hoops-neutral-background-50, #21252b);
        border-top: 1px solid var(--hoops-neutral-foreground-20, #181a1f);
        font-size: 0.75rem;
        font-family: 'Fira Code', 'Consolas', 'Monaco', monospace;
      }

      .status-valid {
        color: #98c379;
      }

      .status-error {
        color: #e06c75;
      }
    `,
  ];

  /**
   * The current JSON content of the editor.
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
   * Whether the editor is in read-only mode.
   * When true, users cannot modify the content.
   *
   * @default false
   */
  @property({ type: Boolean, attribute: 'read-only' }) readOnly = false;

  /**
   * The current validation status message.
   * @internal
   */
  @property({ type: String }) private _statusMessage = '';

  /**
   * Whether the current JSON is valid.
   * @internal
   */
  @property({ type: Boolean }) private _isValid = true;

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
    this._validateJson();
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
      const currentValue = this._editorView.state.doc.toString();
      this._destroyEditor();
      this._pendingValue = currentValue;
      this._createEditor();
    }
  }

  /**
   * Creates the CodeMirror editor instance with JSON configuration.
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
      json(),
      syntaxHighlighting(jsonHighlightStyle),
      jsonDarkTheme,
      autocompletion({
        override: [jsonCompletionSource],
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
   * Dispatches a change event and validates the JSON.
   * @internal
   */
  private _handleChange(): void {
    const newValue = this._editorView?.state.doc.toString() ?? '';
    this._pendingValue = newValue;

    this.dispatchEvent(
      new CustomEvent<string>('hoops-shader-options-editor-change', {
        detail: newValue,
        bubbles: true,
        composed: true,
      }),
    );

    this._validateJson();
  }

  /**
   * Validates the current JSON content.
   * Dispatches valid or error events based on validation result.
   * @internal
   */
  private _validateJson(): void {
    const content = this._editorView?.state.doc.toString() ?? this._pendingValue;

    if (!content.trim()) {
      this._isValid = true;
      this._statusMessage = 'Empty';
      return;
    }

    try {
      const parsed = JSON.parse(content);
      this._isValid = true;
      this._statusMessage = 'Valid JSON';

      this.dispatchEvent(
        new CustomEvent('hoops-shader-options-editor-valid', {
          detail: parsed,
          bubbles: true,
          composed: true,
        }),
      );
    } catch (e) {
      this._isValid = false;
      this._statusMessage = e instanceof Error ? e.message : 'Invalid JSON';

      this.dispatchEvent(
        new CustomEvent<string>('hoops-shader-options-editor-error', {
          detail: this._statusMessage,
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  /**
   * Gets the parsed SetShaderOptions object if the JSON is valid.
   *
   * @returns The parsed options or null if invalid
   */
  getParsedOptions(): Record<string, unknown> | null {
    try {
      return JSON.parse(this.value);
    } catch {
      return null;
    }
  }

  /**
   * Focuses the editor.
   */
  focus(): void {
    this._editorView?.focus();
  }

  /** @internal */
  protected override render(): unknown {
    return html`
      <div class="editor-wrapper">
        <div class="editor-container"></div>
        <div class="status-bar">
          <span class="${this._isValid ? 'status-valid' : 'status-error'}"
            >${this._statusMessage}</span
          >
        </div>
      </div>
    `;
  }
}
