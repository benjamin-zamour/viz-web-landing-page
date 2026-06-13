export function HoopsMeshElementDescription({
  vertexCount,
  elementCount,
  hasNormals,
  hasUVs,
  hasRGBAs,
  slot,
}: {
  vertexCount: number;
  elementCount: number;
  hasNormals: boolean;
  hasUVs: boolean;
  hasRGBAs: boolean;
  slot?: string;
}) {
  return (
    <div className="mesh-element-description" slot={slot}>
      <div className="value-row">
        <p className="name">Vertex Count:</p>
        <span className="value">{vertexCount}</span>
      </div>
      <div className="value-row">
        <p className="name">Element Count:</p>
        <span className="value">{elementCount}</span>
      </div>
      <div className="value-row">
        <p className="name">Has Normals:</p>
        <input className="value" type="checkbox" checked={hasNormals} disabled />
      </div>
      <div className="value-row">
        <p className="name">Has UVs:</p>
        <input className="value" type="checkbox" checked={hasUVs} disabled />
      </div>
      <div className="value-row">
        <p className="name">Has RGBAs:</p>
        <input className="value" type="checkbox" checked={hasRGBAs} disabled />
      </div>
    </div>
  );
}
