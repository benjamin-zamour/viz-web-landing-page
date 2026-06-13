import Link from '@docusaurus/Link';
import React from 'react';

type Props = {
  img?: string;
  title: string;
  description: string;
  csr?: string;
  ssr?: string;
  scs?: string;
};

export default function ModelCard({ img, title, description, csr, ssr, scs }: Props) {
  return (
    <div className="card-demo" style={{ maxWidth: '400px', margin: '0 auto' }}>
      <div className="card">
        <div
          className="card__image"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <img
            src={img || 'img/logo.png'}
            alt="Model"
            style={{ objectFit: 'contain', maxWidth: '100%', maxHeight: '100%' }}
          />
        </div>
        <div className="card__body">
          <h3 style={{ marginBottom: '0' }}>{title}</h3>
          <p
            style={{
              fontSize: 'smaller',
              height: '3em',
              overflow: 'auto',
              textOverflow: 'ellipsis',
            }}
          >
            {description}
          </p>
        </div>
        <div className="card__footer" style={{ display: 'flex', gap: '0.5rem' }}>
          {csr && (
            <Link to={csr} className="button button--secondary button--block">
              CSR
            </Link>
          )}
          {ssr && (
            <Link to={ssr} className="button button--secondary button--block">
              SSR
            </Link>
          )}
          {scs && (
            <Link to={scs} className="button button--secondary button--block">
              SCS
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
