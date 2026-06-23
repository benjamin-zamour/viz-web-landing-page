exports.ids = ["452"];
exports.modules = {
86830(module) {
// Exports
module.exports = {
	"heroBanner": `heroBanner_qdFl`,
	"buttons": `buttons_AeoN`
};


},
92443(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.d(__webpack_exports__, {
  A: () => (ModelCard)
});
/* import */ var react_jsx_runtime__rspack_import_0 = __webpack_require__(74848);
/* import */ var _docusaurus_Link__rspack_import_1 = __webpack_require__(95310);
/* import */ var react__rspack_import_2 = __webpack_require__(96540);



function ModelCard({ img, title, description, csr, ssr, scs }) {
    return /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
        className: "card-demo",
        style: {
            maxWidth: '400px',
            margin: '0 auto'
        },
        children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
            className: "card",
            children: [
                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                    className: "card__image",
                    style: {
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    },
                    children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("img", {
                        src: img || 'img/logo.png',
                        alt: "Model",
                        style: {
                            objectFit: 'contain',
                            maxWidth: '100%',
                            maxHeight: '100%'
                        }
                    })
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                    className: "card__body",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("h3", {
                            style: {
                                marginBottom: '0'
                            },
                            children: title
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("p", {
                            style: {
                                fontSize: 'smaller',
                                height: '3em',
                                overflow: 'auto',
                                textOverflow: 'ellipsis'
                            },
                            children: description
                        })
                    ]
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
                    className: "card__footer",
                    style: {
                        display: 'flex',
                        gap: '0.5rem'
                    },
                    children: [
                        csr && /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_docusaurus_Link__rspack_import_1/* ["default"] */.A, {
                            to: csr,
                            className: "button button--secondary button--block",
                            children: "CSR"
                        }),
                        ssr && /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_docusaurus_Link__rspack_import_1/* ["default"] */.A, {
                            to: ssr,
                            className: "button button--secondary button--block",
                            children: "SSR"
                        }),
                        scs && /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_docusaurus_Link__rspack_import_1/* ["default"] */.A, {
                            to: scs,
                            className: "button button--secondary button--block",
                            children: "SCS"
                        })
                    ]
                })
            ]
        })
    });
}


},
5146(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  "default": () => (Home)
});
/* import */ var react_jsx_runtime__rspack_import_0 = __webpack_require__(74848);
/* import */ var clsx__rspack_import_7 = __webpack_require__(34164);
/* import */ var _docusaurus_Link__rspack_import_1 = __webpack_require__(95310);
/* import */ var _docusaurus_useDocusaurusContext__rspack_import_2 = __webpack_require__(10898);
/* import */ var _theme_Layout__rspack_import_3 = __webpack_require__(78328);
/* import */ var _theme_Heading__rspack_import_4 = __webpack_require__(72072);
/* import */ var _index_module_css__rspack_import_5 = __webpack_require__(86830);
/* import */ var _index_module_css__rspack_import_5_default = /*#__PURE__*/__webpack_require__.n(_index_module_css__rspack_import_5);
/* import */ var _components_ModelCard__rspack_import_6 = __webpack_require__(92443);








