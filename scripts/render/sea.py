"""
The view from the lamp room between scenes 3 and 4, photographed in Blender's Cycles: open water, the horizon at half
height, and the bars of the lantern. The same water and the same bars at three hours, and a fourth picture that
holds nothing but the glitter of a lamp far away, so that the page can switch that lamp on and off.

  python scripts/render/sea.py <night|before|first|glitter> <wide|phone> <out.png> [--scale=1] [--samples=96] [--threads=0]

Needs: pip install bpy numpy scipy.
"""
import math, sys
import bpy, numpy as np
from mathutils import Vector
from scipy.ndimage import gaussian_filter, zoom

args = [a for a in sys.argv[1:] if not a.startswith('--')]
flags = dict((a[2:].split('=') + ['1'])[:2] for a in sys.argv[1:] if a.startswith('--'))
hour, kind, out = args
SCALE, SAMPLES, THREADS = float(flags.get('scale', 1)), int(flags.get('samples', 96)), int(flags.get('threads', 0))
W, H, FOV, RISE = {'wide': (2200, 1375, 62, .035), 'phone': (1000, 2050, 34, .03)}[kind]  # the angle across, and how far the horizon stands above the middle
SUN, LAMP = {'wide': (.36, -.155), 'phone': (.24, -.06)}[kind]  # where the sun will come up and where the far lamp stands, in radians right of the middle
EYE = 26.  # metres above the water

# The light of the hour, linear: the same colours as src/lens/palette.ts.
SKY = {
    'night':  dict(zenith=(.0016, .005, .012), mid=(.0045, .0135, .029), horizon=(.0145, .034, .054), glow=(1, .5, .25), power=.004, width=.5, cloud=.35),
    'before': dict(zenith=(.012, .04, .1), mid=(.045, .115, .215), horizon=(.17, .25, .32), glow=(1, .42, .16), power=1.0, width=.42, cloud=.5),
    'first':  dict(zenith=(.09, .22, .36), mid=(.24, .4, .5), horizon=(.6, .62, .58), glow=(1, .68, .38), power=1.7, width=.6, cloud=.6),
}
smooth = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def noise(shape, seed):
    """Long, thin streaks of cloud."""
    r, n = np.random.default_rng(seed), np.zeros(shape)
    for k, a in ((5, 1), (11, .6), (23, .36), (47, .2)):
        g = r.random((k * 3, k)); n += a * zoom(g, (shape[0] / g.shape[0], shape[1] / g.shape[1]), order=3)[:shape[0], :shape[1]]
    return (n - n.min()) / (n.max() - n.min())
def dome(p):
    """The sky as a picture all round, from below the horizon to straight up. The middle is where the camera looks."""
    h, w = 1024, 2048
    el = ((np.arange(h) + .5) / h - .5) * math.pi; az = ((np.arange(w) + .5) / w - .5) * 2 * math.pi
    el, az = np.meshgrid(el, az, indexing='ij'); up = np.sin(np.clip(el, 0, None))[..., None]
    side = np.exp(-((az - SUN) ** 2) / p['width'])[..., None]; v = lambda k: np.array(p[k])[None, None]
    c = v('horizon') + (v('mid') - v('horizon')) * smooth(0, .26, up); c = c + (v('zenith') - c) * smooth(.12, .85, up)
    c = c + v('glow') * p['power'] * side * np.exp(-(np.clip(up - .004, 0, None) / .075) ** 1.2) + v('horizon') * .5 * np.exp(-up / .05) * (1 - .6 * side)
    # Clouds: low streaks that are darker than the sky, and lit from below on the side of the sun.
    n = np.zeros((h, w)); top = slice(h // 2, h // 2 + 260); n[top] = noise((260, w), 7)
    band = smooth(.012, .05, up) * (1 - smooth(.2, .5, up)); d = smooth(.52, .8, n)[..., None] * band * p['cloud']
    c = c * (1 - .5 * d) + v('glow') * p['power'] * .2 * side * d * np.exp(-up / .16)
    img = bpy.data.images.new('sky', w, h, float_buffer=True); img.colorspace_settings.name = 'Linear Rec.709'
    img.pixels.foreach_set(np.concatenate([c, np.ones((h, w, 1))], -1).astype(np.float32).ravel()); return img

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wn = wd.node_tree
if hour == 'glitter': wn.nodes['Background'].inputs[1].default_value = 0
else:
    e = wn.nodes.new('ShaderNodeTexEnvironment'); e.image = dome(SKY[hour]); e.interpolation = 'Cubic'
    m = wn.nodes.new('ShaderNodeMapping'); m.inputs['Rotation'].default_value[2] = math.radians(-90); g = wn.nodes.new('ShaderNodeTexCoord')  # +y is the middle of the picture
    wn.links.new(g.outputs['Generated'], m.inputs[0]); wn.links.new(m.outputs[0], e.inputs[0]); wn.links.new(e.outputs[0], wn.nodes['Background'].inputs[0])

def material(n, colour, rough, metal=0.):
    m = bpy.data.materials.new(n); m.use_nodes = True; p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = (*colour, 1); p.inputs['Roughness'].default_value = rough; p.inputs['Metallic'].default_value = metal; return m, m.node_tree, p
def put(name, verts, faces, mat, smooth_=False):
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.materials.append(mat); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o)
    if smooth_: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    return o

