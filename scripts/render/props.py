"""
The things in the homepage sketches of scene 3, made from nothing and photographed in Blender's Cycles
on a transparent ground: a baker's loaves, a laid plate, a spirit level and a counter bell.

  python scripts/render/props.py <bread|plate|level|bell> <out.png> [--size=1600] [--samples=160] [--grid=0.008]

Needs: pip install bpy numpy scipy scikit-image.
"""
import math, sys
import bpy, numpy as np
from mathutils import Vector
from scipy.ndimage import gaussian_filter, zoom
from skimage.measure import marching_cubes

args = [a for a in sys.argv[1:] if not a.startswith('--')]
flags = dict((a[2:].split('=') + ['1'])[:2] for a in sys.argv[1:] if a.startswith('--'))
name, out = args[0], args[1]
SIZE, SAMPLES, G = int(flags.get('size', 1600)), int(flags.get('samples', 160)), float(flags.get('grid', .008))
hexc = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]) ** 2.2
step = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
mix = lambda a, b, t: a + (b - a) * t

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True
def sky(colour, power): b = wd.node_tree.nodes['Background'].inputs; b[0].default_value = (*colour, 1); b[1].default_value = power
def area(loc, size, watts, colour=(1, 1, 1), at=(0, 0, .3), long=None):
    d = bpy.data.lights.new('a', 'AREA'); d.size = size; d.energy = watts; d.color = colour
    if long: d.shape = 'RECTANGLE'; d.size_y = long
    o = bpy.data.objects.new('a', d); o.location = loc; o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(o)
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co
def look(eye, to, lens): co.location = eye; co.rotation_euler = (Vector(to) - Vector(eye)).to_track_quat('-Z', 'Y').to_euler(); cam.lens = lens
def material(n, colour=(.8, .8, .8), **kw):
    m = bpy.data.materials.new(n); m.use_nodes = True; p = m.node_tree.nodes['Principled BSDF']; p.inputs['Base Color'].default_value = (*colour, 1)
    for k, val in kw.items(): p.inputs[k.replace('_', ' ')].default_value = val
    return m
def add(me, mat=None, loc=(0, 0, 0), rot=(0, 0, 0)):
    o = bpy.data.objects.new(me.name, me); o.location = loc; o.rotation_euler = rot; sc.collection.objects.link(o)
    if mat: me.materials.append(mat)
    return o
def smooth(me): me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool))
floor = bpy.data.meshes.new('floor'); floor.from_pydata([(-20, -20, 0), (20, -20, 0), (20, 20, 0), (-20, 20, 0)], [], [(0, 1, 2, 3)]); fl = add(floor); fl.is_shadow_catcher = True

