"use client";

import { useEffect, useRef } from "react";
import { contactInfo } from "@/lib/data";

const SDK = "https://js.arcgis.com/4.31/";
const THEME = "https://js.arcgis.com/4.31/esri/themes/light/main.css";

type ArcGisRequire = (modules: string[], callback: (...modules: unknown[]) => void) => void;

function getRequire(): ArcGisRequire | undefined {
  const requireFn = (window as unknown as { require?: ArcGisRequire }).require;
  return typeof requireFn === "function" ? requireFn : undefined;
}

function loadSdk(): Promise<ArcGisRequire> {
  const already = getRequire();
  if (already) {
    return Promise.resolve(already);
  }

  return new Promise((resolve, reject) => {
    if (!document.querySelector(`link[href="${THEME}"]`)) {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = THEME;
      document.head.appendChild(css);
    }

    const pending = document.querySelector<HTMLScriptElement>('script[data-arcgis="sdk"]');
    const onReady = () => {
      const loaded = getRequire();
      if (loaded) {
        resolve(loaded);
      } else {
        reject(new Error("ArcGIS SDK did not load"));
      }
    };

    if (pending) {
      pending.addEventListener("load", onReady);
      pending.addEventListener("error", () => reject(new Error("ArcGIS SDK failed")));
      return;
    }

    const script = document.createElement("script");
    script.src = SDK;
    script.async = true;
    script.dataset.arcgis = "sdk";
    script.onload = onReady;
    script.onerror = () => reject(new Error("ArcGIS SDK failed"));
    document.body.appendChild(script);
  });
}

export function GeoArcGisMap() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) {
      return;
    }

    let cancelled = false;
    let view: { destroy: () => void } | undefined;

    loadSdk()
      .then(
        (requireArcGis) =>
          new Promise<void>((resolve) => {
            requireArcGis(
              [
                "esri/Map",
                "esri/views/MapView",
                "esri/Graphic",
                "esri/layers/GraphicsLayer",
                "esri/geometry/Point",
              ],
              (EsriMap, MapView, Graphic, GraphicsLayer, Point) => {
                if (cancelled || !node) {
                  resolve();
                  return;
                }

                const MapCtor = EsriMap as new (props: object) => {
                  add: (layer: object) => void;
                };
                const ViewCtor = MapView as new (props: object) => {
                  destroy: () => void;
                  ui: { padding: Record<string, number> };
                };
                const GraphicCtor = Graphic as new (props: object) => object;
                const LayerCtor = GraphicsLayer as new () => { add: (graphic: object) => void };
                const PointCtor = Point as new (props: object) => object;

                const layer = new LayerCtor();
                const point = new PointCtor({
                  longitude: contactInfo.longitude,
                  latitude: contactInfo.latitude,
                });
                const marker = new GraphicCtor({
                  geometry: point,
                  symbol: {
                    type: "simple-marker",
                    color: [12, 124, 111],
                    size: 14,
                    outline: { color: [255, 255, 255], width: 2 },
                  },
                });
                layer.add(marker);

                const map = new MapCtor({
                  basemap: "topo-vector",
                });
                map.add(layer);

                const mapView = new ViewCtor({
                  container: node,
                  map,
                  center: [contactInfo.longitude, contactInfo.latitude],
                  zoom: 14,
                  constraints: { snapToZoom: false },
                  popupEnabled: false,
                });
                mapView.ui.padding = { top: 8, right: 8, bottom: 8, left: 8 };
                view = mapView;
                resolve();
              },
            );
          }),
      )
      .catch(() => undefined);

    return () => {
      cancelled = true;
      view?.destroy();
      node.replaceChildren();
    };
  }, []);

  return (
    <div className="ge-map">
      <div
        ref={containerRef}
        className="ge-arcgis-map"
        role="region"
        aria-label="ArcGIS map of IntelliAfrica GeoElevate head office in Midrand"
      />
    </div>
  );
}