# Water. Near by it has real waves; further off, where a wave is thinner than a pixel, only their slopes.
water, wt, wp = material('water', (.004, .012, .016), .05); wp.inputs['IOR'].default_value = 1.33
geo = wt.nodes.new('ShaderNodeNewGeometry'); last = None
for size, tall, depth in ((.011, 1.5, 3), (.05, .42, 4), (.31, .085, 4)):
    n = wt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = size; n.inputs['Detail'].default_value = depth; n.inputs['Roughness'].default_value = .55
    m = wt.nodes.new('ShaderNodeMapping'); m.inputs['Scale'].default_value = (.55, 1.35, 1); m.inputs['Rotation'].default_value[2] = .22
    b = wt.nodes.new('ShaderNodeBump'); b.inputs['Distance'].default_value = tall * 6; b.inputs['Strength'].default_value = .55
    wt.links.new(geo.outputs['Position'], m.inputs[0]); wt.links.new(m.outputs[0], n.inputs[0]); wt.links.new(n.outputs[0], b.inputs['Height'])
    if last: wt.links.new(last.outputs[0], b.inputs['Normal'])
    last = b
wt.links.new(last.outputs[0], wp.inputs['Normal'])
def waves(name, tile, times, start, res, wind, tall):
    """A field of times x times tiles of real waves, that begins at this distance from the tower."""
    ob = put(name, [(0, 0, 0), (1, 0, 0), (1, 1, 0), (0, 1, 0)], [(0, 1, 2, 3)], water); o = ob.modifiers.new('o', 'OCEAN')
    o.geometry_mode = 'GENERATE'; o.resolution = o.viewport_resolution = res; o.spatial_size = tile; o.size = 1; o.repeat_x = o.repeat_y = times
    o.wind_velocity = wind; o.wave_scale = tall; o.choppiness = .9; o.wave_alignment = .25; o.wave_direction = 1.2; o.random_seed = 4; o.time = 3.1
    ob.location = (-times * tile / 2, start, 0)
waves('near', 170, 9, 20, 13, 6.5, .85)
waves('far', 1100, 11, 1500, 11, 11, 1.7) # up to the horizon

# The lantern: a drum of glazing bars around the lamp room, with one ring above the horizon.
if hour != 'glitter':
    dark = {'night': .02, 'before': .05, 'first': .09}[hour]
    iron, _, _ = material('iron', (dark, dark * 1.12, dark * 1.2), .42, .0)
    R, wide, deep, step = 2.1, .034, .075, math.radians(22.5); turn = {'wide': math.radians(4.5), 'phone': math.radians(11.25)}[kind]
    def box(c, x, y, z, a=0.):
        """A bar with a flat nose towards the room, turned round the lamp."""
        ca, sa = math.cos(a), math.sin(a); prof = [(-x, 0), (-x * .55, -y), (x * .55, -y), (x, 0), (x * .5, y), (-x * .5, y)]
        vs = [(c[0] + px * ca + py * sa, c[1] - px * sa + py * ca, c[2] + s * z) for s in (-1, 1) for px, py in prof]
        return put('bar', vs, [(i, (i + 1) % 6, 6 + (i + 1) % 6, 6 + i) for i in range(6)], iron)
    ROOM = EYE
    for i in range(-4, 5): a = i * step + turn; box((R * math.sin(a), R * math.cos(a), ROOM + .4), wide, deep, 3, a)
    def ring(z, tall):
        prof = [(R - deep, -tall * .55), (R - deep, tall * .55), (R + deep, tall), (R + deep, -tall)]; n = 160; vs = []; fs = []
        for i in range(n + 1): a = -math.pi / 1.6 + i / n * math.pi * 1.25; vs += [(r * math.sin(a), r * math.cos(a), ROOM + z + dz) for r, dz in prof]
        for i in range(n): fs += [(i * 4 + k, i * 4 + (k + 1) % 4, i * 4 + 4 + (k + 1) % 4, i * 4 + 4 + k) for k in range(4)]
        put('ring', vs, fs, iron)
    ring({'wide': .52, 'phone': .95}[kind], .03); ring({'wide': 1.5, 'phone': 2.3}[kind], .2)
else:
    d = 2600.; l = bpy.data.lights.new('far', 'SPOT'); l.energy = 2.6e7; l.color = (1, .8, .52); l.shadow_soft_size = 7; l.spot_size = math.radians(40)
    o = bpy.data.objects.new('far', l); o.location = (d * math.sin(LAMP), d * math.cos(LAMP), 24); o.rotation_euler = (Vector((0, 0, 0)) - o.location).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(o)

cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co
co.location = (0, 0, EYE); co.rotation_euler = (math.pi / 2, 0, 0); cam.sensor_fit = 'HORIZONTAL'; cam.angle = math.radians(FOV); cam.clip_end = 1e6; cam.clip_start = .05
cam.shift_y = -RISE * H / W  # the camera stays level, so upright bars stay upright

r = sc.render; r.engine = 'CYCLES'; r.resolution_x, r.resolution_y, r.resolution_percentage = W, H, round(100 * SCALE); r.image_settings.file_format = 'PNG'; r.image_settings.color_depth = '16'
if THREADS: r.threads_mode = 'FIXED'; r.threads = THREADS
c = sc.cycles; c.device = 'CPU'; c.samples = SAMPLES; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.max_bounces = 3; c.glossy_bounces = 2; c.use_denoising = hour != 'glitter'; c.sample_clamp_indirect = 4
if c.use_denoising: c.denoiser = 'OPENIMAGEDENOISE'
sc.view_settings.view_transform = 'Standard' if hour == 'glitter' else 'AgX'; sc.view_settings.exposure = {'night': .1, 'before': .7, 'first': .7, 'glitter': 0}[hour]
r.filepath = out; bpy.ops.render.render(write_still=True)
