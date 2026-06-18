declare module 'react-simple-maps' {
  import type { ReactNode, SVGProps, CSSProperties } from 'react';

  interface ComposableMapProps {
    projection?: string;
    projectionConfig?: Record<string, unknown>;
    width?: number;
    height?: number;
    style?: CSSProperties;
    className?: string;
    children?: ReactNode;
  }

  interface ZoomableGroupProps {
    zoom?: number;
    center?: [number, number];
    minZoom?: number;
    maxZoom?: number;
    onMoveEnd?: (
      params: { coordinates: [number, number]; zoom: number },
      event: MouseEvent | TouchEvent,
    ) => void;
    onMove?: (
      params: { x: number; y: number; zoom: number; dragging: boolean },
    ) => void;
    translateExtent?: [[number, number], [number, number]];
    children?: ReactNode;
  }

  interface GeoFeature {
    rsmKey: string;
    type: string;
    geometry: Record<string, unknown>;
    properties: Record<string, unknown>;
  }

  interface GeographiesProps {
    geography: string | Record<string, unknown>;
    children: (params: { geographies: GeoFeature[] }) => ReactNode;
  }

  interface GeographyProps extends SVGProps<SVGPathElement> {
    geography: GeoFeature;
    style?: {
      default?: CSSProperties;
      hover?: CSSProperties;
      pressed?: CSSProperties;
    };
  }

  interface MarkerProps extends SVGProps<SVGGElement> {
    coordinates: [number, number];
    children?: ReactNode;
  }

  export function ComposableMap(props: ComposableMapProps): JSX.Element;
  export function ZoomableGroup(props: ZoomableGroupProps): JSX.Element;
  export function Geographies(props: GeographiesProps): JSX.Element;
  export function Geography(props: GeographyProps): JSX.Element;
  export function Marker(props: MarkerProps): JSX.Element;
}
