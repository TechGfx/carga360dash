(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/maps/FleetMap.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FleetMap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$MapContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-leaflet/lib/MapContainer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$TileLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-leaflet/lib/TileLayer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$Marker$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-leaflet/lib/Marker.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$Popup$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-leaflet/lib/Popup.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$hooks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-leaflet/lib/hooks.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/leaflet/dist/leaflet-src.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/truck.js [app-client] (ecmascript) <export default as Truck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature();
;
;
;
;
;
;
// Coordenadas Centro (Medellín)
const CENTER = [
    6.2442,
    -75.5812
];
// --- Componente para Auto-Centrar el Mapa ---
function MapBounds({ drivers }) {
    _s();
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$hooks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMap"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MapBounds.useEffect": ()=>{
            if (drivers && drivers.length > 0) {
                const points = drivers.filter({
                    "MapBounds.useEffect.points": (d)=>d.location && typeof d.location.lat === 'number'
                }["MapBounds.useEffect.points"]).map({
                    "MapBounds.useEffect.points": (d)=>[
                            d.location.lat,
                            d.location.lng
                        ]
                }["MapBounds.useEffect.points"]);
                if (points.length > 0) {
                    const bounds = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].latLngBounds(points);
                    if (bounds.isValid()) {
                        map.fitBounds(bounds, {
                            padding: [
                                50,
                                50
                            ],
                            maxZoom: 13,
                            animate: true
                        });
                    }
                }
            }
        }
    }["MapBounds.useEffect"], [
        drivers,
        map
    ]);
    return null;
}
_s(MapBounds, "IoceErwr5KVGS9kN4RQ1bOkYMAg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$hooks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMap"]
    ];
});
_c = MapBounds;
// --- Componente para Invalidar el Tamaño del Mapa (fix para modales/tabs ocultos) ---
function MapResizeHandler() {
    _s1();
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$hooks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMap"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MapResizeHandler.useEffect": ()=>{
            let isMounted = true;
            let timeouts = [];
            // Función segura para invalidar el tamaño, verificando que el mapa esté listo
            const safeInvalidateSize = {
                "MapResizeHandler.useEffect.safeInvalidateSize": ()=>{
                    if (!isMounted) return;
                    try {
                        // Verificar que el mapa esté completamente inicializado
                        const container = map.getContainer();
                        if (!container) return;
                        // Verificar que el contenedor tenga dimensiones válidas
                        const rect = container.getBoundingClientRect();
                        if (rect.width === 0 || rect.height === 0) return;
                        // Verificar que el mapa tenga el método invalidateSize disponible
                        if (typeof map.invalidateSize !== 'function') return;
                        map.invalidateSize();
                    } catch (error) {
                    // Silenciar errores si el mapa aún no está listo
                    // El error puede ocurrir si el mapa no está completamente inicializado
                    }
                }
            }["MapResizeHandler.useEffect.safeInvalidateSize"];
            // Esperar a que el mapa esté completamente cargado usando whenReady
            map.whenReady({
                "MapResizeHandler.useEffect": ()=>{
                    if (!isMounted) return;
                    // Invalidar inmediatamente después de que el mapa esté listo
                    safeInvalidateSize();
                    // Invalidar con delays adicionales para asegurar que funcione en modales
                    timeouts.push(setTimeout(safeInvalidateSize, 100));
                    timeouts.push(setTimeout(safeInvalidateSize, 300));
                    timeouts.push(setTimeout(safeInvalidateSize, 500));
                }
            }["MapResizeHandler.useEffect"]);
            // También escuchar el evento 'load' del mapa como respaldo
            const handleMapLoad = {
                "MapResizeHandler.useEffect.handleMapLoad": ()=>{
                    if (isMounted) {
                        safeInvalidateSize();
                    }
                }
            }["MapResizeHandler.useEffect.handleMapLoad"];
            map.on('load', handleMapLoad);
            // Invalidar el tamaño cuando cambia el tamaño de la ventana
            const handleResize = {
                "MapResizeHandler.useEffect.handleResize": ()=>{
                    if (isMounted) {
                        safeInvalidateSize();
                    }
                }
            }["MapResizeHandler.useEffect.handleResize"];
            window.addEventListener('resize', handleResize);
            // Usar ResizeObserver para detectar cambios en el contenedor del mapa
            // Usar un debounce para evitar llamadas excesivas
            let resizeTimeout = null;
            const mapContainer = map.getContainer();
            let resizeObserver = null;
            if (typeof ResizeObserver !== 'undefined' && mapContainer) {
                resizeObserver = new ResizeObserver({
                    "MapResizeHandler.useEffect": ()=>{
                        if (!isMounted) return;
                        // Debounce para evitar llamadas excesivas
                        if (resizeTimeout) clearTimeout(resizeTimeout);
                        resizeTimeout = setTimeout({
                            "MapResizeHandler.useEffect": ()=>{
                                if (isMounted) {
                                    safeInvalidateSize();
                                }
                            }
                        }["MapResizeHandler.useEffect"], 150);
                    }
                }["MapResizeHandler.useEffect"]);
                resizeObserver.observe(mapContainer);
            }
            return ({
                "MapResizeHandler.useEffect": ()=>{
                    isMounted = false;
                    timeouts.forEach({
                        "MapResizeHandler.useEffect": (timeout)=>clearTimeout(timeout)
                    }["MapResizeHandler.useEffect"]);
                    if (resizeTimeout) clearTimeout(resizeTimeout);
                    window.removeEventListener('resize', handleResize);
                    map.off('load', handleMapLoad);
                    if (resizeObserver) {
                        resizeObserver.disconnect();
                    }
                }
            })["MapResizeHandler.useEffect"];
        }
    }["MapResizeHandler.useEffect"], [
        map
    ]);
    return null;
}
_s1(MapResizeHandler, "IoceErwr5KVGS9kN4RQ1bOkYMAg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$hooks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMap"]
    ];
});
_c1 = MapResizeHandler;
// --- Generador de Iconos SVG Base64 (Infalible) ---
const getIconUrl = (color)=>{
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3" fill="#ffffff"></circle>
    </svg>`;
    return `data:image/svg+xml;base64,${btoa(svg)}`;
};
const createDriverIcon = (driver, isSelected = false)=>{
    let color = "#64748b"; // slate
    if (driver.estado === 'activo') color = "#10b981"; // emerald
    else if (driver.estado === 'en_ruta') color = "#3b82f6"; // blue
    else if (driver.estado === 'mantenimiento') color = "#f59e0b"; // amber
    // Si está seleccionado, usar un color más brillante y tamaño más grande
    if (isSelected) {
        const selectedColor = color === "#64748b" ? "#fbbf24" : color; // amarillo si es slate
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].icon({
            iconUrl: getIconUrl(selectedColor),
            iconSize: [
                50,
                50
            ],
            iconAnchor: [
                25,
                50
            ],
            popupAnchor: [
                0,
                -48
            ],
            shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
            shadowSize: [
                51,
                51
            ],
            shadowAnchor: [
                12,
                51
            ]
        });
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].icon({
        iconUrl: getIconUrl(color),
        iconSize: [
            40,
            40
        ],
        iconAnchor: [
            20,
            40
        ],
        popupAnchor: [
            0,
            -38
        ],
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        shadowSize: [
            41,
            41
        ],
        shadowAnchor: [
            12,
            41
        ]
    });
};
// Componente para un Marker con referencia al mapa
function MarkerWithRef({ driver, isSelected, selectedDriverId, onDriverDeselect, interactive }) {
    _s2();
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$hooks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMap"])();
    const markerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarkerWithRef.useEffect": ()=>{
            if (markerRef.current) {
                // Guardar referencia al marcador en el mapa
                if (!map.markerRefs) {
                    map.markerRefs = new Map();
                }
                map.markerRefs.set(driver.id, markerRef.current);
            }
        }
    }["MarkerWithRef.useEffect"], [
        map,
        driver.id
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$Marker$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Marker"], {
        ref: markerRef,
        position: [
            driver.location.lat,
            driver.location.lng
        ],
        icon: createDriverIcon(driver, isSelected),
        children: interactive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$Popup$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Popup"], {
            className: "custom-popup",
            closeButton: true,
            eventHandlers: {
                remove: ()=>{
                    // Cuando se cierra el popup, deseleccionar el vehículo
                    if (onDriverDeselect && selectedDriverId === driver.id) {
                        onDriverDeselect();
                    }
                }
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-2 min-w-[180px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "font-bold text-sm text-slate-800 mb-1",
                        children: driver.nombre
                    }, void 0, false, {
                        fileName: "[project]/src/components/maps/FleetMap.tsx",
                        lineNumber: 226,
                        columnNumber: 25
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 text-xs text-slate-500 mb-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__["Truck"], {
                                className: "h-3 w-3"
                            }, void 0, false, {
                                fileName: "[project]/src/components/maps/FleetMap.tsx",
                                lineNumber: 228,
                                columnNumber: 29
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: driver.vehiculo
                            }, void 0, false, {
                                fileName: "[project]/src/components/maps/FleetMap.tsx",
                                lineNumber: 229,
                                columnNumber: 29
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/maps/FleetMap.tsx",
                        lineNumber: 227,
                        columnNumber: 25
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between items-center border-t pt-2 mt-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                variant: driver.estado === 'activo' ? 'success' : driver.estado === 'en_ruta' ? 'info' : driver.estado === 'mantenimiento' ? 'warning' : 'neutral',
                                className: "text-[10px] px-1.5 h-5",
                                children: driver.estado.toUpperCase()
                            }, void 0, false, {
                                fileName: "[project]/src/components/maps/FleetMap.tsx",
                                lineNumber: 232,
                                columnNumber: 29
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1 text-[10px] text-slate-400",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                        className: "h-3 w-3"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/maps/FleetMap.tsx",
                                        lineNumber: 240,
                                        columnNumber: 33
                                    }, this),
                                    driver.location?.lastUpdated?.split(' ')[0]
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/maps/FleetMap.tsx",
                                lineNumber: 239,
                                columnNumber: 29
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/maps/FleetMap.tsx",
                        lineNumber: 231,
                        columnNumber: 25
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/maps/FleetMap.tsx",
                lineNumber: 225,
                columnNumber: 21
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/maps/FleetMap.tsx",
            lineNumber: 213,
            columnNumber: 17
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/maps/FleetMap.tsx",
        lineNumber: 207,
        columnNumber: 9
    }, this);
}
_s2(MarkerWithRef, "rmTxWOuhN3OkhlangAyN4YXEf+w=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$hooks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMap"]
    ];
});
_c2 = MarkerWithRef;
// Componente para manejar la selección del driver y centrar el mapa
function SelectedDriverHandler({ selectedDriverId, drivers, onDriverDeselect }) {
    _s3();
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$hooks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMap"])();
    const previousDriverIdRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const timeoutRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SelectedDriverHandler.useEffect": ()=>{
            // Si no hay selección, volver al zoom estándar y cerrar popups
            if (!selectedDriverId) {
                map.closePopup();
                // Si había un vehículo seleccionado antes, volver al zoom estándar
                if (previousDriverIdRef.current) {
                    // Calcular el centro de todos los drivers para volver a la vista general
                    const driversWithLocation = drivers.filter({
                        "SelectedDriverHandler.useEffect.driversWithLocation": (d)=>d.location && typeof d.location.lat === 'number'
                    }["SelectedDriverHandler.useEffect.driversWithLocation"]);
                    if (driversWithLocation.length > 0) {
                        const bounds = driversWithLocation.map({
                            "SelectedDriverHandler.useEffect.bounds": (d)=>[
                                    d.location.lat,
                                    d.location.lng
                                ]
                        }["SelectedDriverHandler.useEffect.bounds"]);
                        const minLat = Math.min(...bounds.map({
                            "SelectedDriverHandler.useEffect.minLat": (b)=>b[0]
                        }["SelectedDriverHandler.useEffect.minLat"]));
                        const maxLat = Math.max(...bounds.map({
                            "SelectedDriverHandler.useEffect.maxLat": (b)=>b[0]
                        }["SelectedDriverHandler.useEffect.maxLat"]));
                        const minLng = Math.min(...bounds.map({
                            "SelectedDriverHandler.useEffect.minLng": (b)=>b[1]
                        }["SelectedDriverHandler.useEffect.minLng"]));
                        const maxLng = Math.max(...bounds.map({
                            "SelectedDriverHandler.useEffect.maxLng": (b)=>b[1]
                        }["SelectedDriverHandler.useEffect.maxLng"]));
                        const centerLat = (minLat + maxLat) / 2;
                        const centerLng = (minLng + maxLng) / 2;
                        map.setView([
                            centerLat,
                            centerLng
                        ], 11, {
                            animate: true,
                            duration: 0.3
                        });
                    } else {
                        // Si no hay drivers, volver al centro por defecto
                        map.setView(CENTER, 11, {
                            animate: true,
                            duration: 0.3
                        });
                    }
                }
                previousDriverIdRef.current = null;
                return;
            }
            const selectedDriver = drivers.find({
                "SelectedDriverHandler.useEffect.selectedDriver": (d)=>d.id === selectedDriverId
            }["SelectedDriverHandler.useEffect.selectedDriver"]);
            if (!selectedDriver || !selectedDriver.location) return;
            // Si cambiamos de un vehículo a otro, primero quitar el zoom
            if (previousDriverIdRef.current && previousDriverIdRef.current !== selectedDriverId) {
                // Guardar los valores actuales para usar en el timeout
                const currentSelectedId = selectedDriverId;
                const currentSelectedLocation = {
                    lat: selectedDriver.location.lat,
                    lng: selectedDriver.location.lng
                };
                // Primero volver al zoom estándar
                const driversWithLocation = drivers.filter({
                    "SelectedDriverHandler.useEffect.driversWithLocation": (d)=>d.location && typeof d.location.lat === 'number'
                }["SelectedDriverHandler.useEffect.driversWithLocation"]);
                if (driversWithLocation.length > 0) {
                    const bounds = driversWithLocation.map({
                        "SelectedDriverHandler.useEffect.bounds": (d)=>[
                                d.location.lat,
                                d.location.lng
                            ]
                    }["SelectedDriverHandler.useEffect.bounds"]);
                    const minLat = Math.min(...bounds.map({
                        "SelectedDriverHandler.useEffect.minLat": (b)=>b[0]
                    }["SelectedDriverHandler.useEffect.minLat"]));
                    const maxLat = Math.max(...bounds.map({
                        "SelectedDriverHandler.useEffect.maxLat": (b)=>b[0]
                    }["SelectedDriverHandler.useEffect.maxLat"]));
                    const minLng = Math.min(...bounds.map({
                        "SelectedDriverHandler.useEffect.minLng": (b)=>b[1]
                    }["SelectedDriverHandler.useEffect.minLng"]));
                    const maxLng = Math.max(...bounds.map({
                        "SelectedDriverHandler.useEffect.maxLng": (b)=>b[1]
                    }["SelectedDriverHandler.useEffect.maxLng"]));
                    const centerLat = (minLat + maxLat) / 2;
                    const centerLng = (minLng + maxLng) / 2;
                    map.setView([
                        centerLat,
                        centerLng
                    ], 11, {
                        animate: true,
                        duration: 0.2
                    });
                }
                // Limpiar timeout anterior si existe
                if (timeoutRef.current) {
                    clearTimeout(timeoutRef.current);
                }
                // Después de un breve delay, hacer zoom al nuevo vehículo
                timeoutRef.current = setTimeout({
                    "SelectedDriverHandler.useEffect": ()=>{
                        // Verificar que todavía estamos en el mismo vehículo seleccionado
                        if (currentSelectedId === selectedDriverId) {
                            // Buscar el marcador usando las referencias guardadas
                            const mapMarkerRefs = map.markerRefs;
                            const marker = mapMarkerRefs?.get(currentSelectedId);
                            if (marker) {
                                marker.openPopup();
                                map.setView([
                                    currentSelectedLocation.lat,
                                    currentSelectedLocation.lng
                                ], 15, {
                                    animate: true,
                                    duration: 0.3
                                });
                            } else {
                                // Fallback: buscar el marcador por posición
                                map.eachLayer({
                                    "SelectedDriverHandler.useEffect": (layer)=>{
                                        if (layer instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Marker) {
                                            const latLng = layer.getLatLng();
                                            if (Math.abs(latLng.lat - currentSelectedLocation.lat) < 0.0001 && Math.abs(latLng.lng - currentSelectedLocation.lng) < 0.0001) {
                                                layer.openPopup();
                                                if (!map.markerRefs) {
                                                    map.markerRefs = new Map();
                                                }
                                                map.markerRefs.set(currentSelectedId, layer);
                                            }
                                        }
                                    }
                                }["SelectedDriverHandler.useEffect"]);
                                map.setView([
                                    currentSelectedLocation.lat,
                                    currentSelectedLocation.lng
                                ], 15, {
                                    animate: true,
                                    duration: 0.3
                                });
                            }
                        }
                        timeoutRef.current = null;
                    }
                }["SelectedDriverHandler.useEffect"], 250);
                // Actualizar la referencia
                previousDriverIdRef.current = selectedDriverId;
            } else {
                // Primera selección o misma selección
                const mapMarkerRefs = map.markerRefs;
                const marker = mapMarkerRefs?.get(selectedDriverId);
                if (marker) {
                    marker.openPopup();
                    // Hacer zoom al vehículo seleccionado
                    map.setView([
                        selectedDriver.location.lat,
                        selectedDriver.location.lng
                    ], 15, {
                        animate: true,
                        duration: 0.3
                    });
                } else {
                    // Fallback: buscar el marcador por posición
                    map.eachLayer({
                        "SelectedDriverHandler.useEffect": (layer)=>{
                            if (layer instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Marker) {
                                const latLng = layer.getLatLng();
                                if (Math.abs(latLng.lat - selectedDriver.location.lat) < 0.0001 && Math.abs(latLng.lng - selectedDriver.location.lng) < 0.0001) {
                                    layer.openPopup();
                                    if (!map.markerRefs) {
                                        map.markerRefs = new Map();
                                    }
                                    map.markerRefs.set(selectedDriverId, layer);
                                }
                            }
                        }
                    }["SelectedDriverHandler.useEffect"]);
                    // Hacer zoom al vehículo seleccionado
                    map.setView([
                        selectedDriver.location.lat,
                        selectedDriver.location.lng
                    ], 15, {
                        animate: true,
                        duration: 0.3
                    });
                }
            }
            previousDriverIdRef.current = selectedDriverId;
            // Limpiar timeout al desmontar o cambiar
            return ({
                "SelectedDriverHandler.useEffect": ()=>{
                    if (timeoutRef.current) {
                        clearTimeout(timeoutRef.current);
                        timeoutRef.current = null;
                    }
                }
            })["SelectedDriverHandler.useEffect"];
        }
    }["SelectedDriverHandler.useEffect"], [
        selectedDriverId,
        drivers,
        map
    ]);
    return null;
}
_s3(SelectedDriverHandler, "dD4BsdFETLZSGQKtzNaZ6pzpaP8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$hooks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMap"]
    ];
});
_c3 = SelectedDriverHandler;
function FleetMap({ drivers, interactive = true, className, selectedDriverId, onDriverDeselect }) {
    _s4();
    // Usar useRef para rastrear si el mapa ya fue inicializado
    const mapInitializedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    // Asegurar que hay datos antes de renderizar marcadores - usar useMemo para estabilizar
    const activeDrivers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FleetMap.useMemo[activeDrivers]": ()=>drivers.filter({
                "FleetMap.useMemo[activeDrivers]": (d)=>d.location && typeof d.location.lat === 'number'
            }["FleetMap.useMemo[activeDrivers]"])
    }["FleetMap.useMemo[activeDrivers]"], [
        drivers
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FleetMap.useEffect": ()=>{
            if (mapInitializedRef.current) {
                return;
            }
            mapInitializedRef.current = true;
            return ({
                "FleetMap.useEffect": ()=>{
                    mapInitializedRef.current = false;
                }
            })["FleetMap.useEffect"];
        }
    }["FleetMap.useEffect"], []); // Solo ejecutar una vez al montar
    // Generar una key única y estable para evitar re-inicialización del mapa
    const mapKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FleetMap.useMemo[mapKey]": ()=>`fleet-map-${interactive ? 'interactive' : 'static'}-${activeDrivers.length}`
    }["FleetMap.useMemo[mapKey]"], [
        interactive,
        activeDrivers.length
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("h-full w-full bg-slate-900 overflow-hidden relative z-0", className, interactive ? "rounded-2xl" : ""),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$MapContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MapContainer"], {
                center: CENTER,
                zoom: 11,
                style: {
                    height: '100%',
                    width: '100%',
                    zIndex: 0
                },
                scrollWheelZoom: interactive,
                zoomControl: interactive,
                dragging: interactive,
                doubleClickZoom: interactive,
                boxZoom: interactive,
                keyboard: interactive,
                attributionControl: interactive,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$TileLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TileLayer"], {
                        attribution: '© <a href="https://carto.com/attributions">CARTO</a>',
                        url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    }, void 0, false, {
                        fileName: "[project]/src/components/maps/FleetMap.tsx",
                        lineNumber: 454,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MapResizeHandler, {}, void 0, false, {
                        fileName: "[project]/src/components/maps/FleetMap.tsx",
                        lineNumber: 459,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MapBounds, {
                        drivers: activeDrivers
                    }, void 0, false, {
                        fileName: "[project]/src/components/maps/FleetMap.tsx",
                        lineNumber: 460,
                        columnNumber: 13
                    }, this),
                    interactive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectedDriverHandler, {
                        selectedDriverId: selectedDriverId,
                        drivers: activeDrivers,
                        onDriverDeselect: onDriverDeselect
                    }, void 0, false, {
                        fileName: "[project]/src/components/maps/FleetMap.tsx",
                        lineNumber: 461,
                        columnNumber: 29
                    }, this),
                    activeDrivers.map((driver)=>{
                        const isSelected = selectedDriverId === driver.id;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$Marker$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Marker"], {
                            position: [
                                driver.location.lat,
                                driver.location.lng
                            ],
                            icon: createDriverIcon(driver, isSelected),
                            eventHandlers: {
                                add: (e)=>{
                                    // Guardar referencia al marcador cuando se agrega al mapa
                                    const marker = e.target;
                                    // Usar getMap() en lugar de _map para evitar error de TypeScript
                                    const map = marker.getMap ? marker.getMap() : marker._map;
                                    if (map) {
                                        if (!map.markerRefs) {
                                            map.markerRefs = new Map();
                                        }
                                        map.markerRefs.set(driver.id, marker);
                                    }
                                }
                            },
                            children: interactive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$Popup$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Popup"], {
                                className: "custom-popup",
                                closeButton: true,
                                eventHandlers: {
                                    remove: ()=>{
                                        // Cuando se cierra el popup, deseleccionar el vehículo
                                        if (onDriverDeselect && selectedDriverId === driver.id) {
                                            onDriverDeselect();
                                        }
                                    }
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-2 min-w-[180px]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "font-bold text-sm text-slate-800 mb-1",
                                            children: driver.nombre
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/maps/FleetMap.tsx",
                                            lineNumber: 499,
                                            columnNumber: 33
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2 text-xs text-slate-500 mb-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__["Truck"], {
                                                    className: "h-3 w-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/maps/FleetMap.tsx",
                                                    lineNumber: 501,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: driver.vehiculo
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/maps/FleetMap.tsx",
                                                    lineNumber: 502,
                                                    columnNumber: 37
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/maps/FleetMap.tsx",
                                            lineNumber: 500,
                                            columnNumber: 33
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between items-center border-t pt-2 mt-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                    variant: driver.estado === 'activo' ? 'success' : driver.estado === 'en_ruta' ? 'info' : driver.estado === 'mantenimiento' ? 'warning' : 'neutral',
                                                    className: "text-[10px] px-1.5 h-5",
                                                    children: driver.estado.toUpperCase()
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/maps/FleetMap.tsx",
                                                    lineNumber: 505,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-1 text-[10px] text-slate-400",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                            className: "h-3 w-3"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/maps/FleetMap.tsx",
                                                            lineNumber: 513,
                                                            columnNumber: 41
                                                        }, this),
                                                        driver.location?.lastUpdated?.split(' ')[0]
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/maps/FleetMap.tsx",
                                                    lineNumber: 512,
                                                    columnNumber: 37
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/maps/FleetMap.tsx",
                                            lineNumber: 504,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/maps/FleetMap.tsx",
                                    lineNumber: 498,
                                    columnNumber: 29
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/maps/FleetMap.tsx",
                                lineNumber: 486,
                                columnNumber: 25
                            }, this)
                        }, driver.id, false, {
                            fileName: "[project]/src/components/maps/FleetMap.tsx",
                            lineNumber: 466,
                            columnNumber: 17
                        }, this);
                    })
                ]
            }, mapKey, true, {
                fileName: "[project]/src/components/maps/FleetMap.tsx",
                lineNumber: 440,
                columnNumber: 9
            }, this),
            interactive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-6 right-6 z-[400] bg-slate-900/90 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10 shadow-2xl text-xs min-w-[150px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "font-bold text-white mb-3 border-b border-white/10 pb-2 tracking-wide uppercase text-[10px] flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-2 w-2 rounded-full bg-blue-500 animate-pulse"
                            }, void 0, false, {
                                fileName: "[project]/src/components/maps/FleetMap.tsx",
                                lineNumber: 529,
                                columnNumber: 21
                            }, this),
                            "Estado de Flota"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/maps/FleetMap.tsx",
                        lineNumber: 528,
                        columnNumber: 18
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)] border border-emerald-400/50"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/maps/FleetMap.tsx",
                                        lineNumber: 534,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-slate-300 font-medium",
                                        children: "Disponible"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/maps/FleetMap.tsx",
                                        lineNumber: 535,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/maps/FleetMap.tsx",
                                lineNumber: 533,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)] border border-blue-400/50"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/maps/FleetMap.tsx",
                                        lineNumber: 538,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-slate-300 font-medium",
                                        children: "En Ruta"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/maps/FleetMap.tsx",
                                        lineNumber: 539,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/maps/FleetMap.tsx",
                                lineNumber: 537,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)] border border-amber-400/50"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/maps/FleetMap.tsx",
                                        lineNumber: 542,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-slate-300 font-medium",
                                        children: "Mantenimiento"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/maps/FleetMap.tsx",
                                        lineNumber: 543,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/maps/FleetMap.tsx",
                                lineNumber: 541,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/maps/FleetMap.tsx",
                        lineNumber: 532,
                        columnNumber: 18
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/maps/FleetMap.tsx",
                lineNumber: 527,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/maps/FleetMap.tsx",
        lineNumber: 439,
        columnNumber: 5
    }, this);
}
_s4(FleetMap, "YSo+/xLNtaRF5d1Ge++4Aju4oPg=");
_c4 = FleetMap;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "MapBounds");
__turbopack_context__.k.register(_c1, "MapResizeHandler");
__turbopack_context__.k.register(_c2, "MarkerWithRef");
__turbopack_context__.k.register(_c3, "SelectedDriverHandler");
__turbopack_context__.k.register(_c4, "FleetMap");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/maps/FleetMap.tsx [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/components/maps/FleetMap.tsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=src_components_maps_FleetMap_tsx_00d4ca95._.js.map