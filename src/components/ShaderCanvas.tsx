import { useEffect, useRef } from "react"

const CHAR_W = 8
const CHAR_H = 14
const ATLAS_COLS = 16
const ATLAS_ROWS = 6   // 96 printable chars (32–127) / 16

const VERT = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

const FRAG = `
precision highp float;
uniform vec2  u_resolution;
uniform float u_time;
uniform sampler2D u_font;

float hash1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float hash2(vec2 p)  { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float sampleChar(float code, vec2 uv) {
    float c = mod(code, ${ATLAS_COLS}.0);
    float r = floor(code / ${ATLAS_COLS}.0);
    vec2 au = (vec2(c, r) + clamp(uv, 0.05, 0.95)) / vec2(${ATLAS_COLS}.0, ${ATLAS_ROWS}.0);
    return texture2D(u_font, au).r;
}

void main() {
    vec2 fc = gl_FragCoord.xy;

    // Character grid
    vec2 cell = floor(fc / vec2(${CHAR_W}.0, ${CHAR_H}.0));
    vec2 cuv  = fract(fc / vec2(${CHAR_W}.0, ${CHAR_H}.0));
    cuv.y = 1.0 - cuv.y;   // flip Y to match Canvas2D origin

    float numRows = floor(u_resolution.y / ${CHAR_H}.0);
    // screenY: 0 = top of screen, increases downward
    float screenY = numRows - 1.0 - cell.y;

    // Two independent streams per column for density
    float bright = 0.0;
    for (int s = 0; s < 2; s++) {
        float seed     = cell.x * 7.3 + float(s) * 37.1;
        float speed    = 0.25 + hash1(seed) * 0.4;
        float streamLen = 8.0 + hash1(seed + 0.5) * 14.0;
        float offset   = hash1(seed + 0.7) * (numRows + streamLen);
        // head increases over time → stream falls downward
        float head = mod(u_time * speed * numRows * 0.1 + offset, numRows + streamLen) - streamLen;
        float aboveHead = head - screenY;   // > 0 for trail chars above head
        if (aboveHead >= 0.0 && aboveHead < streamLen) {
            bright = max(bright, exp(-aboveHead * 0.22));
        }
    }

    // Occasionally-changing random character per cell
    float speed2 = 0.3 + hash1(cell.x * 3.1) * 0.5;
    float tick   = floor(u_time * 3.5 * speed2);
    float code   = floor(hash2(vec2(cell.x * 3.7 + tick * 0.3, cell.y + tick * 0.1)) * 60.0) + 1.0;
    float px     = sampleChar(code, cuv);

    // Sage-green phosphor palette
    vec3 bg       = vec3(0.04,  0.055, 0.042);
    vec3 dim      = vec3(0.10,  0.22,  0.13);
    vec3 mid      = vec3(0.28,  0.52,  0.33);
    vec3 headCol  = vec3(0.72,  0.95,  0.78);

    vec3 streamColor = mix(dim, headCol, clamp(bright * 1.3 - 0.3, 0.0, 1.0));

    // Additive blend so background shows through empty cells
    vec3 final = bg + streamColor * px * bright * 0.92;

    // Subtle CRT scanline
    final *= 0.92 + 0.08 * sin(fc.y * 3.14159265);

    gl_FragColor = vec4(clamp(final, 0.0, 1.0), 1.0);
}
`

function buildFontAtlas(gl: WebGLRenderingContext): WebGLTexture {
  const W = ATLAS_COLS * CHAR_W   // 128 px wide
  const H = ATLAS_ROWS * CHAR_H   // 84  px tall
  const cvs = document.createElement("canvas")
  cvs.width = W
  cvs.height = H
  const ctx = cvs.getContext("2d")!
  ctx.fillStyle = "#000"
  ctx.fillRect(0, 0, W, H)
  ctx.fillStyle = "#fff"
  ctx.font = `${CHAR_H - 2}px "Courier New", monospace`
  ctx.textBaseline = "top"
  for (let i = 0; i < 96; i++) {
    const col = i % ATLAS_COLS
    const row = Math.floor(i / ATLAS_COLS)
    ctx.fillText(String.fromCharCode(i + 32), col * CHAR_W + 1, row * CHAR_H + 1)
  }
  const tex = gl.createTexture()!
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cvs)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  return tex
}

export function ShaderCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false })
    if (!gl) return

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
        console.error("Shader error:", gl.getShaderInfoLog(s))
      return s
    }

    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, "a_position")
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const uRes  = gl.getUniformLocation(prog, "u_resolution")
    const uTime = gl.getUniformLocation(prog, "u_time")
    const uFont = gl.getUniformLocation(prog, "u_font")

    const fontTex = buildFontAtlas(gl)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, fontTex)
    gl.uniform1i(uFont, 0)

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const t0 = performance.now()
    const frame = () => {
      const t = (performance.now() - t0) / 1000
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, t)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      rafRef.current = requestAnimationFrame(frame)
    }
    frame()

    return () => {
      cancelAnimationFrame(rafRef.current)
      ro.disconnect()
      gl.deleteTexture(fontTex)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  )
}
