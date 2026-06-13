import {
  HoopsWebviewerContextManager,
  HoopsServiceRegistry,
  WebViewerComponent,
} from '@ts3d-hoops/web-viewer-components-react';

import HoopsMeshDescription from './hoops-mesh-description';
import { useState } from 'react';

export default function CustomShaderDemo() {
  const [ready, setReady] = useState<boolean>(false);
  return (
    <HoopsWebviewerContextManager>
      <HoopsServiceRegistry>
        <WebViewerComponent
          id="viewer"
          endpointUri="/microengine.scs"
          hwvModelStructureReady={() => setReady(true)}
        ></WebViewerComponent>
        <section id="shader-panel">{ready && <HoopsMeshDescription nodeId={20} />}</section>
      </HoopsServiceRegistry>
    </HoopsWebviewerContextManager>
  );
}
