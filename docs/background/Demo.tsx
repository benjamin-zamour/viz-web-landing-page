import { WebViewer, Color, AntiAliasingMode } from '@ts3d-hoops/web-viewer';
import { WebViewerComponent } from '@ts3d-hoops/web-viewer-components-react';
import { useRef, useState } from 'react';

export function hexToRgb(hex: string): Color {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (result !== null) {
    const r = parseInt(result[1], 16);
    const g = parseInt(result[2], 16);
    const b = parseInt(result[3], 16);
    return new Color(r, g, b);
  }
  return Color.black();
}

export function Demo() {
  const [hwv, setHwv] = useState<WebViewer | null>(null);
  const topColorElm = useRef(null);
  const bottomColorElm = useRef(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'row', gap: '2rem', width: '100%' }}>
      <WebViewerComponent
        className="card"
        id="viewer"
        endpointUri="/microengine.scs"
        hwvSceneReady={(event) => {
          setHwv((event as CustomEvent<{ hwv: WebViewer }>).detail.hwv);
        }}
        style={{ width: '50%' }}
      ></WebViewerComponent>

      <div className="card">
        <div className="card__header">
          <h3>Background Options</h3>
        </div>

        <div className="card__body">
          <section style={{ margin: '1rem 0' }}>
            <h4 style={{ margin: '0 0 0.5rem 0' }}>Anti-Aliasing</h4>
            <select
              className="button button--secondary"
              style={{ marginLeft: '25%' }}
              onChange={(event) => {
                if (!hwv) {
                  return;
                }
                const value = (event.target as HTMLSelectElement).value;
                hwv.view.setAntiAliasingMode(
                  value === 'smaa' ? AntiAliasingMode.SMAA : AntiAliasingMode.None,
                );
              }}
            >
              <option value="none">None</option>
              <option value="smaa" selected>
                SMAA
              </option>
            </select>
          </section>
          <section style={{ margin: '1rem 0' }}>
            <h4 style={{ margin: '0 0 0.5rem 0' }}>Background Color</h4>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr 1fr',
                gap: '0.5rem',
                alignItems: 'center',
                padding: '0.5rem',
              }}
            >
              <label htmlFor="background_color_top">Top: </label>
              <input
                className="button button--secondary"
                style={{
                  inlineSize: 'unset',
                  blockSize: 'unset',
                  padding: '0px 1px',
                  minWidth: '4rem',
                  height: '100%',
                }}
                id="background_color_top"
                type="color"
                defaultValue="#FFFFFF"
                ref={topColorElm}
              />
              <input
                onClick={() => {
                  if (!hwv) {
                    return;
                  }
                  const bg = hwv.view.getBackgroundColor();
                  hwv.view.setBackgroundColor(
                    hexToRgb((topColorElm.current! as HTMLInputElement).value),
                    bg.bottom,
                  );
                }}
                className="button button--secondary"
                type="button"
                id="set_color_top"
                title="set top color"
                value="set"
              />
              <input
                onClick={() => {
                  if (!hwv) {
                    return;
                  }
                  const bg = hwv.view.getBackgroundColor();
                  hwv.view.setBackgroundColor(null, bg.bottom);
                }}
                className="button button--secondary"
                type="button"
                id="set_color_transparent_top"
                title="set top color transparent"
                value="unset"
              />
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr 1fr',
                gap: '0.5rem',
                alignItems: 'center',
                padding: '0.5rem',
              }}
            >
              <label htmlFor="background_color_bottom">Bottom: </label>
              <input
                className="button button--secondary"
                style={{
                  inlineSize: 'unset',
                  blockSize: 'unset',
                  padding: '0px 1px',
                  minWidth: '4rem',
                  height: '100%',
                }}
                id="background_color_bottom"
                type="color"
                defaultValue="#FFFFFF"
                ref={bottomColorElm}
              />
              <input
                className="button button--secondary"
                type="button"
                id="set_color_bottom"
                title="set bottom color"
                value="set"
                onClick={() => {
                  if (!hwv) {
                    return;
                  }
                  const bg = hwv.view.getBackgroundColor();
                  hwv.view.setBackgroundColor(
                    bg.top,
                    hexToRgb((bottomColorElm.current! as HTMLInputElement).value),
                  );
                }}
              />
              <input
                className="button button--secondary"
                type="button"
                id="set_color_transparent_bottom"
                title="set bottom color transparent"
                value="unset"
                onClick={() => {
                  if (!hwv) {
                    return;
                  }
                  const bg = hwv.view.getBackgroundColor();
                  hwv.view.setBackgroundColor(bg.top, null);
                }}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
