import React from 'react';

// Isotipo LinguaX (nov 2026): dos burbujas de conversación cruzadas formando
// la X. La de delante tapa a la de atrás con un recorte de 8px, así que la
// separación entre ambas la hace el fondo — por eso el mismo archivo funciona
// sobre cualquier color sin bordes dibujados.
//
// Por defecto sale en blanco, que es la variante para fondo oscuro: tanto la
// app como la landing son #05050A. Para fondo claro se pasan los violetas
// (#8B5CF6 delante, #A78BFA detrás).
//
// El id de la máscara lleva sufijo por instancia porque los ids de SVG son
// globales al documento: dos logos en la misma página compartirían máscara y
// el recorte se aplicaría al elemento equivocado.
let instance = 0;

interface Props {
  className?: string;
  /** Burbuja delantera. */
  front?: string;
  /** Burbuja trasera. */
  back?: string;
}

const Logo: React.FC<Props> = ({ className, front = '#FFFFFF', back = '#FFFFFF' }) => {
  const maskId = React.useMemo(() => `linguaxIsotipoMask-${instance++}`, []);
  return (
    <svg
      className={className}
      viewBox="-4 -2 108 106"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="LinguaX"
      role="img"
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-20" y="-20" width="140" height="140">
          <rect x="-20" y="-20" width="140" height="140" fill="#fff" />
          <g transform="rotate(45 50 50)" fill="#000" stroke="#000" strokeWidth="8" strokeLinejoin="round">
            <rect x="35" y="3" width="30" height="90" rx="15" />
            <path d="M60 72 L76 94 L52 86 Z" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <g transform="rotate(-45 50 50)" fill={back}>
          <rect x="35" y="3" width="30" height="90" rx="15" />
          <path d="M40 72 L24 94 L48 86 Z" />
        </g>
      </g>
      <g transform="rotate(45 50 50)" fill={front}>
        <rect x="35" y="3" width="30" height="90" rx="15" />
        <path d="M60 72 L76 94 L52 86 Z" />
      </g>
    </svg>
  );
};

export default Logo;
