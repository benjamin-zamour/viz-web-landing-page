import '@ts3d-hoops/web-viewer-components';
import './hoops-custom-shader-panel';
import './hoops-shader-editor';
import './hoops-shader-options-editor';
import {
  getService,
  registerService,
  type WebViewerComponent,
} from '@ts3d-hoops/web-viewer-components';
import MaterialService from '@ts3d-hoops/web-viewer-components/services/material';

const viewerTag = document.getElementById('viewer') as WebViewerComponent;
const section = document.getElementById('shader-panel') as HTMLElement;

viewerTag.addEventListener('hwvReady', (event) => {
  const viewer = event.detail;
  registerService(new MaterialService(viewer));
  const customShaderPanel = document.createElement('hoops-custom-shader-panel');
  section.appendChild(customShaderPanel);
  console.log(getService('MaterialService'));
});
