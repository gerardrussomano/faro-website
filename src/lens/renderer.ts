import {
  BufferGeometry, Float32BufferAttribute, GLSL3, HalfFloatType, InstancedBufferAttribute, InstancedBufferGeometry,
  LinearFilter, Matrix4, Mesh, NoBlending, OrthographicCamera, PerspectiveCamera, RawShaderMaterial, Scene, Vector2, Vector3, Vector4,
  WebGLRenderer, WebGLRenderTarget, type Texture,
} from 'three';
import { latheGeometry, panelGeometry, ribGeometry } from './geometry';
import { HOURS, type Hour } from './palette';
import { HALF, PANELS, type P2 } from './profile';
import * as S from './shaders';

export interface Shot {
  angle: number; // turn of the lens, radians
  eye: [number, number, number];
  look: [number, number, number];
  fov: number; // vertical angle of the reference frame, degrees
  shift: [number, number]; // move the picture in the frame, in fractions of its size
  frame: number; // aspect ratio the shot was composed for
  anchor: [number, number]; // what to keep when the window has another shape, like object-position
  hour: Hour;
  sun: number; // azimuth of the glow
  lamp?: number; // multiplies the lamp
  column?: boolean; // show what the lens stands on
  dusk?: [number, number, number]; // darkness rising from below: starts at, full at (height from the bottom), strength
  blur?: number; // how far the windows and the sky are out of focus
  bars?: number; // 0 leaves the window bars out of the picture; the glass still bends them
  words?: [number, number, number]; // a band where text crosses the glass: bottom, top (height from the bottom), strength
}

const u = <T,>(value: T) => ({ value });
const attrs = 'in vec3 position; in vec3 normal;\n';

export class LensRenderer {
  readonly gl: WebGLRenderer;
  readonly rendererName: string;
  private scene = new Scene();
  private cam = new PerspectiveCamera(30, 1, 0.05, 40);
  private quadScene = new Scene();
  private quadCam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private quad: Mesh;
  private target!: WebGLRenderTarget;
  private chain: WebGLRenderTarget[] = [];
  private shared: Record<string, { value: unknown }>;
  private glass: RawShaderMaterial;
  private column: Mesh;
  private down: RawShaderMaterial; private up: RawShaderMaterial; private grade: RawShaderMaterial;
  private w = 1; private h = 1;

