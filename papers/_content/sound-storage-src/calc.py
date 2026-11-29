"""
TOOL:    calc.py
FAMILY:  technical-papers / sound-music-storage-future
VERSION: 1.0.0
DATE:    2026-11-29
CHAT:    Technical paper - what is sound, historical storage of sound and music, trends and future
CHANGES: 1.0.0 - worked calculations for the paper (speed of sound, string tension, groove and tape wavelengths, PCM rates, library size, RT60)
"""
__version__ = "1.0.0"
import math, json
R = {}
c = lambda T: 331.3*math.sqrt(1+T/273.15)
R['c20'], R['c35'] = c(20), c(35)
R['cents_35'] = 1200*math.log2(c(35)/c(20))
R['c_rel_0'] = 1200*math.log2(c(35)/c(0))
# string: L=0.65 m, G3 196 Hz, steel d=0.43 mm
L, f, d, rho = 0.65, 196.0, 0.43e-3, 7850
mu = rho*math.pi*d**2/4
R['mu'] = mu; R['T'] = 4*L**2*f**2*mu
R['T_1pc'] = 1200*math.log2(math.sqrt(1.01))  # cents for 1% tension change
# pipe: open flute length for C5 523.25 Hz at 20C
R['pipe_L'] = c(20)/(2*523.25)
# LP groove
n = 100/3/60
for r, k in [(0.146, 'out'), (0.060, 'in')]:
    v = 2*math.pi*r*n; R[f'v_{k}'] = v; R[f'lam20k_{k}'] = v/20000*1e6
# 78 rpm outer r=0.12
v78 = 2*math.pi*0.12*78/60; R['v78'] = v78
# tape
for v, k in [(0.381, 'tape15'), (0.1905, 'tape7'), (0.0476, 'cass')]:
    R[f'lam_{k}'] = v/20000*1e6; R[f'lam10k_{k}'] = v/10000*1e6
# PCM
pcm = lambda fs, b, ch: fs*b*ch
R['cd_rate'] = pcm(44100, 16, 2)
R['cd_74min_MB'] = R['cd_rate']*74*60/8/1e6
R['hr_24_96'] = pcm(96000, 24, 2); R['hr_24_192'] = pcm(192000, 24, 2)
R['snr16'] = 6.02*16+1.76; R['snr24'] = 6.02*24+1.76; R['snr8'] = 6.02*8+1.76
R['mp3_ratio'] = R['cd_rate']/128000
# storage per hour MB
fmt = {'CD PCM 16/44.1': 1411.2e3, 'Hi-res PCM 24/96': R['hr_24_96'], 'Hi-res PCM 24/192': R['hr_24_192'],
       'FLAC 16/44.1 (~60%)': 0.6*1411.2e3, 'MP3 320 kb/s': 320e3, 'MP3 128 kb/s': 128e3, 'AAC 256 kb/s': 256e3,
       'Opus 96 kb/s': 96e3, 'LC3 Auracast 48 kb/s': 48e3, 'Neural codec 6 kb/s': 6e3, 'Neural codec 1.5 kb/s': 1.5e3,
       'Dolby Atmos (DD+ JOC) 768 kb/s': 768e3}
R['MB_per_hour'] = {k: v*3600/8/1e6 for k, v in fmt.items()}
# library: 100 million tracks x 3.5 min
tracks, dur = 100e6, 210
R['lib_flac_PB'] = tracks*dur*0.6*1411.2e3/8/1e15
R['lib_mp3_PB'] = tracks*dur*320e3/8/1e15
R['lib_dna_mg'] = R['lib_flac_PB']/215*1000  # 215 PB per gram (Erlich & Zielinski 2017)
R['lib_cd_count'] = tracks*dur/(74*60)
# RT60 Sabine hall 20x12x6, avg alpha 0.25
V = 20*12*6; S = 2*(20*12+20*6+12*6); A = S*0.25
R['V'], R['S'], R['A'], R['rt60'] = V, S, A, 0.161*V/A
R['rt60_treated'] = 0.161*V/(S*0.40)
# SPL / intensity
pref = 20e-6; rho0 = 1.204
R['p_94'] = pref*10**(94/20)
R['I_94'] = R['p_94']**2/(rho0*c(20))
R['disp_1k_94'] = R['p_94']*math.sqrt(2)/(rho0*c(20)*2*math.pi*1000)*1e9  # nm peak particle displacement
R['disp_1k_0'] = pref*math.sqrt(2)/(rho0*c(20)*2*math.pi*1000)*1e12  # pm
# 12-TET
R['A4'] = 440; R['C4'] = 440*2**(-9/12); R['Sa_C#'] = 440*2**(-8/12)
R['fifth_cents_et'] = 700; R['fifth_cents_just'] = 1200*math.log2(1.5)
# phonograph playing times
R['lp_side_min'] = None
# LP: band 146->60 mm, groove pitch avg 0.1 mm? -> turns = 86/0.1=860 -> minutes = 860/33.33
R['lp_turns'] = (146-60)/0.1; R['lp_min'] = R['lp_turns']/(100/3)
R['b78_min'] = (120-50)/0.25/78
json.dump(R, open('calc_results.json', 'w'), indent=1)
for k, v in R.items():
    print(k, v if isinstance(v, dict) else round(v, 4) if isinstance(v, float) else v)
