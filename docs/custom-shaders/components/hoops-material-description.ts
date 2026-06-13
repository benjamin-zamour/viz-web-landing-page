import { LinePatternLengthUnit, type IMaterial } from '@ts3d-hoops/web-viewer';
import { LitElement, html, css, nothing, PropertyValues, HTMLTemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { type IMaterialService } from '@ts3d-hoops/web-viewer-components';
import {
  TextureInterpolation,
  TextureMipMapping,
  TextureModifier,
  TextureParameterization,
  TextureTiling,
} from '@ts3d-hoops/streamcache';

function formatLinePatternLengthUnit(unit: LinePatternLengthUnit | undefined): string {
  switch (unit) {
    case LinePatternLengthUnit.Object:
      return 'object';
    case LinePatternLengthUnit.World:
      return 'world';
    case LinePatternLengthUnit.ProportionOfScreenWidth:
      return 'proportion-of-screen-width';
    case LinePatternLengthUnit.ProportionOfScreenHeight:
      return 'proportion-of-screen-height';
  }

  return 'N/A';
}

function formatTextureTiling(tiling: TextureTiling | undefined): string {
  switch (tiling) {
    case TextureTiling.Repeat:
      return 'repeat';
    case TextureTiling.Trim:
      return 'trim';
    case TextureTiling.Clamp:
      return 'clamp';
  }
  return 'N/A';
}

function formatTextureInterpolation(
  interpolation: TextureInterpolation | undefined,
): HTMLTemplateResult {
  if (interpolation === TextureInterpolation.On) {
    return html`<input type="checkbox" checked disabled />`;
  }

  return html`<input type="checkbox" disabled />`;
}

function formatTextureMipMapping(mipMapping: TextureMipMapping | undefined): HTMLTemplateResult {
  if (mipMapping === TextureMipMapping.On) {
    return html`<input type="checkbox" checked disabled />`;
  }

  return html`<input type="checkbox" disabled />`;
}

function formatTextureParameterization(
  parameterization: TextureParameterization | undefined,
): string {
  switch (parameterization) {
    case TextureParameterization.UV:
      return 'uv';
  }

  return 'N/A';
}

function formatTextureModifier(modifier: TextureModifier | undefined): string {
  switch (modifier) {
    case TextureModifier.None:
      return 'none';
    case TextureModifier.Decal:
      return 'decal';
  }

  return 'N/A';
}

@customElement('hoops-material-description')
export class HoopsMaterialDescriptionElement extends LitElement {
  static styles = [
    css`
      :host {
        display: block;
      }

      div {
        padding: 0 1rem;
      }

      .value-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 1.4rem;
        margin: 0.25rem 0;
      }

      .sub-value {
        padding-left: 0.5rem;
      }

      .name {
        font-weight: bold;
      }

      .value {
        color: var(--hoops-accent-foreground, #0078d4);
      }
    `,
  ];

  @property({ type: Number }) nodeId?: number;

  @property({ type: Object, attribute: false }) service?: IMaterialService;

  @state() materialDescription?: IMaterial;

  connectedCallback(): void {
    super.connectedCallback();
    if (!this.service || this.nodeId === undefined) {
      return;
    }

    this.service.getMaterialDescription(this.nodeId).then((description) => {
      this.materialDescription = description;
      this.requestUpdate();
    });
  }

  protected update(changedProperties: PropertyValues): void {
    super.update(changedProperties);
    if (changedProperties.has('nodeId') || changedProperties.has('service')) {
      if (!this.service) {
        return;
      }

      if (this.nodeId === undefined) {
        this.materialDescription = undefined;
        return;
      }

      this.service.getMaterialDescription(this.nodeId).then((description) => {
        this.materialDescription = description;
        this.requestUpdate();
      });
    }
  }

  render() {
    if (!this.service) {
      return nothing;
    }

    if (this.nodeId === undefined) {
      return html`<div>No node ID provided.</div>`;
    }

    if (!this.materialDescription) {
      return html`<div>Loading material description...</div>`;
    }

    return html`<div>
      <div class="value-row">
        <p class="name">Is PBR:</p>
        <input
          class="value"
          type="checkbox"
          ?checked=${this.materialDescription.isPbr}
          disabled
          data-testid="is-pbr"
        />
      </div>
      <div class="value-row">
        <p class="name">Face Color:</p>
        <span class="value" data-testid="face-color"
          >${this.materialDescription.faceColor
            ? `[${this.materialDescription.faceColor.r}, ${this.materialDescription.faceColor.g}, ${this.materialDescription.faceColor.b}]`
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Line Color:</p>
        <span class="value" data-testid="line-color"
          >${this.materialDescription.lineColor
            ? `[${this.materialDescription.lineColor.r}, ${this.materialDescription.lineColor.g}, ${this.materialDescription.lineColor.b}]`
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Point Color:</p>
        <span class="value" data-testid="point-color"
          >${this.materialDescription.pointColor
            ? `[${this.materialDescription.pointColor.r}, ${this.materialDescription.pointColor.g}, ${this.materialDescription.pointColor.b}]`
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Specular Color:</p>
        <span class="value" data-testid="specular-color"
          >${this.materialDescription.specularColor
            ? `[${this.materialDescription.specularColor.r}, ${this.materialDescription.specularColor.g}, ${this.materialDescription.specularColor.b}]`
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Ambient Color:</p>
        <span class="value" data-testid="ambient-color"
          >${this.materialDescription.ambientColor
            ? `[${this.materialDescription.ambientColor.r}, ${this.materialDescription.ambientColor.g}, ${this.materialDescription.ambientColor.b}]`
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Emissive Color:</p>
        <span class="value" data-testid="emissive-color"
          >${this.materialDescription.emissiveColor
            ? `[${this.materialDescription.emissiveColor.r}, ${this.materialDescription.emissiveColor.g}, ${this.materialDescription.emissiveColor.b}]`
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Metallic:</p>
        <span class="value" data-testid="metallic"
          >${this.materialDescription.metallic !== undefined
            ? this.materialDescription.metallic
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Roughness:</p>
        <span class="value" data-testid="roughness"
          >${this.materialDescription.roughness !== undefined
            ? this.materialDescription.roughness
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Opacity:</p>
        <span class="value" data-testid="opacity"
          >${this.materialDescription.opacity !== undefined
            ? this.materialDescription.opacity
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Specular Intensity:</p>
        <span class="value" data-testid="specular-intensity"
          >${this.materialDescription.specularIntensity !== undefined
            ? this.materialDescription.specularIntensity
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Texture Flags:</p>
        ${this.materialDescription.textureFlags
          ? html`<div class="sub-value">
              <div class="value-row">
                <p class="name">Texture Tiling:</p>
                <span class="value" data-testid="texture-tiling"
                  >${formatTextureTiling(this.materialDescription.textureFlags.tiling)}</span
                >
              </div>
              <div class="value-row">
                <p class="name">Texture Interpolation:</p>
                <span class="value" data-testid="texture-interpolation"
                  >${formatTextureInterpolation(
                    this.materialDescription.textureFlags.interpolation,
                  )}</span
                >
              </div>
              <div class="value-row">
                <p class="name">Texture MipMapping:</p>
                <span class="value" data-testid="texture-mipmapping"
                  >${formatTextureMipMapping(
                    this.materialDescription.textureFlags.mipMapping,
                  )}</span
                >
              </div>
              <div class="value-row">
                <p class="name">Texture Parameterization:</p>
                <span class="value" data-testid="texture-parameterization"
                  >${formatTextureParameterization(
                    this.materialDescription.textureFlags.parameterization,
                  )}</span
                >
              </div>
              <div class="value-row">
                <p class="name">Texture Modifier:</p>
                <span class="value" data-testid="texture-modifier"
                  >${formatTextureModifier(this.materialDescription.textureFlags.modifier)}</span
                >
              </div>
            </div>`
          : html`<span class="value">N/A</span>`}
      </div>
      <div class="value-row">
        <p class="name">Texture Matrix:</p>
        <span class="value" data-testid="texture-matrix"
          >${this.materialDescription.textureMatrix !== undefined
            ? `[${this.materialDescription.textureMatrix.m.join(', ').substring(0, 10)}...]`
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Color Map:</p>
        <span class="value" data-testid="color-map"
          >${this.materialDescription.colorMap !== undefined
            ? `[${this.materialDescription.colorMap.join(', ')}]`
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Normal Map:</p>
        <span class="value" data-testid="normal-map"
          >${this.materialDescription.normalMap !== undefined
            ? `[${this.materialDescription.normalMap.join(', ')}]`
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Emissive Map:</p>
        <span class="value" data-testid="emissive-map"
          >${this.materialDescription.emissiveMap !== undefined
            ? `[${this.materialDescription.emissiveMap.join(', ')}]`
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Metallic Roughness Map:</p>
        <span class="value" data-testid="metallic-roughness-map"
          >${this.materialDescription.metallicRoughnessMap !== undefined
            ? `[${this.materialDescription.metallicRoughnessMap.join(', ')}]`
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Occlusion Map:</p>
        <span class="value" data-testid="occlusion-map"
          >${this.materialDescription.occlusionMap !== undefined
            ? `[${this.materialDescription.occlusionMap.join(', ')}]`
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Line Pattern:</p>
        <span class="value" data-testid="line-pattern"
          >${this.materialDescription.linePattern !== undefined
            ? `[${this.materialDescription.linePattern.join(', ').substring(0, 10)}...]`
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Line Pattern Length:</p>
        <span class="value" data-testid="line-pattern-length"
          >${this.materialDescription.linePatternLength !== undefined
            ? this.materialDescription.linePatternLength
            : 'N/A'}</span
        >
      </div>
      <div class="value-row">
        <p class="name">Line Pattern Length Unit:</p>
        <span class="value" data-testid="line-pattern-length-unit"
          >${formatLinePatternLengthUnit(this.materialDescription.linePatternLengthUnit)}</span
        >
      </div>
    </div>`;
  }
}