# ---- bread: a distance field on a grid, cut open where the baker scored it
def loaf(kind, seed, size):
    rng = np.random.default_rng(seed); g = G * (1 if kind != 'bun' else .7)
    X, Y, Z = np.meshgrid(*(np.arange(-s - .1, s + .1, g, dtype=np.float32) for s in size), indexing='ij')
    def noise(at):
        k = max(1, int(at / g / 3)); s = [n // k + 8 for n in X.shape]
        v = gaussian_filter(rng.standard_normal(s).astype(np.float32), 1.3); v = zoom(v, k, order=1)[:X.shape[0], :X.shape[1], :X.shape[2]] if k > 1 else v[:X.shape[0], :X.shape[1], :X.shape[2]]
        if k > 1: v = gaussian_filter(v, k * .5)
        return (v - v.mean()) / v.std()
    big, mid, fine = noise(.4), noise(.11), noise(.03)
    a, b, c = size
    if kind == 'stick':  # a baguette tapers to its ends
        t = np.clip(np.abs(X) / a, 0, 1); w = b * np.sqrt(np.clip(1 - t ** 3.6, 0, 1)); w = np.maximum(w, .001)
        d = (np.sqrt((Y / w) ** 2 + (Z / (w * .82)) ** 2) - 1) * w * .8; d = np.maximum(d, np.abs(X) - a)
    else:
        d = (((np.abs(X) / a) ** 2.3 + (np.abs(Y) / b) ** 2.3 + (np.abs(Z) / c) ** 2.3) ** (1 / 2.3) - 1) * c
    under = -Z - c * (.5 if kind != 'bun' else .42); k = .03; d = np.log(np.exp(np.clip(d / k, -60, 60)) + np.exp(np.clip(under / k, -60, 60))) * k  # it stood on the oven floor
    open_ = np.zeros_like(X); up = step(-.05, .25, Z / c)
    if kind == 'round':  # one long cut with an ear, and small ones beside it
        cuts = [(X * .97 + Y * .24 - .30 * (Y / b) ** 2 + .06, Y * .97, .80 * b, .15)] + [(X * .8 + s * .6 * Y - .58 * a, Y * .8 - s * .6 * X + s * .42, .17, .035) for s in (-1, 1)]
    elif kind == 'stick': cuts = [((X - p) * .40 + Y * .92, (X - p) * .92 - Y * .40, .30, .085) for p in np.linspace(-a * .72, a * .72, 5)]
    else: cuts = []
    lip = np.zeros_like(X)
    for across, along, l, wide in cuts:
        w = wide * np.sqrt(np.clip(1 - (along / l) ** 2, 0, 1)) + 1e-4
        inside = step(1.0, .82, np.abs(across) / w) * (np.abs(along) < l); open_ = np.maximum(open_, inside * up)
        d = d + up * inside * .055 * (wide / .15) ** .6 * (.6 + .4 * across / w) - up * .045 * (wide / .15) ** .7 * np.exp(-((across + w) / (.035 + wide * .12)) ** 2) * (np.abs(along) < l * .96)
        lip = np.maximum(lip, up * np.exp(-((across + w) / .03) ** 2) * (np.abs(along) < l * .96))
    d = d + {'round': .010, 'stick': .007, 'bun': .006}[kind] * big + {'round': .006, 'stick': .0035, 'bun': .0015}[kind] * mid + .010 * open_ * fine + (.0022 if kind != 'bun' else .0006) * (1 - open_) * fine
    if kind == 'round': d = d - .006 * step(1.2, 2.4, mid) * (1 - open_)  # blisters
    v, f, _, _ = marching_cubes(d, 0, spacing=(g, g, g)); v += [-s - .1 for s in size]
    idx = tuple(np.clip(np.round((v + [s + .1 for s in size]) / g).astype(int), 0, np.array(X.shape) - 1).T); at = lambda q: q[idx]
    high = step(-.4 * c, .9 * c, v[:, 2]); n = at(mid) * .5 + at(big) * .6
    pale, brown, dark = {'round': ('#c98a4a', '#9c5a26', '#5b2c10'), 'stick': ('#d79a50', '#b97130', '#7c3d14'), 'bun': ('#dd9c4c', '#b5621f', '#7a3510')}[kind]
    col = mix(hexc(pale), hexc(brown), step(.0, .55, high + .10 * n)[:, None]); col = mix(col, hexc(dark), (step(.55, 1.15, high + .16 * n) * .75)[:, None])
    col = mix(col, hexc(dark) * .7, (at(lip) * .75)[:, None])
    if kind == 'round':  # flour, in the rings of its basket
        r = np.hypot(v[:, 0] / a, v[:, 1] / b); ring = step(.1, .75, np.sin(r * 2 * math.pi * 6.5) + .35 * at(mid)) * step(1.03, .8, r) * step(-1.1, .8, at(noise(.05)))
        col = mix(col, hexc('#efe4d2'), (ring * .8 * (1 - at(lip)))[:, None])
    if kind == 'stick': col = mix(col, hexc('#efe4d2'), (step(.8, 3, at(noise(.06))) * .4)[:, None])
    crumb = mix(hexc('#e9c890'), hexc('#c98d49'), step(-.6, 1.6, at(fine) + .5 * at(mid))[:, None]); o = at(open_); col = mix(col, crumb, step(.35, .8, o)[:, None])
    me = bpy.data.meshes.new(kind); me.vertices.add(len(v)); me.vertices.foreach_set('co', v.astype(np.float32).ravel()); me.loops.add(len(f) * 3); me.loops.foreach_set('vertex_index', f[:, ::-1].astype(np.int32).ravel())
    me.polygons.add(len(f)); me.polygons.foreach_set('loop_start', np.arange(0, len(f) * 3, 3, dtype=np.int32)); me.update(); me.validate(); smooth(me)
    q = me.attributes.new('col', 'FLOAT_COLOR', 'POINT'); q.data.foreach_set('color', np.c_[np.clip(col, 0, 1), np.ones(len(col))].astype(np.float32).ravel())
    m = material(kind, Roughness={'round': .72, 'stick': .5, 'bun': .26}[kind], Subsurface_Weight=.12, Subsurface_Scale=.04); T = m.node_tree; N, L, p = T.nodes, T.links, T.nodes['Principled BSDF']; p.inputs['Subsurface Radius'].default_value = (1, .5, .2)
    c_ = N.new('ShaderNodeAttribute'); c_.attribute_name = 'col'; L.new(c_.outputs['Color'], p.inputs['Base Color'])
    tc = N.new('ShaderNodeTexCoord'); no = N.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 34; no.inputs['Detail'].default_value = 8; no.inputs['Roughness'].default_value = .68; L.new(tc.outputs['Object'], no.inputs['Vector'])
    bu = N.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = {'round': .55, 'stick': .35, 'bun': .06}[kind]; bu.inputs['Distance'].default_value = .02; L.new(no.outputs['Fac'], bu.inputs['Height']); L.new(bu.outputs['Normal'], p.inputs['Normal'])
    me.materials.append(m); return me, -float(v[:, 2].min())

def outline(n, pts, thick, bevel, mat, loc, rot=(0, 0, 0)):  # a flat shape with softened edges
    cu = bpy.data.curves.new(n, 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; cu.extrude = thick / 2; cu.bevel_depth = bevel; cu.bevel_resolution = 4; cu.resolution_u = 24
    s = cu.splines.new('BEZIER'); s.bezier_points.add(len(pts) - 1); s.use_cyclic_u = True
    for b, (x, y, kind) in zip(s.bezier_points, pts): b.co = (x, y, 0); b.handle_left_type = b.handle_right_type = 'VECTOR' if kind == 'v' else 'AUTO'
    cu.materials.append(mat); o = bpy.data.objects.new(n, cu); o.location = loc; o.rotation_euler = rot; sc.collection.objects.link(o); return o
def lathe(n, prof, mat, loc=(0, 0, 0), turns=256):
    k = len(prof); vs = [(r * math.cos(t), r * math.sin(t), z) for t in np.linspace(0, 2 * math.pi, turns, endpoint=False) for r, z in prof]
    fs = [(i * k + j, ((i + 1) % turns) * k + j, ((i + 1) % turns) * k + j + 1, i * k + j + 1) for i in range(turns) for j in range(k - 1)]
    me = bpy.data.meshes.new(n); me.from_pydata(vs, [], fs); smooth(me); return add(me, mat, loc)

ratio = .5
if name == 'bread':
    big, z1 = loaf('round', 3, (1.06, .98, .62)); add(big, None, (-.25, .25, z1), (0, 0, math.radians(12)))
    st, z2 = loaf('stick', 5, (1.5, .25, .25)); add(st, None, (1.75, .62, z2), (0, 0, math.radians(17)))
    st2, z3 = loaf('stick', 8, (1.42, .24, .24)); add(st2, None, (2.0, -.10, z3), (0, 0, math.radians(11)))
    for i, (x, y) in enumerate([(-1.86, .34), (-1.50, -.62), (-2.44, -.30)]): b, zb = loaf('bun', 20 + i, (.43, .43, .36)); add(b, None, (x, y, zb), (0, 0, i))
    sky((.80, .86, .92), .42); area((-3.6, -1.6, 5.2), 2.4, 620, (1, .95, .87)); area((4.5, -3.5, 2.4), 3, 60, (.85, .93, 1)); area((2.4, 4.6, 3.6), 3.6, 210, (1, .96, .9))
    look((0, -13.5, 6.0), (.2, 0, .28), 78); ratio = .42
elif name == 'plate':
    china = material('china', (.86, .85, .82), Roughness=.12, Coat_Weight=.6, Coat_Roughness=.03); steel = material('steel', (.72, .72, .73), Metallic=1.0, Roughness=.19)
    prof = [(0, .055), (1.02, .055), (1.10, .062), (1.17, .095), (1.23, .135), (1.32, .155), (1.60, .195), (1.655, .20), (1.67, .19), (1.66, .175), (1.30, .115), (1.15, .03), (.98, 0), (0, 0)]
    xs, zs = np.array(prof).T; t = np.arange(len(xs)); fine = np.linspace(0, len(xs) - 1, 160); lathe('plate', list(zip(np.interp(fine, t, xs), gaussian_filter(np.interp(fine, t, zs), 1.6, mode='nearest'))), china)
    ring = material('ring', tuple(hexc('#6d1023')), Roughness=.2, Coat_Weight=.6); lathe('ring', [(1.548, .1905), (1.552, .1925), (1.585, .197), (1.59, .1955)], ring)
    knife = [(-.055, -1.45, 'a'), (.055, -1.45, 'a'), (.062, -.9, 'a'), (.045, -.12, 'a'), (.085, -.05, 'v'), (.105, .4, 'a'), (.085, 1.05, 'a'), (-.03, 1.42, 'a'), (-.045, 1.0, 'a'), (-.045, 0, 'a'), (-.045, -.12, 'a'), (-.062, -.9, 'a')]
    outline('knife', knife, .03, .016, steel, (2.12, 0, .05))
    w, gap = .036, .0245; tine = []
    for i in range(4):
        x = -(1.5 * (2 * w + gap)) + i * (2 * w + gap); tine += [(x - w * .8, .62, 'a'), (x - w * .62, 1.36, 'a'), (x, 1.43, 'a'), (x + w * .62, 1.36, 'a'), (x + w * .8, .62, 'a')]
        if i < 3: tine += [(x + w + gap / 2, .57, 'a')]
    fork = [(.058, -1.45, 'a'), (-.058, -1.45, 'a'), (-.064, -.95, 'a'), (-.034, -.1, 'a'), (-.05, .1, 'a'), (-.148, .32, 'a')] + tine + [(.148, .32, 'a'), (.05, .1, 'a'), (.034, -.1, 'a'), (.064, -.95, 'a')]
    outline('fork', fork, .024, .013, steel, (-2.12, 0, .05))
    sky((.86, .88, .92), .55); area((-3.4, 3.8, 5.0), 2.2, 560, (1, .96, .9)); area((3.8, -2.5, 4.5), 4, 90, (.9, .95, 1)); area((0, 6.5, 2.2), 1.0, 160, (1, 1, 1), long=5)
    look((0, -.001, 16), (0, 0, 0), 118); ratio = .82
elif name == 'level':
    red = material('red', tuple(hexc('#cf2a16')), Roughness=.34, Metallic=.0, Coat_Weight=.35, Coat_Roughness=.2); alu = material('alu', (.80, .81, .82), Metallic=1.0, Roughness=.3); black = material('black', (.012, .012, .013), Roughness=.45)
    def box(n, size, mat, loc, bevel=.03):
        bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.name = n; o.scale = size; bpy.ops.object.transform_apply(location=False, scale=True); o.data.materials.append(mat)
        b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 5; o.data.polygons.foreach_set('use_smooth', np.ones(len(o.data.polygons), bool)); return o
    def cut(o, tool): m = o.modifiers.new('c', 'BOOLEAN'); m.operation = 'DIFFERENCE'; m.object = tool; m.solver = 'EXACT'; tool.hide_render = True; tool.display_type = 'WIRE'
    L_, H_, D_ = 9.6, .92, .42; body = box('body', (L_, D_ * .72, H_ * .74), red, (0, 0, H_ / 2), .02)
    for z in (.055, H_ - .055): box('rail', (L_, D_, .11), alu, (0, 0, z), .022)
    for s in (-1, 1): box('end', (.13, D_ + .03, H_ + .02), black, (s * (L_ / 2 + .03), 0, H_ / 2), .04)
    glass = material('glass', (1, 1, 1), Roughness=.02, Transmission_Weight=1.0, IOR=1.46); oil = material('oil', tuple(hexc('#b9e02c')), Roughness=.0, Emission_Color=(*hexc('#c6ea2e'), 1), Emission_Strength=.42)
    air = material('air', tuple(hexc('#eef7b0')), Roughness=.05, Emission_Color=(*hexc('#f1f9bd'), 1), Emission_Strength=.5)
    win = box('win', (1.62, 1, .40), black, (0, 0, H_ / 2 + .02), .12); cut(body, win); box('back', (1.7, .05, .5), material('white', (.85, .85, .82), Roughness=.5), (0, .10, H_ / 2 + .02), .01)
    def tube(n, r, l, mat, loc, end=.05):
        bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=r, depth=l, location=loc, rotation=(0, math.pi / 2, 0)); o = bpy.context.object; o.name = n; o.data.materials.append(mat); b = o.modifiers.new('b', 'BEVEL'); b.width = end; b.segments = 8; b.limit_method = 'ANGLE'; o.data.polygons.foreach_set('use_smooth', np.ones(len(o.data.polygons), bool)); return o
    z = H_ / 2 + .02; tube('oil', .13, 1.42, oil, (0, -.04, z)); b = tube('bubble', .085, .44, air, (0, -.135, z + .035), .08)
    for x in (-.25, .25): tube('line', .1335, .016, black, (x, -.04, z), .001)
    for s in (-1, 1):  # the two upright ones near the ends
        bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=.31, depth=1, location=(s * 3.55, 0, H_ / 2), rotation=(math.pi / 2, 0, 0)); hole = bpy.context.object; hole.data.materials.append(black); cut(body, hole)
        o = tube('up', .1, .46, oil, (s * 3.55, -.02, H_ / 2)); o.rotation_euler = (0, 0, 0); q = tube('ub', .06, .16, air, (s * 3.55, -.09, H_ / 2 + .13), .05); q.rotation_euler = (0, 0, 0)
        for dz in (-.09, .09): l = tube('ul', .1035, .012, black, (s * 3.55, -.02, H_ / 2 + dz), .001); l.rotation_euler = (0, 0, 0)
    sky((.86, .88, .92), .5); area((-4, -4.5, 6.5), 3, 900, (1, .96, .9)); area((5, -5, 3), 4, 160, (.9, .95, 1)); area((0, 5, 5), 1.4, 420, (1, 1, 1), long=10)
    look((0, -26, 7.4), (0, 0, .40), 92); ratio = .2
