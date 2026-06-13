import { LitElement, html, css } from 'lit';
import { customElement, query, state } from 'lit/decorators.js';
import { type IMaterialService, getService } from '@ts3d-hoops/web-viewer-components';

import { type HoopsShaderOptionsEditorElement } from './hoops-shader-options-editor';
import { type HoopsShaderEditorElement } from './hoops-shader-editor';

import '@ts3d-hoops/ui-kit/button';
import '@ts3d-hoops/ui-kit/icon-button';
import '@ts3d-hoops/ui-kit/icons';
import '@ts3d-hoops/ui-kit/accordion';

import './hoops-mesh-description';
import './hoops-material-description';

@customElement('hoops-custom-shader-panel')
export class HoopsCustomShaderPanelElement extends LitElement {
  static styles = [
    css`
      :host {
        height: 100%;
        display: flex;
        flex-direction: column;
        --local-bg-color: var(--hoops-neutral-background-50, #f0f0f0);
      }

      .title {
        display: flex;
        justify-content: space-between;
        align-items: center;
        top: 0;
        z-index: 10;
        font-size: 1.75rem;
        font-weight: normal;
        padding: 1rem 0.5rem;
        margin: 0;
        background-color: var(--hoops-neutral-background-50);
      }

      .container {
        display: flex;
        flex-direction: column;
        overflow-y: auto;
        flex-grow: 1;
        --hoops-neutral-background-50: color-mix(in srgb, var(--local-bg-color) 50%, transparent);
      }

      .actions {
        bottom: 0;
        z-index: 10;
        display: flex;
        justify-content: flex-end;
        margin-bottom: 0.5rem;
        padding: 0 1rem;
      }

      hoops-button {
        font-weight: bold;
        color: var(--hoops-foreground, #303030);
        border: 2px solid var(--hoops-foreground, #303030);
      }

      hoops-tabs {
        height: calc(75vh - 16rem);
      }

      hoops-icon {
        color: var(--hoops-foreground, #303030);
      }
    `,
  ];

  @query('#vertexEditor')
  vertexEditor!: HoopsShaderEditorElement;

  @query('#fragmentEditor')
  fragmentEditor!: HoopsShaderEditorElement;

  @query('#uniformsEditor')
  uniformsEditor!: HoopsShaderOptionsEditorElement;

  @state()
  private selectedNodeIds: number[] = [];

  private service!: IMaterialService;

  private handleSelectionChange = () => {
    this.selectedNodeIds = this.service.getSelectedNodeIds();
  };

  private get lastSelectedNodeId(): number | undefined {
    return this.selectedNodeIds.length > 0
      ? this.selectedNodeIds[this.selectedNodeIds.length - 1]
      : undefined;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.service = getService<IMaterialService>('MaterialService');

    this.service.addEventListener('hoops-material-selection-change', this.handleSelectionChange);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.service.removeEventListener('hoops-material-selection-change', this.handleSelectionChange);
  }

  protected override render() {
    return html`
      <h2 class="title">
        Custom Shaders
        <hoops-icon-button @click=${() => this.dispatchEvent(new Event('closePanel'))}>
          <hoops-icon icon="downIcon"></hoops-icon>
        </hoops-icon-button>
      </h2>
      <div class="container">
        <hoops-accordion>
          <span slot="header">Mesh Description</span>
          <hoops-mesh-description
            .nodeId=${this.lastSelectedNodeId}
            .service=${this.service}
            slot="content"
          ></hoops-mesh-description>
        </hoops-accordion>
        <hoops-accordion>
          <span slot="header">Material Description</span>
          <hoops-material-description
            .nodeId=${this.lastSelectedNodeId}
            .service=${this.service}
            slot="content"
          ></hoops-material-description>
        </hoops-accordion>
        <hoops-accordion>
          <span slot="header">Shader Editor</span>
          <hoops-tabs selectedIndex="0" position="top" slot="content">
            <hoops-tab label="Vertex Shader" value="vertex">
              <hoops-shader-editor
                id="vertexEditor"
                .value=${localStorage.getItem('vertexShader') || ''}
              ></hoops-shader-editor>
            </hoops-tab>
            <hoops-tab label="Fragment Shader" value="fragment">
              <hoops-shader-editor
                id="fragmentEditor"
                .value=${localStorage.getItem('fragmentShader') || ''}
              ></hoops-shader-editor>
            </hoops-tab>
            <hoops-tab label="Uniforms" value="uniforms">
              <hoops-shader-options-editor
                id="uniformsEditor"
                .value=${localStorage.getItem('uniformsDescription') || ''}
              ></hoops-shader-options-editor>
            </hoops-tab>
          </hoops-tabs>
        </hoops-accordion>
      </div>
      <div class="actions">
        <hoops-button
          ?disabled=${this.selectedNodeIds.length === 0}
          @click=${() => {
            localStorage.setItem('vertexShader', this.vertexEditor.value);
            localStorage.setItem('fragmentShader', this.fragmentEditor.value);
            localStorage.setItem('uniformsDescription', this.uniformsEditor.value);

            this.service.setNodesShader(
              this.selectedNodeIds,
              this.vertexEditor.value,
              this.fragmentEditor.value,
              JSON.parse(this.uniformsEditor.value),
            );
          }}
          >Set Shader</hoops-button
        >
      </div>
    `;
  }
}
