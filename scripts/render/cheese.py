"""
The six cheeses of the example shop, made from nothing: a formula for each shape, coloured by how deep
under the rind each point lies, and photographed in Blender's Cycles on a transparent ground.

  python scripts/render/cheese.py <name> <out.png> [--size=900] [--samples=160] [--grid=0.008] [--flash]

Needs: pip install bpy numpy scipy scikit-image. --flash is the old website's photo: same cheese, bad light.
"""
import math, sys
import bpy, numpy as np
from scipy.ndimage import gaussian_filter, zoom
from skimage.measure import marching_cubes

args = [a for a in sys.argv[1:] if not a.startswith('--')]
flags = dict((a[2:].split('=') + ['1'])[:2] for a in sys.argv[1:] if a.startswith('--'))
name, out = args[0], args[1]
SIZE, SAMPLES, G, FLASH = int(flags.get('size', 900)), int(flags.get('samples', 160)), float(flags.get('grid', .008)), 'flash' in flags
rng = np.random.default_rng(sum(map(ord, name)))

hexc = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]) ** 2.2
step = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
mix = lambda a, b, t: a + (b - a) * t

# name: wheel radius, half height, rounding, wedge half angle, turn, and what it looks like
C = {
    'gouda':    dict(R=1.55, h=.52, rd=.36, half=25, turn=74, rind='#cf9310', rind2='#b07408', paste='#e09a1e', deep='#b86e08', t=.035, edge=.10, sss=.35, rough=.42),
    'cheddar':  dict(R=1.12, h=.70, rd=.06, half=30, turn=66, rind='#a8946c', rind2='#857656', paste='#edc455', deep='#d9a22c', t=.05, edge=.08, sss=.35, rough=.55),
    'mountain': dict(R=1.70, h=.40, rd=.13, half=22, turn=80, rind='#94683a', rind2='#724a26', paste='#efd27c', deep='#dcae48', t=.045, edge=.10, sss=.45, rough=.38),
    'blue':     dict(R=1.08, h=.52, rd=.07, half=36, turn=68, rind='#b3a78f', rind2='#948a77', paste='#f0e8d2', deep='#e2d3ad', t=.035, edge=.10, sss=.22, rough=.45),
    'washed':   dict(R=1.05, h=.27, rd=.16, half=0, turn=-62, rind='#dd9230', rind2='#c9741a', paste='#f3dfa6', deep='#ecc979', t=.03, edge=.05, sss=.6, rough=.3),
    'goat':     dict(R=.80, h=.50, rd=.07, half=0, turn=-58, rind='#5c6062', rind2='#43474a', paste='#f7f4ea', deep='#efe9d8', t=.022, edge=.045, sss=.5, rough=.7),
}[name]
R, h, rd = C['R'], C['h'], C['rd']

# ---- the shape, as a distance to its surface on a grid
pad = .12
ax = np.arange(-R - pad, R + pad, G, dtype=np.float32); az = np.arange(-h - pad, h + pad, G, dtype=np.float32)
half = math.radians(C['half'])
if half:  # only the wedge's own box
    ax_x = np.arange(-pad, R + pad, G, dtype=np.float32); w = R * math.sin(half) + pad; ax_y = np.arange(-w, w, G, dtype=np.float32)
