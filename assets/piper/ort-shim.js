import * as ort from "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/dist/esm/ort.wasm.min.js";

const api = ort.default && ort.default.env ? ort.default : ort;
export default api;
