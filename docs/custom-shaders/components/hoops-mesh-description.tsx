import {
  type MeshDescription,
  type IMaterialService,
  getService,
} from '@ts3d-hoops/web-viewer-components';
import { HoopsAccordion } from '@ts3d-hoops/ui-kit-react';
import { HoopsMeshElementDescription } from './hoops-mesh-element-description';
import { useEffect, useState } from 'react';

export default function HoopsMeshDescription({
  nodeId,
}: {
  nodeId?: number;
  meshDescription?: MeshDescription;
}) {
  const [meshDescription, setMeshDescription] = useState<MeshDescription | null>(null);
  const service = getService('MaterialService') as IMaterialService | undefined;
  useEffect(() => {
    if (!service || nodeId === undefined) {
      return;
    }

    service.getMeshDescription(nodeId).then((description) => {
      setMeshDescription(description || null);
    });
  }, [nodeId, service]);

  if (!service) {
    return <div>No service provided.</div>;
  }

  if (nodeId === undefined) {
    return <div>No node ID provided.</div>;
  }

  if (!meshDescription) {
    return <div>Loading mesh description...</div>;
  }

  return (
    <div>
      <h3 className="node-id">Node ID: {nodeId}</h3>
      <HoopsAccordion>
        <span slot="header">Faces</span>
        <HoopsMeshElementDescription
          vertexCount={meshDescription.faces.vertexCount}
          elementCount={meshDescription.faces.elementCount}
          hasNormals={meshDescription.faces.hasNormals}
          hasUVs={meshDescription.faces.hasUVs}
          hasRGBAs={meshDescription.faces.hasRGBAs}
          slot="content"
        ></HoopsMeshElementDescription>
      </HoopsAccordion>
      <HoopsAccordion>
        <span slot="header">Lines</span>
        <HoopsMeshElementDescription
          vertexCount={meshDescription.lines.vertexCount}
          elementCount={meshDescription.lines.elementCount}
          hasNormals={meshDescription.lines.hasNormals}
          hasUVs={meshDescription.lines.hasUVs}
          hasRGBAs={meshDescription.lines.hasRGBAs}
          slot="content"
        ></HoopsMeshElementDescription>
      </HoopsAccordion>
      <HoopsAccordion>
        <span slot="header">Points</span>
        <HoopsMeshElementDescription
          vertexCount={meshDescription.points.vertexCount}
          elementCount={meshDescription.points.elementCount}
          hasNormals={meshDescription.points.hasNormals}
          hasUVs={meshDescription.points.hasUVs}
          hasRGBAs={meshDescription.points.hasRGBAs}
          slot="content"
        ></HoopsMeshElementDescription>
      </HoopsAccordion>
    </div>
  );
}
