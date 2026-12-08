"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => CopyForEmailPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian3 = require("obsidian");

// src/clipboard.ts
function getElectronClipboardModule() {
  const req = window.require;
  if (typeof req !== "function") return null;
  try {
    return req("electron");
  } catch {
    return null;
  }
}
async function writeRichClipboard(html, text) {
  try {
    await navigator.clipboard.write([
      new ClipboardItem({
        "text/html": new Blob([html], { type: "text/html" }),
        "text/plain": new Blob([text], { type: "text/plain" })
      })
    ]);
    return "rich";
  } catch (e) {
    console.warn("[copy-for-email] navigator.clipboard.write failed, trying Electron clipboard", e);
  }
  const electron = getElectronClipboardModule();
  if (electron?.clipboard?.write) {
    electron.clipboard.write({ html, text });
    return "rich";
  }
  await navigator.clipboard.writeText(text);
  return "plain";
}

// src/emailify.ts
var import_obsidian = require("obsidian");

// node_modules/modern-screenshot/dist/index.mjs
function changeJpegDpi(uint8Array, dpi) {
  uint8Array[13] = 1;
  uint8Array[14] = dpi >> 8;
  uint8Array[15] = dpi & 255;
  uint8Array[16] = dpi >> 8;
  uint8Array[17] = dpi & 255;
  return uint8Array;
}
var _P = "p".charCodeAt(0);
var _H = "H".charCodeAt(0);
var _Y = "Y".charCodeAt(0);
var _S = "s".charCodeAt(0);
var pngDataTable;
function createPngDataTable() {
  const crcTable = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
    }
    crcTable[n] = c;
  }
  return crcTable;
}
function calcCrc(uint8Array) {
  let c = -1;
  if (!pngDataTable)
    pngDataTable = createPngDataTable();
  for (let n = 0; n < uint8Array.length; n++) {
    c = pngDataTable[(c ^ uint8Array[n]) & 255] ^ c >>> 8;
  }
  return c ^ -1;
}
function searchStartOfPhys(uint8Array) {
  const length = uint8Array.length - 1;
  for (let i = length; i >= 4; i--) {
    if (uint8Array[i - 4] === 9 && uint8Array[i - 3] === _P && uint8Array[i - 2] === _H && uint8Array[i - 1] === _Y && uint8Array[i] === _S) {
      return i - 3;
    }
  }
  return 0;
}
function changePngDpi(uint8Array, dpi, overwritepHYs = false) {
  const physChunk = new Uint8Array(13);
  dpi *= 39.3701;
  physChunk[0] = _P;
  physChunk[1] = _H;
  physChunk[2] = _Y;
  physChunk[3] = _S;
  physChunk[4] = dpi >>> 24;
  physChunk[5] = dpi >>> 16;
  physChunk[6] = dpi >>> 8;
  physChunk[7] = dpi & 255;
  physChunk[8] = physChunk[4];
  physChunk[9] = physChunk[5];
  physChunk[10] = physChunk[6];
  physChunk[11] = physChunk[7];
  physChunk[12] = 1;
  const crc = calcCrc(physChunk);
  const crcChunk = new Uint8Array(4);
  crcChunk[0] = crc >>> 24;
  crcChunk[1] = crc >>> 16;
  crcChunk[2] = crc >>> 8;
  crcChunk[3] = crc & 255;
  if (overwritepHYs) {
    const startingIndex = searchStartOfPhys(uint8Array);
    uint8Array.set(physChunk, startingIndex);
    uint8Array.set(crcChunk, startingIndex + 13);
    return uint8Array;
  } else {
    const chunkLength = new Uint8Array(4);
    chunkLength[0] = 0;
    chunkLength[1] = 0;
    chunkLength[2] = 0;
    chunkLength[3] = 9;
    const finalHeader = new Uint8Array(54);
    finalHeader.set(uint8Array, 0);
    finalHeader.set(chunkLength, 33);
    finalHeader.set(physChunk, 37);
    finalHeader.set(crcChunk, 50);
    return finalHeader;
  }
}
var b64PhysSignature1 = "AAlwSFlz";
var b64PhysSignature2 = "AAAJcEhZ";
var b64PhysSignature3 = "AAAACXBI";
function detectPhysChunkFromDataUrl(dataUrl) {
  let b64index = dataUrl.indexOf(b64PhysSignature1);
  if (b64index === -1) {
    b64index = dataUrl.indexOf(b64PhysSignature2);
  }
  if (b64index === -1) {
    b64index = dataUrl.indexOf(b64PhysSignature3);
  }
  return b64index;
}
var PREFIX = "[modern-screenshot]";
var IN_BROWSER = typeof window !== "undefined";
var SUPPORT_WEB_WORKER = IN_BROWSER && "Worker" in window;
var SUPPORT_ATOB = IN_BROWSER && "atob" in window;
var SUPPORT_BTOA = IN_BROWSER && "btoa" in window;
var USER_AGENT = IN_BROWSER ? window.navigator?.userAgent : "";
var IN_CHROME = USER_AGENT.includes("Chrome");
var IN_SAFARI = USER_AGENT.includes("AppleWebKit") && !IN_CHROME;
var IN_FIREFOX = USER_AGENT.includes("Firefox");
var isContext = (value) => value && "__CONTEXT__" in value;
var isCssFontFaceRule = (rule) => rule.constructor.name === "CSSFontFaceRule";
var isCSSImportRule = (rule) => rule.constructor.name === "CSSImportRule";
var isLayerBlockRule = (rule) => rule.constructor.name === "CSSLayerBlockRule";
var isElementNode = (node) => node.nodeType === 1;
var isSVGElementNode = (node) => typeof node.className === "object";
var isSVGImageElementNode = (node) => node.tagName === "image";
var isSVGUseElementNode = (node) => node.tagName === "use";
var isHTMLElementNode = (node) => isElementNode(node) && typeof node.style !== "undefined" && !isSVGElementNode(node);
var isCommentNode = (node) => node.nodeType === 8;
var isTextNode = (node) => node.nodeType === 3;
var isImageElement = (node) => node.tagName === "IMG";
var isVideoElement = (node) => node.tagName === "VIDEO";
var isCanvasElement = (node) => node.tagName === "CANVAS";
var isTextareaElement = (node) => node.tagName === "TEXTAREA";
var isInputElement = (node) => node.tagName === "INPUT";
var isStyleElement = (node) => node.tagName === "STYLE";
var isScriptElement = (node) => node.tagName === "SCRIPT";
var isSelectElement = (node) => node.tagName === "SELECT";
var isSlotElement = (node) => node.tagName === "SLOT";
var isIFrameElement = (node) => node.tagName === "IFRAME";
var consoleWarn = (...args) => console.warn(PREFIX, ...args);
function supportWebp(ownerDocument) {
  const canvas = ownerDocument?.createElement?.("canvas");
  if (canvas) {
    canvas.height = canvas.width = 1;
  }
  return Boolean(canvas) && "toDataURL" in canvas && Boolean(canvas.toDataURL("image/webp").includes("image/webp"));
}
var isDataUrl = (url) => url.startsWith("data:");
function resolveUrl(url, baseUrl) {
  if (url.match(/^[a-z]+:\/\//i))
    return url;
  if (IN_BROWSER && url.match(/^\/\//))
    return window.location.protocol + url;
  if (url.match(/^[a-z]+:/i))
    return url;
  if (!IN_BROWSER)
    return url;
  const doc = getDocument().implementation.createHTMLDocument();
  const base = doc.createElement("base");
  const a = doc.createElement("a");
  doc.head.appendChild(base);
  doc.body.appendChild(a);
  if (baseUrl)
    base.href = baseUrl;
  a.href = url;
  return a.href;
}
function getDocument(target) {
  return (target && isElementNode(target) ? target?.ownerDocument : target) ?? window.document;
}
var XMLNS = "http://www.w3.org/2000/svg";
function createSvg(width, height, ownerDocument) {
  const svg = getDocument(ownerDocument).createElementNS(XMLNS, "svg");
  svg.setAttributeNS(null, "width", width.toString());
  svg.setAttributeNS(null, "height", height.toString());
  svg.setAttributeNS(null, "viewBox", `0 0 ${width} ${height}`);
  return svg;
}
function svgToDataUrl(svg, removeControlCharacter) {
  let xhtml = new XMLSerializer().serializeToString(svg);
  if (removeControlCharacter) {
    xhtml = xhtml.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu, "");
  }
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xhtml)}`;
}
function readBlob(blob, type) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.onabort = () => reject(new Error(`Failed read blob to ${type}`));
    if (type === "dataUrl") {
      reader.readAsDataURL(blob);
    } else if (type === "arrayBuffer") {
      reader.readAsArrayBuffer(blob);
    }
  });
}
var blobToDataUrl = (blob) => readBlob(blob, "dataUrl");
function createImage(url, ownerDocument) {
  const img = getDocument(ownerDocument).createElement("img");
  img.decoding = "sync";
  img.loading = "eager";
  img.src = url;
  return img;
}
function loadMedia(media, options) {
  return new Promise((resolve) => {
    const { timeout, ownerDocument, onError: userOnError, onWarn } = options ?? {};
    const node = typeof media === "string" ? createImage(media, getDocument(ownerDocument)) : media;
    let timer = null;
    let removeEventListeners = null;
    function onResolve() {
      resolve(node);
      timer && clearTimeout(timer);
      removeEventListeners?.();
    }
    if (timeout) {
      timer = setTimeout(onResolve, timeout);
    }
    if (isVideoElement(node)) {
      const currentSrc = node.currentSrc || node.src;
      if (!currentSrc) {
        if (node.poster) {
          return loadMedia(node.poster, options).then(resolve);
        }
        return onResolve();
      }
      if (node.readyState >= 2) {
        return onResolve();
      }
      const onLoadeddata = onResolve;
      const onError = (error) => {
        onWarn?.(
          "Failed video load",
          currentSrc,
          error
        );
        userOnError?.(error);
        onResolve();
      };
      removeEventListeners = () => {
        node.removeEventListener("loadeddata", onLoadeddata);
        node.removeEventListener("error", onError);
      };
      node.addEventListener("loadeddata", onLoadeddata, { once: true });
      node.addEventListener("error", onError, { once: true });
    } else {
      const currentSrc = isSVGImageElementNode(node) ? node.href.baseVal : node.currentSrc || node.src;
      if (!currentSrc) {
        return onResolve();
      }
      const onLoad = async () => {
        if (isImageElement(node) && "decode" in node) {
          try {
            await node.decode();
          } catch (error) {
            onWarn?.(
              "Failed to decode image, trying to render anyway",
              node.dataset.originalSrc || currentSrc,
              error
            );
          }
        }
        onResolve();
      };
      const onError = (error) => {
        onWarn?.(
          "Failed image load",
          node.dataset.originalSrc || currentSrc,
          error
        );
        onResolve();
      };
      if (isImageElement(node) && node.complete) {
        return onLoad();
      }
      removeEventListeners = () => {
        node.removeEventListener("load", onLoad);
        node.removeEventListener("error", onError);
      };
      node.addEventListener("load", onLoad, { once: true });
      node.addEventListener("error", onError, { once: true });
    }
  });
}
async function waitUntilLoad(node, options) {
  if (isHTMLElementNode(node)) {
    if (isImageElement(node) || isVideoElement(node)) {
      await loadMedia(node, options);
    } else {
      await Promise.all(
        ["img", "video"].flatMap((selectors) => {
          return Array.from(node.querySelectorAll(selectors)).map((el) => loadMedia(el, options));
        })
      );
    }
  }
}
var uuid = /* @__PURE__ */ function uuid2() {
  let counter = 0;
  const random = () => `0000${(Math.random() * 36 ** 4 << 0).toString(36)}`.slice(-4);
  return () => {
    counter += 1;
    return `u${random()}${counter}`;
  };
}();
function splitFontFamily(fontFamily) {
  return fontFamily?.split(",").map((val) => val.trim().replace(/"|'/g, "").toLowerCase()).filter(Boolean);
}
var uid = 0;
function createLogger(debug) {
  const prefix = `${PREFIX}[#${uid}]`;
  uid++;
  return {
    // eslint-disable-next-line no-console
    time: (label) => debug && console.time(`${prefix} ${label}`),
    // eslint-disable-next-line no-console
    timeEnd: (label) => debug && console.timeEnd(`${prefix} ${label}`),
    warn: (...args) => debug && consoleWarn(...args)
  };
}
function getDefaultRequestInit(bypassingCache) {
  return {
    cache: bypassingCache ? "no-cache" : "force-cache"
  };
}
async function orCreateContext(node, options) {
  return isContext(node) ? node : createContext(node, { ...options, autoDestruct: true });
}
async function createContext(node, options) {
  const { scale = 1, workerUrl, workerNumber = 1 } = options || {};
  const debug = Boolean(options?.debug);
  const features = options?.features ?? true;
  const ownerDocument = node.ownerDocument ?? (IN_BROWSER ? window.document : void 0);
  const ownerWindow = node.ownerDocument?.defaultView ?? (IN_BROWSER ? window : void 0);
  const requests = /* @__PURE__ */ new Map();
  const context = {
    // Options
    width: 0,
    height: 0,
    quality: 1,
    type: "image/png",
    scale,
    backgroundColor: null,
    style: null,
    filter: null,
    maximumCanvasSize: 0,
    timeout: 3e4,
    progress: null,
    debug,
    fetch: {
      requestInit: getDefaultRequestInit(options?.fetch?.bypassingCache),
      placeholderImage: "data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
      bypassingCache: false,
      ...options?.fetch
    },
    fetchFn: null,
    font: {},
    drawImageInterval: 100,
    workerUrl: null,
    workerNumber,
    onCloneEachNode: null,
    onCloneNode: null,
    onEmbedNode: null,
    onCreateForeignObjectSvg: null,
    includeStyleProperties: null,
    autoDestruct: false,
    ...options,
    // InternalContext
    __CONTEXT__: true,
    log: createLogger(debug),
    node,
    ownerDocument,
    ownerWindow,
    dpi: scale === 1 ? null : 96 * scale,
    svgStyleElement: createStyleElement(ownerDocument),
    svgDefsElement: ownerDocument?.createElementNS(XMLNS, "defs"),
    svgStyles: /* @__PURE__ */ new Map(),
    defaultComputedStyles: /* @__PURE__ */ new Map(),
    workers: [
      ...Array.from({
        length: SUPPORT_WEB_WORKER && workerUrl && workerNumber ? workerNumber : 0
      })
    ].map(() => {
      try {
        const worker = new Worker(workerUrl);
        worker.onmessage = async (event) => {
          const { url, result } = event.data;
          if (result) {
            requests.get(url)?.resolve?.(result);
          } else {
            requests.get(url)?.reject?.(new Error(`Error receiving message from worker: ${url}`));
          }
        };
        worker.onmessageerror = (event) => {
          const { url } = event.data;
          requests.get(url)?.reject?.(new Error(`Error receiving message from worker: ${url}`));
        };
        return worker;
      } catch (error) {
        context.log.warn("Failed to new Worker", error);
        return null;
      }
    }).filter(Boolean),
    fontFamilies: /* @__PURE__ */ new Map(),
    fontCssTexts: /* @__PURE__ */ new Map(),
    acceptOfImage: `${[
      supportWebp(ownerDocument) && "image/webp",
      "image/svg+xml",
      "image/*",
      "*/*"
    ].filter(Boolean).join(",")};q=0.8`,
    requests,
    drawImageCount: 0,
    tasks: [],
    features,
    isEnable: (key) => {
      if (key === "restoreScrollPosition") {
        return typeof features === "boolean" ? false : features[key] ?? false;
      }
      if (typeof features === "boolean") {
        return features;
      }
      return features[key] ?? true;
    },
    shadowRoots: []
  };
  context.log.time("wait until load");
  await waitUntilLoad(node, { timeout: context.timeout, onWarn: context.log.warn });
  context.log.timeEnd("wait until load");
  const { width, height } = resolveBoundingBox(node, context);
  context.width = width;
  context.height = height;
  return context;
}
function createStyleElement(ownerDocument) {
  if (!ownerDocument)
    return void 0;
  const style = ownerDocument.createElement("style");
  const cssText = style.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);
  style.appendChild(cssText);
  return style;
}
function resolveBoundingBox(node, context) {
  let { width, height } = context;
  if (isElementNode(node) && (!width || !height)) {
    const box = node.getBoundingClientRect();
    width = width || box.width || Number(node.getAttribute("width")) || 0;
    height = height || box.height || Number(node.getAttribute("height")) || 0;
  }
  return { width, height };
}
async function imageToCanvas(image, context) {
  const {
    log,
    timeout,
    drawImageCount,
    drawImageInterval
  } = context;
  log.time("image to canvas");
  const loaded = await loadMedia(image, { timeout, onWarn: context.log.warn });
  const { canvas, context2d } = createCanvas(image.ownerDocument, context);
  const drawImage = () => {
    try {
      context2d?.drawImage(loaded, 0, 0, canvas.width, canvas.height);
    } catch (error) {
      context.log.warn("Failed to drawImage", error);
    }
  };
  drawImage();
  if (context.isEnable("fixSvgXmlDecode")) {
    for (let i = 0; i < drawImageCount; i++) {
      await new Promise((resolve) => {
        setTimeout(() => {
          context2d?.clearRect(0, 0, canvas.width, canvas.height);
          drawImage();
          resolve();
        }, i + drawImageInterval);
      });
    }
  }
  context.drawImageCount = 0;
  log.timeEnd("image to canvas");
  return canvas;
}
function createCanvas(ownerDocument, context) {
  const { width, height, scale, backgroundColor, maximumCanvasSize: max } = context;
  const canvas = ownerDocument.createElement("canvas");
  canvas.width = Math.floor(width * scale);
  canvas.height = Math.floor(height * scale);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  if (max) {
    if (canvas.width > max || canvas.height > max) {
      if (canvas.width > max && canvas.height > max) {
        if (canvas.width > canvas.height) {
          canvas.height *= max / canvas.width;
          canvas.width = max;
        } else {
          canvas.width *= max / canvas.height;
          canvas.height = max;
        }
      } else if (canvas.width > max) {
        canvas.height *= max / canvas.width;
        canvas.width = max;
      } else {
        canvas.width *= max / canvas.height;
        canvas.height = max;
      }
    }
  }
  const context2d = canvas.getContext("2d");
  if (context2d && backgroundColor) {
    context2d.fillStyle = backgroundColor;
    context2d.fillRect(0, 0, canvas.width, canvas.height);
  }
  return { canvas, context2d };
}
function cloneCanvas(canvas, context) {
  if (canvas.ownerDocument) {
    try {
      const dataURL = canvas.toDataURL();
      if (dataURL !== "data:,") {
        return createImage(dataURL, canvas.ownerDocument);
      }
    } catch (error) {
      context.log.warn("Failed to clone canvas", error);
    }
  }
  const cloned = canvas.cloneNode(false);
  const ctx = canvas.getContext("2d");
  const clonedCtx = cloned.getContext("2d");
  try {
    if (ctx && clonedCtx) {
      clonedCtx.putImageData(
        ctx.getImageData(0, 0, canvas.width, canvas.height),
        0,
        0
      );
    }
    return cloned;
  } catch (error) {
    context.log.warn("Failed to clone canvas", error);
  }
  return cloned;
}
function cloneIframe(iframe, context) {
  try {
    if (iframe?.contentDocument?.documentElement) {
      return cloneNode(iframe.contentDocument.documentElement, context);
    }
  } catch (error) {
    context.log.warn("Failed to clone iframe", error);
  }
  return iframe.cloneNode(false);
}
function cloneImage(image) {
  const cloned = image.cloneNode(false);
  if (image.currentSrc && image.currentSrc !== image.src) {
    cloned.src = image.currentSrc;
    cloned.srcset = "";
  }
  if (cloned.loading === "lazy") {
    cloned.loading = "eager";
  }
  return cloned;
}
async function cloneVideo(video, context) {
  if (video.ownerDocument && !video.currentSrc && video.poster) {
    return createImage(video.poster, video.ownerDocument);
  }
  const cloned = video.cloneNode(false);
  cloned.crossOrigin = "anonymous";
  if (video.currentSrc && video.currentSrc !== video.src) {
    cloned.src = video.currentSrc;
  }
  const ownerDocument = cloned.ownerDocument;
  if (ownerDocument) {
    let canPlay = true;
    await loadMedia(cloned, { onError: () => canPlay = false, onWarn: context.log.warn });
    if (!canPlay) {
      if (video.poster) {
        return createImage(video.poster, video.ownerDocument);
      }
      return cloned;
    }
    cloned.currentTime = video.currentTime;
    await new Promise((resolve) => {
      cloned.addEventListener("seeked", resolve, { once: true });
    });
    const canvas = ownerDocument.createElement("canvas");
    canvas.width = video.offsetWidth;
    canvas.height = video.offsetHeight;
    try {
      const ctx = canvas.getContext("2d");
      if (ctx)
        ctx.drawImage(cloned, 0, 0, canvas.width, canvas.height);
    } catch (error) {
      context.log.warn("Failed to clone video", error);
      if (video.poster) {
        return createImage(video.poster, video.ownerDocument);
      }
      return cloned;
    }
    return cloneCanvas(canvas, context);
  }
  return cloned;
}
function cloneElement(node, context) {
  if (isCanvasElement(node)) {
    return cloneCanvas(node, context);
  }
  if (isIFrameElement(node)) {
    return cloneIframe(node, context);
  }
  if (isImageElement(node)) {
    return cloneImage(node);
  }
  if (isVideoElement(node)) {
    return cloneVideo(node, context);
  }
  return node.cloneNode(false);
}
function getSandBox(context) {
  let sandbox = context.sandbox;
  if (!sandbox) {
    const { ownerDocument } = context;
    try {
      if (ownerDocument) {
        sandbox = ownerDocument.createElement("iframe");
        sandbox.id = `__SANDBOX__${uuid()}`;
        sandbox.width = "0";
        sandbox.height = "0";
        sandbox.style.visibility = "hidden";
        sandbox.style.position = "fixed";
        ownerDocument.body.appendChild(sandbox);
        sandbox.srcdoc = '<!DOCTYPE html><meta charset="UTF-8"><title></title><body>';
        context.sandbox = sandbox;
      }
    } catch (error) {
      context.log.warn("Failed to getSandBox", error);
    }
  }
  return sandbox;
}
var ignoredStyles = [
  "width",
  "height",
  "-webkit-text-fill-color"
];
var includedAttributes = [
  "stroke",
  "fill"
];
function getDefaultStyle(node, pseudoElement, context) {
  const { defaultComputedStyles } = context;
  const nodeName = node.nodeName.toLowerCase();
  const isSvgNode = isSVGElementNode(node) && nodeName !== "svg";
  const attributes = isSvgNode ? includedAttributes.map((name) => [name, node.getAttribute(name)]).filter(([, value]) => value !== null) : [];
  const key = [
    isSvgNode && "svg",
    nodeName,
    attributes.map((name, value) => `${name}=${value}`).join(","),
    pseudoElement
  ].filter(Boolean).join(":");
  if (defaultComputedStyles.has(key))
    return defaultComputedStyles.get(key);
  const sandbox = getSandBox(context);
  const sandboxWindow = sandbox?.contentWindow;
  if (!sandboxWindow)
    return /* @__PURE__ */ new Map();
  const sandboxDocument = sandboxWindow?.document;
  let root;
  let el;
  if (isSvgNode) {
    root = sandboxDocument.createElementNS(XMLNS, "svg");
    el = root.ownerDocument.createElementNS(root.namespaceURI, nodeName);
    attributes.forEach(([name, value]) => {
      el.setAttributeNS(null, name, value);
    });
    root.appendChild(el);
  } else {
    root = el = sandboxDocument.createElement(nodeName);
  }
  el.textContent = " ";
  sandboxDocument.body.appendChild(root);
  const computedStyle = sandboxWindow.getComputedStyle(el, pseudoElement);
  const styles = /* @__PURE__ */ new Map();
  for (let len = computedStyle.length, i = 0; i < len; i++) {
    const name = computedStyle.item(i);
    if (ignoredStyles.includes(name))
      continue;
    styles.set(name, computedStyle.getPropertyValue(name));
  }
  sandboxDocument.body.removeChild(root);
  defaultComputedStyles.set(key, styles);
  return styles;
}
function getDiffStyle(style, defaultStyle, includeStyleProperties) {
  const diffStyle = /* @__PURE__ */ new Map();
  const prefixs = [];
  const prefixTree = /* @__PURE__ */ new Map();
  if (includeStyleProperties) {
    for (const name of includeStyleProperties) {
      applyTo(name);
    }
  } else {
    for (let len = style.length, i = 0; i < len; i++) {
      const name = style.item(i);
      applyTo(name);
    }
  }
  for (let len = prefixs.length, i = 0; i < len; i++) {
    prefixTree.get(prefixs[i])?.forEach((value, name) => diffStyle.set(name, value));
  }
  function applyTo(name) {
    const value = style.getPropertyValue(name);
    const priority = style.getPropertyPriority(name);
    const subIndex = name.lastIndexOf("-");
    const prefix = subIndex > -1 ? name.substring(0, subIndex) : void 0;
    if (prefix) {
      let map = prefixTree.get(prefix);
      if (!map) {
        map = /* @__PURE__ */ new Map();
        prefixTree.set(prefix, map);
      }
      map.set(name, [value, priority]);
    }
    if (defaultStyle.get(name) === value && !priority)
      return;
    if (prefix) {
      prefixs.push(prefix);
    } else {
      diffStyle.set(name, [value, priority]);
    }
  }
  return diffStyle;
}
function copyCssStyles(node, cloned, isRoot, context) {
  const { ownerWindow, includeStyleProperties, currentParentNodeStyle } = context;
  const clonedStyle = cloned.style;
  const computedStyle = ownerWindow.getComputedStyle(node);
  const defaultStyle = getDefaultStyle(node, null, context);
  currentParentNodeStyle?.forEach((_, key) => {
    defaultStyle.delete(key);
  });
  const style = getDiffStyle(computedStyle, defaultStyle, includeStyleProperties);
  style.delete("transition-property");
  style.delete("all");
  style.delete("d");
  style.delete("content");
  if (isRoot) {
    style.delete("position");
    style.delete("margin-top");
    style.delete("margin-right");
    style.delete("margin-bottom");
    style.delete("margin-left");
    style.delete("margin-block-start");
    style.delete("margin-block-end");
    style.delete("margin-inline-start");
    style.delete("margin-inline-end");
    style.set("box-sizing", ["border-box", ""]);
  }
  if (style.get("background-clip")?.[0] === "text") {
    cloned.classList.add("______background-clip--text");
  }
  if (IN_CHROME) {
    if (!style.has("font-kerning"))
      style.set("font-kerning", ["normal", ""]);
    if ((style.get("overflow-x")?.[0] === "hidden" || style.get("overflow-y")?.[0] === "hidden") && style.get("text-overflow")?.[0] === "ellipsis" && node.scrollWidth === node.clientWidth) {
      style.set("text-overflow", ["clip", ""]);
    }
  }
  for (let len = clonedStyle.length, i = 0; i < len; i++) {
    clonedStyle.removeProperty(clonedStyle.item(i));
  }
  style.forEach(([value, priority], name) => {
    clonedStyle.setProperty(name, value, priority);
  });
  return style;
}
function copyInputValue(node, cloned) {
  if (isTextareaElement(node) || isInputElement(node) || isSelectElement(node)) {
    cloned.setAttribute("value", node.value);
  }
}
var pseudoClasses = [
  "::before",
  "::after"
  // '::placeholder', TODO
];
var scrollbarPseudoClasses = [
  "::-webkit-scrollbar",
  "::-webkit-scrollbar-button",
  // '::-webkit-scrollbar:horizontal', TODO
  "::-webkit-scrollbar-thumb",
  "::-webkit-scrollbar-track",
  "::-webkit-scrollbar-track-piece",
  // '::-webkit-scrollbar:vertical', TODO
  "::-webkit-scrollbar-corner",
  "::-webkit-resizer"
];
function copyPseudoClass(node, cloned, copyScrollbar, context, addWordToFontFamilies) {
  const { ownerWindow, svgStyleElement, svgStyles, currentNodeStyle } = context;
  if (!svgStyleElement || !ownerWindow)
    return;
  function copyBy(pseudoClass) {
    const computedStyle = ownerWindow.getComputedStyle(node, pseudoClass);
    let content = computedStyle.getPropertyValue("content");
    if (!content || content === "none")
      return;
    addWordToFontFamilies?.(content);
    content = content.replace(/(')|(")|(counter\(.+\))/g, "");
    const klasses = [uuid()];
    const defaultStyle = getDefaultStyle(node, pseudoClass, context);
    currentNodeStyle?.forEach((_, key) => {
      defaultStyle.delete(key);
    });
    const style = getDiffStyle(computedStyle, defaultStyle, context.includeStyleProperties);
    style.delete("content");
    style.delete("-webkit-locale");
    if (style.get("background-clip")?.[0] === "text") {
      cloned.classList.add("______background-clip--text");
    }
    const cloneStyle = [
      `content: '${content}';`
    ];
    style.forEach(([value, priority], name) => {
      cloneStyle.push(`${name}: ${value}${priority ? " !important" : ""};`);
    });
    if (cloneStyle.length === 1)
      return;
    try {
      cloned.className = [cloned.className, ...klasses].join(" ");
    } catch (err) {
      context.log.warn("Failed to copyPseudoClass", err);
      return;
    }
    const cssText = cloneStyle.join("\n  ");
    let allClasses = svgStyles.get(cssText);
    if (!allClasses) {
      allClasses = [];
      svgStyles.set(cssText, allClasses);
    }
    allClasses.push(`.${klasses[0]}${pseudoClass}`);
  }
  pseudoClasses.forEach(copyBy);
  if (copyScrollbar)
    scrollbarPseudoClasses.forEach(copyBy);
}
var excludeParentNodes = /* @__PURE__ */ new Set([
  "symbol"
  // test/fixtures/svg.symbol.html
]);
async function appendChildNode(node, cloned, child, context, addWordToFontFamilies) {
  if (isElementNode(child) && (isStyleElement(child) || isScriptElement(child)))
    return;
  if (context.filter && !context.filter(child))
    return;
  if (excludeParentNodes.has(cloned.nodeName) || excludeParentNodes.has(child.nodeName)) {
    context.currentParentNodeStyle = void 0;
  } else {
    context.currentParentNodeStyle = context.currentNodeStyle;
  }
  const childCloned = await cloneNode(child, context, false, addWordToFontFamilies);
  if (context.isEnable("restoreScrollPosition")) {
    restoreScrollPosition(node, childCloned);
  }
  cloned.appendChild(childCloned);
}
async function cloneChildNodes(node, cloned, context, addWordToFontFamilies) {
  let firstChild = node.firstChild;
  if (isElementNode(node)) {
    if (node.shadowRoot) {
      firstChild = node.shadowRoot?.firstChild;
      context.shadowRoots.push(node.shadowRoot);
    }
  }
  for (let child = firstChild; child; child = child.nextSibling) {
    if (isCommentNode(child))
      continue;
    if (isElementNode(child) && isSlotElement(child) && typeof child.assignedNodes === "function") {
      const nodes = child.assignedNodes();
      for (let i = 0; i < nodes.length; i++) {
        await appendChildNode(node, cloned, nodes[i], context, addWordToFontFamilies);
      }
    } else {
      await appendChildNode(node, cloned, child, context, addWordToFontFamilies);
    }
  }
}
function restoreScrollPosition(node, chlidCloned) {
  if (!isHTMLElementNode(node) || !isHTMLElementNode(chlidCloned))
    return;
  const { scrollTop, scrollLeft } = node;
  if (!scrollTop && !scrollLeft) {
    return;
  }
  const { transform } = chlidCloned.style;
  const matrix = new DOMMatrix(transform);
  const { a, b, c, d } = matrix;
  matrix.a = 1;
  matrix.b = 0;
  matrix.c = 0;
  matrix.d = 1;
  matrix.translateSelf(-scrollLeft, -scrollTop);
  matrix.a = a;
  matrix.b = b;
  matrix.c = c;
  matrix.d = d;
  chlidCloned.style.transform = matrix.toString();
}
function applyCssStyleWithOptions(cloned, context) {
  const { backgroundColor, width, height, style: styles } = context;
  const clonedStyle = cloned.style;
  if (backgroundColor)
    clonedStyle.setProperty("background-color", backgroundColor, "important");
  if (width)
    clonedStyle.setProperty("width", `${width}px`, "important");
  if (height)
    clonedStyle.setProperty("height", `${height}px`, "important");
  if (styles) {
    for (const name in styles) clonedStyle[name] = styles[name];
  }
}
var NORMAL_ATTRIBUTE_RE = /^[\w-:]+$/;
async function cloneNode(node, context, isRoot = false, addWordToFontFamilies) {
  const { ownerDocument, ownerWindow, fontFamilies, onCloneEachNode } = context;
  if (ownerDocument && isTextNode(node)) {
    if (addWordToFontFamilies && /\S/.test(node.data)) {
      addWordToFontFamilies(node.data);
    }
    return ownerDocument.createTextNode(node.data);
  }
  if (ownerDocument && ownerWindow && isElementNode(node) && (isHTMLElementNode(node) || isSVGElementNode(node))) {
    const cloned2 = await cloneElement(node, context);
    if (context.isEnable("removeAbnormalAttributes")) {
      const names = cloned2.getAttributeNames();
      for (let len = names.length, i = 0; i < len; i++) {
        const name = names[i];
        if (!NORMAL_ATTRIBUTE_RE.test(name)) {
          cloned2.removeAttribute(name);
        }
      }
    }
    const style = context.currentNodeStyle = copyCssStyles(node, cloned2, isRoot, context);
    if (isRoot)
      applyCssStyleWithOptions(cloned2, context);
    let copyScrollbar = false;
    if (context.isEnable("copyScrollbar")) {
      const overflow = [
        style.get("overflow-x")?.[0],
        style.get("overflow-y")?.[0]
      ];
      copyScrollbar = overflow.includes("scroll") || (overflow.includes("auto") || overflow.includes("overlay")) && (node.scrollHeight > node.clientHeight || node.scrollWidth > node.clientWidth);
    }
    const textTransform = style.get("text-transform")?.[0];
    const families = splitFontFamily(style.get("font-family")?.[0]);
    const addWordToFontFamilies2 = families ? (word) => {
      if (textTransform === "uppercase") {
        word = word.toUpperCase();
      } else if (textTransform === "lowercase") {
        word = word.toLowerCase();
      } else if (textTransform === "capitalize") {
        word = word[0].toUpperCase() + word.substring(1);
      }
      families.forEach((family) => {
        let fontFamily = fontFamilies.get(family);
        if (!fontFamily) {
          fontFamilies.set(family, fontFamily = /* @__PURE__ */ new Set());
        }
        word.split("").forEach((text) => fontFamily.add(text));
      });
    } : void 0;
    copyPseudoClass(
      node,
      cloned2,
      copyScrollbar,
      context,
      addWordToFontFamilies2
    );
    copyInputValue(node, cloned2);
    if (!isVideoElement(node)) {
      await cloneChildNodes(
        node,
        cloned2,
        context,
        addWordToFontFamilies2
      );
    }
    await onCloneEachNode?.(cloned2);
    return cloned2;
  }
  const cloned = node.cloneNode(false);
  await cloneChildNodes(node, cloned, context);
  await onCloneEachNode?.(cloned);
  return cloned;
}
function destroyContext(context) {
  context.ownerDocument = void 0;
  context.ownerWindow = void 0;
  context.svgStyleElement = void 0;
  context.svgDefsElement = void 0;
  context.svgStyles.clear();
  context.defaultComputedStyles.clear();
  if (context.sandbox) {
    try {
      context.sandbox.remove();
    } catch (err) {
      context.log.warn("Failed to destroyContext", err);
    }
    context.sandbox = void 0;
  }
  context.workers = [];
  context.fontFamilies.clear();
  context.fontCssTexts.clear();
  context.requests.clear();
  context.tasks = [];
  context.shadowRoots = [];
}
function baseFetch(options) {
  const { url, timeout, responseType, ...requestInit } = options;
  const controller = new AbortController();
  const timer = timeout ? setTimeout(() => controller.abort(), timeout) : void 0;
  return fetch(url, { signal: controller.signal, ...requestInit }).then((response) => {
    if (!response.ok) {
      throw new Error("Failed fetch, not 2xx response", { cause: response });
    }
    switch (responseType) {
      case "arrayBuffer":
        return response.arrayBuffer();
      case "dataUrl":
        return response.blob().then(blobToDataUrl);
      case "text":
      default:
        return response.text();
    }
  }).finally(() => clearTimeout(timer));
}
function contextFetch(context, options) {
  const { url: rawUrl, requestType = "text", responseType = "text", imageDom } = options;
  let url = rawUrl;
  const {
    timeout,
    acceptOfImage,
    requests,
    fetchFn,
    fetch: {
      requestInit,
      bypassingCache,
      placeholderImage
    },
    font,
    workers,
    fontFamilies
  } = context;
  if (requestType === "image" && (IN_SAFARI || IN_FIREFOX)) {
    context.drawImageCount++;
  }
  let request = requests.get(rawUrl);
  if (!request) {
    if (bypassingCache) {
      if (bypassingCache instanceof RegExp && bypassingCache.test(url)) {
        url += (/\?/.test(url) ? "&" : "?") + (/* @__PURE__ */ new Date()).getTime();
      }
    }
    const canFontMinify = requestType.startsWith("font") && font && font.minify;
    const fontTexts = /* @__PURE__ */ new Set();
    if (canFontMinify) {
      const families = requestType.split(";")[1].split(",");
      families.forEach((family) => {
        if (!fontFamilies.has(family))
          return;
        fontFamilies.get(family).forEach((text) => fontTexts.add(text));
      });
    }
    const needFontMinify = canFontMinify && fontTexts.size;
    const baseFetchOptions = {
      url,
      timeout,
      responseType: needFontMinify ? "arrayBuffer" : responseType,
      headers: requestType === "image" ? { accept: acceptOfImage } : void 0,
      ...requestInit
    };
    request = {
      type: requestType,
      resolve: void 0,
      reject: void 0,
      response: null
    };
    request.response = (async () => {
      if (fetchFn && requestType === "image") {
        const result = await fetchFn(rawUrl);
        if (result)
          return result;
      }
      if (!IN_SAFARI && rawUrl.startsWith("http") && workers.length) {
        return new Promise((resolve, reject) => {
          const worker = workers[requests.size & workers.length - 1];
          worker.postMessage({ rawUrl, ...baseFetchOptions });
          request.resolve = resolve;
          request.reject = reject;
        });
      }
      return baseFetch(baseFetchOptions);
    })().catch((error) => {
      requests.delete(rawUrl);
      if (requestType === "image" && placeholderImage) {
        context.log.warn("Failed to fetch image base64, trying to use placeholder image", url);
        return typeof placeholderImage === "string" ? placeholderImage : placeholderImage(imageDom);
      }
      throw error;
    });
    requests.set(rawUrl, request);
  }
  return request.response;
}
async function replaceCssUrlToDataUrl(cssText, baseUrl, context, isImage) {
  if (!hasCssUrl(cssText))
    return cssText;
  for (const [rawUrl, url] of parseCssUrls(cssText, baseUrl)) {
    try {
      const dataUrl = await contextFetch(
        context,
        {
          url,
          requestType: isImage ? "image" : "text",
          responseType: "dataUrl"
        }
      );
      cssText = cssText.replace(toRE(rawUrl), `$1${dataUrl}$3`);
    } catch (error) {
      context.log.warn("Failed to fetch css data url", rawUrl, error);
    }
  }
  return cssText;
}
function hasCssUrl(cssText) {
  return /url\((['"]?)([^'"]+?)\1\)/.test(cssText);
}
var URL_RE = /url\((['"]?)([^'"]+?)\1\)/g;
function parseCssUrls(cssText, baseUrl) {
  const result = [];
  cssText.replace(URL_RE, (raw, quotation, url) => {
    result.push([url, resolveUrl(url, baseUrl)]);
    return raw;
  });
  return result.filter(([url]) => !isDataUrl(url));
}
function toRE(url) {
  const escaped = url.replace(/([.*+?^${}()|\[\]\/\\])/g, "\\$1");
  return new RegExp(`(url\\(['"]?)(${escaped})(['"]?\\))`, "g");
}
var properties = [
  "background-image",
  "border-image-source",
  "-webkit-border-image",
  "-webkit-mask-image",
  "list-style-image"
];
function embedCssStyleImage(style, context) {
  return properties.map((property) => {
    const value = style.getPropertyValue(property);
    if (!value || value === "none") {
      return null;
    }
    if (IN_SAFARI || IN_FIREFOX) {
      context.drawImageCount++;
    }
    return replaceCssUrlToDataUrl(value, null, context, true).then((newValue) => {
      if (!newValue || value === newValue)
        return;
      style.setProperty(
        property,
        newValue,
        style.getPropertyPriority(property)
      );
    });
  }).filter(Boolean);
}
function embedImageElement(cloned, context) {
  if (isImageElement(cloned)) {
    const originalSrc = cloned.currentSrc || cloned.src;
    if (!isDataUrl(originalSrc)) {
      return [
        contextFetch(context, {
          url: originalSrc,
          imageDom: cloned,
          requestType: "image",
          responseType: "dataUrl"
        }).then((url) => {
          if (!url)
            return;
          cloned.srcset = "";
          cloned.dataset.originalSrc = originalSrc;
          cloned.src = url || "";
        })
      ];
    }
    if (IN_SAFARI || IN_FIREFOX) {
      context.drawImageCount++;
    }
  } else if (isSVGElementNode(cloned) && !isDataUrl(cloned.href.baseVal)) {
    const originalSrc = cloned.href.baseVal;
    return [
      contextFetch(context, {
        url: originalSrc,
        imageDom: cloned,
        requestType: "image",
        responseType: "dataUrl"
      }).then((url) => {
        if (!url)
          return;
        cloned.dataset.originalSrc = originalSrc;
        cloned.href.baseVal = url || "";
      })
    ];
  }
  return [];
}
function embedSvgUse(cloned, context) {
  const { ownerDocument, svgDefsElement } = context;
  const href = cloned.getAttribute("href") ?? cloned.getAttribute("xlink:href");
  if (!href)
    return [];
  const [svgUrl, id] = href.split("#");
  if (id) {
    const query = `#${id}`;
    const definition = context.shadowRoots.reduce(
      (res, root) => {
        return res ?? root.querySelector(`svg ${query}`);
      },
      ownerDocument?.querySelector(`svg ${query}`)
    );
    if (svgUrl) {
      cloned.setAttribute("href", query);
    }
    if (svgDefsElement?.querySelector(query))
      return [];
    if (definition) {
      svgDefsElement?.appendChild(definition.cloneNode(true));
      return [];
    } else if (svgUrl) {
      return [
        contextFetch(context, {
          url: svgUrl,
          responseType: "text"
        }).then((svgData) => {
          svgDefsElement?.insertAdjacentHTML("beforeend", svgData);
        })
      ];
    }
  }
  return [];
}
function embedNode(cloned, context) {
  const { tasks } = context;
  if (isElementNode(cloned)) {
    if (isImageElement(cloned) || isSVGImageElementNode(cloned)) {
      tasks.push(...embedImageElement(cloned, context));
    }
    if (isSVGUseElementNode(cloned)) {
      tasks.push(...embedSvgUse(cloned, context));
    }
  }
  if (isHTMLElementNode(cloned)) {
    tasks.push(...embedCssStyleImage(cloned.style, context));
  }
  cloned.childNodes.forEach((child) => {
    embedNode(child, context);
  });
}
async function embedWebFont(clone, context) {
  const {
    ownerDocument,
    svgStyleElement,
    fontFamilies,
    fontCssTexts,
    tasks,
    font
  } = context;
  if (!ownerDocument || !svgStyleElement || !fontFamilies.size) {
    return;
  }
  if (font && font.cssText) {
    const cssText = filterPreferredFormat(font.cssText, context);
    svgStyleElement.appendChild(ownerDocument.createTextNode(`${cssText}
`));
  } else {
    const styleSheets = Array.from(ownerDocument.styleSheets).filter((styleSheet) => {
      try {
        return "cssRules" in styleSheet && Boolean(styleSheet.cssRules.length);
      } catch (error) {
        context.log.warn(`Error while reading CSS rules from ${styleSheet.href}`, error);
        return false;
      }
    });
    const tempDoc = ownerDocument.implementation.createHTMLDocument("");
    const tempStyleEl = tempDoc.createElement("style");
    tempDoc.head.appendChild(tempStyleEl);
    const tempStyleSheet = tempStyleEl.sheet;
    await Promise.all(
      styleSheets.flatMap((styleSheet) => {
        return Array.from(styleSheet.cssRules).map(async (cssRule) => {
          if (isCSSImportRule(cssRule)) {
            const baseUrl = cssRule.href;
            let cssText = "";
            try {
              cssText = await contextFetch(context, {
                url: baseUrl,
                requestType: "text",
                responseType: "text"
              });
            } catch (error) {
              context.log.warn(`Error fetch remote css import from ${baseUrl}`, error);
            }
            const replacedCssText = cssText.replace(
              URL_RE,
              (raw, quotation, url) => raw.replace(url, resolveUrl(url, baseUrl))
            );
            for (const rule of parseCss(replacedCssText)) {
              try {
                tempStyleSheet.insertRule(rule, tempStyleSheet.cssRules.length);
              } catch (error) {
                context.log.warn("Error inserting rule from remote css import", { rule, error });
              }
            }
          }
        });
      })
    );
    if (tempStyleSheet.cssRules.length)
      styleSheets.push(tempStyleSheet);
    const cssRules = [];
    styleSheets.forEach((sheet) => {
      unwrapCssLayers(sheet.cssRules, cssRules);
    });
    cssRules.filter((cssRule) => isCssFontFaceRule(cssRule) && hasCssUrl(cssRule.style.getPropertyValue("src")) && splitFontFamily(cssRule.style.getPropertyValue("font-family"))?.some((val) => fontFamilies.has(val))).forEach((value) => {
      const rule = value;
      const cssText = fontCssTexts.get(rule.cssText);
      if (cssText) {
        svgStyleElement.appendChild(ownerDocument.createTextNode(`${cssText}
`));
      } else {
        tasks.push(
          replaceCssUrlToDataUrl(
            rule.cssText,
            rule.parentStyleSheet ? rule.parentStyleSheet.href : null,
            context
          ).then((cssText2) => {
            cssText2 = filterPreferredFormat(cssText2, context);
            fontCssTexts.set(rule.cssText, cssText2);
            svgStyleElement.appendChild(ownerDocument.createTextNode(`${cssText2}
`));
          })
        );
      }
    });
  }
}
var COMMENTS_RE = /(\/\*[\s\S]*?\*\/)/g;
var KEYFRAMES_RE = /((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;
function parseCss(source) {
  if (source == null)
    return [];
  const result = [];
  let cssText = source.replace(COMMENTS_RE, "");
  while (true) {
    const matches = KEYFRAMES_RE.exec(cssText);
    if (!matches)
      break;
    result.push(matches[0]);
  }
  cssText = cssText.replace(KEYFRAMES_RE, "");
  const IMPORT_RE = /@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi;
  const UNIFIED_RE = new RegExp(
    // eslint-disable-next-line
    "((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})",
    "gi"
  );
  while (true) {
    let matches = IMPORT_RE.exec(cssText);
    if (!matches) {
      matches = UNIFIED_RE.exec(cssText);
      if (!matches) {
        break;
      } else {
        IMPORT_RE.lastIndex = UNIFIED_RE.lastIndex;
      }
    } else {
      UNIFIED_RE.lastIndex = IMPORT_RE.lastIndex;
    }
    result.push(matches[0]);
  }
  return result;
}
var URL_WITH_FORMAT_RE = /url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g;
var FONT_SRC_RE = /src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;
function filterPreferredFormat(str, context) {
  const { font } = context;
  const preferredFormat = font ? font?.preferredFormat : void 0;
  return preferredFormat ? str.replace(FONT_SRC_RE, (match) => {
    while (true) {
      const [src, , format] = URL_WITH_FORMAT_RE.exec(match) || [];
      if (!format)
        return "";
      if (format === preferredFormat)
        return `src: ${src};`;
    }
  }) : str;
}
function unwrapCssLayers(rules, out = []) {
  for (const rule of Array.from(rules)) {
    if (isLayerBlockRule(rule)) {
      out.push(...unwrapCssLayers(rule.cssRules));
    } else if ("cssRules" in rule) {
      unwrapCssLayers(rule.cssRules, out);
    } else {
      out.push(rule);
    }
  }
  return out;
}
var SVG_EXTERNAL_RESOURCE_REGEX = /\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;
function svgHasExternalResources(svg) {
  return SVG_EXTERNAL_RESOURCE_REGEX.test(svg.innerHTML);
}
async function domToForeignObjectSvg(node, options) {
  const context = await orCreateContext(node, options);
  if (isElementNode(context.node) && isSVGElementNode(context.node) && !svgHasExternalResources(context.node))
    return context.node;
  const {
    ownerDocument,
    log,
    tasks,
    svgStyleElement,
    svgDefsElement,
    svgStyles,
    font,
    progress,
    autoDestruct,
    onCloneNode,
    onEmbedNode,
    onCreateForeignObjectSvg
  } = context;
  log.time("clone node");
  const clone = await cloneNode(context.node, context, true);
  if (svgStyleElement && ownerDocument) {
    let allCssText = "";
    svgStyles.forEach((klasses, cssText) => {
      allCssText += `${klasses.join(",\n")} {
  ${cssText}
}
`;
    });
    svgStyleElement.appendChild(ownerDocument.createTextNode(allCssText));
  }
  log.timeEnd("clone node");
  await onCloneNode?.(clone);
  if (font !== false && isElementNode(clone)) {
    log.time("embed web font");
    await embedWebFont(clone, context);
    log.timeEnd("embed web font");
  }
  log.time("embed node");
  embedNode(clone, context);
  const count = tasks.length;
  let current = 0;
  const runTask = async () => {
    while (true) {
      const task = tasks.pop();
      if (!task)
        break;
      try {
        await task;
      } catch (error) {
        context.log.warn("Failed to run task", error);
      }
      progress?.(++current, count);
    }
  };
  progress?.(current, count);
  await Promise.all([...Array.from({ length: 4 })].map(runTask));
  log.timeEnd("embed node");
  await onEmbedNode?.(clone);
  const svg = createForeignObjectSvg(clone, context);
  svgDefsElement && svg.insertBefore(svgDefsElement, svg.children[0]);
  svgStyleElement && svg.insertBefore(svgStyleElement, svg.children[0]);
  autoDestruct && destroyContext(context);
  await onCreateForeignObjectSvg?.(svg);
  return svg;
}
function createForeignObjectSvg(clone, context) {
  const { width, height } = context;
  const svg = createSvg(width, height, clone.ownerDocument);
  const foreignObject = svg.ownerDocument.createElementNS(svg.namespaceURI, "foreignObject");
  foreignObject.setAttributeNS(null, "x", "0%");
  foreignObject.setAttributeNS(null, "y", "0%");
  foreignObject.setAttributeNS(null, "width", "100%");
  foreignObject.setAttributeNS(null, "height", "100%");
  foreignObject.append(clone);
  svg.appendChild(foreignObject);
  return svg;
}
async function domToCanvas(node, options) {
  const context = await orCreateContext(node, options);
  const svg = await domToForeignObjectSvg(context);
  const dataUrl = svgToDataUrl(svg, context.isEnable("removeControlCharacter"));
  if (!context.autoDestruct) {
    context.svgStyleElement = createStyleElement(context.ownerDocument);
    context.svgDefsElement = context.ownerDocument?.createElementNS(XMLNS, "defs");
    context.svgStyles.clear();
  }
  const image = createImage(dataUrl, svg.ownerDocument);
  return await imageToCanvas(image, context);
}
async function domToDataUrl(node, options) {
  const context = await orCreateContext(node, options);
  const { log, quality, type, dpi } = context;
  const canvas = await domToCanvas(context);
  log.time("canvas to data url");
  let dataUrl = canvas.toDataURL(type, quality);
  if (["image/png", "image/jpeg"].includes(type) && dpi && SUPPORT_ATOB && SUPPORT_BTOA) {
    const [format, body] = dataUrl.split(",");
    let headerLength = 0;
    let overwritepHYs = false;
    if (type === "image/png") {
      const b64Index = detectPhysChunkFromDataUrl(body);
      if (b64Index >= 0) {
        headerLength = Math.ceil((b64Index + 28) / 3) * 4;
        overwritepHYs = true;
      } else {
        headerLength = 33 / 3 * 4;
      }
    } else if (type === "image/jpeg") {
      headerLength = 18 / 3 * 4;
    }
    const stringHeader = body.substring(0, headerLength);
    const restOfData = body.substring(headerLength);
    const headerBytes = window.atob(stringHeader);
    const uint8Array = new Uint8Array(headerBytes.length);
    for (let i = 0; i < uint8Array.length; i++) {
      uint8Array[i] = headerBytes.charCodeAt(i);
    }
    const finalArray = type === "image/png" ? changePngDpi(uint8Array, dpi, overwritepHYs) : changeJpegDpi(uint8Array, dpi);
    const base64Header = window.btoa(String.fromCharCode(...finalArray));
    dataUrl = [format, ",", base64Header, restOfData].join("");
  }
  log.timeEnd("canvas to data url");
  return dataUrl;
}
async function domToPng(node, options) {
  return domToDataUrl(
    await orCreateContext(node, { ...options, type: "image/png" })
  );
}

// src/emailify.ts
var TEXT = "#1f2328";
var MUTED = "#57606a";
var LINK = "#0969da";
var BORDER = "#d0d7de";
var SURFACE = "#f6f8fa";
var FONT_STACK = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'";
var MONO_STACK = "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";
var BASE_TEXT_STYLE = `font-family: ${FONT_STACK}; font-size: 15px; color: ${TEXT}; line-height: 1.65;`;
var TAG_STYLES = {
  h1: `${BASE_TEXT_STYLE} font-size: 23px; font-weight: 600; line-height: 1.3; margin: 20px 0 12px; padding-bottom: 6px; border-bottom: 1px solid ${BORDER};`,
  h2: `${BASE_TEXT_STYLE} font-size: 19px; font-weight: 600; line-height: 1.3; margin: 18px 0 10px; padding-bottom: 5px; border-bottom: 1px solid ${BORDER};`,
  h3: `${BASE_TEXT_STYLE} font-size: 17px; font-weight: 600; line-height: 1.3; margin: 16px 0 8px;`,
  h4: `${BASE_TEXT_STYLE} font-size: 15px; font-weight: 600; line-height: 1.3; margin: 14px 0 8px;`,
  h5: `${BASE_TEXT_STYLE} font-size: 14px; font-weight: 600; line-height: 1.3; margin: 14px 0 8px;`,
  h6: `${BASE_TEXT_STYLE} font-size: 13px; font-weight: 600; line-height: 1.3; margin: 14px 0 8px; color: ${MUTED};`,
  p: `${BASE_TEXT_STYLE} margin: 0 0 12px;`,
  ul: `${BASE_TEXT_STYLE} margin: 0 0 12px; padding-left: 26px;`,
  ol: `${BASE_TEXT_STYLE} margin: 0 0 12px; padding-left: 26px;`,
  li: `${BASE_TEXT_STYLE} margin: 3px 0;`,
  blockquote: `${BASE_TEXT_STYLE} margin: 0 0 12px; padding: 2px 0 2px 14px; border-left: 3px solid ${BORDER}; color: ${MUTED};`,
  pre: `margin: 0 0 14px; padding: 12px 14px; background: ${SURFACE}; border: 1px solid ${BORDER}; border-radius: 6px; font-family: ${MONO_STACK}; font-size: 13px; line-height: 1.55; color: ${TEXT}; white-space: pre-wrap; word-wrap: break-word;`,
  table: `${BASE_TEXT_STYLE} font-size: 14px; border-collapse: collapse; margin: 0 0 14px;`,
  th: `font-family: ${FONT_STACK}; font-size: 14px; color: ${TEXT}; line-height: 1.5; border: 1px solid ${BORDER}; padding: 6px 11px; background: ${SURFACE}; font-weight: 600;`,
  td: `font-family: ${FONT_STACK}; font-size: 14px; color: ${TEXT}; line-height: 1.5; border: 1px solid ${BORDER}; padding: 6px 11px;`,
  hr: `border: none; border-top: 1px solid ${BORDER}; margin: 22px 0;`,
  img: "max-width: 100%; height: auto;",
  a: `color: ${LINK};`,
  mark: `background: #fff8c5; color: ${TEXT}; padding: 0 2px;`,
  strong: "font-weight: 600;",
  b: "font-weight: 600;",
  sup: "font-size: 11px; line-height: 1;",
  sub: "font-size: 11px; line-height: 1;"
};
var INLINE_CODE_STYLE = `font-family: ${MONO_STACK}; font-size: 0.92em; background: #eff1f3; color: ${TEXT}; padding: 1px 5px; border-radius: 4px;`;
var CODE_IN_PRE_STYLE = `font-family: ${MONO_STACK}; font-size: 13px; background: none; color: ${TEXT}; padding: 0;`;
var TOKEN_COLORS = [
  { classes: ["comment", "prolog", "doctype", "cdata"], color: "#6e7781", italic: true },
  { classes: ["keyword", "important", "atrule"], color: "#cf222e" },
  { classes: ["string", "char", "attr-value", "url"], color: "#0a3069" },
  { classes: ["function", "function-name", "method"], color: "#8250df" },
  { classes: ["number", "boolean", "constant", "symbol", "deleted"], color: "#0550ae" },
  { classes: ["class-name", "builtin", "type", "namespace"], color: "#953800" },
  { classes: ["tag", "selector"], color: "#116329" },
  { classes: ["property", "attr-name", "variable", "regex"], color: "#0550ae" }
];
var CALLOUT_COLORS = {
  note: { border: "#0969da", bg: "#ddf4ff" },
  info: { border: "#0969da", bg: "#ddf4ff" },
  todo: { border: "#0969da", bg: "#ddf4ff" },
  abstract: { border: "#57606a", bg: "#f6f8fa" },
  summary: { border: "#57606a", bg: "#f6f8fa" },
  tldr: { border: "#57606a", bg: "#f6f8fa" },
  quote: { border: "#57606a", bg: "#f6f8fa" },
  cite: { border: "#57606a", bg: "#f6f8fa" },
  example: { border: "#8250df", bg: "#fbefff" },
  tip: { border: "#1a7f37", bg: "#dcffe4" },
  hint: { border: "#1a7f37", bg: "#dcffe4" },
  important: { border: "#8250df", bg: "#fbefff" },
  success: { border: "#1a7f37", bg: "#dcffe4" },
  check: { border: "#1a7f37", bg: "#dcffe4" },
  done: { border: "#1a7f37", bg: "#dcffe4" },
  question: { border: "#9a6700", bg: "#fff8c5" },
  help: { border: "#9a6700", bg: "#fff8c5" },
  faq: { border: "#9a6700", bg: "#fff8c5" },
  warning: { border: "#9a6700", bg: "#fff8c5" },
  caution: { border: "#9a6700", bg: "#fff8c5" },
  attention: { border: "#9a6700", bg: "#fff8c5" },
  failure: { border: "#cf222e", bg: "#ffebe9" },
  fail: { border: "#cf222e", bg: "#ffebe9" },
  missing: { border: "#cf222e", bg: "#ffebe9" },
  danger: { border: "#cf222e", bg: "#ffebe9" },
  error: { border: "#cf222e", bg: "#ffebe9" },
  bug: { border: "#cf222e", bg: "#ffebe9" }
};
var DEFAULT_CALLOUT = { border: "#0969da", bg: "#ddf4ff" };
var CHROME_SELECTORS = [
  ".edit-block-button",
  ".copy-code-button",
  ".collapse-indicator",
  ".heading-collapse-indicator",
  ".callout-fold",
  ".callout-icon",
  ".frontmatter",
  ".frontmatter-container",
  ".mod-frontmatter",
  ".metadata-container",
  ".markdown-preview-pusher",
  ".markdown-embed-link",
  ".embed-title",
  ".inline-title",
  ".footnote-backref",
  "button",
  'input:not([type="checkbox"])'
].join(", ");
var ATTR_WHITELIST = /* @__PURE__ */ new Set([
  "style",
  "href",
  "src",
  "alt",
  "title",
  "width",
  "height",
  "colspan",
  "rowspan",
  "start",
  "align",
  "rel"
]);
var IMAGE_MIME = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  bmp: "image/bmp",
  avif: "image/avif",
  svg: "image/svg+xml"
};
var MAX_EMBED_BYTES = 8 * 1024 * 1024;
async function emailify(app, inner, sourcePath, settings, rasterBackground) {
  const stats = { diagrams: 0, embeddedImages: 0, embeddedBytes: 0, skipped: [] };
  removeChrome(inner);
  convertCanvases(inner, stats);
  await rasterizeDynamicBlocks(inner, settings, rasterBackground, stats);
  transformCheckboxes(inner);
  transformCallouts(inner);
  transformLinks(inner);
  await transformImages(app, inner, sourcePath, settings, stats);
  colorizeCodeTokens(inner);
  applyStyleMap(inner);
  return stats;
}
function stripEmailAttributes(root) {
  for (const el of Array.from(root.querySelectorAll("*"))) {
    for (const attr of Array.from(el.attributes)) {
      if (!ATTR_WHITELIST.has(attr.name.toLowerCase())) {
        el.removeAttribute(attr.name);
      }
    }
  }
}
function buildEmailHtml(inner) {
  const out = activeDocument.createElement("div");
  out.setAttribute("style", `${BASE_TEXT_STYLE} max-width: 700px;`);
  while (inner.firstChild) out.appendChild(inner.firstChild);
  return out.outerHTML;
}
function removeChrome(root) {
  for (const el of Array.from(root.querySelectorAll(CHROME_SELECTORS))) {
    el.remove();
  }
}
function convertCanvases(root, stats) {
  for (const canvas of Array.from(root.querySelectorAll("canvas"))) {
    try {
      const dataUrl = canvas.toDataURL("image/png");
      const img = makeBlockImage(dataUrl, canvas.getBoundingClientRect().width, "chart");
      canvas.replaceWith(img);
      stats.diagrams += 1;
    } catch (e) {
      console.warn("[copy-for-email] canvas snapshot failed", e);
      canvas.replaceWith(makePlaceholder("[chart]"));
      stats.skipped.push("chart");
    }
  }
}
async function rasterizeDynamicBlocks(root, settings, background, stats) {
  const targets = /* @__PURE__ */ new Set();
  for (const el of Array.from(root.querySelectorAll("mjx-container"))) {
    targets.add(el);
  }
  for (const svg of Array.from(root.querySelectorAll("svg"))) {
    if (svg.closest("mjx-container")) continue;
    const block = svg.closest('[class*="block-language-"]');
    targets.add(block ?? svg);
  }
  for (const target of Array.from(targets)) {
    const isInline = target.closest(".math-inline") !== null || target.tagName.toLowerCase() === "mjx-container" && target.getAttribute("display") !== "true";
    const replaceTarget = target.closest(".math") ?? target;
    const rect = target.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) {
      replaceTarget.remove();
      continue;
    }
    if (import_obsidian.Platform.isMobile) {
      replaceTarget.replaceWith(makePlaceholder(isInline ? "[formula]" : "[diagram]"));
      stats.skipped.push(isInline ? "formula" : "diagram");
      continue;
    }
    const isMath = target.tagName.toLowerCase() === "mjx-container";
    try {
      const dataUrl = await domToPng(target, {
        scale: settings.diagramScale,
        backgroundColor: background
      });
      if (isInline) {
        const img = activeDocument.createElement("img");
        img.src = dataUrl;
        img.alt = "formula";
        img.setAttribute("width", String(Math.round(rect.width)));
        img.setAttribute("height", String(Math.round(rect.height)));
        img.setCssStyles({ verticalAlign: "middle" });
        replaceTarget.replaceWith(img);
      } else {
        replaceTarget.replaceWith(makeBlockImage(dataUrl, rect.width, isMath ? "formula" : "diagram"));
      }
      stats.diagrams += 1;
    } catch (e) {
      console.warn("[copy-for-email] diagram rasterization failed", e);
      replaceTarget.replaceWith(makePlaceholder(isMath ? "[formula]" : "[diagram]"));
      stats.skipped.push(isMath ? "formula" : "diagram");
    }
  }
}
function makeBlockImage(dataUrl, cssWidth, alt) {
  const holder = activeDocument.createElement("div");
  holder.setCssStyles({ margin: "0 0 14px" });
  const img = activeDocument.createElement("img");
  img.src = dataUrl;
  img.alt = alt;
  if (cssWidth > 0) img.setAttribute("width", String(Math.round(cssWidth)));
  img.setCssStyles({ maxWidth: "100%", height: "auto" });
  holder.appendChild(img);
  return holder;
}
function makePlaceholder(text) {
  const span = activeDocument.createElement("span");
  span.setCssStyles({ color: MUTED, fontStyle: "italic" });
  span.textContent = text;
  return span;
}
function transformCheckboxes(root) {
  for (const input of Array.from(root.querySelectorAll('input[type="checkbox"]'))) {
    const checked = input.hasAttribute("checked") || input.checked === true;
    const span = activeDocument.createElement("span");
    span.textContent = checked ? "\u2611 " : "\u2610 ";
    input.replaceWith(span);
  }
  for (const list of Array.from(root.querySelectorAll("ul.contains-task-list"))) {
    prependCss(list, "list-style: none; padding-left: 8px;");
  }
}
function transformCallouts(root) {
  for (const callout of Array.from(root.querySelectorAll(".callout"))) {
    const type = (callout.getAttribute("data-callout") ?? "note").toLowerCase();
    const colors = CALLOUT_COLORS[type] ?? DEFAULT_CALLOUT;
    callout.setAttribute(
      "style",
      `${BASE_TEXT_STYLE} margin: 0 0 14px; padding: 12px 16px; border-left: 4px solid ${colors.border}; border-radius: 5px; background: ${colors.bg};`
    );
    const title = callout.querySelector(".callout-title");
    if (title) {
      title.setCssStyles({ fontWeight: "600", color: colors.border, margin: "0 0 6px" });
    }
    const content = callout.querySelector(".callout-content");
    if (content) {
      content.setCssStyles({ margin: "0" });
      const lastChild = content.lastElementChild;
      if (lastChild) prependCss(lastChild, "margin-bottom: 0;");
    }
  }
}
function transformLinks(root) {
  for (const a of Array.from(root.querySelectorAll("a"))) {
    const href = a.getAttribute("href") ?? "";
    const isExternal = /^(https?:|mailto:)/i.test(href);
    if (isExternal && !a.classList.contains("internal-link") && !a.classList.contains("tag")) {
      continue;
    }
    const span = activeDocument.createElement("span");
    if (a.classList.contains("tag")) {
      span.setAttribute("style", `color: ${MUTED};`);
    }
    span.textContent = a.textContent ?? "";
    a.replaceWith(span);
  }
}
async function transformImages(app, root, sourcePath, settings, stats) {
  for (const img of Array.from(root.querySelectorAll("img"))) {
    const src = img.getAttribute("src") ?? "";
    if (src.startsWith("data:")) continue;
    const file = resolveVaultImage(app, img, sourcePath);
    if (file) {
      await embedVaultImage(app, img, file, stats);
      continue;
    }
    if (/^https?:/i.test(src)) {
      if (settings.embedExternalImages) {
        await embedExternalImage(img, src, stats);
      }
      continue;
    }
    img.replaceWith(makePlaceholder(`[image: ${img.getAttribute("alt") || "unavailable"}]`));
    stats.skipped.push("image");
  }
}
function resolveVaultImage(app, img, sourcePath) {
  const linkText = img.closest(".internal-embed")?.getAttribute("src");
  if (linkText) {
    const file = app.metadataCache.getFirstLinkpathDest(linkText.split("#")[0], sourcePath);
    if (file) return file;
  }
  const src = img.getAttribute("src") ?? "";
  if (!/^(app|file):/i.test(src)) return null;
  const basePath = getVaultBasePath(app);
  if (!basePath) return null;
  try {
    const url = new URL(src);
    const fsPath = decodeURIComponent(url.pathname).replace(/\\/g, "/");
    const base = basePath.replace(/\\/g, "/");
    const idx = fsPath.indexOf(base);
    if (idx === -1) return null;
    const rel = fsPath.slice(idx + base.length).replace(/^\/+/, "");
    const af = app.vault.getAbstractFileByPath(rel);
    return af instanceof import_obsidian.TFile ? af : null;
  } catch {
    return null;
  }
}
function getVaultBasePath(app) {
  const adapter = app.vault.adapter;
  return typeof adapter.getBasePath === "function" ? adapter.getBasePath() : null;
}
async function embedVaultImage(app, img, file, stats) {
  const ext = file.extension.toLowerCase();
  const mime = IMAGE_MIME[ext];
  if (!mime) {
    img.replaceWith(makePlaceholder(`[file: ${file.name}]`));
    stats.skipped.push(file.name);
    return;
  }
  if (ext === "svg") {
    try {
      const dataUrl = await imgElementToPng(img, 2);
      img.src = dataUrl;
      stats.embeddedImages += 1;
      stats.embeddedBytes += dataUrl.length;
      return;
    } catch (e) {
      console.warn("[copy-for-email] svg rasterization failed, embedding as svg", e);
    }
  }
  try {
    const data = await app.vault.readBinary(file);
    if (data.byteLength > MAX_EMBED_BYTES) {
      img.replaceWith(makePlaceholder(`[image too large: ${file.name}]`));
      stats.skipped.push(file.name);
      return;
    }
    img.src = `data:${mime};base64,${arrayBufferToBase64(data)}`;
    if (!img.getAttribute("alt")) img.setAttribute("alt", file.basename);
    stats.embeddedImages += 1;
    stats.embeddedBytes += data.byteLength;
  } catch (e) {
    console.warn("[copy-for-email] failed to read vault image", file.path, e);
    img.replaceWith(makePlaceholder(`[image: ${file.name}]`));
    stats.skipped.push(file.name);
  }
}
async function embedExternalImage(img, src, stats) {
  try {
    const resp = await (0, import_obsidian.requestUrl)({ url: src });
    if (resp.arrayBuffer.byteLength > MAX_EMBED_BYTES) return;
    const mime = resp.headers["content-type"]?.split(";")[0] || guessMimeFromUrl(src) || "image/png";
    img.src = `data:${mime};base64,${arrayBufferToBase64(resp.arrayBuffer)}`;
    stats.embeddedImages += 1;
    stats.embeddedBytes += resp.arrayBuffer.byteLength;
  } catch (e) {
    console.warn("[copy-for-email] failed to download external image", src, e);
  }
}
function guessMimeFromUrl(src) {
  const m = src.toLowerCase().match(/\.([a-z0-9]+)(?:[?#]|$)/);
  return m ? IMAGE_MIME[m[1]] ?? null : null;
}
async function imgElementToPng(img, scale) {
  await img.decode().catch(() => void 0);
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  if (!w || !h) throw new Error("image not loaded");
  const canvas = activeDocument.createElement("canvas");
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas context unavailable");
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/png");
}
function colorizeCodeTokens(root) {
  for (const span of Array.from(root.querySelectorAll("pre code span"))) {
    if (!span.classList.contains("token")) continue;
    for (const entry of TOKEN_COLORS) {
      if (entry.classes.some((c) => span.classList.contains(c))) {
        prependCss(span, `color: ${entry.color};${entry.italic ? " font-style: italic;" : ""}`);
        break;
      }
    }
  }
}
function applyStyleMap(root) {
  for (const el of Array.from(root.querySelectorAll("*"))) {
    const tag = el.tagName.toLowerCase();
    let css = TAG_STYLES[tag];
    if (tag === "code") {
      css = el.closest("pre") ? CODE_IN_PRE_STYLE : INLINE_CODE_STYLE;
    }
    if (css) prependCss(el, css);
  }
}
function prependCss(el, css) {
  const existing = el.getAttribute("style");
  el.setAttribute("style", existing ? `${css};${existing}` : css);
}
function arrayBufferToBase64(buf) {
  const bytes = new Uint8Array(buf);
  let binary = "";
  const chunk = 32768;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

// src/plaintext.ts
var CHAT_MARKERS = {
  h1: ["\u3010", "\u3011"],
  h2: ["\u25A0 ", ""],
  h3: ["\u258D", ""],
  h4: ["\u30FB", ""],
  emphasis: ["\u300C", "\u300D"],
  calloutTitle: ["\u203B ", ""],
  quoteBar: "\u258F ",
  calloutBodyBar: "\u258F ",
  divider: "\u2014\u2014\u2014\u2014\u2014\u2014\u2014\u2014",
  circledNumbers: true,
  indent: "\u3000"
};
var MINIMAL_MARKERS = {
  h1: ["", ""],
  h2: ["", ""],
  h3: ["", ""],
  h4: ["", ""],
  emphasis: ["", ""],
  calloutTitle: ["\u3010", "\u3011"],
  quoteBar: "> ",
  calloutBodyBar: "",
  divider: "\u2014\u2014\u2014",
  circledNumbers: false,
  indent: "  "
};
var BLOCK_TAGS = /* @__PURE__ */ new Set([
  "p",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "ul",
  "ol",
  "li",
  "pre",
  "blockquote",
  "table",
  "hr",
  "div",
  "section",
  "figure",
  "details"
]);
var EMPHASIS_TAGS = /* @__PURE__ */ new Set(["strong", "b", "mark"]);
function toPlainText(root, markers = CHAT_MARKERS) {
  const out = blockChildren(root, 0, markers);
  return `${out.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim()}
`;
}
function wrapPair(pair, text) {
  return text ? `${pair[0]}${text}${pair[1]}` : "";
}
function barLines(bar, text) {
  return text.split("\n").map((line) => line.trim() ? `${bar}${line}` : bar.trimEnd()).join("\n");
}
function blockChildren(el, listDepth, m) {
  let out = "";
  for (const node of Array.from(el.childNodes)) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = (node.textContent ?? "").replace(/\s+/g, " ");
      if (text.trim()) out += text;
      continue;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) continue;
    out += blockText(node, listDepth, m);
  }
  return out;
}
function blockText(el, listDepth, m) {
  const tag = el.tagName.toLowerCase();
  switch (tag) {
    case "h1":
    case "h2":
    case "h3":
    case "h4":
    case "h5":
    case "h6": {
      const text = inlineText(el, m, true).trim();
      if (!text) return "";
      const pair = tag === "h1" ? m.h1 : tag === "h2" ? m.h2 : tag === "h3" ? m.h3 : m.h4;
      return `
${wrapPair(pair, text)}

`;
    }
    case "p": {
      const text = inlineText(el, m).trim();
      return text ? `${text}

` : "";
    }
    case "ul":
    case "ol":
      return `${listText(el, listDepth, m)}${listDepth === 0 ? "\n" : ""}`;
    case "pre": {
      const text = (el.textContent ?? "").replace(/\n+$/, "");
      return text.trim() ? `${text}

` : "";
    }
    case "blockquote": {
      const inner = blockChildren(el, listDepth, m).trim();
      if (!inner) return "";
      return `${barLines(m.quoteBar, inner)}

`;
    }
    case "table":
      return `${tableText(el, m)}
`;
    case "hr":
      return `${m.divider}

`;
    case "br":
      return "\n";
    case "img":
      return `${imageText(el)}

`;
    default:
      if (EMPHASIS_TAGS.has(tag)) {
        return wrapPair(m.emphasis, inlineText(el, m, true).trim());
      }
      if (BLOCK_TAGS.has(tag)) {
        if (el.classList.contains("callout-title")) {
          const title = inlineText(el, m, true).trim();
          return title ? `${wrapPair(m.calloutTitle, title)}
` : "";
        }
        if (el.classList.contains("callout-content") && m.calloutBodyBar) {
          const inner = blockChildren(el, listDepth, m).trim();
          if (!inner) return "";
          return `${barLines(m.calloutBodyBar, inner)}

`;
        }
        const out = blockChildren(el, listDepth, m);
        return out && !out.endsWith("\n") ? `${out}
` : out;
      }
      return inlineText(el, m);
  }
}
function listText(list, depth, m) {
  const ordered = list.tagName.toLowerCase() === "ol";
  const start = parseInt(list.getAttribute("start") ?? "1", 10) || 1;
  let index = start;
  let out = "";
  for (const li of Array.from(list.children)) {
    if (li.tagName.toLowerCase() !== "li") continue;
    let own = "";
    const nested = [];
    for (const child of Array.from(li.childNodes)) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        const childTag = child.tagName.toLowerCase();
        if (childTag === "ul" || childTag === "ol") {
          nested.push(child);
          continue;
        }
        own += blockText(child, depth + 1, m);
      } else if (child.nodeType === Node.TEXT_NODE) {
        own += (child.textContent ?? "").replace(/\s+/g, " ");
      }
    }
    const text = own.replace(/\n+/g, " ").replace(/\s+/g, " ").trim();
    const indent = m.indent.repeat(depth);
    const isTask = /^[☑☐]/.test(text);
    const bullet = isTask ? "" : ordered ? `${numberGlyph(index, m.circledNumbers)} ` : "\u2022 ";
    if (text) out += `${indent}${bullet}${text}
`;
    for (const sub of nested) {
      out += listText(sub, depth + 1, m);
    }
    index += 1;
  }
  return out;
}
var CIRCLED_DIGITS = [
  "\u2460",
  "\u2461",
  "\u2462",
  "\u2463",
  "\u2464",
  "\u2465",
  "\u2466",
  "\u2467",
  "\u2468",
  "\u2469",
  "\u246A",
  "\u246B",
  "\u246C",
  "\u246D",
  "\u246E",
  "\u246F",
  "\u2470",
  "\u2471",
  "\u2472",
  "\u2473"
];
function numberGlyph(n, circled) {
  return circled && n >= 1 && n <= CIRCLED_DIGITS.length ? CIRCLED_DIGITS[n - 1] : `${n}.`;
}
function tableText(table, m) {
  let out = "";
  for (const row of Array.from(table.querySelectorAll("tr"))) {
    const cells = Array.from(row.querySelectorAll("th, td")).map(
      (c) => inlineText(c, m).replace(/\s+/g, " ").trim()
    );
    if (cells.some((c) => c)) out += `${cells.join(" | ")}
`;
  }
  return out;
}
function imageText(el) {
  const alt = el.getAttribute("alt");
  if (alt === "diagram" || alt === "chart") return "[diagram]";
  if (alt === "formula") return "[formula]";
  return `[image${alt ? `: ${alt}` : ""}]`;
}
function inlineText(el, m, noEmphasis = false) {
  let out = "";
  for (const node of Array.from(el.childNodes)) {
    if (node.nodeType === Node.TEXT_NODE) {
      out += (node.textContent ?? "").replace(/\s+/g, " ");
      continue;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) continue;
    const child = node;
    const tag = child.tagName.toLowerCase();
    if (tag === "br") {
      out += "\n";
    } else if (tag === "img") {
      out += imageText(child);
    } else if (EMPHASIS_TAGS.has(tag)) {
      const text = inlineText(child, m, true).trim();
      if (text) out += noEmphasis ? text : wrapPair(m.emphasis, text);
    } else if (tag === "a") {
      const href = child.getAttribute("href") ?? "";
      const text = inlineText(child, m).trim();
      if (/^https?:/i.test(href) && text && text !== href && !href.startsWith(text)) {
        out += `${text} (${href})`;
      } else {
        out += text || href;
      }
    } else if (BLOCK_TAGS.has(tag)) {
      out += blockText(child, 0, m);
    } else {
      out += inlineText(child, m, noEmphasis);
    }
  }
  return out;
}

// src/render.ts
var import_obsidian2 = require("obsidian");
var RENDER_WIDTH_PX = 700;
var FONT_TIMEOUT_MS = 1e3;
var IMAGE_TIMEOUT_MS = 4e3;
var DYNAMIC_BLOCK_TIMEOUT_MS = 3500;
var DYNAMIC_BLOCK_POLL_MS = 120;
function createOffscreenContainer() {
  const wrap = activeDocument.createElement("div");
  wrap.className = "copy-for-email-offscreen";
  wrap.style.cssText = [
    "position: fixed",
    "left: -10000px",
    "top: 0",
    "z-index: -1",
    "pointer-events: none",
    `width: ${RENDER_WIDTH_PX}px`,
    "height: auto",
    "background: var(--background-primary)",
    "color: var(--text-normal)",
    "font-family: var(--font-text)",
    "font-size: var(--font-text-size, 16px)",
    "line-height: var(--line-height-normal, 1.6)"
  ].join(";");
  const inner = activeDocument.createElement("div");
  inner.className = "markdown-preview-view markdown-rendered copy-for-email-inner";
  wrap.appendChild(inner);
  activeDocument.body.appendChild(wrap);
  return { wrap, inner };
}
async function renderMarkdownOffscreen(app, markdown, sourcePath) {
  const { wrap, inner } = createOffscreenContainer();
  const component = new import_obsidian2.Component();
  component.load();
  const dispose = () => {
    component.unload();
    wrap.remove();
  };
  try {
    await import_obsidian2.MarkdownRenderer.render(app, markdown, inner, sourcePath, component);
    await waitForDynamicBlocks(inner);
    await waitForAssets(inner);
    await nextAnimationFrame();
  } catch (e) {
    dispose();
    throw e;
  }
  return { wrap, inner, dispose };
}
async function renderSelectionOffscreen(range) {
  const { wrap, inner } = createOffscreenContainer();
  inner.appendChild(range.cloneContents());
  const dispose = () => {
    wrap.remove();
  };
  try {
    await waitForAssets(inner);
    await nextAnimationFrame();
  } catch (e) {
    dispose();
    throw e;
  }
  return { wrap, inner, dispose };
}
async function waitForDynamicBlocks(root) {
  const deadline = Date.now() + DYNAMIC_BLOCK_TIMEOUT_MS;
  while (Date.now() < deadline) {
    if (!hasPendingDynamicBlocks(root)) return;
    await sleep(DYNAMIC_BLOCK_POLL_MS);
  }
}
function hasPendingDynamicBlocks(root) {
  if (root.querySelector("code.language-mermaid")) return true;
  const mathBlocks = Array.from(root.querySelectorAll(".math"));
  return mathBlocks.some((m) => !m.querySelector("mjx-container, svg"));
}
async function waitForAssets(root) {
  try {
    await withTimeout(activeDocument.fonts.ready, FONT_TIMEOUT_MS);
  } catch {
  }
  const imgs = Array.from(root.querySelectorAll("img"));
  await Promise.all(
    imgs.map((img) => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve(null);
      return Promise.race([
        img.decode().catch(() => null),
        sleep(IMAGE_TIMEOUT_MS)
      ]);
    })
  );
}
function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((resolve) => window.setTimeout(() => resolve(null), ms))
  ]);
}
function sleep(ms) {
  return new Promise((resolve) => window.setTimeout(() => resolve(null), ms));
}
function nextAnimationFrame() {
  return new Promise((resolve) => window.requestAnimationFrame(() => resolve()));
}

// src/settings.ts
var PT_MARKER_KEYS = [
  "ptH1Prefix",
  "ptH1Suffix",
  "ptH2Prefix",
  "ptH2Suffix",
  "ptH3Prefix",
  "ptH3Suffix",
  "ptH4Prefix",
  "ptH4Suffix",
  "ptEmphasisPrefix",
  "ptEmphasisSuffix",
  "ptCalloutPrefix",
  "ptCalloutSuffix",
  "ptQuoteBar",
  "ptDivider"
];
var DEFAULT_SETTINGS = {
  diagramScale: 2,
  embedExternalImages: false,
  includeNoteTitle: false,
  plainTextStyle: "chat",
  ptH1Prefix: CHAT_MARKERS.h1[0],
  ptH1Suffix: CHAT_MARKERS.h1[1],
  ptH2Prefix: CHAT_MARKERS.h2[0],
  ptH2Suffix: CHAT_MARKERS.h2[1],
  ptH3Prefix: CHAT_MARKERS.h3[0],
  ptH3Suffix: CHAT_MARKERS.h3[1],
  ptH4Prefix: CHAT_MARKERS.h4[0],
  ptH4Suffix: CHAT_MARKERS.h4[1],
  ptEmphasisPrefix: CHAT_MARKERS.emphasis[0],
  ptEmphasisSuffix: CHAT_MARKERS.emphasis[1],
  ptCalloutPrefix: CHAT_MARKERS.calloutTitle[0],
  ptCalloutSuffix: CHAT_MARKERS.calloutTitle[1],
  ptQuoteBar: CHAT_MARKERS.quoteBar,
  ptDivider: CHAT_MARKERS.divider,
  ptCircledNumbers: CHAT_MARKERS.circledNumbers
};

// src/main.ts
var LARGE_CLIPBOARD_BYTES = 8 * 1024 * 1024;
var CopyForEmailPlugin = class extends import_obsidian3.Plugin {
  settings = { ...DEFAULT_SETTINGS };
  running = false;
  async onload() {
    await this.loadSettings();
    this.addRibbonIcon("mail", "Copy for email and chat (selection or note)", () => {
      void this.copyFromRibbon();
    });
    this.addCommand({
      id: "copy-selection",
      name: "Copy selection",
      // checkCallback (not editorCallback) so the command also works in
      // reading view, where the selection lives in the preview DOM.
      checkCallback: (checking) => {
        const view = this.app.workspace.getActiveViewOfType(import_obsidian3.MarkdownView);
        if (!view) return false;
        if (!checking) void this.copySelection(view.editor, view);
        return true;
      }
    });
    this.addCommand({
      id: "copy-note",
      name: "Copy note",
      checkCallback: (checking) => {
        const file = this.app.workspace.getActiveFile();
        if (!file || file.extension !== "md") return false;
        if (!checking) void this.copyNote(file);
        return true;
      }
    });
    this.registerEvent(
      this.app.workspace.on("editor-menu", (menu, editor, ctx) => {
        if (!editor.getSelection().trim()) return;
        menu.addItem(
          (item) => item.setTitle("Copy for email and chat").setIcon("mail").onClick(() => {
            void this.copySelection(editor, ctx);
          })
        );
      })
    );
    this.addSettingTab(new CopyForEmailSettingTab(this.app, this));
  }
  async copyFromRibbon() {
    const view = this.app.workspace.getActiveViewOfType(import_obsidian3.MarkdownView);
    if (view) {
      if (view.editor.getSelection().trim()) {
        await this.copySelection(view.editor, view);
        return;
      }
      if (await this.copyDomSelection(view)) return;
    }
    const file = this.app.workspace.getActiveFile();
    if (file && file.extension === "md") {
      await this.copyNote(file);
      return;
    }
    new import_obsidian3.Notice("Open a markdown note first.");
  }
  async copySelection(editor, ctx) {
    const markdown = editor.getSelection();
    if (markdown.trim()) {
      await this.runCopy(markdown, ctx.file?.path ?? "");
      return;
    }
    if (await this.copyDomSelection(ctx)) return;
    new import_obsidian3.Notice('Select some text first, or use "Copy note".');
  }
  // Copy an already-rendered selection (reading view) by cloning the live DOM
  // and running it through the same email pipeline.
  async copyDomSelection(ctx) {
    const sel = activeWindow.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return false;
    const range = sel.getRangeAt(0);
    const node = range.commonAncestorContainer;
    const el = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
    if (!el?.closest(".markdown-preview-view")) return false;
    await this.runCopyPipeline(() => renderSelectionOffscreen(range), ctx.file?.path ?? "");
    return true;
  }
  async copyNote(file) {
    let markdown = await this.app.vault.cachedRead(file);
    markdown = stripFrontmatter(markdown);
    if (this.settings.includeNoteTitle) {
      markdown = `# ${file.basename}

${markdown}`;
    }
    if (!markdown.trim()) {
      new import_obsidian3.Notice("Note is empty.");
      return;
    }
    await this.runCopy(markdown, file.path);
  }
  async runCopy(markdown, sourcePath) {
    await this.runCopyPipeline(() => renderMarkdownOffscreen(this.app, markdown, sourcePath), sourcePath);
  }
  async runCopyPipeline(build, sourcePath) {
    if (this.running) {
      new import_obsidian3.Notice("A copy is already in progress.");
      return;
    }
    this.running = true;
    try {
      const rendered = await build();
      try {
        const rasterBg = resolveRasterBackground(rendered.wrap);
        const stats = await emailify(this.app, rendered.inner, sourcePath, this.settings, rasterBg);
        const text = toPlainText(rendered.inner, markersFromSettings(this.settings));
        stripEmailAttributes(rendered.inner);
        const html = buildEmailHtml(rendered.inner);
        const mode = await writeRichClipboard(html, text);
        this.showResult(mode, stats, html.length);
      } finally {
        rendered.dispose();
      }
    } catch (e) {
      console.error("[copy-for-email]", e);
      const msg = e instanceof Error ? e.message : String(e);
      new import_obsidian3.Notice(`Copy failed: ${msg}`, 4e3);
    } finally {
      this.running = false;
    }
  }
  showResult(mode, stats, htmlBytes) {
    if (mode === "plain") {
      new import_obsidian3.Notice("Rich copy unavailable here \u2014 copied clean plain text instead.", 3500);
      return;
    }
    const parts = [];
    if (stats.diagrams > 0) parts.push(`${stats.diagrams} diagram${stats.diagrams > 1 ? "s" : ""}`);
    if (stats.embeddedImages > 0) {
      parts.push(`${stats.embeddedImages} image${stats.embeddedImages > 1 ? "s" : ""} embedded`);
    }
    if (stats.skipped.length > 0) parts.push(`${stats.skipped.length} skipped`);
    const detail = parts.length > 0 ? ` (${parts.join(", ")})` : "";
    new import_obsidian3.Notice(`Copied for email and chat${detail}`, 3e3);
    if (htmlBytes > LARGE_CLIPBOARD_BYTES) {
      new import_obsidian3.Notice(
        `Clipboard is large (${(htmlBytes / 1024 / 1024).toFixed(1)} MB) \u2014 some apps may paste slowly.`,
        4e3
      );
    }
  }
  async loadSettings() {
    this.settings = { ...DEFAULT_SETTINGS, ...await this.loadData() };
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
};
function stripFrontmatter(markdown) {
  return markdown.replace(/^---\r?\n[\s\S]*?\r?\n---(\r?\n|$)/, "");
}
function markersFromSettings(s) {
  if (s.plainTextStyle === "minimal") return MINIMAL_MARKERS;
  return {
    h1: [s.ptH1Prefix, s.ptH1Suffix],
    h2: [s.ptH2Prefix, s.ptH2Suffix],
    h3: [s.ptH3Prefix, s.ptH3Suffix],
    h4: [s.ptH4Prefix, s.ptH4Suffix],
    emphasis: [s.ptEmphasisPrefix, s.ptEmphasisSuffix],
    calloutTitle: [s.ptCalloutPrefix, s.ptCalloutSuffix],
    quoteBar: s.ptQuoteBar,
    calloutBodyBar: s.ptQuoteBar,
    divider: s.ptDivider,
    circledNumbers: s.ptCircledNumbers,
    indent: CHAT_MARKERS.indent
  };
}
function resolveRasterBackground(wrap) {
  const bg = getComputedStyle(wrap).backgroundColor;
  if (!bg || bg === "transparent" || bg === "rgba(0, 0, 0, 0)") return "#ffffff";
  return bg;
}
var CopyForEmailSettingTab = class extends import_obsidian3.PluginSettingTab {
  plugin;
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    new import_obsidian3.Setting(containerEl).setName("Diagram image scale").setDesc("Resolution multiplier when Mermaid diagrams, charts and math are converted to images.").addDropdown(
      (dd) => dd.addOptions({ "1": "1\xD7", "1.5": "1.5\xD7", "2": "2\xD7 (recommended)", "3": "3\xD7" }).setValue(String(this.plugin.settings.diagramScale)).onChange(async (value) => {
        this.plugin.settings.diagramScale = parseFloat(value) || 2;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian3.Setting(containerEl).setName("Embed external images").setDesc(
      "Download http(s) images and embed them into the copied content. Off keeps the original links, which most mail clients load fine."
    ).addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.embedExternalImages).onChange(async (value) => {
        this.plugin.settings.embedExternalImages = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian3.Setting(containerEl).setName("Include note title").setDesc("Prepend the note title as a heading when copying a whole note.").addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.includeNoteTitle).onChange(async (value) => {
        this.plugin.settings.includeNoteTitle = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian3.Setting(containerEl).setName("Plain text").setHeading();
    new import_obsidian3.Setting(containerEl).setName("Style").setDesc(
      'Chat apps (WeChat, Slack, iMessage) paste the plain-text flavor. "Chat glyphs" redraws headings, emphasis and quotes with visible markers; "Minimal" keeps bare lines.'
    ).addDropdown(
      (dd) => dd.addOptions({ chat: "Chat glyphs", minimal: "Minimal" }).setValue(this.plugin.settings.plainTextStyle).onChange(async (value) => {
        this.plugin.settings.plainTextStyle = value === "minimal" ? "minimal" : "chat";
        await this.plugin.saveSettings();
        this.display();
      })
    );
    if (this.plugin.settings.plainTextStyle === "chat") {
      this.addMarkerPair("Heading 1", "ptH1Prefix", "ptH1Suffix");
      this.addMarkerPair("Heading 2", "ptH2Prefix", "ptH2Suffix");
      this.addMarkerPair("Heading 3", "ptH3Prefix", "ptH3Suffix");
      this.addMarkerPair("Headings 4\u20136", "ptH4Prefix", "ptH4Suffix");
      this.addMarkerPair("Bold & highlight", "ptEmphasisPrefix", "ptEmphasisSuffix", "Leave both empty to keep emphasis unmarked.");
      this.addMarkerPair("Callout title", "ptCalloutPrefix", "ptCalloutSuffix");
      new import_obsidian3.Setting(containerEl).setName("Quote bar").setDesc("Per-line prefix for quotes and callout bodies. Spacing counts.").addText(
        (t) => t.setValue(this.plugin.settings.ptQuoteBar).onChange(async (value) => {
          this.plugin.settings.ptQuoteBar = value;
          await this.plugin.saveSettings();
        })
      );
      new import_obsidian3.Setting(containerEl).setName("Divider").setDesc("Replaces horizontal rules.").addText(
        (t) => t.setValue(this.plugin.settings.ptDivider).onChange(async (value) => {
          this.plugin.settings.ptDivider = value;
          await this.plugin.saveSettings();
        })
      );
      new import_obsidian3.Setting(containerEl).setName("Circled numbers").setDesc('Render ordered lists as \u2460 \u2461 \u2462, falling back to "21." past twenty.').addToggle(
        (toggle) => toggle.setValue(this.plugin.settings.ptCircledNumbers).onChange(async (value) => {
          this.plugin.settings.ptCircledNumbers = value;
          await this.plugin.saveSettings();
        })
      );
      new import_obsidian3.Setting(containerEl).setName("Restore default markers").setDesc("Reset every marker above to the built-in chat glyphs.").addButton(
        (btn) => btn.setButtonText("Restore").onClick(async () => {
          for (const key of PT_MARKER_KEYS) {
            this.plugin.settings[key] = DEFAULT_SETTINGS[key];
          }
          this.plugin.settings.ptCircledNumbers = DEFAULT_SETTINGS.ptCircledNumbers;
          await this.plugin.saveSettings();
          this.display();
        })
      );
    }
  }
  // A prefix/suffix pair rendered as two side-by-side text boxes.
  addMarkerPair(name, prefixKey, suffixKey, desc = "") {
    const setting = new import_obsidian3.Setting(this.containerEl).setName(name).addText(
      (t) => t.setPlaceholder("prefix").setValue(this.plugin.settings[prefixKey]).onChange(async (value) => {
        this.plugin.settings[prefixKey] = value;
        await this.plugin.saveSettings();
      })
    ).addText(
      (t) => t.setPlaceholder("suffix").setValue(this.plugin.settings[suffixKey]).onChange(async (value) => {
        this.plugin.settings[suffixKey] = value;
        await this.plugin.saveSettings();
      })
    );
    if (desc) setting.setDesc(desc);
  }
};

/* nosourcemap */