else: ax_x = ax_y = ax
X, Y, Z = np.meshgrid(ax_x, ax_y, az, indexing='ij')
def noise(size, seed=0):
    """Smooth noise with features of about this size, mean 0, spread 1."""
    k = max(1, int(size / G / 3)); s = [n // k + 8 for n in X.shape]
    v = gaussian_filter(np.random.default_rng(seed + int(rng.integers(1e6))).standard_normal(s).astype(np.float32), 1.3)
    v = zoom(v, k, order=1)[:X.shape[0], :X.shape[1], :X.shape[2]] if k > 1 else v[:X.shape[0], :X.shape[1], :X.shape[2]]
    if k > 1: v = gaussian_filter(v, k * .5)
    return (v - v.mean()) / v.std()
r = np.sqrt(X * X + Y * Y)
big, mid, fine = noise(.5), noise(.12), noise(.035)

if name == 'goat':  # a small pyramid with its top cut off, as they are made
    lean = .2 * (Z + h)
    qx, qy = np.abs(X) - (R * .78 - lean - rd), np.abs(Y) - (R * .78 - lean - rd); qz = np.abs(Z) - (h - rd)
    wheel = np.sqrt(np.maximum(qx, 0) ** 2 + np.maximum(qy, 0) ** 2 + np.maximum(qz, 0) ** 2) + np.minimum(np.maximum(np.maximum(qx, qy), qz), 0) - rd
else:
    bulge = {'gouda': .0, 'washed': .03}.get(name, 0) * (1 - (Z / h) ** 2)
    qx, qz = r - (R - rd) - bulge, np.abs(Z) - (h - rd)
    wheel = np.sqrt(np.maximum(qx, 0) ** 2 + np.maximum(qz, 0) ** 2) + np.minimum(np.maximum(qx, qz), 0) - rd
wheel = wheel + {'cheddar': .012, 'washed': .012, 'blue': .012, 'goat': .005}.get(name, .005) * big + {'cheddar': .006, 'washed': .007, 'blue': .008, 'goat': .006, 'mountain': .004}.get(name, .0015) * mid
if half:
    s, c = math.sin(half), math.cos(half)
    cut = np.maximum(np.abs(Y) * c - X * s, -1)
else:  # a piece taken out, towards the camera
    a, b = (math.radians(-62), math.radians(4)) if name == 'washed' else (math.radians(-80), math.radians(-4))
    n1, n2 = (-math.sin(a), math.cos(a)), (math.sin(b), -math.cos(b))
    inside = np.minimum(X * n1[0] + Y * n1[1], X * n2[0] + Y * n2[1])  # above 0 within the missing piece
    ooze = (.05 * np.exp(-((Z + .03) / .16) ** 2) if name == 'washed' else 0)
    cut = inside - ooze
rough = {'gouda': (.004, .0015), 'cheddar': (.008, .003), 'mountain': (.002, .0008), 'blue': (.005, .0025), 'washed': (.004, .001), 'goat': (.005, .002)}[name]
cut = cut + rough[0] * mid + rough[1] * fine
if name == 'cheddar': cut = cut + .02 * step(.9, 2.2, noise(.22))  # flakes that broke away
if name == 'gouda': cut = cut + .012 * step(1.3, 2.4, noise(.10))
k = .012; body = np.log(np.exp(np.clip(wheel / k, -60, 60)) + np.exp(np.clip(cut / k, -60, 60))) * k
holes = np.full_like(body, 9)
def hole(p, rad, squash=1.0):
    global holes
    holes = np.minimum(holes, np.sqrt((X - p[0]) ** 2 + (Y - p[1]) ** 2 + ((Z - p[2]) / squash) ** 2) - rad)
if name == 'mountain':
    done = []
    while len(done) < 15:  # eyes, never touching each other or the rind
        x = rng.uniform(.45, R - .28); side = rng.choice([-1, 1], p=[.75, .25]); p = np.array([x * math.cos(half), side * x * math.sin(half) * rng.uniform(.9, 1.02), rng.uniform(-h + .15, h - .15)]); q = rng.choice([.03, .05, .075, .1], p=[.35, .3, .2, .15])
        if all(np.linalg.norm(p - o) > q + oq + .05 for o, oq in done) and h - abs(p[2]) > q + .06: done.append((p, q)); hole(p, q, rng.uniform(.75, .95))
if name == 'gouda':
    for _ in range(26): x = rng.uniform(.2, R - .2); side = rng.choice([-1, 1]); hole((x * math.cos(half), side * x * math.sin(half), rng.uniform(-h + .12, h - .12)), rng.uniform(.006, .018), .6)
vein = None
if name == 'blue':
    n1, n2 = noise(.17), noise(.13); m = noise(.45)
    vein = np.exp(-(n1 / .34) ** 2) * step(-.7, .5, n2 + .6 * m) + np.exp(-((n2 + .3) / .30) ** 2) * step(-.4, .7, n1 - .5 * m)
    vein = np.clip(vein * step(.02, .12, -wheel), 0, 1); body = body + .02 * step(.55, .95, vein) * step(-.4, .8, fine)
k = .01; body = -np.log(np.exp(np.clip(-body / k, -60, 60)) + np.exp(np.clip(holes / k, -60, 60)) * 0 + 0) * k if False else np.maximum(body, -holes)

v, f, _, _ = marching_cubes(body, 0, spacing=(G, G, G)); v += [ax_x[0], ax_y[0], az[0]]
idx = tuple(np.clip(np.round((v - [ax_x[0], ax_y[0], az[0]]) / G).astype(int), 0, np.array(X.shape) - 1).T)
at = lambda a: a[idx]
# ---- the colour of every point
depth = -at(wheel); paste = mix(hexc(C['paste']), hexc(C['deep']), step(C['edge'] + .12, .02, depth)[:, None] * .8)
paste = paste * (1 + .05 * at(big) + .025 * at(mid))[:, None]
if name == 'gouda':
    spots = step(1.5, 2.1, at(noise(.02))); paste = mix(paste, hexc('#f3d9a0'), spots[:, None] * .7)
if vein is not None: paste = mix(paste, hexc('#4f7f8c'), step(.2, .7, at(vein))[:, None] * .9); paste = mix(paste, hexc('#1d3b46'), step(.6, .95, at(vein))[:, None] * .9)
m = step(-1.2, 1.2, at(mid) + .6 * at(big)); rind = mix(hexc(C['rind']), hexc(C['rind2']), m[:, None])
if name == 'cheddar':  # the weave of the cloth it was bound in
    th = np.arctan2(v[:, 1], v[:, 0]) * R; weave = .5 + .25 * np.sin(th * 2 * math.pi / .03) + .25 * np.sin(v[:, 2] * 2 * math.pi / .03); rind = rind * (.82 + .3 * weave)[:, None]; rind = mix(rind, hexc('#d9d2bd'), step(.4, 2.4, at(noise(.07)))[:, None] * .4)
if name in ('blue', 'goat'): rind = mix(rind, hexc('#e6e2d8' if name == 'blue' else '#c9cbc8'), step(.3, 2.2, at(noise(.05)))[:, None] * .45)
if name == 'washed': rind = mix(rind, hexc('#f0c27a'), step(.2, 2.4, at(noise(.06)))[:, None] * .45)
is_rind = step(C['t'] + .012, C['t'] - .004, depth + .004 * at(mid))
col = np.clip(mix(paste, rind, is_rind[:, None]), 0, 1)

# ---- into Blender
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
me = bpy.data.meshes.new(name); me.vertices.add(len(v)); me.vertices.foreach_set('co', v.astype(np.float32).ravel())
me.loops.add(len(f) * 3); me.loops.foreach_set('vertex_index', f[:, ::-1].astype(np.int32).ravel()); me.polygons.add(len(f)); me.polygons.foreach_set('loop_start', np.arange(0, len(f) * 3, 3, dtype=np.int32))
me.update(); me.validate(); me.polygons.foreach_set('use_smooth', np.ones(len(f), bool))
a = me.attributes.new('col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.c_[col, np.ones(len(col))].astype(np.float32).ravel())
a = me.attributes.new('rind', 'FLOAT', 'POINT'); a.data.foreach_set('value', is_rind.astype(np.float32))
ob = bpy.data.objects.new(name, me); sc.collection.objects.link(ob); ob.location.z = -v[:, 2].min(); ob.rotation_euler.z = math.radians(C['turn'] - 90 if half else C['turn'])
if half:  # stand it so that its middle is at the origin
    g = ob.rotation_euler.z; cx = R * .56; ob.location.x = -cx * math.cos(g); ob.location.y = -cx * math.sin(g)

mt = bpy.data.materials.new('m'); mt.use_nodes = True; N, L = mt.node_tree.nodes, mt.node_tree.links; p = N['Principled BSDF']
def node(t, **kw):
    n = N.new(t)
    for q, val in kw.items(): n.inputs[q].default_value = val
    return n
ca = N.new('ShaderNodeAttribute'); ca.attribute_name = 'col'; ra = N.new('ShaderNodeAttribute'); ra.attribute_name = 'rind'
gr = N.new('ShaderNodeTexNoise'); gr.inputs['Scale'].default_value = 26; gr.inputs['Detail'].default_value = 9; gr.inputs['Roughness'].default_value = .72  # finer than the grid can hold
gm = N.new('ShaderNodeMapRange'); gm.inputs['From Min'].default_value = .3; gm.inputs['From Max'].default_value = .7; L.new(gr.outputs['Fac'], gm.inputs['Value'])
lo = N.new('ShaderNodeMix'); lo.inputs[2].default_value = .985; lo.inputs[3].default_value = {'gouda': .88, 'washed': .8}.get(name, .58); L.new(ra.outputs['Fac'], lo.inputs[0]); L.new(lo.outputs[0], gm.inputs['To Min'])
hi = N.new('ShaderNodeMix'); hi.inputs[2].default_value = 1.015; hi.inputs[3].default_value = {'gouda': 1.08, 'washed': 1.2}.get(name, 1.42); L.new(ra.outputs['Fac'], hi.inputs[0]); L.new(hi.outputs[0], gm.inputs['To Max'])
vm = N.new('ShaderNodeVectorMath'); vm.operation = 'SCALE'; L.new(ca.outputs['Color'], vm.inputs[0]); L.new(gm.outputs['Result'], vm.inputs['Scale']); L.new(vm.outputs[0], p.inputs['Base Color'])
p.inputs['Subsurface Weight'].default_value = C['sss']; p.inputs['Subsurface Radius'].default_value = (1, .55, .25); p.inputs['Subsurface Scale'].default_value = .09 if name == 'washed' else .045
rr = node('ShaderNodeMapRange'); L.new(ra.outputs['Fac'], rr.inputs['Value']); rr.inputs['To Min'].default_value = C['rough']; rr.inputs['To Max'].default_value = {'gouda': .32, 'washed': .28}.get(name, .75); L.new(rr.outputs['Result'], p.inputs['Roughness'])
tc = N.new('ShaderNodeTexCoord'); L.new(tc.outputs['Object'], gr.inputs['Vector']); no = node('ShaderNodeTexNoise', Scale=60.0, Detail=6.0, Roughness=.65); L.new(tc.outputs['Object'], no.inputs['Vector'])
bu = node('ShaderNodeBump', Strength={'gouda': .16, 'cheddar': .5, 'mountain': .1, 'blue': .35, 'washed': .18, 'goat': .45}[name], Distance=.012); L.new(no.outputs['Fac'], bu.inputs['Height']); L.new(bu.outputs['Normal'], p.inputs['Normal'])
me.materials.append(mt)

pl = bpy.data.meshes.new('floor'); pl.from_pydata([(-9, -9, 0), (9, -9, 0), (9, 9, 0), (-9, 9, 0)], [], [(0, 1, 2, 3)]); fl = bpy.data.objects.new('floor', pl); sc.collection.objects.link(fl)

def area(loc, size, watts, colour=(1, 1, 1), at=(0, 0, .4)):
    d = bpy.data.lights.new('a', 'AREA'); d.size = size; d.energy = watts; d.color = colour; o = bpy.data.objects.new('a', d); o.location = loc
    from mathutils import Vector
    o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(o); return o
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co
from mathutils import Vector
def look(eye, to): co.location = eye; co.rotation_euler = (Vector(to) - Vector(eye)).to_track_quat('-Z', 'Y').to_euler()
if FLASH:
    fm = bpy.data.materials.new('cloth'); fm.use_nodes = True; q = fm.node_tree.nodes; ck = q.new('ShaderNodeTexChecker'); ck.inputs['Scale'].default_value = 34; ck.inputs['Color1'].default_value = (.62, .05, .05, 1); ck.inputs['Color2'].default_value = (.8, .78, .74, 1)
    fm.node_tree.links.new(ck.outputs['Color'], q['Principled BSDF'].inputs['Base Color']); pl.materials.append(fm)
    wd.node_tree.nodes['Background'].inputs[0].default_value = (.16, .10, .04, 1); wd.node_tree.nodes['Background'].inputs[1].default_value = .8
    d = bpy.data.lights.new('f', 'POINT'); d.energy = 420; d.shadow_soft_size = .04; o = bpy.data.objects.new('f', d); sc.collection.objects.link(o); o.location = (.5, -5.2, 3.2)
    look((.35, -5.1, 2.9), (0, 0, .35)); cam.lens = 58; co.rotation_euler.y += .06
else:
    fl.is_shadow_catcher = True; sc.render.film_transparent = True
    wd.node_tree.nodes['Background'].inputs[0].default_value = (.80, .86, .90, 1); wd.node_tree.nodes['Background'].inputs[1].default_value = .42
    area((-3.0, -2.2, 5.2), 2.6, 520, (1, .955, .88)); area((3.6, -3.0, 2.2), 3, 45, (.85, .93, 1)); area((2.2, 4.0, 3.4), 3.2, 130, (1, .97, .9))
    look((0, -11.5, 4.3), (.08, 0, .52)); cam.lens = 168
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SAMPLES; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 8
sc.view_settings.view_transform = 'Standard' if FLASH else 'AgX'
if not FLASH: sc.view_settings.look = 'AgX - Punchy'; sc.view_settings.exposure = .22
sc.render.resolution_x, sc.render.resolution_y = SIZE, int(SIZE * (.75 if FLASH else .8)); sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGB' if FLASH else 'RGBA'
sc.render.filepath = out; bpy.ops.render.render(write_still=True); print('done', name, len(v), 'points')