const sampleModels = [
    {
        name: "arboleda",
        description: "Conversion from IFC",
        image: "img/arboleda.png",
        scs: "models/arboleda.scs",
        csr: "viewer=csr&model=arboleda",
        ssr: "viewer=ssr&model=arboleda"
    },
    {
        name: "bnc",
        description: "Conversion from HSF",
        image: "img/bnc.png",
        scs: "models/bnc.scs",
        csr: "viewer=csr&model=models/bnc.scs",
        ssr: "viewer=ssr&model=models/bnc.scs"
    },
    {
        name: "EnginePoints",
        description: "Conversion from Point Cloud",
        image: "img/EnginePoints.png",
        scs: "models/EnginePoints.scs",
        csr: "index.html",
        ssr: "index.html"
    },
    {
        name: "HotelFloorplan",
        description: "Conversion from DWG",
        image: "img/HotelFloorplan.png",
        scs: "models/HotelFloorplan.scs",
        csr: "index.html",
        ssr: "index.html"
    },
    {
        name: "landinggear",
        description: "Model with PMI",
        image: "img/landinggear.png",
        scs: "models/landinggear.scs",
        csr: "index.html",
        ssr: "index.html"
    },
    {
        name: "microengine",
        description: "Conversion from CATProduct",
        image: "img/microengine.png",
        scs: "models/microengine.scs",
        csr: "index.html",
        ssr: "index.html"
    },
    {
        name: "moto",
        description: "Shattered Assembly",
        image: "img/moto.png",
        csr: "index.html",
        ssr: "index.html"
    },
    {
        name: "MountainHome",
        description: "Model with Textures",
        image: "img/MountainHome.png",
        scs: "models/MountainHome.scs",
        csr: "index.html",
        ssr: "index.html"
    }
];
const codeSamples = [
    {
        name: "3D Text Insertion",
        description: "Demonstrates inserting text as a 3D object.",
        ssr: "text_insertion.html",
        csr: "text_insertion.html"
    },
    {
        name: "Animation",
        description: "Demonstrates creating basic animations.",
        ssr: "animation.html",
        csr: "animation.html"
    },
    {
        name: "Annotation",
        description: "Demonstrates creating basic annotations using custom operators and markup items.",
        ssr: "annotation.html",
        csr: "annotation.html"
    },
    {
        name: "Assembly Building",
        description: "Demonstrates how to dynamically load assemblies in an existing scene.",
        ssr: "assembly_building.html",
        csr: "assembly_building.html"
    },
    {
        name: "Background and Anti-Aliasing",
        description: "Demonstrates how to change background and anti-aliasing settings.",
        ssr: "docs/background/demo",
        csr: "docs/background/demo"
    },
    {
        name: "Bounding Box",
        description: "Demonstrates creating a custom markup item to act as a bounding box.",
        ssr: "bounding_box.html",
        csr: "bounding_box.html"
    },
    {
        name: "Capping Geometry Extraction",
        description: "Demonstrates the extraction of capping geometry.",
        ssr: "capping_retrieval.html",
        csr: "capping_retrieval.html"
    },
    {
        name: "Custom Cutting",
        description: "Demonstrates creating a cutting plane with an arbitrary orientation.",
        ssr: "custom_cutting.html",
        csr: "custom_cutting.html"
    },
    {
        name: "Custom Redline",
        description: "Demonstrates creating a custom redline markup item.",
        ssr: "custom_redline.html",
        csr: "custom_redline.html"
    },
    {
        name: "Cutting",
        description: "Demonstrates cutting section functionality.",
        ssr: "cutting.html",
        csr: "cutting.html"
    },
    {
        name: "Events",
        description: "Demonstrates the use of callbacks triggered by the viewer.",
        ssr: "events.html",
        csr: "events.html"
    },
    {
        name: "Focus Management",
        description: "Demonstrates multiple viewers on a single page and managing keyboard input between the two.",
        ssr: "focus_input.html",
        csr: "focus_input.html"
    },
    {
        name: "Geometry Insertion",
        description: "Demonstrates how to insert geometry into the scene from the client.",
        ssr: "geometry_insertion.html",
        csr: "geometry_insertion.html"
    },
    {
        name: "Geometry Retrieval",
        description: "Demonstrates how to fetch the geometry data belonging to a node.",
        ssr: "geometry_retrieval.html",
        csr: "geometry_retrieval.html"
    },
    {
        name: "Handles",
        description: "Demonstrates how to insert arbitrarily oriented handles.",
        ssr: "handles.html",
        csr: "handles.html"
    },
    {
        name: "Level Of Detail",
        description: "Demonstrates LOD (Level Of Detail) initial selection and switch.",
        ssr: "level_of_detail.html",
        csr: "level_of_detail.html"
    },
    {
        name: "Markup Export",
        description: "Demonstrates exporting custom markup with the markup manager.",
        ssr: "markup_export.html",
        csr: "markup_export.html"
    },
    {
        name: "Markup Shapes",
        description: "Demonstrates creating markup shapes with operators.",
        ssr: "markup_shapes.html",
        csr: "markup_shapes.html"
    },
    {
        name: "Materials",
        description: "Demonstrates setting color, transparency, and visibility for parts of a model.",
        ssr: "material.html",
        csr: "material.html"
    },
    {
        name: "Mesh Replace",
        description: "Demonstrates changing the mesh data.",
        ssr: "mesh_replace.html",
        csr: "mesh_replace.html"
    },
    {
        name: "Minimal",
        description: "Demonstrates a minimal web viewer example.",
        ssr: "minimal.html",
        csr: "minimal.html"
    },
    {
        name: "Model Switching",
        description: "Demonstrates how to clear the whole existing scene and switch to another model.",
        ssr: "switch_model.html",
        csr: "switch_model.html"
    },
    {
        name: "Multiple Instance",
        description: "Demonstrates how to create a mesh instance from a part.",
        ssr: "multiple_instance.html",
        csr: "multiple_instance.html"
    },
    {
        name: "Multiple Views",
        description: "Demonstrates how to create multiple views into a single model",
        ssr: "multi_view.html",
        csr: "multi_view.html"
    },
    {
        name: "Multiple Views With Draw Mode Override",
        description: "Demonstrates how to create multiple views into a single model with draw mode override",
        ssr: "multi_view_draw_mode_override.html",
        csr: "multi_view_draw_mode_override.html"
    },
    {
        name: "Operator Modifiers",
        description: "Demonstrates how to customize modifiers for built in operators.",
        ssr: "operator_modifier.html",
        csr: "operator_modifier.html"
    },
    {
        name: "Overlays",
        description: "Demonstrates how to use the various types of overlays.",
        ssr: "overlay.html",
        csr: "overlay.html"
    },
    {
        name: "Pop Out and Fullscreen",
        description: "Demonstrates how to pop out the viewer to a new window and display it as a fullscreen element.",
        ssr: "pop_out.html",
        csr: "pop_out.html"
    },
    {
        name: "Selection",
        description: "Demonstrates use of the selection callback.",
        ssr: "selection.html",
        csr: "selection.html"
    },
    {
        name: "Snapshot",
        description: "Demonstrates use of the snapshot method to create clickable thumbnails.",
        ssr: "snapshot.html",
        csr: "snapshot.html"
    },
    {
        name: "Simple Snapshot",
        description: "Demonstrates use of the snapshot method to create clickable thumbnails.",
        ssr: "simple_snapshot.html",
        csr: "simple_snapshot.html"
    },
    {
        name: "Start and Shutdown",
        description: "Demonstrates starting and shutting down the viewer without reloading the page.",
        ssr: "start_and_shutdown.html",
        csr: "start_and_shutdown.html"
    },
    {
        name: "Streaming Modes",
        description: "Demonstrates the different streaming modes available in the viewer.",
        ssr: "streaming_modes.html",
        csr: "streaming_modes.html"
    },
    {
        name: "SVG Display",
        description: "Demonstrates how to output the current camera view to a 2D SVG and display it in the browser.",
        ssr: "svg_display.html",
        csr: "svg_display.html"
    },
    {
        name: "Textures",
        description: "Demonstrates swapping textures on instances.",
        ssr: "textures.html",
        csr: "textures.html"
    },
    {
        name: "Custom Shaders",
        description: "Demonstrates how to use custom shaders.",
        csr: "custom_shaders.html"
    },
    {
        name: "ES Module",
        description: "Demonstrates importing HOOPS Web Viewer as an ES Module.",
        csr: "esm.html"
    },
    {
        name: "IIFE",
        description: "Demonstrates importing HOOPS Web Viewer as an Immediately Invocated Function Expression.",
        csr: "iife.html"
    },
    {
        name: "UMD",
        description: "Demonstrates importing HOOPS Web Viewer as an UMD.",
        csr: "umd.html"
    },
    {
        name: "ES Module Monolith",
        description: "Demonstrates importing HOOPS Web Viewer monolith as an ES Module.",
        csr: "esm-monolith.html"
    },
    {
        name: "IIFE Monolith",
        description: "Demonstrates importing HOOPS Web Viewer monolith as an Immediately Invocated Function Expression.",
        csr: "iife-monolith.html"
    },
    {
        name: "UMD Monolith",
        description: "Demonstrates importing HOOPS Web Viewer monolith as an UMD.",
        csr: "umd-monolith.html"
    }
];
function HomepageHeader() {
    const { siteConfig } = (0,_docusaurus_useDocusaurusContext__rspack_import_2/* ["default"] */.A)();
    const customFields = siteConfig.customFields;
    return /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("header", {
        className: (0,clsx__rspack_import_7/* ["default"] */.A)("hero hero--primary", (_index_module_css__rspack_import_5_default().heroBanner)),
        children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("div", {
            className: "container",
            children: [
                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_theme_Heading__rspack_import_4/* ["default"] */.A, {
                    as: "h1",
                    className: "hero__title",
                    children: siteConfig.title
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("p", {
                    className: "hero__subtitle",
                    children: siteConfig.tagline
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                    className: (_index_module_css__rspack_import_5_default().buttons),
                    children: /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_docusaurus_Link__rspack_import_1/* ["default"] */.A, {
                        className: "button button--secondary button--lg",
                        to: customFields.demoUrl,
                        children: "Open Demo App"
                    })
                })
            ]
        })
    });
}
function Home() {
    const { siteConfig } = (0,_docusaurus_useDocusaurusContext__rspack_import_2/* ["default"] */.A)();
    const customFields = siteConfig.customFields;
    return /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)(_theme_Layout__rspack_import_3/* ["default"] */.A, {
        title: `${siteConfig.title}`,
        description: "Landing page of the HOOPS Visualize Web customer package.",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(HomepageHeader, {}),
            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("main", {
                children: [
                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("section", {
                        style: {
                            padding: "2rem"
                        },
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("h2", {
                                children: "Sample models"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                style: {
                                    padding: "1rem",
                                    display: "grid",
                                    gap: "2rem",
                                    width: "100%",
                                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))"
                                },
                                children: sampleModels.map((model, index)=>/*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_components_ModelCard__rspack_import_6/* ["default"] */.A, {
                                        title: model.name,
                                        description: model.description,
                                        img: model.image,
                                        csr: model.csr ? `${customFields.demoUrl}/?scHost=${customFields.serverHost}&scPort=${customFields.serverPort}&${model.csr}` : undefined,
                                        ssr: model.ssr ? `${customFields.demoUrl}/?scHost=${customFields.serverHost}&scPort=${customFields.serverPort}&${model.ssr}` : undefined,
                                        scs: model.scs ? `${customFields.demoUrl}/?model=${model.scs}` : undefined
                                    }, index))
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("section", {
                        style: {
                            padding: "2rem"
                        },
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("h2", {
                                children: "Converted models"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                style: {
                                    padding: "1rem",
                                    display: "grid",
                                    gap: "2rem",
                                    width: "100%",
                                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))"
                                },
                                children: sampleModels.map((model, index)=>/*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_components_ModelCard__rspack_import_6/* ["default"] */.A, {
                                        title: model.name,
                                        description: model.description,
                                        img: model.image,
                                        csr: model.csr,
                                        ssr: model.ssr,
                                        scs: model.scs ? `${customFields.demoUrl}/?model=${model.scs}` : undefined
                                    }, index))
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsxs)("section", {
                        style: {
                            padding: "2rem"
                        },
                        children: [
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("h2", {
                                children: "Code samples"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)("div", {
                                style: {
                                    padding: "1rem",
                                    display: "grid",
                                    gap: "2rem",
                                    width: "100%",
                                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))"
                                },
                                children: codeSamples.map((sample, index)=>/*#__PURE__*/ (0,react_jsx_runtime__rspack_import_0.jsx)(_components_ModelCard__rspack_import_6/* ["default"] */.A, {
                                        title: sample.name,
                                        description: sample.description,
                                        csr: sample.csr,
                                        ssr: sample.ssr
                                    }, index))
                            })
                        ]
                    })
                ]
            })
        ]
    });
}


},

};
;