elif name == 'bell':
    brass = material('brass', tuple(hexc('#f2bd58')), Metallic=1.0, Roughness=.09); black = material('black', (.012, .013, .014), Roughness=.22, Coat_Weight=.5, Coat_Roughness=.08)
    def curve(pts, n=160, soft=2.2):  # a profile through these points, with its corners softened as if spun on a wheel
        rs, zs = np.array(pts).T; way = np.concatenate([[0], np.cumsum(np.hypot(np.diff(rs), np.diff(zs)))]); at = np.linspace(0, way[-1], n)
        return list(zip(gaussian_filter(np.interp(at, way, rs), soft, mode='nearest'), gaussian_filter(np.interp(at, way, zs), soft, mode='nearest')))
    fl.data.materials.append(material('ground', tuple(hexc('#0d5a3c')), Roughness=.6))  # the brass mirrors the colour of the page
    lathe('base', curve([(0, 0), (1.13, 0), (1.17, .03), (1.17, .12), (1.12, .17), (.9, .19), (0, .19)], 220, 1.2), black)
    a = np.linspace(0, math.pi / 2, 240); rs, zs = .97 * np.cos(a) ** .86, .33 + .665 * np.sin(a) ** .93; rs = rs + .075 * np.exp(-((zs - .33) / .06))  # a dome that flares out at its rim
    lathe('dome', [(.96, .295), (1.03, .295), (1.044, .305), (1.049, .318)] + list(zip(rs, zs)), brass)
    lathe('nut', curve([(.12, .97), (.125, 1.02), (.105, 1.035), (0, 1.035)], 80, 1), brass); lathe('stem', [(.05, 1.0), (.05, 1.2)], brass)
    lathe('knob', curve([(0, 1.14), (.13, 1.14), (.165, 1.16), (.17, 1.19), (.15, 1.225), (.09, 1.25), (0, 1.257)], 120, 1.5), brass)
    # brass is what it mirrors: a dark room, one tall window, a strip of light behind and a card in the page's green below
    def card(size, loc, rot, colour, power=0.0):
        me = bpy.data.meshes.new('card'); a, b = size[0] / 2, size[1] / 2; me.from_pydata([(-a, -b, 0), (a, -b, 0), (a, b, 0), (-a, b, 0)], [], [(0, 1, 2, 3)])
        o = add(me, material('card', colour, Roughness=1.0, Emission_Color=(*colour, 1), Emission_Strength=power), loc, rot); o.visible_camera = o.visible_shadow = o.visible_diffuse = False
    n = brass.node_tree; tex = n.nodes.new('ShaderNodeTexNoise'); tex.inputs['Scale'].default_value = 3.2; tex.inputs['Detail'].default_value = 5; ramp = n.nodes.new('ShaderNodeMapRange'); ramp.inputs['To Min'].default_value = .05; ramp.inputs['To Max'].default_value = .20
    n.links.new(tex.outputs['Fac'], ramp.inputs['Value']); n.links.new(ramp.outputs['Result'], n.nodes['Principled BSDF'].inputs['Roughness'])  # years of polishing, not one even gloss
    sky((.70, .62, .50), .34); card((20, 3.4), (0, -8, 1.9), (math.radians(90), 0, 0), (.96, .84, .62), .62); card((14, 6), (0, -5.5, -.02), (0, 0, 0), (.02, .16, .09), .5)
    area((-4.2, -2.6, 4.6), 1.9, 760, (1, .96, .88), long=6); area((5.2, -.6, 2.4), .5, 170, (.86, .94, 1), long=5); area((0, 5.2, 5.4), 1.6, 420, (1, .98, .94), long=9)
    look((0, -10.5, 3.7), (0, 0, .50), 112); ratio = .78
sc.render.film_transparent = True; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SAMPLES; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 10
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Punchy'; sc.view_settings.exposure = .85 if name == 'plate' else .3
sc.render.resolution_x, sc.render.resolution_y = SIZE, int(SIZE * ratio); sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
sc.render.filepath = out; bpy.ops.render.render(write_still=True); print('done', name)
if name == 'bell':  # the shadow runs out before the picture ends
    im = bpy.data.images.load(out); w, h = im.size; px = np.array(im.pixels[:], np.float32).reshape(h, w, 4); x, y = np.meshgrid(np.linspace(0, 1, w), np.linspace(0, 1, h))
    px[..., 3] *= step(0, .11, y) * step(0, .10, x) * step(0, .10, 1 - x); im.pixels = px.ravel(); im.filepath_raw = out; im.save()