  constructor(canvas: HTMLCanvasElement, private opts: { samples?: number; msaa?: number; detail?: number; keep?: boolean } = {}) {
    this.gl = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false, depth: false, preserveDrawingBuffer: !!opts.keep });
    this.gl.autoClear = false;
    const ctx = this.gl.getContext();
    const dbg = ctx.getExtension('WEBGL_debug_renderer_info');
    this.rendererName = String(ctx.getParameter(dbg ? dbg.UNMASKED_RENDERER_WEBGL : ctx.RENDERER));
    const v4 = (a: number[]) => Array.from({ length: a.length / 4 }, (_, i) => new Vector4(...a.slice(i * 4, i * 4 + 4)));
    this.shared = {
      uRingA: u(v4(S.ringA)), uRingB: u(v4(S.ringB)), uAngle: u(0), uCam: u(new Vector3()), uViewProj: u(new Matrix4()), uInvViewProj: u(new Matrix4()),
      uLamp: u(1), uLampColor: u(new Vector3()), uZenith: u(new Vector3()), uMid: u(new Vector3()), uHorizon: u(new Vector3()), uGlow: u(new Vector3()),
      uSea: u(new Vector3()), uRoom: u(new Vector3()), uBar: u(new Vector3()), uSun: u(0), uGlowPower: u(1), uGlowWidth: u(1), uDisc: u(0), uSunHeight: u(0),
      uAbsorb: u(new Vector3(1.1, 0.35, 0.6)), uDisperse: u(0.026), uMetal: u(new Vector3(0.52, 0.42, 0.29)), uBackBlur: u(0.09), uBackBars: u(1),
    };
    const mat = (vertexShader: string, fragmentShader: string, extra = {}) =>
      new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: 'precision highp float;\n' + vertexShader, fragmentShader, uniforms: this.shared as never, blending: NoBlending, ...extra });
    this.glass = mat(attrs + S.glassVertex, S.glassFragment, { defines: { SAMPLES: opts.samples ?? 6 } });
    const metal = mat(attrs + S.glassVertex, S.metalFragment);
    const back = mat('in vec3 position;\n' + S.backVertex, S.backFragment, { depthWrite: false, depthTest: false });
    const add = (g: BufferGeometry, m: RawShaderMaterial, turns: number[], order: number) => {
      const i = new InstancedBufferGeometry();
      i.index = g.index;
      for (const k of Object.keys(g.attributes)) i.setAttribute(k, g.getAttribute(k));
      i.setAttribute('turn', new InstancedBufferAttribute(new Float32Array(turns), 1));
      i.instanceCount = turns.length;
      const mesh = new Mesh(i, m); mesh.frustumCulled = false; mesh.renderOrder = order; this.scene.add(mesh); return mesh;
    };
    const tri = new BufferGeometry().setAttribute('position', new Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    const bg = new Mesh(tri, back); bg.frustumCulled = false; bg.renderOrder = -1; this.scene.add(bg);
    const eighth = Array.from({ length: PANELS }, (_, i) => i * 2 * HALF);
    add(ribGeometry(), metal, eighth.map((a) => a + HALF), 0);
    const crown: P2[] = [[0.3, 1.36], [0.47, 1.36], [0.5, 1.375], [0.5, 1.41], [0.485, 1.425], [0.4, 1.43], [0.39, 1.47], [0.2, 1.52], [0, 1.53]];
    const base: P2[] = [[0, -1.62], [1.0, -1.62], [1.02, -1.6], [1.02, -1.5], [1.0, -1.48], [0.56, -1.46], [0.53, -1.43], [0.53, -1.375], [0.5, -1.36], [0.3, -1.36]];
    add(latheGeometry(crown), metal, [0], 0);
    add(latheGeometry(base), metal, [0], 0);
    // The column under the lens. By day you see it go down to the floor; at night it would only be a dark shape.
    const column: P2[] = [[0, -7], [0.6, -7], [0.64, -2.02], [0.66, -1.98], [0.74, -1.95], [0.76, -1.92], [0.76, -1.87], [0.72, -1.84], [0.71, -1.8], [0.76, -1.73], [0.88, -1.67], [0.92, -1.64], [0.92, -1.62], [0, -1.62]];
    this.column = add(latheGeometry(column), metal, [0], 0);
    add(panelGeometry(opts.detail ?? 1), this.glass, eighth, 1);

    const q = (frag: string, uniforms: Record<string, { value: unknown }>) =>
      new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: 'precision highp float; in vec3 position;\n' + S.quadVertex, fragmentShader: frag, uniforms: uniforms as never, depthTest: false, depthWrite: false, blending: NoBlending });
    this.down = q(S.downFragment, { tSrc: u(null), uTexel: u(new Vector2()), uKnee: u(0) });
    this.up = q(S.upFragment, { tSrc: u(null), uTexel: u(new Vector2()), uGain: u(1) });
    this.up.blending = 2 as never; // additive
    this.up.transparent = true;
    this.grade = q(S.gradeFragment, { tScene: u(null), tBloom: u(null), uExposure: u(1), uBloom: u(0.5), uDusk: u(new Vector3()), uWords: u(new Vector3()), uDuskColor: u(new Vector3()), uTap: u(new Vector2()), uSoft: u(0) });
    this.quad = new Mesh(tri, this.down); this.quad.frustumCulled = false; this.quadScene.add(this.quad);
  }

  setSamples(n: number) { if (this.glass.defines!.SAMPLES !== n) { this.glass.defines!.SAMPLES = n; this.glass.needsUpdate = true; } }

  /** Compile without blocking where the browser can, so the first frame does not stall the page. */
  async warm() { await this.gl.compileAsync(this.scene, this.cam); }

  /** `ratio`: points drawn per CSS pixel. `shown`: points handed to the browser. The last pass shrinks one to the other, more carefully than a browser does. */
  resize(w: number, h: number, ratio: number, shown = ratio) {
    this.w = w; this.h = h;
    const W = Math.max(2, Math.round(w * ratio)), H = Math.max(2, Math.round(h * ratio));
    this.gl.setPixelRatio(1); this.gl.setSize(Math.max(2, Math.round(w * shown)), Math.max(2, Math.round(h * shown)), false);
    const soft = ratio <= shown, over = ratio > shown ? (0.32 * ratio) / shown : soft ? (shown > 1.3 ? 1.7 : 1) : 0;
    this.grade.uniforms.uSoft.value = soft ? 1 : 0; this.grade.uniforms.uTap.value.set(over / W, over / H);
    this.target?.depthTexture?.dispose(); this.target?.dispose(); this.chain.forEach((t) => t.dispose());
    this.target = new WebGLRenderTarget(W, H, { type: HalfFloatType, samples: this.opts.msaa ?? 4, minFilter: LinearFilter, magFilter: LinearFilter });
    this.chain = [];
    let a = W, b = H;
    for (let i = 0; i < 6 && Math.min(a, b) > 12; i++) {
      a = Math.max(2, a >> 1); b = Math.max(2, b >> 1);
      this.chain.push(new WebGLRenderTarget(a, b, { type: HalfFloatType, depthBuffer: false, minFilter: LinearFilter, magFilter: LinearFilter }));
    }
  }

  private pass(m: RawShaderMaterial, to: WebGLRenderTarget | null) {
    this.quad.material = m; this.gl.setRenderTarget(to); this.gl.render(this.quadScene, this.quadCam);
  }

  render(shot: Shot) {
    const s = this.shared, c = this.cam, H = shot.hour;
    c.position.set(...shot.eye); c.lookAt(...shot.look);
    c.updateMatrixWorld();
    // Crop the reference frame exactly as CSS "object-fit: cover" would, so a still and the live picture match.
    const near = 0.05, th = Math.tan((shot.fov * Math.PI) / 360) * near, tw = th * shot.frame, a = this.w / this.h;
    const kx = a >= shot.frame ? 1 : a / shot.frame, ky = a >= shot.frame ? shot.frame / a : 1;
    const x0 = (1 - kx) * shot.anchor[0] - shot.shift[0], y0 = (1 - ky) * shot.anchor[1] + shot.shift[1];
    c.projectionMatrix.makePerspective((x0 * 2 - 1) * tw, ((x0 + kx) * 2 - 1) * tw, (1 - y0 * 2) * th, (1 - (y0 + ky) * 2) * th, near, 40);
    c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    const vp = s.uViewProj.value as Matrix4;
    vp.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
    (s.uInvViewProj.value as Matrix4).copy(vp).invert();
    (s.uCam.value as Vector3).copy(c.position);
    this.column.visible = !!shot.column; s.uAngle.value = shot.angle; s.uSun.value = shot.sun; s.uLamp.value = H.lamp * (shot.lamp ?? 1); s.uBackBlur.value = shot.blur ?? 0.09; s.uBackBars.value = shot.bars ?? 1;
    for (const [k, v] of [['uLampColor', H.lampColor], ['uZenith', H.zenith], ['uMid', H.mid], ['uHorizon', H.horizon], ['uGlow', H.glow], ['uSea', H.sea], ['uRoom', H.room], ['uBar', H.bar]] as const)
      (s[k].value as Vector3).set(...v);
    s.uGlowPower.value = H.glowPower; s.uGlowWidth.value = H.glowWidth; s.uDisc.value = H.disc; s.uSunHeight.value = H.sunHeight;

    this.gl.setRenderTarget(this.target); this.gl.clear(true, true, false); this.gl.render(this.scene, c);
    let src: Texture = this.target.texture, w = this.target.width, h = this.target.height;
    this.chain.forEach((t, i) => {
      this.down.uniforms.tSrc.value = src; this.down.uniforms.uTexel.value.set(1 / w, 1 / h); this.down.uniforms.uKnee.value = i === 0 ? 0.9 : 0;
      this.pass(this.down, t); src = t.texture; w = t.width; h = t.height;
    });
    for (let i = this.chain.length - 1; i > 0; i--) {
      const t = this.chain[i];
      this.up.uniforms.tSrc.value = t.texture; this.up.uniforms.uTexel.value.set(1 / t.width, 1 / t.height); this.up.uniforms.uGain.value = 0.8;
      this.pass(this.up, this.chain[i - 1]);
    }
    const g = this.grade.uniforms;
    g.tScene.value = this.target.texture; g.tBloom.value = this.chain[0].texture; g.uExposure.value = H.exposure; g.uBloom.value = H.bloom * 0.25;
    (g.uDusk.value as Vector3).set(...(shot.dusk ?? [1, 0, 0]));
    (g.uWords.value as Vector3).set(...(shot.words ?? [0, 0, 0]));
    (g.uDuskColor.value as Vector3).set(...H.sea).multiplyScalar(1.1);
    this.pass(this.grade, null);
  }

  dispose() { this.gl.dispose(); this.target?.dispose(); this.chain.forEach((t) => t.dispose()); }
}
export { HOURS };
