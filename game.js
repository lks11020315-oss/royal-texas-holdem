// === js/eggy.js ===
(function (root) {
  'use strict';

  /**
   * High-fidelity Eggy Party (蛋仔派对) character renderer based on official 3D model details:
   * - Dongdong羊 (Flying DongDong): Fluffy flocked snow-white wool cloud body, soft peach face,
   *   iconic lensless RED ROUND GLASSES, shy pink blush, warm wool scarf & wooden artist palette!
   * - 闪电狗 (闪电阿存): Electric cyan-blue & pure white body, pointed blue-yellow dog ears,
   *   bright yellow lightning bolt chest/forehead emblem, jagged lightning tail & live electric arcs!
   * - 原生五小只 (蛋小黄、蛋小绿、蛋小粉、蛋小蓝、蛋小黑) + 熊猫蛋仔:
   *   Authentic plump capsule-egg blind-box proportions, matte-gloss 3D rim lighting, floating stubby
   *   ball hands/feet, AND dynamic Eggy Party facial expressions (idle / thinking / happy / allin / fold / win)!
   */

  function buildFace(mood, opts) {
    const o = opts || {};
    const dark = o.eyeColor || '#221715';
    const blush = o.blush || '#ff7f9c';
    const isDarkBody = !!o.isDarkBody;
    const stroke = isDarkBody ? '#ffe066' : dark;

    // 1. Folded / Defeated -> Classic Eggy 委屈泪眼 / 蚊香晕眼 + 蓝汗滴!
    if (mood === 'fold') {
      return (
        '<g class="eggy-face-group">' +
          // Squiggly dizzy/sad X_X or >_< eyes
          '<path d="M33 51 L43 56 L33 60" fill="none" stroke="' + stroke + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M67 51 L57 56 L67 60" fill="none" stroke="' + stroke + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>' +
          // Teardrops!
          '<ellipse cx="34" cy="63" rx="3" ry="4.5" fill="#7dd3fc" opacity="0.9"/>' +
          '<ellipse cx="66" cy="63" rx="3" ry="4.5" fill="#7dd3fc" opacity="0.9"/>' +
          // Pouting wavy mouth
          '<path d="M44 67 Q50 62 56 67" fill="none" stroke="' + stroke + '" stroke-width="2.5" stroke-linecap="round"/>' +
          // Cute anime sweat drop on temple
          '<path d="M77 36 C77 36 82 43 82 46 A5 5 0 1 1 72 46 C72 43 77 36 77 36 Z" fill="#60a5fa" stroke="#ffffff" stroke-width="1.2"/>' +
        '</g>'
      );
    }

    // 2. Winner -> 开心月牙大笑眼 + 粉颊!
    if (mood === 'win' || mood === 'happy') {
      return (
        '<g class="eggy-face-group">' +
          '<path d="M32 56 Q38 48 44 56" fill="none" stroke="' + stroke + '" stroke-width="3.2" stroke-linecap="round"/>' +
          '<path d="M56 56 Q62 48 68 56" fill="none" stroke="' + stroke + '" stroke-width="3.2" stroke-linecap="round"/>' +
          '<ellipse cx="29" cy="61" rx="6" ry="3.4" fill="' + blush + '" opacity="0.7"/>' +
          '<ellipse cx="71" cy="61" rx="6" ry="3.4" fill="' + blush + '" opacity="0.7"/>' +
          '<path d="M42 61 Q50 72 58 61 Z" fill="#ff6b81" stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"/>' +
          '<path d="M45 65 Q50 69 55 65" fill="#ffb3c1"/>' +
        '</g>'
      );
    }

    // 3. All-In / Raise -> 爆燃星星眼 + 得意张嘴!
    if (mood === 'allin' || mood === 'raise') {
      const starCol = isDarkBody ? '#ffe066' : '#ffd026';
      return (
        '<g class="eggy-face-group">' +
          '<polygon points="38,47 40.5,52 46,52.5 41.8,56 43,61.5 38,58.5 33,61.5 34.2,56 30,52.5 35.5,52" fill="' + starCol + '" stroke="' + dark + '" stroke-width="1.3" stroke-linejoin="round"/>' +
          '<polygon points="62,47 64.5,52 70,52.5 65.8,56 67,61.5 62,58.5 57,61.5 58.2,56 54,52.5 59.5,52" fill="' + starCol + '" stroke="' + dark + '" stroke-width="1.3" stroke-linejoin="round"/>' +
          '<ellipse cx="29" cy="62" rx="5.5" ry="3" fill="' + blush + '" opacity="0.65"/>' +
          '<ellipse cx="71" cy="62" rx="5.5" ry="3" fill="' + blush + '" opacity="0.65"/>' +
          '<path d="M43 63 Q50 72 57 63 Z" fill="#ff6b81" stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"/>' +
        '</g>'
      );
    }

    // 4. Thinking -> 机灵斜看眼神 + 思考小嘴!
    if (mood === 'thinking') {
      return (
        '<g class="eggy-face-group">' +
          '<ellipse cx="38" cy="54" rx="5.2" ry="5.6" fill="' + (isDarkBody ? '#ffe066' : dark) + '"/>' +
          '<ellipse cx="62" cy="54" rx="5.2" ry="5.6" fill="' + (isDarkBody ? '#ffe066' : dark) + '"/>' +
          '<circle cx="40" cy="52.5" r="2.1" fill="' + (isDarkBody ? '#1c1917' : '#ffffff') + '"/>' +
          '<circle cx="64" cy="52.5" r="2.1" fill="' + (isDarkBody ? '#1c1917' : '#ffffff') + '"/>' +
          '<ellipse cx="29" cy="61" rx="5.2" ry="3" fill="' + blush + '" opacity="0.58"/>' +
          '<ellipse cx="71" cy="61" rx="5.2" ry="3" fill="' + blush + '" opacity="0.58"/>' +
          '<circle cx="51" cy="64" r="2.6" fill="none" stroke="' + stroke + '" stroke-width="2.3"/>' +
        '</g>'
      );
    }

    // 5. Default Idle face (character-tailored!)
    return o.defaultFace || (
      '<g class="eggy-face-group eggy-eyes-blink">' +
        '<ellipse cx="37.5" cy="54" rx="4.9" ry="5.6" fill="' + dark + '"/>' +
        '<ellipse cx="62.5" cy="54" rx="4.9" ry="5.6" fill="' + dark + '"/>' +
        '<circle cx="35.8" cy="51.8" r="2" fill="#ffffff"/>' +
        '<circle cx="60.8" cy="51.8" r="2" fill="#ffffff"/>' +
        '<circle cx="39.2" cy="56" r="1" fill="#ffffff" opacity="0.8"/>' +
        '<circle cx="64.2" cy="56" r="1" fill="#ffffff" opacity="0.8"/>' +
        '<ellipse cx="28.5" cy="61.5" rx="5.8" ry="3.3" fill="' + blush + '" opacity="0.62"/>' +
        '<ellipse cx="71.5" cy="61.5" rx="5.8" ry="3.3" fill="' + blush + '" opacity="0.62"/>' +
        '<path d="M44 63 Q50 68.5 56 63" fill="none" stroke="' + dark + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '</g>'
    );
  }

  const EGGY_CHARACTERS = [
    {
      id: 'E1',
      key: 'yellow',
      name: '蛋小黄',
      title: '元气原生蛋',
      bodyTop: '#fff176',
      bodyMid: '#ffd426',
      bodyBot: '#f09d0a',
      rimColor: '#fff9c4',
      cheek: '#ff7f9c',
      accent: '#ffbe26',
      backSvg: '',
      frontSvg:
        // Signature round hair ahoge curl on top of 蛋小黄
        '<path d="M50 17 C45 6, 58 2, 60 11 C61 16, 54 19, 52 19" fill="none" stroke="#e08900" stroke-width="4.4" stroke-linecap="round"/>' +
        '<path d="M50 17 C46 8, 56 5, 58 12" fill="none" stroke="#fff176" stroke-width="2.2" stroke-linecap="round"/>' +
        // Cute red-white sneaker accents on feet (official Yeggy motif)
        '<path d="M27 96 Q36 101 45 96 L44 99 Q36 103 28 99 Z" fill="#ef4444"/>' +
        '<path d="M55 96 Q64 101 73 96 L72 99 Q64 103 56 99 Z" fill="#ef4444"/>',
      faceOpts: { blush: '#ff7b96' },
    },
    {
      id: 'E2',
      key: 'dongdong',
      name: 'Dongdong羊',
      title: '小画家萌羊',
      bodyTop: '#ffffff',
      bodyMid: '#faf4ea',
      bodyBot: '#e5d8c5',
      rimColor: '#ffffff',
      cheek: '#ff8da8',
      accent: '#ef4444',
      specialFx: 'dongdong-clouds',
      // Behind body: fluffy wool silhouette & floppy sheep ears
      backSvg:
        '<g>' +
          // Floppy sheep ears
          '<ellipse cx="14" cy="50" rx="10" ry="15" transform="rotate(26 14 50)" fill="#fbf5ec" stroke="#d9cab4" stroke-width="2"/>' +
          '<ellipse cx="14.5" cy="51" rx="5.5" ry="9.5" transform="rotate(26 14.5 51)" fill="#ffc0cf"/>' +
          '<ellipse cx="86" cy="50" rx="10" ry="15" transform="rotate(-26 86 50)" fill="#fbf5ec" stroke="#d9cab4" stroke-width="2"/>' +
          '<ellipse cx="85.5" cy="51" rx="5.5" ry="9.5" transform="rotate(-26 85.5 51)" fill="#ffc0cf"/>' +
          // Outer flocked cloud silhouette puffs
          '<circle cx="24" cy="30" r="12" fill="#ffffff" stroke="#e6d9c7" stroke-width="1.6"/>' +
          '<circle cx="76" cy="30" r="12" fill="#ffffff" stroke="#e6d9c7" stroke-width="1.6"/>' +
          '<circle cx="17" cy="68" r="10" fill="#fbf5ec" stroke="#e6d9c7" stroke-width="1.4"/>' +
          '<circle cx="83" cy="68" r="10" fill="#fbf5ec" stroke="#e6d9c7" stroke-width="1.4"/>' +
        '</g>',
      frontSvg:
        '<g>' +
          // Soft peach-pink inner face window (official Flying DongDong trait!)
          '<ellipse cx="50" cy="56" rx="28" ry="22" fill="#ffefe5"/>' +
          // Fluffy cotton cloud crown puffs framing top of head
          '<circle cx="33" cy="23" r="11.5" fill="#ffffff" stroke="#e8dccb" stroke-width="1.5"/>' +
          '<circle cx="50" cy="18" r="13.5" fill="#ffffff" stroke="#e8dccb" stroke-width="1.5"/>' +
          '<circle cx="67" cy="23" r="11.5" fill="#ffffff" stroke="#e8dccb" stroke-width="1.5"/>' +
          '<circle cx="23" cy="34" r="9.5" fill="#ffffff" stroke="#e8dccb" stroke-width="1.4"/>' +
          '<circle cx="77" cy="34" r="9.5" fill="#ffffff" stroke="#e8dccb" stroke-width="1.4"/>' +
          // Cozy white flocked neck scarf puffs
          '<circle cx="35" cy="82" r="8" fill="#ffffff" stroke="#e6d9c7" stroke-width="1.3"/>' +
          '<circle cx="50" cy="84" r="8.5" fill="#ffffff" stroke="#e6d9c7" stroke-width="1.3"/>' +
          '<circle cx="65" cy="82" r="8" fill="#ffffff" stroke="#e6d9c7" stroke-width="1.3"/>' +
          // Mini wooden artist palette tucked at hip (official DongDong painter accessory!)
          '<g transform="translate(69 78) rotate(16)">' +
            '<ellipse cx="0" cy="0" rx="11" ry="8" fill="#c68b59" stroke="#7c4a21" stroke-width="1.4"/>' +
            '<circle cx="-5" cy="-2" r="2" fill="#ef4444"/>' +
            '<circle cx="0" cy="-4" r="2" fill="#facc15"/>' +
            '<circle cx="5" cy="-1" r="2" fill="#3b82f6"/>' +
            '<circle cx="3" cy="4" r="1.8" fill="#22c55e"/>' +
            '<circle cx="-4" cy="3" r="2.2" fill="#ffefe5"/>' +
          '</g>' +
        '</g>',
      // Rendered ON TOP of face so the iconic RED ROUND GLASSES sit crisply over the eyes!
      overlaySvg:
        '<g class="dongdong-glasses">' +
          '<circle cx="37.5" cy="54" r="10.2" fill="rgba(255,255,255,0.08)" stroke="#e12d39" stroke-width="3.1"/>' +
          '<circle cx="62.5" cy="54" r="10.2" fill="rgba(255,255,255,0.08)" stroke="#e12d39" stroke-width="3.1"/>' +
          '<path d="M47.7 54 Q50 51.5 52.3 54" fill="none" stroke="#e12d39" stroke-width="2.8" stroke-linecap="round"/>' +
          '<line x1="27.3" y1="53" x2="21.5" y2="50" stroke="#e12d39" stroke-width="2.4" stroke-linecap="round"/>' +
          '<line x1="72.7" y1="53" x2="78.5" y2="50" stroke="#e12d39" stroke-width="2.4" stroke-linecap="round"/>' +
        '</g>',
      faceOpts: {
        eyeColor: '#3a2420',
        blush: '#ff8da8',
        defaultFace:
          '<g class="eggy-face-group eggy-eyes-blink">' +
            '<circle cx="37.5" cy="54" r="3.9" fill="#3a2420"/>' +
            '<circle cx="62.5" cy="54" r="3.9" fill="#3a2420"/>' +
            '<circle cx="36.2" cy="52.4" r="1.5" fill="#ffffff"/>' +
            '<circle cx="61.2" cy="52.4" r="1.5" fill="#ffffff"/>' +
            '<ellipse cx="29" cy="62" rx="6.2" ry="3.4" fill="#ff85a2" opacity="0.72"/>' +
            '<ellipse cx="71" cy="62" rx="6.2" ry="3.4" fill="#ff85a2" opacity="0.72"/>' +
            '<ellipse cx="50" cy="59.5" rx="2.4" ry="1.6" fill="#ff8da8"/>' +
            '<path d="M45 63.5 Q47.5 66.5 50 63.5 Q52.5 66.5 55 63.5" fill="none" stroke="#4a2c24" stroke-width="2.1" stroke-linecap="round"/>' +
          '</g>',
      },
    },
    {
      id: 'E3',
      key: 'shandian',
      name: '闪电阿存',
      title: '电光闪电狗',
      // Official 闪电阿存 palette: Electric Bright Blue + Pure White + Yellow Lightning!
      bodyTop: '#67e8f9',
      bodyMid: '#0ea5e9',
      bodyBot: '#0369a1',
      rimColor: '#cffafe',
      cheek: '#ff8ea1',
      accent: '#fde047',
      specialFx: 'electric-aura',
      backSvg:
        '<g>' +
          // Electric jagged yellow lightning tail popping out behind!
          '<polygon class="eggy-tail-wag" points="80,72 95,60 88,73 99,69 83,86 87,76" fill="#fde047" stroke="#ca8a04" stroke-width="1.5" stroke-linejoin="round"/>' +
          // Sleek perked electric-blue dog ears with bright yellow/white inner ear!
          '<polygon points="21,39 14,9 41,23" fill="#0ea5e9" stroke="#075985" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<polygon points="23,33 19,16 35,25" fill="#fef08a"/>' +
          '<polygon points="79,39 86,9 59,23" fill="#0ea5e9" stroke="#075985" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<polygon points="77,33 81,16 65,25" fill="#fef08a"/>' +
        '</g>',
      frontSvg:
        '<g>' +
          // Official white snout & belly speed-pattern mask
          '<path d="M22 57 C22 44, 36 41, 50 41 C64 41, 78 44, 78 57 C78 78, 66 92, 50 92 C34 92, 22 78, 22 57 Z" fill="#f8fafc"/>' +
          // Dynamic electric blue cheek stripes
          '<path d="M16 55 L27 52 L24 58 Z" fill="#38bdf8"/>' +
          '<path d="M84 55 L73 52 L76 58 Z" fill="#38bdf8"/>' +
          // Iconic Bright Yellow Lightning Bolt on forehead!
          '<polygon points="53,21 43,35 50,35 46,46 59,31 52,31" fill="#fde047" stroke="#ca8a04" stroke-width="1.5" stroke-linejoin="round"/>' +
          // Sleek yellow-blue collar stripe + glowing chest bolt
          '<path d="M28 79 Q50 87 72 79 L70 84 Q50 92 30 84 Z" fill="#0284c7"/>' +
          '<polygon points="51,78 46,85 50,85 48,91 55,83 51,83" fill="#fef08a"/>' +
        '</g>',
      // Animated crackling electric cyan-yellow arcs around 闪电阿存!
      overlaySvg:
        '<g class="electric-arcs">' +
          '<polyline points="6,40 13,44 8,51 15,55" fill="none" stroke="#fde047" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<polyline points="94,35 87,40 92,47 85,52" fill="none" stroke="#67e8f9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</g>',
      faceOpts: {
        eyeColor: '#0c2340',
        blush: '#ff8da6',
        defaultFace:
          '<g class="eggy-face-group eggy-eyes-blink">' +
            '<path d="M31 48 L43 51" stroke="#075985" stroke-width="2.5" stroke-linecap="round"/>' +
            '<path d="M69 48 L57 51" stroke="#075985" stroke-width="2.5" stroke-linecap="round"/>' +
            '<circle cx="38" cy="56" r="4.8" fill="#0c2340"/>' +
            '<circle cx="62" cy="56" r="4.8" fill="#0c2340"/>' +
            '<circle cx="36.4" cy="54" r="1.9" fill="#67e8f9"/>' +
            '<circle cx="60.4" cy="54" r="1.9" fill="#67e8f9"/>' +
            '<circle cx="39.5" cy="57.8" r="1" fill="#ffffff"/>' +
            '<circle cx="63.5" cy="57.8" r="1" fill="#ffffff"/>' +
            '<ellipse cx="50" cy="61" rx="3.8" ry="2.4" fill="#0f172a"/>' +
            '<path d="M43 65.5 Q50 71.5 57 65.5" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>' +
          '</g>',
      },
    },
    {
      id: 'E4',
      key: 'green',
      name: '蛋小绿',
      title: '清新原生蛋',
      bodyTop: '#b7fb9a',
      bodyMid: '#58d66b',
      bodyBot: '#249c46',
      rimColor: '#dcfce7',
      cheek: '#ff8da6',
      accent: '#34d399',
      backSvg: '',
      frontSvg:
        // Twin fresh sprout leaves swaying gently
        '<g class="eggy-sprout">' +
          '<path d="M50 19 Q50 9 43 7" fill="none" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>' +
          '<ellipse cx="38" cy="8" rx="7.5" ry="4.2" transform="rotate(-24 38 8)" fill="#86efac" stroke="#15803d" stroke-width="1.6"/>' +
          '<ellipse cx="60" cy="9" rx="7" ry="4" transform="rotate(24 60 9)" fill="#86efac" stroke="#15803d" stroke-width="1.6"/>' +
        '</g>',
      faceOpts: {
        eyeColor: '#162b1c',
        blush: '#ff809c',
        defaultFace:
          '<g class="eggy-face-group eggy-eyes-blink">' +
            '<ellipse cx="37.5" cy="54" rx="4.8" ry="5.4" fill="#162b1c"/>' +
            '<path d="M56.5 54.5 Q62 48.5 67.5 54.5" fill="none" stroke="#162b1c" stroke-width="3.2" stroke-linecap="round"/>' +
            '<circle cx="35.8" cy="51.8" r="1.9" fill="#ffffff"/>' +
            '<ellipse cx="28.5" cy="61.5" rx="5.5" ry="3.2" fill="#ff7f9b" opacity="0.62"/>' +
            '<ellipse cx="71.5" cy="61.5" rx="5.5" ry="3.2" fill="#ff7f9b" opacity="0.62"/>' +
            '<path d="M44 62.5 Q50 69.5 56 62.5" fill="none" stroke="#162b1c" stroke-width="2.6" stroke-linecap="round"/>' +
          '</g>',
      },
    },
    {
      id: 'E5',
      key: 'pink',
      name: '蛋小粉',
      title: '甜心原生蛋',
      bodyTop: '#ffd1e6',
      bodyMid: '#ff8fb9',
      bodyBot: '#de548d',
      rimColor: '#fce7f3',
      cheek: '#ff4d84',
      accent: '#f472b6',
      backSvg: '',
      frontSvg:
        '<g transform="translate(50 17)">' +
          '<ellipse cx="-10" cy="-2" rx="9.5" ry="5.8" transform="rotate(-18 -10 -2)" fill="#fff0f6" stroke="#de548d" stroke-width="1.8"/>' +
          '<ellipse cx="10" cy="-2" rx="9.5" ry="5.8" transform="rotate(18 10 -2)" fill="#fff0f6" stroke="#de548d" stroke-width="1.8"/>' +
          '<circle cx="0" cy="-1" r="4.2" fill="#ffe066" stroke="#de548d" stroke-width="1.4"/>' +
        '</g>',
      faceOpts: {
        eyeColor: '#2e1422',
        blush: '#ff4d84',
        defaultFace:
          '<g class="eggy-face-group eggy-eyes-blink">' +
            '<ellipse cx="37.5" cy="54" rx="5" ry="5.8" fill="#2e1422"/>' +
            '<ellipse cx="62.5" cy="54" rx="5" ry="5.8" fill="#2e1422"/>' +
            '<circle cx="35.8" cy="51.5" r="2.2" fill="#ffffff"/>' +
            '<circle cx="60.8" cy="51.5" r="2.2" fill="#ffffff"/>' +
            '<circle cx="39.5" cy="56.2" r="1.1" fill="#ffffff"/>' +
            '<circle cx="64.5" cy="56.2" r="1.1" fill="#ffffff"/>' +
            '<ellipse cx="28" cy="61.5" rx="6" ry="3.4" fill="#ff4d84" opacity="0.5"/>' +
            '<ellipse cx="72" cy="61.5" rx="6" ry="3.4" fill="#ff4d84" opacity="0.5"/>' +
            '<path d="M45 62.5 Q50 67.5 55 62.5" fill="none" stroke="#4a1c31" stroke-width="2.5" stroke-linecap="round"/>' +
          '</g>',
      },
    },
    {
      id: 'E6',
      key: 'blue',
      name: '蛋小蓝',
      title: '高冷小霸总',
      bodyTop: '#a5e5ff',
      bodyMid: '#4cb5f5',
      bodyBot: '#1d7cd1',
      rimColor: '#e0f2fe',
      cheek: '#ff8da6',
      accent: '#38bdf8',
      backSvg: '',
      frontSvg:
        '<path d="M27 31 Q50 16 73 31 Q50 26 27 31 Z" fill="#1e40af" stroke="#93c5fd" stroke-width="1.6"/>' +
        '<polygon points="50,12 52,17 58,17 53,20.5 55,26 50,22.5 45,26 47,20.5 42,17 48,17" fill="#fde047" stroke="#b45309" stroke-width="1"/>',
      faceOpts: {
        eyeColor: '#0f1f38',
        blush: '#ff8da6',
        defaultFace:
          '<g class="eggy-face-group eggy-eyes-blink">' +
            // Official cool aloof half-lidded eyes + confident smirk
            '<path d="M32 50 L44 51.5" stroke="#0f1f38" stroke-width="2.6" stroke-linecap="round"/>' +
            '<path d="M68 50 L56 51.5" stroke="#0f1f38" stroke-width="2.6" stroke-linecap="round"/>' +
            '<ellipse cx="38" cy="55.5" rx="4.4" ry="4.4" fill="#0f1f38"/>' +
            '<ellipse cx="62" cy="55.5" rx="4.4" ry="4.4" fill="#0f1f38"/>' +
            '<circle cx="36.8" cy="53.8" r="1.6" fill="#ffffff"/>' +
            '<circle cx="60.8" cy="53.8" r="1.6" fill="#ffffff"/>' +
            '<path d="M44 64 Q52 66.5 58 61.5" fill="none" stroke="#0f1f38" stroke-width="2.5" stroke-linecap="round"/>' +
          '</g>',
      },
    },
    {
      id: 'E7',
      key: 'black',
      name: '蛋小黑',
      title: '反差萌黑蛋',
      bodyTop: '#5b6378',
      bodyMid: '#262b36',
      bodyBot: '#10131a',
      rimColor: '#94a3b8',
      cheek: '#f472b6',
      accent: '#a855f7',
      backSvg: '',
      frontSvg:
        '<polygon points="36,23 39,9 46.5,16 50,7 53.5,16 61,9 64,23" fill="#ffd43b" stroke="#b45309" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<circle cx="50" cy="16" r="2.4" fill="#ef4444"/>',
      faceOpts: {
        isDarkBody: true,
        eyeColor: '#1a1410',
        blush: '#f472b6',
        defaultFace:
          '<g class="eggy-face-group eggy-eyes-blink">' +
            '<ellipse cx="38" cy="54" rx="5.2" ry="4.8" fill="#ffe066"/>' +
            '<ellipse cx="62" cy="54" rx="5.2" ry="4.8" fill="#ffe066"/>' +
            '<circle cx="38" cy="54" r="2.3" fill="#18120c"/>' +
            '<circle cx="62" cy="54" r="2.3" fill="#18120c"/>' +
            '<circle cx="36.8" cy="52.5" r="1" fill="#ffffff"/>' +
            '<circle cx="60.8" cy="52.5" r="1" fill="#ffffff"/>' +
            '<path d="M43 63.5 Q50 68.5 58 62.5" fill="none" stroke="#ffe066" stroke-width="2.5" stroke-linecap="round"/>' +
          '</g>',
      },
    },
    {
      id: 'E8',
      key: 'panda',
      name: '熊猫蛋仔',
      title: '国宝萌蛋',
      bodyTop: '#ffffff',
      bodyMid: '#f3f4f6',
      bodyBot: '#d1d5db',
      rimColor: '#ffffff',
      cheek: '#ff8da6',
      accent: '#10b981',
      backSvg:
        '<circle cx="25" cy="24" r="10" fill="#1f2937"/>' +
        '<circle cx="75" cy="24" r="10" fill="#1f2937"/>',
      frontSvg:
        '<ellipse cx="77" cy="14" rx="7.5" ry="3.8" transform="rotate(-25 77 14)" fill="#22c55e" stroke="#15803d" stroke-width="1.3"/>',
      faceOpts: {
        eyeColor: '#1f2937',
        blush: '#ff8da6',
        defaultFace:
          '<g class="eggy-face-group eggy-eyes-blink">' +
            '<ellipse cx="37" cy="54" rx="8.4" ry="6.8" transform="rotate(-14 37 54)" fill="#1f2937"/>' +
            '<ellipse cx="63" cy="54" rx="8.4" ry="6.8" transform="rotate(14 63 54)" fill="#1f2937"/>' +
            '<circle cx="38" cy="53" r="2.5" fill="#ffffff"/>' +
            '<circle cx="62" cy="53" r="2.5" fill="#ffffff"/>' +
            '<ellipse cx="50" cy="59.5" rx="3.4" ry="2.2" fill="#1f2937"/>' +
            '<path d="M44 64 Q50 68.5 56 64" fill="none" stroke="#1f2937" stroke-width="2.4" stroke-linecap="round"/>' +
          '</g>',
      },
    },
  ];

  const BY_ID = Object.create(null);
  EGGY_CHARACTERS.forEach(function (c) { BY_ID[c.id] = c; });

  function getById(id) { return BY_ID[id] || null; }
  function isEggyId(val) { return !!(val && BY_ID[val]); }

  function resolveForPlayer(player, seatIndex) {
    if (player && isEggyId(player.avatar)) return BY_ID[player.avatar];
    const order = ['E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8'];
    return BY_ID[order[seatIndex % order.length]];
  }

  let uidSeq = 0;

  /**
   * Render a rich 3D-shaded Eggy Party character with dynamic facial expression & animated limbs!
   * @param {object|string} charOrId
   * @param {number} sizePx
   * @param {string} mood - 'idle' | 'thinking' | 'happy' | 'raise' | 'allin' | 'fold' | 'win'
   */
  function renderSvg(charOrId, sizePx, mood) {
    const c = typeof charOrId === 'string' ? (BY_ID[charOrId] || EGGY_CHARACTERS[0]) : (charOrId || EGGY_CHARACTERS[0]);
    const sz = sizePx || 78;
    const m = mood || 'idle';
    const gid = 'eg_' + c.key + '_' + (++uidSeq);
    const rimId = 'rim_' + c.key + '_' + uidSeq;

    return (
      '<svg class="eggy-svg eggy-mood-' + m + '" viewBox="0 0 100 108" width="' + sz + '" height="' + Math.round(sz * 1.08) + '" aria-label="' + c.name + '">' +
        '<defs>' +
          '<radialGradient id="' + gid + '" cx="35%" cy="24%" r="74%">' +
            '<stop offset="0%" stop-color="' + c.bodyTop + '"/>' +
            '<stop offset="56%" stop-color="' + c.bodyMid + '"/>' +
            '<stop offset="100%" stop-color="' + c.bodyBot + '"/>' +
          '</radialGradient>' +
          '<linearGradient id="' + rimId + '" x1="0%" y1="100%" x2="0%" y2="0%">' +
            '<stop offset="0%" stop-color="' + (c.rimColor || '#ffffff') + '" stop-opacity="0.45"/>' +
            '<stop offset="40%" stop-color="' + (c.rimColor || '#ffffff') + '" stop-opacity="0"/>' +
          '</linearGradient>' +
        '</defs>' +
        // Soft ambient occlusion shadow under feet
        '<ellipse class="eggy-shadow" cx="50" cy="101" rx="29" ry="5.8" fill="rgba(0,0,0,0.34)"/>' +
        // Back accessories (ears, tail, wool outer puffs)
        (c.backSvg || '') +
        // Floating round stubby Eggy feet (authentic Eggy Party capsule limbs!)
        '<ellipse class="eggy-foot-l" cx="35.5" cy="95" rx="9.5" ry="6.2" fill="' + c.bodyBot + '" stroke="rgba(0,0,0,0.2)" stroke-width="1.5"/>' +
        '<ellipse class="eggy-foot-r" cx="64.5" cy="95" rx="9.5" ry="6.2" fill="' + c.bodyBot + '" stroke="rgba(0,0,0,0.2)" stroke-width="1.5"/>' +
        // Floating round stubby Eggy hands (wave / clap / cheer!)
        '<ellipse class="eggy-arm-l" cx="12.5" cy="64" rx="8.8" ry="7.2" transform="rotate(-22 12.5 64)" fill="' + c.bodyMid + '" stroke="rgba(0,0,0,0.18)" stroke-width="1.6"/>' +
        '<ellipse class="eggy-arm-r" cx="87.5" cy="64" rx="8.8" ry="7.2" transform="rotate(22 87.5 64)" fill="' + c.bodyMid + '" stroke="rgba(0,0,0,0.18)" stroke-width="1.6"/>' +
        // Plump round blind-box Eggy body with 3D rim reflection
        '<path d="M50 17 C74 17, 88 41, 88 64 C88 85, 72 96, 50 96 C28 96, 12 85, 12 64 C12 41, 26 17, 50 17 Z" fill="url(#' + gid + ')" stroke="rgba(0,0,0,0.2)" stroke-width="2"/>' +
        '<path d="M50 17 C74 17, 88 41, 88 64 C88 85, 72 96, 50 96 C28 96, 12 85, 12 64 C12 41, 26 17, 50 17 Z" fill="url(#' + rimId + ')"/>' +
        // Soft toy-box glossy top highlight
        '<ellipse cx="35" cy="31" rx="12.5" ry="7" transform="rotate(-24 35 31)" fill="rgba(255,255,255,0.48)"/>' +
        '<circle cx="25" cy="41" r="3.2" fill="rgba(255,255,255,0.38)"/>' +
        // Character front accessories (face window, wool hood, palette, lightning bolt, bow, sprout, crown)
        (c.frontSvg || '') +
        // Dynamic mood-driven facial expression!
        buildFace(m, c.faceOpts) +
        // Foreground overlays (Dongdong's iconic red round glasses, 闪电阿存's crackling electric arcs!)
        (c.overlaySvg || '') +
      '</svg>'
    );
  }

  root.Holdem = root.Holdem || {};
  root.Holdem.Eggy = {
    LIST: EGGY_CHARACTERS,
    getById: getById,
    isEggyId: isEggyId,
    resolveForPlayer: resolveForPlayer,
    renderSvg: renderSvg,
  };
})(typeof window !== 'undefined' ? window : globalThis);

;
// === js/skins.js ===
(function (root) {
  'use strict';

  const SKINS = [
    {
      id: 'eggy',
      name: '蛋仔派对',
      en: 'EGGY PARTY TABLE',
      tag: '人气盲盒风',
      isEggyTheme: true,
      desc: 'Dongdong羊、闪电狗、蛋小黄、蛋小绿齐聚盲盒圆桌！每个座位坐着会蹦跳的立体蛋仔',
      previewGradient: 'linear-gradient(135deg, #fbbf24 0%, #fb7185 52%, #38bdf8 100%)',
      accent: '#ffd026',
      watermarkMain: 'EGGY PARTY POKER',
      watermarkSub: 'DONGDONG · SHANDIAN · ORIGINAL EGGIES',
      aiCast: [
        { name: 'Dongdong羊', title: '小画家紧凶', avatar: 'E2' },
        { name: '闪电阿存', title: '电光闪电狗', avatar: 'E3' },
        { name: '蛋小绿', title: '稳健元气', avatar: 'E4' },
        { name: '蛋小粉', title: '甜心跟注', avatar: 'E5' },
        { name: '蛋小蓝', title: '高冷算牌', avatar: 'E6' },
      ],
    },
    {
      id: 'tavern',
      name: '暗夜酒馆',
      en: "LIAR'S TAVERN",
      tag: '骗子酒馆风',
      isEggyTheme: false,
      desc: '摇曳烛火、斑驳橡木圆桌与复古塔罗牌背，沉浸式暗黑酒馆心理对赌',
      previewGradient: 'linear-gradient(135deg, #2d1810 0%, #5c2a18 45%, #1a0f0a 100%)',
      accent: '#f59e0b',
      watermarkMain: "LIAR'S TAVERN",
      watermarkSub: "NO-LIMIT HOLD'EM · EST. 1924",
      aiCast: [
        { name: '疤面孤狼', title: '冷血紧凶', avatar: '🐺' },
        { name: '红桃狐狸', title: '魅影诈唬', avatar: '🦊' },
        { name: '独眼蛮牛', title: '铁壁磐石', avatar: '🐂' },
        { name: '酒馆柴犬', title: '头铁跟注', avatar: '🐕' },
        { name: '礼帽渡鸦', title: '算牌老千', avatar: '🐦‍⬛' },
      ],
    },
    {
      id: 'noir',
      name: '午夜赌场',
      en: 'MONTE CARLO NOIR',
      tag: '经典豪赌',
      isEggyTheme: false,
      desc: '祖母绿丝绒桌布、胡桃木描金护栏与顶灯聚光，还原摩纳哥贵宾厅',
      previewGradient: 'linear-gradient(135deg, #0d4a2d 0%, #197448 50%, #071e14 100%)',
      accent: '#e6b84c',
      watermarkMain: "ROYAL HOLD'EM",
      watermarkSub: 'MONTE CARLO VIP LOUNGE',
      aiCast: [
        { name: '林远', title: '紧凶鲨鱼', avatar: '🦈' },
        { name: '苏晴', title: '松凶猎手', avatar: '🦊' },
        { name: '老陈', title: '稳健磐石', avatar: '🗿' },
        { name: '阿杰', title: '跟注达人', avatar: '🐼' },
        { name: '维克多', title: '职业牌手', avatar: '🎩' },
      ],
    },
    {
      id: 'cyber',
      name: '霓虹夜城',
      en: 'NEON TOKYO 2099',
      tag: '赛博朋克',
      isEggyTheme: false,
      desc: '黑曜石科技桌台、赛博青紫流光灯带与全息芯片卡背，未来地下牌局',
      previewGradient: 'linear-gradient(135deg, #121536 0%, #2a1859 50%, #091b2e 100%)',
      accent: '#38bdf8',
      watermarkMain: "CYBER HOLD'EM",
      watermarkSub: 'NIGHT CITY PROTOCOL // 2099',
      aiCast: [
        { name: '零号黑客', title: '算法鲨鱼', avatar: '🤖' },
        { name: '霓虹魅猫', title: '高频激进', avatar: '🐱' },
        { name: '重装义体', title: '钢板防守', avatar: '🦾' },
        { name: '数据幽灵', title: '极限诈唬', avatar: '👾' },
        { name: '赛博财阀', title: '深筹压制', avatar: '🕶️' },
      ],
    },
  ];

  function getSkin(id) {
    return SKINS.find(function (s) { return s.id === id; }) || SKINS[0];
  }

  root.Holdem = root.Holdem || {};
  root.Holdem.Skins = {
    LIST: SKINS,
    get: getSkin,
  };
})(typeof window !== 'undefined' ? window : globalThis);

;
// === js/evaluator.js ===
(function (root) {
  'use strict';

  const SUITS = ['s', 'h', 'd', 'c'];
  const SUIT_SYMBOLS = { s: '♠', h: '♥', d: '♦', c: '♣' };
  const SUIT_NAMES = { s: '黑桃', h: '红桃', d: '方块', c: '梅花' };
  const RANKS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

  const HAND_NAMES = [
    '高牌',
    '一对',
    '两对',
    '三条',
    '顺子',
    '同花',
    '葫芦',
    '四条',
    '同花顺',
    '皇家同花顺',
  ];

  const HAND_EN_NAMES = [
    'High Card',
    'One Pair',
    'Two Pair',
    'Three of a Kind',
    'Straight',
    'Flush',
    'Full House',
    'Four of a Kind',
    'Straight Flush',
    'Royal Flush',
  ];

  function rankLabel(rank) {
    if (rank === 14) return 'A';
    if (rank === 13) return 'K';
    if (rank === 12) return 'Q';
    if (rank === 11) return 'J';
    return String(rank);
  }

  function rankShort(rank) {
    if (rank === 10) return 'T';
    return rankLabel(rank);
  }

  function createCard(rank, suit) {
    return {
      rank: rank,
      suit: suit,
      id: rankShort(rank) + suit,
      label: rankLabel(rank),
      symbol: SUIT_SYMBOLS[suit],
      isRed: suit === 'h' || suit === 'd',
    };
  }

  function parseCard(str) {
    const s = str.trim();
    const suit = s[s.length - 1].toLowerCase();
    const rStr = s.slice(0, -1).toUpperCase();
    let rank;
    if (rStr === 'A') rank = 14;
    else if (rStr === 'K') rank = 13;
    else if (rStr === 'Q') rank = 12;
    else if (rStr === 'J') rank = 11;
    else if (rStr === 'T' || rStr === '10') rank = 10;
    else rank = parseInt(rStr, 10);
    return createCard(rank, suit);
  }

  function createDeck() {
    const deck = [];
    for (let i = 0; i < SUITS.length; i++) {
      for (let j = 0; j < RANKS.length; j++) {
        deck.push(createCard(RANKS[j], SUITS[i]));
      }
    }
    return deck;
  }

  function shuffleDeck(deck) {
    const arr = deck.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function encodeScore(category, tiebreakers) {
    let score = category;
    for (let i = 0; i < 5; i++) {
      score = score * 15 + (tiebreakers[i] || 0);
    }
    return score;
  }

  function describeHand(category, tb) {
    switch (category) {
      case 9:
        return '皇家同花顺';
      case 8:
        return '同花顺 (' + rankLabel(tb[0]) + '高)';
      case 7:
        return '四条 (' + rankLabel(tb[0]) + ')';
      case 6:
        return '葫芦 (' + rankLabel(tb[0]) + '带' + rankLabel(tb[1]) + ')';
      case 5:
        return '同花 (' + rankLabel(tb[0]) + '高)';
      case 4:
        return '顺子 (' + rankLabel(tb[0]) + '高)';
      case 3:
        return '三条 (' + rankLabel(tb[0]) + ')';
      case 2:
        return '两对 (' + rankLabel(tb[0]) + ' & ' + rankLabel(tb[1]) + ')';
      case 1:
        return '一对 (' + rankLabel(tb[0]) + ')';
      default:
        return '高牌 (' + rankLabel(tb[0]) + ')';
    }
  }

  function evaluate5(cards) {
    const sorted = cards.slice().sort(function (a, b) {
      return b.rank - a.rank;
    });
    const r0 = sorted[0].rank;
    const r1 = sorted[1].rank;
    const r2 = sorted[2].rank;
    const r3 = sorted[3].rank;
    const r4 = sorted[4].rank;

    const isFlush =
      sorted[0].suit === sorted[1].suit &&
      sorted[1].suit === sorted[2].suit &&
      sorted[2].suit === sorted[3].suit &&
      sorted[3].suit === sorted[4].suit;

    const allDistinct = r0 !== r1 && r1 !== r2 && r2 !== r3 && r3 !== r4;
    let isStraight = false;
    let straightHigh = 0;
    let isWheel = false;

    if (allDistinct) {
      if (r0 - r4 === 4) {
        isStraight = true;
        straightHigh = r0;
      } else if (r0 === 14 && r1 === 5 && r2 === 4 && r3 === 3 && r4 === 2) {
        isStraight = true;
        straightHigh = 5;
        isWheel = true;
      }
    }

    let category = 0;
    let tiebreakers = [0, 0, 0, 0, 0];
    let orderedCards = sorted;

    if (isFlush && isStraight) {
      category = straightHigh === 14 ? 9 : 8;
      tiebreakers = [straightHigh, 0, 0, 0, 0];
      if (isWheel) {
        orderedCards = [sorted[1], sorted[2], sorted[3], sorted[4], sorted[0]];
      }
    } else {
      const counts = Object.create(null);
      for (let i = 0; i < 5; i++) {
        const rk = sorted[i].rank;
        counts[rk] = (counts[rk] || 0) + 1;
      }
      const groups = Object.keys(counts)
        .map(function (k) {
          return { rank: parseInt(k, 10), count: counts[k] };
        })
        .sort(function (a, b) {
          if (b.count !== a.count) return b.count - a.count;
          return b.rank - a.rank;
        });

      if (groups[0].count === 4) {
        category = 7;
        tiebreakers = [groups[0].rank, groups[1].rank, 0, 0, 0];
      } else if (groups[0].count === 3 && groups[1].count === 2) {
        category = 6;
        tiebreakers = [groups[0].rank, groups[1].rank, 0, 0, 0];
      } else if (isFlush) {
        category = 5;
        tiebreakers = [r0, r1, r2, r3, r4];
      } else if (isStraight) {
        category = 4;
        tiebreakers = [straightHigh, 0, 0, 0, 0];
        if (isWheel) {
          orderedCards = [sorted[1], sorted[2], sorted[3], sorted[4], sorted[0]];
        }
      } else if (groups[0].count === 3) {
        category = 3;
        tiebreakers = [groups[0].rank, groups[1].rank, groups[2].rank, 0, 0];
      } else if (groups[0].count === 2 && groups[1].count === 2) {
        category = 2;
        tiebreakers = [groups[0].rank, groups[1].rank, groups[2].rank, 0, 0];
      } else if (groups[0].count === 2) {
        category = 1;
        tiebreakers = [groups[0].rank, groups[1].rank, groups[2].rank, groups[3].rank, 0];
      } else {
        category = 0;
        tiebreakers = [r0, r1, r2, r3, r4];
      }

      if (category !== 4 && category !== 5 && category !== 0) {
        const rankOrder = Object.create(null);
        for (let g = 0; g < groups.length; g++) {
          rankOrder[groups[g].rank] = g;
        }
        orderedCards = sorted.slice().sort(function (a, b) {
          if (rankOrder[a.rank] !== rankOrder[b.rank]) {
            return rankOrder[a.rank] - rankOrder[b.rank];
          }
          return b.rank - a.rank;
        });
      }
    }

    return {
      category: category,
      name: HAND_NAMES[category],
      enName: HAND_EN_NAMES[category],
      detail: describeHand(category, tiebreakers),
      tiebreakers: tiebreakers,
      score: encodeScore(category, tiebreakers),
      bestCards: orderedCards,
    };
  }

  function evaluateBest(cards) {
    const n = cards.length;
    if (n === 0) return null;

    if (n < 5) {
      const sorted = cards.slice().sort(function (a, b) {
        return b.rank - a.rank;
      });
      if (n === 2 && sorted[0].rank === sorted[1].rank) {
        const tb = [sorted[0].rank, 0, 0, 0, 0];
        return {
          category: 1,
          name: HAND_NAMES[1],
          enName: HAND_EN_NAMES[1],
          detail: '口袋对 (' + rankLabel(sorted[0].rank) + ')',
          tiebreakers: tb,
          score: encodeScore(1, tb),
          bestCards: sorted,
        };
      }
      const tb = [sorted[0].rank, sorted[1] ? sorted[1].rank : 0, 0, 0, 0];
      const suitedText = n === 2 && sorted[0].suit === sorted[1].suit ? ' 同花' : '';
      return {
        category: 0,
        name: HAND_NAMES[0],
        enName: HAND_EN_NAMES[0],
        detail: rankLabel(sorted[0].rank) + (sorted[1] ? rankLabel(sorted[1].rank) : '') + suitedText,
        tiebreakers: tb,
        score: encodeScore(0, tb),
        bestCards: sorted,
      };
    }

    if (n === 5) {
      return evaluate5(cards);
    }

    let best = null;
    for (let a = 0; a < n - 4; a++) {
      for (let b = a + 1; b < n - 3; b++) {
        for (let c = b + 1; c < n - 2; c++) {
          for (let d = c + 1; d < n - 1; d++) {
            for (let e = d + 1; e < n; e++) {
              const res = evaluate5([cards[a], cards[b], cards[c], cards[d], cards[e]]);
              if (!best || res.score > best.score) {
                best = res;
              }
            }
          }
        }
      }
    }
    return best;
  }

  function compareHands(evalA, evalB) {
    if (evalA.score > evalB.score) return 1;
    if (evalA.score < evalB.score) return -1;
    return 0;
  }

  // Chen-inspired preflop strength normalized to 0..1
  function evaluatePreflopStrength(c1, c2) {
    const hi = Math.max(c1.rank, c2.rank);
    const lo = Math.min(c1.rank, c2.rank);
    const suited = c1.suit === c2.suit;
    const paired = hi === lo;

    const baseTable = {
      14: 10,
      13: 8,
      12: 7,
      11: 6,
      10: 5,
      9: 4.5,
      8: 4,
      7: 3.5,
      6: 3,
      5: 2.5,
      4: 2,
      3: 1.5,
      2: 1,
    };

    let pts = baseTable[hi] || 1;
    if (paired) {
      pts = Math.max(5, pts * 2);
      if (hi === 5) pts += 0.5;
    } else {
      if (suited) pts += 2;
      const gap = hi - lo - 1;
      if (gap === 1) pts -= 1;
      else if (gap === 2) pts -= 2;
      else if (gap === 3) pts -= 4;
      else if (gap >= 4) pts -= 5;

      if (gap <= 1 && hi < 12) pts += 1;
    }

    // Clamp and normalize: AA = 20, 72o ~= -1.5
    const norm = (pts + 1.5) / 21.5;
    return Math.max(0.05, Math.min(1, norm));
  }

  function analyzeDraws(holeCards, communityCards) {
    if (!communityCards || communityCards.length < 3 || communityCards.length >= 5) {
      return { flushDraw: false, straightDraw: false, gutshot: false };
    }
    const all = holeCards.concat(communityCards);

    // Flush draw: 4 of same suit with at least 1 in holeCards
    const suitCount = { s: 0, h: 0, d: 0, c: 0 };
    const holeSuits = { s: 0, h: 0, d: 0, c: 0 };
    for (let i = 0; i < all.length; i++) suitCount[all[i].suit]++;
    for (let i = 0; i < holeCards.length; i++) holeSuits[holeCards[i].suit]++;
    let flushDraw = false;
    for (let i = 0; i < SUITS.length; i++) {
      const s = SUITS[i];
      if (suitCount[s] === 4 && holeSuits[s] >= 1) {
        flushDraw = true;
      }
    }

    // Straight draw check
    const rankSet = Object.create(null);
    for (let i = 0; i < all.length; i++) {
      rankSet[all[i].rank] = true;
      if (all[i].rank === 14) rankSet[1] = true;
    }
    let straightDraw = false;
    let gutshot = false;
    let outs = 0;
    for (let needed = 2; needed <= 14; needed++) {
      if (rankSet[needed]) continue;
      // Check if adding `needed` completes any 5-card straight
      let completes = false;
      for (let start = 1; start <= 10; start++) {
        let count = 0;
        let usesNeeded = false;
        for (let k = start; k < start + 5; k++) {
          const checkRank = k === 1 ? 14 : k;
          if (checkRank === needed) {
            count++;
            usesNeeded = true;
          } else if (rankSet[k]) {
            count++;
          }
        }
        if (count === 5 && usesNeeded) {
          completes = true;
          break;
        }
      }
      if (completes) outs++;
    }
    if (outs >= 2) straightDraw = true;
    else if (outs === 1) gutshot = true;

    return { flushDraw: flushDraw, straightDraw: straightDraw, gutshot: gutshot };
  }

  const Evaluator = {
    SUITS: SUITS,
    SUIT_SYMBOLS: SUIT_SYMBOLS,
    SUIT_NAMES: SUIT_NAMES,
    HAND_NAMES: HAND_NAMES,
    HAND_EN_NAMES: HAND_EN_NAMES,
    rankLabel: rankLabel,
    createCard: createCard,
    parseCard: parseCard,
    createDeck: createDeck,
    shuffleDeck: shuffleDeck,
    evaluate5: evaluate5,
    evaluateBest: evaluateBest,
    compareHands: compareHands,
    evaluatePreflopStrength: evaluatePreflopStrength,
    analyzeDraws: analyzeDraws,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = Evaluator;
  } else {
    root.Holdem = root.Holdem || {};
    root.Holdem.Evaluator = Evaluator;
  }
})(typeof window !== 'undefined' ? window : globalThis);

;
// === js/ai.js ===
(function (root) {
  'use strict';

  const Evaluator =
    typeof module !== 'undefined' && module.exports
      ? require('./evaluator.js')
      : root.Holdem.Evaluator;

  const AI_PROFILES = [
    {
      name: '林远',
      title: '紧凶鲨鱼',
      avatar: '🦈',
      tightness: 0.62,
      aggression: 0.72,
      bluffFreq: 0.14,
      callStation: 0.25,
    },
    {
      name: '苏晴',
      title: '松凶猎手',
      avatar: '🦊',
      tightness: 0.36,
      aggression: 0.80,
      bluffFreq: 0.24,
      callStation: 0.35,
    },
    {
      name: '老陈',
      title: '稳健磐石',
      avatar: '🗿',
      tightness: 0.74,
      aggression: 0.42,
      bluffFreq: 0.05,
      callStation: 0.20,
    },
    {
      name: '阿杰',
      title: '跟注达人',
      avatar: '🐼',
      tightness: 0.32,
      aggression: 0.35,
      bluffFreq: 0.10,
      callStation: 0.72,
    },
    {
      name: '维克多',
      title: '职业牌手',
      avatar: '🎩',
      tightness: 0.55,
      aggression: 0.68,
      bluffFreq: 0.18,
      callStation: 0.32,
    },
  ];

  function estimatePostflopStrength(holeCards, communityCards) {
    const combined = holeCards.concat(communityCards);
    const evalAll = Evaluator.evaluateBest(combined);
    const evalBoard = communityCards.length >= 5 ? Evaluator.evaluateBest(communityCards) : null;
    const draws = Evaluator.analyzeDraws(holeCards, communityCards);

    // Base strength by hand category
    let strength;
    switch (evalAll.category) {
      case 9: strength = 1.00; break;
      case 8: strength = 0.99; break;
      case 7: strength = 0.97; break;
      case 6: strength = 0.93; break;
      case 5: strength = 0.86 + (evalAll.tiebreakers[0] - 8) * 0.01; break;
      case 4: strength = 0.80 + (evalAll.tiebreakers[0] - 8) * 0.01; break;
      case 3: strength = 0.73 + (evalAll.tiebreakers[0] - 8) * 0.01; break;
      case 2: strength = 0.61 + (evalAll.tiebreakers[0] - 8) * 0.012; break;
      case 1: {
        // Distinguish top pair / overpair vs bottom pair vs board pair
        const boardRanks = communityCards.map(function (c) { return c.rank; }).sort(function (a, b) { return b - a; });
        const pairRank = evalAll.tiebreakers[0];
        const holeUsesPair = holeCards[0].rank === pairRank || holeCards[1].rank === pairRank;
        if (!holeUsesPair) {
          // Only board pair
          const kicker = Math.max(holeCards[0].rank, holeCards[1].rank);
          strength = 0.24 + (kicker / 14) * 0.12;
        } else if (pairRank > boardRanks[0]) {
          // Overpair
          strength = 0.63 + ((pairRank - 7) / 14) * 0.08;
        } else if (pairRank === boardRanks[0]) {
          // Top pair
          const kicker = holeCards[0].rank === pairRank ? holeCards[1].rank : holeCards[0].rank;
          strength = 0.52 + (kicker / 14) * 0.11;
        } else if (pairRank === boardRanks[1]) {
          // Middle pair
          strength = 0.42;
        } else {
          // Low pair
          strength = 0.34;
        }
        break;
      }
      default: {
        const hi = Math.max(holeCards[0].rank, holeCards[1].rank);
        strength = 0.12 + (hi / 14) * 0.14;
      }
    }

    // Penalize if the player is merely playing the board on the river
    if (evalBoard && evalAll.score === evalBoard.score && evalAll.category >= 1) {
      strength = Math.min(strength, 0.28);
    }

    // Add draw equity on flop/turn
    if (communityCards.length === 3) {
      if (draws.flushDraw) strength += 0.15;
      if (draws.straightDraw) strength += 0.12;
      else if (draws.gutshot) strength += 0.05;
    } else if (communityCards.length === 4) {
      if (draws.flushDraw) strength += 0.09;
      if (draws.straightDraw) strength += 0.07;
      else if (draws.gutshot) strength += 0.03;
    }

    return Math.max(0.05, Math.min(1.0, strength));
  }

  function roundToChipUnit(amount, unit) {
    if (!unit || unit <= 1) return Math.round(amount);
    return Math.max(unit, Math.round(amount / unit) * unit);
  }

  function decideAction(state, player) {
    const profile = player.profile || AI_PROFILES[0];
    const toCall = Math.max(0, state.currentBet - player.roundBet);
    const pot = Math.max(state.pot, state.bigBlind);
    const stack = player.chips;
    const canCheck = toCall === 0;

    // Position factor: later position gets slight boost
    const activeCount = state.players.filter(function (p) { return !p.folded && !p.out; }).length;
    const positionBonus = activeCount <= 3 ? 0.05 : 0;

    let strength;
    if (state.stage === 'preflop') {
      strength = Evaluator.evaluatePreflopStrength(player.cards[0], player.cards[1]) + positionBonus;
    } else {
      strength = estimatePostflopStrength(player.cards, state.communityCards) + positionBonus * 0.5;
    }

    // Small random variance so AI isn't robotic
    const noise = (Math.random() - 0.5) * 0.10;
    const effStrength = Math.max(0.02, Math.min(1.0, strength + noise));

    const potOdds = toCall > 0 ? toCall / (pot + toCall) : 0;
    const commitRatio = stack > 0 ? toCall / stack : 1;

    // Determine minimum legal raise total
    const minRaiseDelta = Math.max(state.minRaise, state.bigBlind);
    const minRaiseTotal = state.currentBet === 0 ? state.bigBlind : state.currentBet + minRaiseDelta;
    const maxTotal = player.roundBet + stack;
    const canRaise = maxTotal > state.currentBet && stack > toCall;

    // Helper to pick a sensible raise sizing
    function chooseRaiseAmount(multiplier) {
      const targetPot = pot + toCall;
      let desiredTotal;
      if (state.stage === 'preflop' && state.currentBet <= state.bigBlind) {
        desiredTotal = state.bigBlind * (2.5 + Math.random() * 1.2);
      } else {
        desiredTotal = state.currentBet + targetPot * multiplier;
      }
      desiredTotal = roundToChipUnit(desiredTotal, state.smallBlind);
      desiredTotal = Math.max(minRaiseTotal, desiredTotal);
      // If raising commits > 75% of stack, just go all-in
      if (desiredTotal - player.roundBet >= stack * 0.78) {
        return maxTotal;
      }
      return Math.min(maxTotal, desiredTotal);
    }

    // 1. Facing no bet (canCheck)
    if (canCheck) {
      const betThreshold = 0.50 + profile.tightness * 0.14 - profile.aggression * 0.14;
      if (canRaise && effStrength >= betThreshold) {
        // Occasionally slow-play monster hands on flop/turn
        if (effStrength > 0.88 && state.stage !== 'river' && Math.random() < 0.25) {
          return { type: 'check' };
        }
        const sizing = effStrength > 0.78 ? 0.65 + Math.random() * 0.35 : 0.45 + Math.random() * 0.25;
        return { type: 'raise', amount: chooseRaiseAmount(sizing) };
      }

      // Bluff bet
      if (canRaise && Math.random() < profile.bluffFreq * 0.85 && activeCount <= 4) {
        return { type: 'raise', amount: chooseRaiseAmount(0.5 + Math.random() * 0.25) };
      }

      return { type: 'check' };
    }

    // 2. Facing a bet (toCall > 0)
    // Very strong hand: raise or call
    const raiseThreshold = 0.68 + profile.tightness * 0.10 - profile.aggression * 0.12;
    if (canRaise && effStrength >= raiseThreshold && state.raisesThisRound < 3) {
      if (Math.random() < 0.65 + profile.aggression * 0.25) {
        const sizing = effStrength > 0.86 ? 0.85 : 0.6;
        return { type: 'raise', amount: chooseRaiseAmount(sizing) };
      }
      return { type: 'call' };
    }

    // Occasional semi-bluff / re-raise bluff
    if (
      canRaise &&
      state.raisesThisRound < 2 &&
      commitRatio < 0.35 &&
      Math.random() < profile.bluffFreq * 0.38
    ) {
      return { type: 'raise', amount: chooseRaiseAmount(0.65) };
    }

    // Call decision based on pot odds, hand strength, and personality
    const callThreshold =
      potOdds * 0.92 +
      profile.tightness * 0.24 -
      profile.callStation * 0.18 +
      (commitRatio > 0.5 ? 0.10 : 0);

    // Protect big blind cheaply preflop
    if (
      state.stage === 'preflop' &&
      toCall <= state.bigBlind &&
      effStrength >= 0.22 + profile.tightness * 0.12
    ) {
      return { type: 'call' };
    }

    if (effStrength >= callThreshold) {
      return { type: 'call' };
    }

    // Short stack desperate call if already heavily pot-committed
    if (toCall >= stack && effStrength >= 0.46 && pot > stack * 2.5) {
      return { type: 'call' };
    }

    return { type: 'fold' };
  }

  const AI = {
    PROFILES: AI_PROFILES,
    estimatePostflopStrength: estimatePostflopStrength,
    decideAction: decideAction,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = AI;
  } else {
    root.Holdem = root.Holdem || {};
    root.Holdem.AI = AI;
  }
})(typeof window !== 'undefined' ? window : globalThis);

;
// === js/advisor.js ===
(function (root) {
  'use strict';

  const Evaluator =
    typeof module !== 'undefined' && module.exports
      ? require('./evaluator.js')
      : root.Holdem.Evaluator;

  const SUIT_TO_INT = { s: 0, h: 1, d: 2, c: 3 };
  const STRAIGHT_MASKS = [
    { mask: 0x7c00, high: 14 }, // A K Q J T
    { mask: 0x3e00, high: 13 }, // K Q J T 9
    { mask: 0x1f00, high: 12 }, // Q J T 9 8
    { mask: 0x0f80, high: 11 }, // J T 9 8 7
    { mask: 0x07c0, high: 10 }, // T 9 8 7 6
    { mask: 0x03e0, high: 9 },  // 9 8 7 6 5
    { mask: 0x01f0, high: 8 },  // 8 7 6 5 4
    { mask: 0x00f8, high: 7 },  // 7 6 5 4 3
    { mask: 0x007c, high: 6 },  // 6 5 4 3 2
    { mask: 0x003e, high: 5 },  // 5 4 3 2 A (bit 1 = Ace low)
  ];

  // Reusable scratch buffers for zero-allocation Monte Carlo
  const RC = new Int32Array(15);
  const SC = new Int32Array(4);
  const SM = new Int32Array(4);

  function findStraightHigh(mask) {
    for (let i = 0; i < 10; i++) {
      if ((mask & STRAIGHT_MASKS[i].mask) === STRAIGHT_MASKS[i].mask) {
        return STRAIGHT_MASKS[i].high;
      }
    }
    return 0;
  }

  // O(1) fast 7-card evaluator returning comparable 24-bit integer score
  function fastEval7(r0, s0, r1, s1, bR, bS) {
    RC.fill(0);
    SC[0] = SC[1] = SC[2] = SC[3] = 0;
    SM[0] = SM[1] = SM[2] = SM[3] = 0;
    let allMask = 0;

    // Add 2 hole cards
    RC[r0]++; SC[s0]++; SM[s0] |= (1 << r0); allMask |= (1 << r0);
    if (r0 === 14) { SM[s0] |= 2; allMask |= 2; }
    RC[r1]++; SC[s1]++; SM[s1] |= (1 << r1); allMask |= (1 << r1);
    if (r1 === 14) { SM[s1] |= 2; allMask |= 2; }

    // Add 5 board cards
    for (let i = 0; i < 5; i++) {
      const r = bR[i];
      const s = bS[i];
      RC[r]++;
      SC[s]++;
      const bit = 1 << r;
      SM[s] |= bit;
      allMask |= bit;
      if (r === 14) {
        SM[s] |= 2;
        allMask |= 2;
      }
    }

    // Check flush & straight flush
    let flushSuit = -1;
    for (let s = 0; s < 4; s++) {
      if (SC[s] >= 5) {
        flushSuit = s;
        const sfHigh = findStraightHigh(SM[s]);
        if (sfHigh > 0) {
          return (8 << 20) | sfHigh;
        }
        break;
      }
    }

    let quad = 0;
    let trip1 = 0, trip2 = 0;
    let pair1 = 0, pair2 = 0;
    let k1 = 0, k2 = 0, k3 = 0, k4 = 0, k5 = 0;
    let kCount = 0;

    for (let r = 14; r >= 2; r--) {
      const c = RC[r];
      if (c === 4) {
        quad = r;
      } else if (c === 3) {
        if (!trip1) trip1 = r;
        else if (!trip2) trip2 = r;
      } else if (c === 2) {
        if (!pair1) pair1 = r;
        else if (!pair2) pair2 = r;
      } else if (c === 1) {
        if (kCount === 0) k1 = r;
        else if (kCount === 1) k2 = r;
        else if (kCount === 2) k3 = r;
        else if (kCount === 3) k4 = r;
        else if (kCount === 4) k5 = r;
        kCount++;
      }
    }

    // Four of a Kind
    if (quad) {
      let kicker = 0;
      for (let r = 14; r >= 2; r--) {
        if (r !== quad && RC[r] > 0) { kicker = r; break; }
      }
      return (7 << 20) | (quad << 16) | (kicker << 12);
    }

    // Full House
    if (trip1 && (trip2 || pair1)) {
      const fhPair = trip2 > pair1 ? trip2 : pair1;
      return (6 << 20) | (trip1 << 16) | (fhPair << 12);
    }

    // Flush
    if (flushSuit !== -1) {
      const fMask = SM[flushSuit];
      let fScore = 5 << 20;
      let shift = 16;
      for (let r = 14; r >= 2 && shift >= 0; r--) {
        if (fMask & (1 << r)) {
          fScore |= (r << shift);
          shift -= 4;
        }
      }
      return fScore;
    }

    // Straight
    const stHigh = findStraightHigh(allMask);
    if (stHigh > 0) {
      return (4 << 20) | stHigh;
    }

    // Three of a Kind
    if (trip1) {
      return (3 << 20) | (trip1 << 16) | (k1 << 12) | (k2 << 8);
    }

    // Two Pair
    if (pair1 && pair2) {
      let kicker = k1;
      // Could have a 3rd pair higher than k1
      for (let r = 14; r >= 2; r--) {
        if (r !== pair1 && r !== pair2 && RC[r] > 0) { kicker = r; break; }
      }
      return (2 << 20) | (pair1 << 16) | (pair2 << 12) | (kicker << 8);
    }

    // One Pair
    if (pair1) {
      return (1 << 20) | (pair1 << 16) | (k1 << 12) | (k2 << 8) | (k3 << 4);
    }

    // High Card
    return (k1 << 16) | (k2 << 12) | (k3 << 8) | (k4 << 4) | k5;
  }

  // Fast Monte Carlo Equity estimator vs N opponents
  function estimateEquity(holeCards, communityCards, numOpponents, iterations) {
    const iters = iterations || 700;
    const oppCount = Math.max(1, numOpponents);
    const knownIds = new Set();
    for (let i = 0; i < holeCards.length; i++) knownIds.add(holeCards[i].id);
    for (let i = 0; i < communityCards.length; i++) knownIds.add(communityCards[i].id);

    const remR = [];
    const remS = [];
    const suits = ['s', 'h', 'd', 'c'];
    for (let s = 0; s < 4; s++) {
      for (let r = 2; r <= 14; r++) {
        const id = (r === 14 ? 'A' : r === 13 ? 'K' : r === 12 ? 'Q' : r === 11 ? 'J' : r === 10 ? 'T' : String(r)) + suits[s];
        if (!knownIds.has(id)) {
          remR.push(r);
          remS.push(s);
        }
      }
    }

    const totalRem = remR.length;
    const h0r = holeCards[0].rank, h0s = SUIT_TO_INT[holeCards[0].suit];
    const h1r = holeCards[1].rank, h1s = SUIT_TO_INT[holeCards[1].suit];
    const boardLen = communityCards.length;
    const neededBoard = 5 - boardLen;
    const drawCount = neededBoard + oppCount * 2;

    const bR = new Int32Array(5);
    const bS = new Int32Array(5);
    for (let i = 0; i < boardLen; i++) {
      bR[i] = communityCards[i].rank;
      bS[i] = SUIT_TO_INT[communityCards[i].suit];
    }

    const idxPool = new Int32Array(totalRem);
    for (let i = 0; i < totalRem; i++) idxPool[i] = i;

    let winPoints = 0;
    let tieCount = 0;

    for (let t = 0; t < iters; t++) {
      // Partial Fisher-Yates for drawCount cards
      for (let k = 0; k < drawCount; k++) {
        const j = k + Math.floor(Math.random() * (totalRem - k));
        const tmp = idxPool[k];
        idxPool[k] = idxPool[j];
        idxPool[j] = tmp;
      }

      let cursor = 0;
      for (let b = boardLen; b < 5; b++) {
        const cardIdx = idxPool[cursor++];
        bR[b] = remR[cardIdx];
        bS[b] = remS[cardIdx];
      }

      const heroScore = fastEval7(h0r, h0s, h1r, h1s, bR, bS);
      let beaten = false;
      let ties = 0;

      for (let o = 0; o < oppCount; o++) {
        const c1 = idxPool[cursor++];
        const c2 = idxPool[cursor++];
        const oppScore = fastEval7(remR[c1], remS[c1], remR[c2], remS[c2], bR, bS);
        if (oppScore > heroScore) {
          beaten = true;
          break;
        } else if (oppScore === heroScore) {
          ties++;
        }
      }

      if (!beaten) {
        if (ties === 0) {
          winPoints += 1;
        } else {
          winPoints += 1 / (ties + 1);
          tieCount++;
        }
      }
    }

    return {
      equity: winPoints / iters,
      tieRate: tieCount / iters,
    };
  }

  function getPositionInfo(engine, playerIndex) {
    const activeOrder = [];
    const n = engine.players.length;
    for (let off = 1; off <= n; off++) {
      const idx = (engine.dealerIndex + off) % n;
      if (!engine.players[idx].out) activeOrder.push(idx);
    }
    const count = activeOrder.length;
    const posIdx = activeOrder.indexOf(playerIndex);

    if (count === 2) {
      return playerIndex === engine.dealerIndex
        ? { code: 'BTN/SB', label: '庄位(小盲)', isLate: true }
        : { code: 'BB', label: '大盲位', isLate: false };
    }

    if (playerIndex === engine.dealerIndex) return { code: 'BTN', label: '庄位 (有利)', isLate: true };
    if (posIdx === 0) return { code: 'SB', label: '小盲位 (不利)', isLate: false };
    if (posIdx === 1) return { code: 'BB', label: '大盲位 (不利)', isLate: false };
    if (posIdx === count - 2) return { code: 'CO', label: '关煞位 (有利)', isLate: true };
    if (posIdx === count - 3 && count >= 5) return { code: 'HJ', label: '中后位', isLate: true };
    return { code: 'UTG', label: '枪口位 (前位)', isLate: false };
  }

  function analyzeBoardTexture(communityCards) {
    if (!communityCards || communityCards.length < 3) {
      return { tag: '翻牌前', wet: false, paired: false, monotone: false };
    }
    const suitCounts = { s: 0, h: 0, d: 0, c: 0 };
    const rankCounts = Object.create(null);
    const ranks = [];
    for (let i = 0; i < communityCards.length; i++) {
      const c = communityCards[i];
      suitCounts[c.suit]++;
      rankCounts[c.rank] = (rankCounts[c.rank] || 0) + 1;
      ranks.push(c.rank);
    }
    const maxSuit = Math.max(suitCounts.s, suitCounts.h, suitCounts.d, suitCounts.c);
    const paired = Object.keys(rankCounts).some(function (k) { return rankCounts[k] >= 2; });
    ranks.sort(function (a, b) { return a - b; });
    let connected = 0;
    for (let i = 1; i < ranks.length; i++) {
      if (ranks[i] - ranks[i - 1] <= 2 && ranks[i] !== ranks[i - 1]) connected++;
    }
    const monotone = maxSuit >= 3;
    const wet = maxSuit >= 2 && connected >= 1;
    let tag = '干燥牌面';
    if (monotone) tag = '同花危险面';
    else if (paired && wet) tag = '公对湿润面';
    else if (paired) tag = '公对牌面';
    else if (wet) tag = '听牌湿润面';
    return { tag: tag, wet: wet || monotone, paired: paired, monotone: monotone };
  }

  function roundChip(val, unit) {
    const u = Math.max(1, unit || 10);
    return Math.max(u, Math.round(val / u) * u);
  }

  function getAdvice(engine, playerIndex) {
    const idx = playerIndex !== undefined ? playerIndex : 0;
    const hero = engine.players[idx];
    const avail = engine.getAvailableActions(idx);
    if (!hero || !avail || hero.cards.length < 2) return null;

    const opponentsInHand = engine.players.filter(function (p) {
      return p.id !== idx && !p.out && !p.folded;
    });
    const numOpps = Math.max(1, opponentsInHand.length);
    const toCall = avail.callAmount;
    const pot = Math.max(engine.pot, engine.bigBlind);
    const potOdds = toCall > 0 ? toCall / (pot + toCall) : 0;

    // Effective stack & SPR
    const maxOppStack = opponentsInHand.reduce(function (m, p) {
      return Math.max(m, p.chips + p.roundBet);
    }, 0);
    const effStack = Math.min(hero.chips + hero.roundBet, maxOppStack || hero.chips);
    const spr = pot > 0 ? effStack / pot : 10;

    const pos = getPositionInfo(engine, idx);
    const texture = analyzeBoardTexture(engine.communityCards);
    const draws = Evaluator.analyzeDraws(hero.cards, engine.communityCards);
    const handEval = Evaluator.evaluateBest(hero.cards.concat(engine.communityCards));

    // True Monte Carlo equity
    const sim = estimateEquity(hero.cards, engine.communityCards, numOpps, 700);
    const equity = sim.equity;
    const fairShare = 1 / (numOpps + 1);

    // Inspect opponents' tendencies (exploitative factor)
    const raiser = opponentsInHand.find(function (p) {
      return p.lastActionType === 'raise' || p.lastActionType === 'allin';
    });
    const hasCallingStation = opponentsInHand.some(function (p) {
      return p.profile && p.profile.callStation >= 0.6;
    });
    const facingTightAggro = raiser && raiser.profile && raiser.profile.tightness >= 0.65;
    const facingLooseAggro = raiser && raiser.profile && raiser.profile.bluffFreq >= 0.20;

    // Range-adjusted effective equity: facing a tight player's raise reduces our equity against their narrowed range
    let adjEquity = equity;
    if (toCall > 0) {
      if (facingTightAggro) adjEquity -= 0.06;
      else if (facingLooseAggro) adjEquity += 0.04;
      if (engine.raisesThisRound >= 2) adjEquity -= 0.05; // 3-bet / 4-bet range is much stronger
    }
    if (pos.isLate) adjEquity += 0.025;
    adjEquity = Math.max(0.03, Math.min(0.98, adjEquity));

    const preflopStr = Evaluator.evaluatePreflopStrength(hero.cards[0], hero.cards[1]);
    const hasStrongDraw = draws.flushDraw || draws.straightDraw;
    const isShortStack = hero.chips <= engine.bigBlind * 12;

    // Calculate recommended raise sizing
    function calcOptimalSizing(ratio) {
      const potAfterCall = pot + toCall;
      let target;
      if (engine.stage === 'preflop' && engine.currentBet <= engine.bigBlind) {
        // Standard GTO open raise 2.5x - 3x BB (+1 BB per limper)
        const limpers = Math.max(0, Math.round((pot - engine.smallBlind - engine.bigBlind) / engine.bigBlind));
        target = engine.bigBlind * (2.5 + limpers * 0.8);
      } else if (engine.stage === 'preflop' && engine.currentBet > engine.bigBlind) {
        // 3-bet sizing: 3x IP, 3.5x OOP
        target = engine.currentBet * (pos.isLate ? 3.0 : 3.5);
      } else {
        target = avail.currentBet + potAfterCall * ratio;
      }
      target = roundChip(target, engine.smallBlind);
      target = Math.max(avail.minRaiseTotal, Math.min(avail.maxRaiseTotal, target));
      // Commit to all-in if >= 70% of stack
      if (target - hero.roundBet >= hero.chips * 0.72) {
        return avail.maxRaiseTotal;
      }
      return target;
    }

    let actionType = 'check';
    let actionLabel = '过牌';
    let recommendedAmount = 0;
    let mix = { raise: 0, call: 100, fold: 0 };
    const reasons = [];

    const eqPct = (equity * 100).toFixed(1) + '%';
    const oddsPct = (potOdds * 100).toFixed(1) + '%';

    if (avail.canCheck) {
      // Facing no bet: decide between Value Bet, Semi-Bluff, or Check (pot control / trap)
      const valueThreshold = Math.max(0.54, fairShare + 0.20);
      if (avail.canRaise && adjEquity >= valueThreshold) {
        // Monster hand occasional slowplay on dry board
        if (adjEquity >= 0.84 && !texture.wet && engine.stage !== 'river' && Math.random() < 0.2) {
          actionType = 'check';
          actionLabel = '过牌设陷阱';
          mix = { raise: 45, call: 55, fold: 0 };
          reasons.push('你在' + texture.tag + '持有绝对优势（胜率 ' + eqPct + '），可适度过牌诱导对手诈唬。');
        } else {
          const sizeRatio = texture.wet ? 0.72 : (adjEquity > 0.76 ? 0.66 : 0.45);
          recommendedAmount = calcOptimalSizing(sizeRatio);
          if (recommendedAmount >= avail.maxRaiseTotal) {
            actionType = 'allin';
            actionLabel = '全下 ' + recommendedAmount;
          } else {
            actionType = 'raise';
            actionLabel = (avail.currentBet === 0 ? '价值下注 ' : '加注至 ') + recommendedAmount;
          }
          mix = { raise: adjEquity > 0.72 ? 85 : 68, call: adjEquity > 0.72 ? 15 : 32, fold: 0 };
          reasons.push(
            '当前胜率高达 ' + eqPct + '（' + handEval.detail + '），' +
            (texture.wet ? '牌面较湿润需下注保护手牌并建立底池。' : '建议主动下注榨取对手弱牌跟注价值。')
          );
          if (hasCallingStation) {
            reasons.push('桌上有跟注型对手，价值下注尺度可适当偏大。');
          }
        }
      } else if (avail.canRaise && hasStrongDraw && engine.stage !== 'river' && (pos.isLate || numOpps <= 2)) {
        recommendedAmount = calcOptimalSizing(0.55);
        actionType = recommendedAmount >= avail.maxRaiseTotal ? 'allin' : 'raise';
        actionLabel = actionType === 'allin' ? '全下半诈唬 ' + recommendedAmount : '半诈唬下注 ' + recommendedAmount;
        mix = { raise: 62, call: 38, fold: 0 };
        const drawName = draws.flushDraw && draws.straightDraw ? '花顺双抽' : (draws.flushDraw ? '同花听牌' : '两头顺听牌');
        reasons.push('持有强听牌【' + drawName + '】（胜率 ' + eqPct + '），配合弃牌率进行半诈唬（Semi-Bluff）长期期望为正。');
      } else if (engine.stage === 'preflop' && avail.canRaise && (preflopStr >= 0.58 || (pos.isLate && preflopStr >= 0.46))) {
        recommendedAmount = calcOptimalSizing(0.66);
        actionType = recommendedAmount >= avail.maxRaiseTotal ? 'allin' : 'raise';
        actionLabel = '标准加注至 ' + recommendedAmount;
        mix = { raise: 78, call: 22, fold: 0 };
        reasons.push(pos.label + '起手牌质量优秀（胜率 ' + eqPct + '），GTO 策略建议主动加注隔离弱牌并掌握主动权。');
      } else {
        actionType = 'check';
        actionLabel = '过牌控池';
        mix = { raise: 12, call: 88, fold: 0 };
        reasons.push('当前牌力（胜率 ' + eqPct + '）属于中等或边缘摊牌价值，免费看牌控制底池风险是最优选择。');
      }
    } else {
      // Facing a bet (toCall > 0)
      const edge = adjEquity - potOdds;
      const evCall = equity * (pot + toCall) - (1 - equity) * toCall;

      // 1. Short-stack Push/Fold GTO zone
      if (isShortStack && avail.canRaise && (adjEquity >= 0.55 || (engine.stage === 'preflop' && preflopStr >= 0.62))) {
        actionType = 'allin';
        recommendedAmount = avail.maxRaiseTotal;
        actionLabel = '全下推入 ' + recommendedAmount;
        mix = { raise: 88, call: 12, fold: 0 };
        reasons.push('有效筹码偏短（SPR ' + spr.toFixed(1) + '），当前胜率 ' + eqPct + ' 进入短码全下（Push/Fold）盈利区间。');
      }
      // 2. Strong value raise / 3-bet
      else if (avail.canRaise && adjEquity >= Math.max(0.64, potOdds + 0.24) && engine.raisesThisRound < 3) {
        const sizeRatio = texture.wet ? 0.85 : 0.7;
        recommendedAmount = calcOptimalSizing(sizeRatio);
        actionType = recommendedAmount >= avail.maxRaiseTotal ? 'allin' : 'raise';
        actionLabel = actionType === 'allin' ? '全下反击 ' + recommendedAmount : '价值加注至 ' + recommendedAmount;
        mix = { raise: 76, call: 24, fold: 0 };
        reasons.push(
          '胜率 ' + eqPct + ' 显著领先于底池赔率 ' + oddsPct + '，' +
          (engine.stage === 'preflop' ? '建议 3-Bet 反加建立底池并缩小对手范围。' : '建议直接加注打价值，避免给对手免费买牌机会。')
        );
      }
      // 3. Profitable call (positive EV or strong implied odds with draws)
      else if (edge >= -0.02 || (hasStrongDraw && engine.stage !== 'river' && potOdds <= 0.34)) {
        actionType = 'call';
        actionLabel = avail.isCallAllIn ? '全下跟注 ' + toCall : '跟注 ' + toCall;
        const callFreq = edge >= 0.08 ? 82 : 64;
        const raiseFreq = avail.canRaise && hasStrongDraw ? 22 : (avail.canRaise && edge > 0.12 ? 15 : 4);
        mix = { raise: raiseFreq, call: callFreq, fold: Math.max(0, 100 - callFreq - raiseFreq) };
        if (edge >= 0) {
          reasons.push(
            '真实胜率 ' + eqPct + ' 高于所需底池赔率 ' + oddsPct +
            '（跟注期望收益 EV ≈ ' + (evCall >= 0 ? '+' : '') + Math.round(evCall) + '），属于清晰的正收益跟注。'
          );
        } else {
          reasons.push('持有强听牌且隐含赔率（Implied Odds）充足，跟注成本 ' + oddsPct + ' 在可接受范围内。');
        }
        if (facingLooseAggro) {
          reasons.push('对手【' + raiser.name + '】风格偏松凶、诈唬频率较高，跟注抓诈唬价值提升。');
        }
      }
      // 4. Disciplined Fold
      else {
        actionType = 'fold';
        actionLabel = '理智弃牌';
        const foldFreq = edge < -0.10 ? 92 : 76;
        mix = { raise: 0, call: 100 - foldFreq, fold: foldFreq };
        reasons.push(
          '面对下注需要至少 ' + oddsPct + ' 的胜率才保本，而当前胜率仅 ' + eqPct +
          '（EV ≈ ' + Math.round(evCall) + '），长期跟注为负期望。'
        );
        if (facingTightAggro) {
          reasons.push('对手【' + raiser.name + '】属稳健/紧凶型，主动加注往往代表极强牌力，果断弃牌可避免更大损失。');
        }
      }
    }

    return {
      actionType: actionType,
      actionLabel: actionLabel,
      recommendedAmount: recommendedAmount,
      equity: equity,
      potOdds: potOdds,
      spr: spr,
      position: pos,
      texture: texture,
      mix: mix,
      reason: reasons.join(' '),
      handDetail: handEval.detail,
    };
  }

  const Advisor = {
    fastEval7: fastEval7,
    estimateEquity: estimateEquity,
    getAdvice: getAdvice,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = Advisor;
  } else {
    root.Holdem = root.Holdem || {};
    root.Holdem.Advisor = Advisor;
  }
})(typeof window !== 'undefined' ? window : globalThis);

;
// === js/engine.js ===
(function (root) {
  'use strict';

  const Evaluator =
    typeof module !== 'undefined' && module.exports
      ? require('./evaluator.js')
      : root.Holdem.Evaluator;
  const AI =
    typeof module !== 'undefined' && module.exports
      ? require('./ai.js')
      : root.Holdem.AI;

  const STAGE_NAMES = {
    idle: '准备开局',
    preflop: '翻牌前 (Pre-Flop)',
    flop: '翻牌圈 (Flop)',
    turn: '转牌圈 (Turn)',
    river: '河牌圈 (River)',
    showdown: '摊牌结算 (Showdown)',
  };

  class HoldemEngine {
    constructor(options) {
      const opts = options || {};
      this.config = {
        playerCount: Math.max(2, Math.min(6, opts.playerCount || 6)),
        startingChips: opts.startingChips || 2000,
        smallBlind: opts.smallBlind || 10,
        bigBlind: opts.bigBlind || 20,
        blindIncreaseEvery: opts.blindIncreaseEvery || 0, // 0 = fixed blinds, else N hands
      };
      this.resetTournament(this.config);
    }

    resetTournament(newConfig) {
      if (newConfig) {
        this.config = Object.assign({}, this.config, newConfig);
      }
      this.smallBlind = this.config.smallBlind;
      this.bigBlind = this.config.bigBlind;
      this.handNumber = 0;
      this.dealerIndex = -1;
      this.deck = [];
      this.communityCards = [];
      this.stage = 'idle';
      this.pot = 0;
      this.pots = [];
      this.currentBet = 0;
      this.minRaise = this.bigBlind;
      this.raisesThisRound = 0;
      this.activeIndex = -1;
      this.sbIndex = -1;
      this.bbIndex = -1;
      this.winners = [];
      this.winningCardIds = new Set();
      this.logs = [];
      this.gameOver = null; // null | 'bust' | 'victory'
      this.runoutMode = false;

      this.players = [];
      this.players.push({
        id: 0,
        name: '你',
        title: '玩家',
        avatar: '😎',
        isHuman: true,
        profile: null,
        chips: this.config.startingChips,
        cards: [],
        roundBet: 0,
        totalContribution: 0,
        folded: false,
        allIn: false,
        out: false,
        hasActed: false,
        lastAction: '',
        lastActionType: '',
        handEval: null,
        wonAmount: 0,
      });

      const aiCount = this.config.playerCount - 1;
      for (let i = 0; i < aiCount; i++) {
        const prof = AI.PROFILES[i % AI.PROFILES.length];
        this.players.push({
          id: i + 1,
          name: prof.name,
          title: prof.title,
          avatar: prof.avatar,
          isHuman: false,
          profile: prof,
          chips: this.config.startingChips,
          cards: [],
          roundBet: 0,
          totalContribution: 0,
          folded: false,
          allIn: false,
          out: false,
          hasActed: false,
          lastAction: '',
          lastActionType: '',
          handEval: null,
          wonAmount: 0,
        });
      }
    }

    addLog(text, type) {
      this.logs.unshift({
        id: Date.now() + Math.random(),
        hand: this.handNumber,
        text: text,
        type: type || 'info',
      });
      if (this.logs.length > 80) {
        this.logs.length = 80;
      }
    }

    getActivePlayers() {
      return this.players.filter(function (p) {
        return !p.out;
      });
    }

    getInHandPlayers() {
      return this.players.filter(function (p) {
        return !p.out && !p.folded;
      });
    }

    getActionablePlayers() {
      return this.players.filter(function (p) {
        return !p.out && !p.folded && !p.allIn;
      });
    }

    nextSeatIndex(fromIndex, predicate) {
      const n = this.players.length;
      for (let offset = 1; offset <= n; offset++) {
        const idx = (fromIndex + offset) % n;
        if (predicate(this.players[idx], idx)) {
          return idx;
        }
      }
      return -1;
    }

    startHand() {
      // Mark busted players as out
      for (let i = 0; i < this.players.length; i++) {
        if (this.players[i].chips <= 0) {
          this.players[i].out = true;
        }
      }

      const active = this.getActivePlayers();
      if (this.players[0].out) {
        this.gameOver = 'bust';
        this.stage = 'idle';
        return { ok: false, reason: 'bust' };
      }
      if (active.length <= 1) {
        this.gameOver = 'victory';
        this.stage = 'idle';
        return { ok: false, reason: 'victory' };
      }

      this.handNumber++;
      if (
        this.config.blindIncreaseEvery > 0 &&
        this.handNumber > 1 &&
        (this.handNumber - 1) % this.config.blindIncreaseEvery === 0
      ) {
        this.smallBlind *= 2;
        this.bigBlind *= 2;
        this.addLog('盲注升级：' + this.smallBlind + ' / ' + this.bigBlind, 'system');
      }

      this.deck = Evaluator.shuffleDeck(Evaluator.createDeck());
      this.communityCards = [];
      this.stage = 'preflop';
      this.pot = 0;
      this.pots = [];
      this.currentBet = 0;
      this.minRaise = this.bigBlind;
      this.raisesThisRound = 0;
      this.winners = [];
      this.winningCardIds = new Set();
      this.runoutMode = false;

      for (let i = 0; i < this.players.length; i++) {
        const p = this.players[i];
        p.cards = [];
        p.roundBet = 0;
        p.totalContribution = 0;
        p.folded = p.out;
        p.allIn = false;
        p.hasActed = false;
        p.lastAction = '';
        p.lastActionType = '';
        p.handEval = null;
        p.wonAmount = 0;
      }

      // Advance dealer button
      if (this.dealerIndex === -1) {
        this.dealerIndex = Math.floor(Math.random() * this.players.length);
        if (this.players[this.dealerIndex].out) {
          this.dealerIndex = this.nextSeatIndex(this.dealerIndex, function (p) {
            return !p.out;
          });
        }
      } else {
        this.dealerIndex = this.nextSeatIndex(this.dealerIndex, function (p) {
          return !p.out;
        });
      }

      // Determine blinds (Heads-up vs 3+ players)
      const isHeadsUp = active.length === 2;
      if (isHeadsUp) {
        this.sbIndex = this.dealerIndex;
        this.bbIndex = this.nextSeatIndex(this.dealerIndex, function (p) {
          return !p.out;
        });
      } else {
        this.sbIndex = this.nextSeatIndex(this.dealerIndex, function (p) {
          return !p.out;
        });
        this.bbIndex = this.nextSeatIndex(this.sbIndex, function (p) {
          return !p.out;
        });
      }

      this.addLog('—— 第 ' + this.handNumber + ' 局开始 (盲注 ' + this.smallBlind + '/' + this.bigBlind + ') ——', 'header');

      // Deal 2 hole cards to each active player
      for (let r = 0; r < 2; r++) {
        for (let offset = 1; offset <= this.players.length; offset++) {
          const idx = (this.dealerIndex + offset) % this.players.length;
          if (!this.players[idx].out) {
            this.players[idx].cards.push(this.deck.pop());
          }
        }
      }

      // Post blinds
      this._postBlind(this.sbIndex, this.smallBlind, '小盲');
      this._postBlind(this.bbIndex, this.bigBlind, '大盲');
      this.currentBet = Math.max(
        this.players[this.sbIndex].roundBet,
        this.players[this.bbIndex].roundBet
      );
      this.minRaise = this.bigBlind;

      // Determine first actor preflop
      const firstPreflop = isHeadsUp
        ? this.sbIndex
        : this.nextSeatIndex(this.bbIndex, function (p) {
            return !p.out && !p.folded && !p.allIn;
          });

      // Check if someone is already all-in from blinds and no further betting is possible
      if (this._shouldAutoRunout()) {
        this.activeIndex = -1;
        this.runoutMode = true;
        return { ok: true, runout: true };
      }

      if (this.players[firstPreflop] && !this.players[firstPreflop].allIn) {
        this.activeIndex = firstPreflop;
      } else {
        this.activeIndex = this.nextSeatIndex(firstPreflop, function (p) {
          return !p.out && !p.folded && !p.allIn;
        });
      }

      return { ok: true, runout: false };
    }

    _postBlind(index, amount, label) {
      const p = this.players[index];
      const posted = Math.min(p.chips, amount);
      p.chips -= posted;
      p.roundBet += posted;
      p.totalContribution += posted;
      this.pot += posted;
      if (p.chips === 0) {
        p.allIn = true;
        p.lastAction = label + ' 全下 ' + posted;
        p.lastActionType = 'allin';
      } else {
        p.lastAction = label + ' ' + posted;
        p.lastActionType = 'blind';
      }
      this.addLog(p.name + ' 下注' + label + ' ' + posted, 'blind');
    }

    getAvailableActions(playerIndex) {
      const idx = playerIndex !== undefined ? playerIndex : this.activeIndex;
      const p = this.players[idx];
      if (!p || p.out || p.folded || p.allIn || this.stage === 'showdown' || this.stage === 'idle') {
        return null;
      }

      const toCall = Math.max(0, this.currentBet - p.roundBet);
      const canCheck = toCall === 0;
      const callAmount = Math.min(toCall, p.chips);
      const maxTotalBet = p.roundBet + p.chips;
      const minRaiseDelta = Math.max(this.minRaise, this.bigBlind);
      const minRaiseTotal =
        this.currentBet === 0 ? this.bigBlind : this.currentBet + minRaiseDelta;
      const canRaise = p.chips > toCall && maxTotalBet > this.currentBet;

      return {
        canFold: true,
        canCheck: canCheck,
        canCall: toCall > 0,
        callAmount: callAmount,
        isCallAllIn: toCall >= p.chips && p.chips > 0,
        canRaise: canRaise,
        minRaiseTotal: Math.min(minRaiseTotal, maxTotalBet),
        maxRaiseTotal: maxTotalBet,
        currentBet: this.currentBet,
        playerRoundBet: p.roundBet,
      };
    }

    applyAction(playerIndex, action) {
      if (playerIndex !== this.activeIndex || this.stage === 'showdown' || this.stage === 'idle') {
        return { ok: false, reason: 'not_active_turn' };
      }
      const p = this.players[playerIndex];
      const toCall = Math.max(0, this.currentBet - p.roundBet);
      const type = action.type;

      if (type === 'fold') {
        p.folded = true;
        p.hasActed = true;
        p.lastAction = '弃牌';
        p.lastActionType = 'fold';
        this.addLog(p.name + ' 弃牌', 'fold');
      } else if (type === 'check') {
        if (toCall > 0) {
          return { ok: false, reason: 'cannot_check' };
        }
        p.hasActed = true;
        p.lastAction = '过牌';
        p.lastActionType = 'check';
        this.addLog(p.name + ' 过牌', 'check');
      } else if (type === 'call') {
        const pay = Math.min(toCall, p.chips);
        p.chips -= pay;
        p.roundBet += pay;
        p.totalContribution += pay;
        this.pot += pay;
        p.hasActed = true;
        if (p.chips === 0) {
          p.allIn = true;
          p.lastAction = '全下 ' + p.roundBet;
          p.lastActionType = 'allin';
          this.addLog(p.name + ' 跟注并全下 (' + pay + ')', 'allin');
        } else {
          p.lastAction = '跟注 ' + pay;
          p.lastActionType = 'call';
          this.addLog(p.name + ' 跟注 ' + pay, 'call');
        }
      } else if (type === 'raise' || type === 'allin') {
        const maxTotal = p.roundBet + p.chips;
        let targetTotal = type === 'allin' ? maxTotal : Math.floor(action.amount || maxTotal);
        if (targetTotal > maxTotal) targetTotal = maxTotal;

        const minRaiseDelta = Math.max(this.minRaise, this.bigBlind);
        const minLegalTotal =
          this.currentBet === 0 ? this.bigBlind : this.currentBet + minRaiseDelta;

        // If target is below minLegalTotal and not all-in, clamp up to minLegalTotal (or maxTotal)
        if (targetTotal < minLegalTotal && targetTotal < maxTotal) {
          targetTotal = Math.min(minLegalTotal, maxTotal);
        }

        const pay = Math.max(0, targetTotal - p.roundBet);
        if (pay <= 0) {
          return this.applyAction(playerIndex, toCall > 0 ? { type: 'call' } : { type: 'check' });
        }

        const prevBet = this.currentBet;
        p.chips -= pay;
        p.roundBet += pay;
        p.totalContribution += pay;
        this.pot += pay;
        p.hasActed = true;

        const isAllIn = p.chips === 0;
        if (isAllIn) p.allIn = true;

        if (p.roundBet > prevBet) {
          const raiseDelta = p.roundBet - prevBet;
          const isFullRaise = prevBet === 0 || raiseDelta >= this.minRaise;
          this.currentBet = p.roundBet;
          this.raisesThisRound++;
          if (isFullRaise) {
            this.minRaise = Math.max(this.bigBlind, raiseDelta);
            // Reopen action for all other active non-all-in players
            for (let i = 0; i < this.players.length; i++) {
              if (i !== playerIndex && !this.players[i].out && !this.players[i].folded && !this.players[i].allIn) {
                this.players[i].hasActed = false;
              }
            }
          } else {
            // Short all-in: anyone facing more chips must act (call/fold)
            for (let i = 0; i < this.players.length; i++) {
              if (
                i !== playerIndex &&
                !this.players[i].out &&
                !this.players[i].folded &&
                !this.players[i].allIn &&
                this.players[i].roundBet < this.currentBet
              ) {
                this.players[i].hasActed = false;
              }
            }
          }
        }

        if (isAllIn) {
          p.lastAction = '全下 ' + p.roundBet;
          p.lastActionType = 'allin';
          this.addLog(p.name + ' 全下至 ' + p.roundBet + '！', 'allin');
        } else if (prevBet === 0) {
          p.lastAction = '下注 ' + p.roundBet;
          p.lastActionType = 'raise';
          this.addLog(p.name + ' 下注 ' + p.roundBet, 'raise');
        } else {
          p.lastAction = '加注至 ' + p.roundBet;
          p.lastActionType = 'raise';
          this.addLog(p.name + ' 加注至 ' + p.roundBet, 'raise');
        }
      } else {
        return { ok: false, reason: 'unknown_action' };
      }

      // Check if everyone else folded
      const inHand = this.getInHandPlayers();
      if (inHand.length === 1) {
        this._resolveFoldWin(inHand[0]);
        return { ok: true, handEnded: true, stageChanged: true };
      }

      // Check if current betting round is complete
      if (this._isBettingRoundComplete()) {
        if (this.stage === 'river') {
          this._resolveShowdown();
          return { ok: true, handEnded: true, stageChanged: true };
        }
        if (this._shouldAutoRunout()) {
          this.activeIndex = -1;
          this.runoutMode = true;
          return { ok: true, handEnded: false, stageChanged: false, startRunout: true };
        }
        this.advanceStage();
        return { ok: true, handEnded: false, stageChanged: true };
      }

      // Advance to next active player
      this.activeIndex = this.nextSeatIndex(playerIndex, function (pl) {
        return !pl.out && !pl.folded && !pl.allIn;
      });

      return { ok: true, handEnded: false, stageChanged: false };
    }

    _isBettingRoundComplete() {
      const actionable = this.getActionablePlayers();
      for (let i = 0; i < actionable.length; i++) {
        const p = actionable[i];
        if (!p.hasActed || p.roundBet !== this.currentBet) {
          return false;
        }
      }
      return true;
    }

    _shouldAutoRunout() {
      const inHand = this.getInHandPlayers();
      if (inHand.length <= 1) return false;
      const actionable = this.getActionablePlayers();
      // If 0 actionable players, OR 1 actionable player who has already matched currentBet
      if (actionable.length === 0) return true;
      if (actionable.length === 1 && actionable[0].roundBet >= this.currentBet) {
        return true;
      }
      return false;
    }

    // Advance one street (used both normally and step-by-step during all-in runout)
    advanceStage() {
      // Clear round bets and reset action flags
      for (let i = 0; i < this.players.length; i++) {
        const p = this.players[i];
        p.roundBet = 0;
        p.hasActed = false;
        if (!p.folded && !p.allIn && !p.out) {
          p.lastAction = '';
          p.lastActionType = '';
        }
      }
      this.currentBet = 0;
      this.minRaise = this.bigBlind;
      this.raisesThisRound = 0;

      if (this.stage === 'preflop') {
        this.stage = 'flop';
        this.deck.pop(); // burn
        this.communityCards.push(this.deck.pop(), this.deck.pop(), this.deck.pop());
        this.addLog(
          '翻牌：' + this.communityCards.map(function (c) { return c.symbol + c.label; }).join(' '),
          'street'
        );
      } else if (this.stage === 'flop') {
        this.stage = 'turn';
        this.deck.pop(); // burn
        const card = this.deck.pop();
        this.communityCards.push(card);
        this.addLog('转牌：' + card.symbol + card.label, 'street');
      } else if (this.stage === 'turn') {
        this.stage = 'river';
        this.deck.pop(); // burn
        const card = this.deck.pop();
        this.communityCards.push(card);
        this.addLog('河牌：' + card.symbol + card.label, 'street');
      } else if (this.stage === 'river') {
        this._resolveShowdown();
        return { showdown: true };
      }

      if (this.runoutMode || this._shouldAutoRunout()) {
        this.runoutMode = true;
        this.activeIndex = -1;
        return { showdown: false, runout: true };
      }

      // First to act post-flop: first active player left of dealer
      this.activeIndex = this.nextSeatIndex(this.dealerIndex, function (pl) {
        return !pl.out && !pl.folded && !pl.allIn;
      });
      return { showdown: false, runout: false };
    }

    calculatePots() {
      const levelsSet = new Set();
      for (let i = 0; i < this.players.length; i++) {
        if (this.players[i].totalContribution > 0) {
          levelsSet.add(this.players[i].totalContribution);
        }
      }
      const levels = Array.from(levelsSet).sort(function (a, b) {
        return a - b;
      });

      const rawPots = [];
      let prevLevel = 0;
      for (let li = 0; li < levels.length; li++) {
        const lvl = levels[li];
        let amount = 0;
        const eligibleIds = [];
        for (let i = 0; i < this.players.length; i++) {
          const p = this.players[i];
          const slice = Math.max(0, Math.min(p.totalContribution, lvl) - prevLevel);
          amount += slice;
          if (!p.folded && !p.out && p.totalContribution >= lvl) {
            eligibleIds.push(p.id);
          }
        }
        if (amount > 0 && eligibleIds.length > 0) {
          const key = eligibleIds.join(',');
          const last = rawPots[rawPots.length - 1];
          if (last && last.key === key) {
            last.amount += amount;
          } else {
            rawPots.push({
              key: key,
              amount: amount,
              eligibleIds: eligibleIds,
            });
          }
        }
        prevLevel = lvl;
      }

      return rawPots.map(function (pot, idx) {
        return {
          name: idx === 0 ? '主池' : '边池 ' + idx,
          amount: pot.amount,
          eligibleIds: pot.eligibleIds,
          isUncalled: pot.eligibleIds.length === 1,
        };
      });
    }

    _resolveFoldWin(winner) {
      this.stage = 'showdown';
      this.activeIndex = -1;
      this.runoutMode = false;
      winner.chips += this.pot;
      winner.wonAmount = this.pot;
      this.pots = [{ name: '主池', amount: this.pot, eligibleIds: [winner.id] }];
      this.winners = [
        {
          playerId: winner.id,
          name: winner.name,
          amount: this.pot,
          handDetail: '其余玩家弃牌',
          potName: '底池',
        },
      ];
      this.addLog(winner.name + ' 赢得底池 ' + this.pot + '（对手全部弃牌）', 'win');
      this._checkTournamentEnd();
    }

    _resolveShowdown() {
      this.stage = 'showdown';
      this.activeIndex = -1;
      this.runoutMode = false;

      const inHand = this.getInHandPlayers();
      for (let i = 0; i < inHand.length; i++) {
        const p = inHand[i];
        p.handEval = Evaluator.evaluateBest(p.cards.concat(this.communityCards));
      }

      const pots = this.calculatePots();
      this.pots = pots;
      const winSummaryMap = Object.create(null);
      const winningCardIds = new Set();

      // Build seat order starting left of dealer for odd chip distribution
      const seatOrder = [];
      for (let offset = 1; offset <= this.players.length; offset++) {
        seatOrder.push((this.dealerIndex + offset) % this.players.length);
      }

      for (let pi = 0; pi < pots.length; pi++) {
        const pot = pots[pi];
        if (pot.eligibleIds.length === 1) {
          // Uncalled excess chips returned to sole contributor
          const sole = this.players[pot.eligibleIds[0]];
          sole.chips += pot.amount;
          sole.wonAmount += pot.amount;
          if (!winSummaryMap[sole.id]) {
            winSummaryMap[sole.id] = {
              playerId: sole.id,
              name: sole.name,
              amount: 0,
              handDetail: sole.handEval ? sole.handEval.detail : '',
              potNames: [],
            };
          }
          winSummaryMap[sole.id].amount += pot.amount;
          winSummaryMap[sole.id].potNames.push('退回未跟注');
          continue;
        }

        let bestScore = -1;
        let potWinners = [];
        for (let ei = 0; ei < pot.eligibleIds.length; ei++) {
          const p = this.players[pot.eligibleIds[ei]];
          const sc = p.handEval.score;
          if (sc > bestScore) {
            bestScore = sc;
            potWinners = [p];
          } else if (sc === bestScore) {
            potWinners.push(p);
          }
        }

        // Order tied winners by clockwise distance from dealer for odd chips
        potWinners.sort(function (a, b) {
          return seatOrder.indexOf(a.id) - seatOrder.indexOf(b.id);
        });

        const baseShare = Math.floor(pot.amount / potWinners.length);
        let remainder = pot.amount % potWinners.length;

        for (let wi = 0; wi < potWinners.length; wi++) {
          const w = potWinners[wi];
          const share = baseShare + (remainder > 0 ? 1 : 0);
          if (remainder > 0) remainder--;
          w.chips += share;
          w.wonAmount += share;

          if (pi === 0 && w.handEval && w.handEval.bestCards) {
            for (let ci = 0; ci < w.handEval.bestCards.length; ci++) {
              winningCardIds.add(w.handEval.bestCards[ci].id);
            }
          }

          if (!winSummaryMap[w.id]) {
            winSummaryMap[w.id] = {
              playerId: w.id,
              name: w.name,
              amount: 0,
              handDetail: w.handEval.detail,
              potNames: [],
            };
          }
          winSummaryMap[w.id].amount += share;
          winSummaryMap[w.id].potNames.push(pot.name);
        }
      }

      this.winningCardIds = winningCardIds;
      this.winners = Object.keys(winSummaryMap).map(function (k) {
        const entry = winSummaryMap[k];
        return {
          playerId: entry.playerId,
          name: entry.name,
          amount: entry.amount,
          handDetail: entry.handDetail,
          potName: entry.potNames.join(' + '),
        };
      });

      for (let i = 0; i < this.winners.length; i++) {
        const w = this.winners[i];
        this.addLog(
          w.name + ' 凭【' + w.handDetail + '】赢得 ' + w.amount + ' (' + w.potName + ')',
          'win'
        );
      }

      this._checkTournamentEnd();
    }

    _checkTournamentEnd() {
      const remainingWithChips = this.players.filter(function (p) {
        return p.chips > 0;
      });
      if (this.players[0].chips <= 0) {
        this.gameOver = 'bust';
      } else if (remainingWithChips.length === 1 && remainingWithChips[0].id === 0) {
        this.gameOver = 'victory';
      }
    }

    getHumanHandEval() {
      const human = this.players[0];
      if (!human || human.cards.length === 0) return null;
      return Evaluator.evaluateBest(human.cards.concat(this.communityCards));
    }

    getAIDecision(playerIndex) {
      const p = this.players[playerIndex];
      if (!p || p.isHuman) return null;
      return AI.decideAction(this, p);
    }

    getStageLabel() {
      return STAGE_NAMES[this.stage] || '';
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = HoldemEngine;
  } else {
    root.Holdem = root.Holdem || {};
    root.Holdem.Engine = HoldemEngine;
  }
})(typeof window !== 'undefined' ? window : globalThis);

;
// === js/sound.js ===
(function (root) {
  'use strict';

  class SoundManager {
    constructor() {
      this.enabled = true;
      this.ctx = null;
    }

    _ensureCtx() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(function () {});
      }
      return this.ctx;
    }

    playCard() {
      const ctx = this._ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const bufferSize = Math.floor(ctx.sampleRate * 0.06);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1800, now);
      filter.Q.value = 1.2;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    }

    playChip() {
      const ctx = this._ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const freqs = [2450, 3200];
      freqs.forEach(function (f, idx) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + idx * 0.025);
        gain.gain.setValueAtTime(0.1, now + idx * 0.025);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.025 + 0.07);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.025);
        osc.stop(now + idx * 0.025 + 0.075);
      });
    }

    playCheck() {
      const ctx = this._ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      [0, 0.08].forEach(function (delay) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(180, now + delay);
        osc.frequency.exponentialRampToValueAtTime(85, now + delay + 0.05);
        gain.gain.setValueAtTime(0.18, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.055);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + 0.06);
      });
    }

    playFold() {
      const ctx = this._ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(130, now + 0.12);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    }

    playAllIn() {
      const ctx = this._ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      [440, 554.37, 659.25].forEach(function (freq, i) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.055);
        gain.gain.setValueAtTime(0.12, now + i * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.055);
        osc.stop(now + i * 0.055 + 0.26);
      });
    }

    playWin() {
      const ctx = this._ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach(function (freq, i) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.075);
        gain.gain.setValueAtTime(0.13, now + i * 0.075);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.075 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.075);
        osc.stop(now + i * 0.075 + 0.36);
      });
    }
  }

  root.Holdem = root.Holdem || {};
  root.Holdem.Sound = new SoundManager();
})(typeof window !== 'undefined' ? window : globalThis);

;
// === js/multiplayer.js ===
(function (root) {
  'use strict';

  const Evaluator = root.Holdem.Evaluator;
  const AI = root.Holdem.AI;
  const Engine = root.Holdem.Engine;

  function getOrCreateUid() {
    try {
      let uid = sessionStorage.getItem('holdem_uid');
      if (!uid) {
        uid = 'u-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
        sessionStorage.setItem('holdem_uid', uid);
      }
      return uid;
    } catch (e) {
      return 'u-' + Math.random().toString(36).slice(2, 10);
    }
  }

  function genRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    for (let i = 0; i < 6; i++) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
  }

  function normalizeWsUrl(input, roomCode) {
    const trimmed = (input || '').trim();
    let url;
    if (!trimmed) {
      if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
        const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        url = proto + '//' + window.location.host + '/ws';
      } else {
        url = 'ws://localhost:8765/ws';
      }
    } else {
      url = trimmed.replace(/\/+$/, '');
      if (url.indexOf('https://') === 0) url = 'wss://' + url.slice(8);
      else if (url.indexOf('http://') === 0) url = 'ws://' + url.slice(7);
      else if (url.indexOf('ws://') !== 0 && url.indexOf('wss://') !== 0) {
        url = (url.indexOf('localhost') === 0 || /^\d+\./.test(url) ? 'ws://' : 'wss://') + url;
      }
      if (url.slice(-3) !== '/ws') url += '/ws';
    }
    if (roomCode) {
      url += (url.indexOf('?') >= 0 ? '&' : '?') + 'room=' + encodeURIComponent(roomCode);
    }
    return url;
  }

  function loadPeerJS() {
    return new Promise(function (resolve, reject) {
      if (window.Peer) {
        resolve(window.Peer);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';
      script.async = true;
      script.onload = function () {
        if (window.Peer) resolve(window.Peer);
        else reject(new Error('PeerJS 加载失败'));
      };
      script.onerror = function () {
        reject(new Error('无法加载 P2P 联机组件，请检查网络或改用在线服务器模式'));
      };
      document.head.appendChild(script);
    });
  }

  /**
   * Browser-side authoritative room for P2P Host mode.
   * Mirrors server.py's exact sanitized room_state protocol!
   */
  class P2PHostRoom {
    constructor(roomCode, hostUid, hostName, hostAvatar, config, onStateForHost, onChat) {
      this.roomCode = roomCode;
      this.hostUid = hostUid;
      this.onStateForHost = onStateForHost;
      this.onChat = onChat;
      this.conns = new Map(); // uid -> DataConnection
      this.config = {
        maxPlayers: Math.max(2, Math.min(6, (config && config.maxPlayers) || 6)),
        startingChips: (config && config.startingChips) || 2000,
        smallBlind: (config && config.smallBlind) || 10,
        bigBlind: (config && config.bigBlind) || 20,
        blindIncreaseEvery: (config && config.blindIncreaseEvery) || 0,
        allowAdvisor: !!(config && config.allowAdvisor),
      };
      this.inGame = false;
      this.aiCounter = 0;
      this.autoTimer = null;

      // Reuse Holdem.Engine with dynamic custom players list
      this.engine = new Engine({
        playerCount: 2,
        startingChips: this.config.startingChips,
        smallBlind: this.config.smallBlind,
        bigBlind: this.config.bigBlind,
        blindIncreaseEvery: this.config.blindIncreaseEvery,
      });
      this.engine.players = [];
      this.addHuman(hostUid, hostName, hostAvatar);
    }

    findIdx(uid) {
      return this.engine.players.findIndex(function (p) { return p.uid === uid; });
    }

    addHuman(uid, name, avatar) {
      const idx = this.findIdx(uid);
      if (idx >= 0) {
        this.engine.players[idx].connected = true;
        this.engine.players[idx].name = name || this.engine.players[idx].name;
        this.engine.players[idx].avatar = avatar || this.engine.players[idx].avatar;
        return { ok: true };
      }
      if (this.engine.players.length >= this.config.maxPlayers) {
        return { ok: false, message: '房间已满' };
      }
      const seatId = this.engine.players.length;
      this.engine.players.push({
        id: seatId,
        uid: uid,
        name: (name || '玩家' + (seatId + 1)).slice(0, 12),
        title: uid === this.hostUid ? '房主' : '真人',
        avatar: avatar || '😎',
        isHuman: true,
        isAI: false,
        connected: true,
        profile: null,
        chips: this.config.startingChips,
        cards: [],
        roundBet: 0,
        totalContribution: 0,
        folded: this.inGame,
        allIn: false,
        out: false,
        hasActed: false,
        lastAction: this.inGame ? '观战等待下局' : '',
        lastActionType: this.inGame ? 'blind' : '',
        handEval: null,
        wonAmount: 0,
      });
      this.engine.addLog(this.engine.players[seatId].name + ' 加入了 P2P 房间', 'system');
      return { ok: true };
    }

    addAI() {
      if (this.engine.players.length >= this.config.maxPlayers) {
        return { ok: false, message: '座位已满' };
      }
      const prof = AI.PROFILES[this.aiCounter % AI.PROFILES.length];
      this.aiCounter++;
      const seatId = this.engine.players.length;
      this.engine.players.push({
        id: seatId,
        uid: 'ai-' + this.aiCounter + '-' + Math.floor(Math.random() * 9000 + 1000),
        name: prof.name + '(AI)',
        title: prof.title,
        avatar: prof.avatar,
        isHuman: false,
        isAI: true,
        connected: true,
        profile: prof,
        chips: this.config.startingChips,
        cards: [],
        roundBet: 0,
        totalContribution: 0,
        folded: this.inGame,
        allIn: false,
        out: false,
        hasActed: false,
        lastAction: '',
        lastActionType: '',
        handEval: null,
        wonAmount: 0,
      });
      this.engine.addLog('机器人 ' + prof.name + ' 补位入座', 'system');
      return { ok: true };
    }

    removeAI(uid) {
      if (this.inGame && this.engine.stage !== 'idle' && this.engine.stage !== 'showdown') {
        return { ok: false, message: '牌局进行中无法移除座位' };
      }
      const idx = this.findIdx(uid);
      if (idx < 0 || !this.engine.players[idx].isAI) return { ok: false, message: '未找到该机器人' };
      this.engine.players.splice(idx, 1);
      this.engine.players.forEach(function (p, i) { p.id = i; });
      return { ok: true };
    }

    rebuy(uid) {
      const idx = this.findIdx(uid);
      if (idx < 0) return { ok: false, message: '未在房间中' };
      const p = this.engine.players[idx];
      if (p.chips > 0) return { ok: false, message: '当前仍有筹码' };
      p.chips = this.config.startingChips;
      p.out = false;
      this.engine.addLog(p.name + ' 补充了 ' + p.chips + ' 筹码', 'system');
      return { ok: true };
    }

    startHand() {
      const active = this.engine.players.filter(function (p) { return p.chips > 0; });
      if (active.length < 2) return { ok: false, message: '至少需要 2 名有筹码的玩家' };
      this.inGame = true;
      // Override engine's single-player bust check on player 0 by temporarily ensuring startHand works for multi-human
      const origCheck = this.engine._checkTournamentEnd;
      this.engine._checkTournamentEnd = function () { this.gameOver = null; };
      const p0 = this.engine.players[0];
      const p0WasZero = p0.chips <= 0;
      if (p0WasZero) {
        // Handle cleanly in custom start
        p0.out = true;
      }
      // Run hand start
      const res = this._startMultiHand();
      this.engine._checkTournamentEnd = origCheck;
      if (!res.ok) return res;
      this.broadcast({ event: 'deal' });
      this.scheduleAuto();
      return { ok: true };
    }

    _startMultiHand() {
      const eng = this.engine;
      eng.players.forEach(function (p) { p.out = p.chips <= 0; });
      const active = eng.getActivePlayers();
      if (active.length < 2) return { ok: false, message: '至少需要 2 名有筹码的玩家' };

      eng.handNumber++;
      if (eng.config.blindIncreaseEvery > 0 && eng.handNumber > 1 && (eng.handNumber - 1) % eng.config.blindIncreaseEvery === 0) {
        eng.smallBlind *= 2;
        eng.bigBlind *= 2;
        eng.addLog('盲注升级：' + eng.smallBlind + ' / ' + eng.bigBlind, 'system');
      }
      eng.deck = Evaluator.shuffleDeck(Evaluator.createDeck());
      eng.communityCards = [];
      eng.stage = 'preflop';
      eng.pot = 0;
      eng.pots = [];
      eng.currentBet = 0;
      eng.minRaise = eng.bigBlind;
      eng.raisesThisRound = 0;
      eng.winners = [];
      eng.winningCardIds = new Set();
      eng.runoutMode = false;

      eng.players.forEach(function (p) {
        p.cards = [];
        p.roundBet = 0;
        p.totalContribution = 0;
        p.folded = p.out;
        p.allIn = false;
        p.hasActed = false;
        p.lastAction = '';
        p.lastActionType = '';
        p.handEval = null;
        p.wonAmount = 0;
      });

      if (eng.dealerIndex < 0 || eng.dealerIndex >= eng.players.length) {
        eng.dealerIndex = Math.floor(Math.random() * eng.players.length);
        if (eng.players[eng.dealerIndex].out) {
          eng.dealerIndex = eng.nextSeatIndex(eng.dealerIndex, function (pl) { return !pl.out; });
        }
      } else {
        eng.dealerIndex = eng.nextSeatIndex(eng.dealerIndex, function (pl) { return !pl.out; });
      }

      const isHU = active.length === 2;
      if (isHU) {
        eng.sbIndex = eng.dealerIndex;
        eng.bbIndex = eng.nextSeatIndex(eng.dealerIndex, function (pl) { return !pl.out; });
      } else {
        eng.sbIndex = eng.nextSeatIndex(eng.dealerIndex, function (pl) { return !pl.out; });
        eng.bbIndex = eng.nextSeatIndex(eng.sbIndex, function (pl) { return !pl.out; });
      }

      eng.addLog('—— 第 ' + eng.handNumber + ' 局开始 (盲注 ' + eng.smallBlind + '/' + eng.bigBlind + ') ——', 'header');
      for (let r = 0; r < 2; r++) {
        for (let off = 1; off <= eng.players.length; off++) {
          const idx = (eng.dealerIndex + off) % eng.players.length;
          if (!eng.players[idx].out) eng.players[idx].cards.push(eng.deck.pop());
        }
      }
      eng._postBlind(eng.sbIndex, eng.smallBlind, '小盲');
      eng._postBlind(eng.bbIndex, eng.bigBlind, '大盲');
      eng.currentBet = Math.max(eng.players[eng.sbIndex].roundBet, eng.players[eng.bbIndex].roundBet);
      eng.minRaise = eng.bigBlind;

      if (eng._shouldAutoRunout()) {
        eng.activeIndex = -1;
        eng.runoutMode = true;
        return { ok: true };
      }
      const first = isHU
        ? eng.sbIndex
        : eng.nextSeatIndex(eng.bbIndex, function (pl) { return !pl.out && !pl.folded && !pl.allIn; });
      eng.activeIndex =
        eng.players[first] && !eng.players[first].allIn
          ? first
          : eng.nextSeatIndex(first, function (pl) { return !pl.out && !pl.folded && !pl.allIn; });
      return { ok: true };
    }

    applyAction(uid, action) {
      const idx = this.findIdx(uid);
      if (idx < 0) return { ok: false, message: '未找到座位' };
      const origCheck = this.engine._checkTournamentEnd;
      this.engine._checkTournamentEnd = function () { this.gameOver = null; };
      const res = this.engine.applyAction(idx, action);
      this.engine._checkTournamentEnd = origCheck;
      if (!res.ok) return { ok: false, message: '当前无法执行该操作' };
      const fx = {
        event: res.handEnded ? 'win' : 'action',
        seatIndex: idx,
        actionType: this.engine.players[idx].lastActionType,
        stageChanged: !!res.stageChanged,
      };
      this.broadcast(fx);
      if (!res.handEnded) this.scheduleAuto();
      return { ok: true };
    }

    scheduleAuto() {
      const self = this;
      if (this.autoTimer) clearTimeout(this.autoTimer);
      const eng = this.engine;
      if (eng.stage === 'idle' || eng.stage === 'showdown') return;

      if (eng.runoutMode) {
        this.autoTimer = setTimeout(function () {
          const origCheck = eng._checkTournamentEnd;
          eng._checkTournamentEnd = function () { this.gameOver = null; };
          const res = eng.advanceStage();
          eng._checkTournamentEnd = origCheck;
          self.broadcast({ event: res.showdown ? 'win' : 'street' });
          if (!res.showdown) self.scheduleAuto();
        }, 900);
        return;
      }

      const active = eng.players[eng.activeIndex];
      if (active && active.isAI) {
        this.autoTimer = setTimeout(function () {
          const idx = eng.activeIndex;
          const dec = AI.decideAction(eng, eng.players[idx]);
          self.applyAction(eng.players[idx].uid, dec);
        }, 720);
      }
    }

    buildViewFor(viewerUid) {
      const eng = this.engine;
      const myIdx = this.findIdx(viewerUid);
      const isShowdown = eng.stage === 'showdown';
      const inHandCount = eng.getInHandPlayers().length;

      const players = eng.players.map(function (p, idx) {
        const canSee = idx === myIdx || (isShowdown && !p.folded && !p.out && inHandCount > 1);
        return {
          id: p.id,
          uid: p.uid,
          name: p.name,
          title: p.title,
          avatar: p.avatar,
          isHuman: p.isHuman,
          isAI: !!p.isAI,
          connected: p.connected !== false,
          chips: p.chips,
          cards: canSee ? p.cards : p.cards.map(function () { return null; }),
          roundBet: p.roundBet,
          totalContribution: p.totalContribution,
          folded: p.folded,
          allIn: p.allIn,
          out: p.out,
          lastAction: p.lastAction,
          lastActionType: p.lastActionType,
          handEval: canSee ? p.handEval : null,
          wonAmount: p.wonAmount,
        };
      });

      const myAvail = myIdx === eng.activeIndex ? eng.getAvailableActions(myIdx) : null;
      const myEval =
        myIdx >= 0 && eng.players[myIdx].cards.length
          ? Evaluator.evaluateBest(eng.players[myIdx].cards.concat(eng.communityCards))
          : null;

      return {
        roomCode: this.roomCode,
        hostId: this.hostUid,
        isHost: viewerUid === this.hostUid,
        myUid: viewerUid,
        mySeatIndex: myIdx,
        inGame: this.inGame,
        config: this.config,
        smallBlind: eng.smallBlind,
        bigBlind: eng.bigBlind,
        handNumber: eng.handNumber,
        stage: eng.stage,
        stageLabel: eng.getStageLabel(),
        pot: eng.pot,
        pots: isShowdown ? eng.pots : eng.calculatePots(),
        currentBet: eng.currentBet,
        minRaise: eng.minRaise,
        raisesThisRound: eng.raisesThisRound,
        dealerIndex: eng.dealerIndex,
        sbIndex: eng.sbIndex,
        bbIndex: eng.bbIndex,
        activeIndex: eng.activeIndex,
        runoutMode: eng.runoutMode,
        communityCards: eng.communityCards,
        winners: eng.winners,
        winningCardIds: Array.from(eng.winningCardIds || []),
        logs: eng.logs.slice(0, 40),
        players: players,
        availableActions: myAvail,
        myHandEval: myEval,
      };
    }

    broadcast(fx) {
      this.onStateForHost(this.buildViewFor(this.hostUid), fx);
      const self = this;
      this.conns.forEach(function (conn, uid) {
        if (conn && conn.open) {
          conn.send({ type: 'room_state', state: self.buildViewFor(uid), fx: fx || null });
        }
      });
    }

    broadcastChat(uid, text) {
      const idx = this.findIdx(uid);
      if (idx < 0) return;
      const p = this.engine.players[idx];
      const msg = {
        type: 'chat',
        seatIndex: idx,
        sender: p.name,
        avatar: p.avatar,
        text: String(text || '').trim().slice(0, 80),
        ts: Date.now(),
      };
      if (!msg.text) return;
      this.onChat(msg);
      this.conns.forEach(function (conn) {
        if (conn && conn.open) conn.send(msg);
      });
    }

    destroy() {
      if (this.autoTimer) clearTimeout(this.autoTimer);
      this.conns.forEach(function (c) { try { c.close(); } catch (e) {} });
      this.conns.clear();
    }
  }

  /**
   * Unified Multiplayer Client supporting both WebSocket Server & P2P WebRTC!
   */
  class MultiplayerClient {
    constructor(handlers) {
      this.handlers = handlers || {};
      this.uid = getOrCreateUid();
      this.mode = null; // 'ws' | 'p2p-host' | 'p2p-guest'
      this.ws = null;
      this.pingTimer = null;
      this.peer = null;
      this.p2pHostRoom = null;
      this.p2pConn = null;
      this.roomCode = null;
      this.connected = false;
    }

    isActive() {
      return this.mode !== null;
    }

    _emit(name, a, b) {
      if (this.handlers[name]) this.handlers[name](a, b);
    }

    disconnect() {
      if (this.pingTimer) { clearInterval(this.pingTimer); this.pingTimer = null; }
      if (this.ws) {
        try {
          if (this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify({ type: 'leave_room' }));
          }
          this.ws.close();
        } catch (e) {}
        this.ws = null;
      }
      if (this.p2pHostRoom) {
        this.p2pHostRoom.destroy();
        this.p2pHostRoom = null;
      }
      if (this.p2pConn) {
        try { this.p2pConn.close(); } catch (e) {}
        this.p2pConn = null;
      }
      if (this.peer) {
        try { this.peer.destroy(); } catch (e) {}
        this.peer = null;
      }
      this.mode = null;
      this.roomCode = null;
      this.connected = false;
    }

    // ===== WebSocket Server Mode =====
    _connectWS(serverUrl, roomCode) {
      const self = this;
      const url = normalizeWsUrl(serverUrl, roomCode);
      return new Promise(function (resolve, reject) {
        let settled = false;
        const ws = new WebSocket(url);
        const timeout = setTimeout(function () {
          if (!settled) {
            settled = true;
            try { ws.close(); } catch (e) {}
            reject(new Error('连接服务器超时：' + url));
          }
        }, 7000);

        ws.onopen = function () {
          if (settled) return;
          settled = true;
          clearTimeout(timeout);
          self.ws = ws;
          self.mode = 'ws';
          self.connected = true;
          self.pingTimer = setInterval(function () {
            if (ws.readyState === WebSocket.OPEN) {
              ws.send(JSON.stringify({ type: 'ping' }));
            }
          }, 25000);
          resolve(ws);
        };

        ws.onerror = function () {
          if (!settled) {
            settled = true;
            clearTimeout(timeout);
            reject(new Error('无法连接到联机服务器（' + url + '）。请确认 server.py 已启动或填写正确的公网服务器地址。'));
          }
        };

        ws.onmessage = function (ev) {
          let msg;
          try { msg = JSON.parse(ev.data); } catch (e) { return; }
          if (msg.type === 'room_state') {
            self.roomCode = msg.state.roomCode;
            self._emit('onState', msg.state, msg.fx || null);
          } else if (msg.type === 'chat') {
            self._emit('onChat', msg);
          } else if (msg.type === 'error') {
            self._emit('onError', msg.message);
          } else if (msg.type === 'left_room') {
            self._emit('onLeft');
          }
        };

        ws.onclose = function () {
          if (self.ws === ws) {
            self.connected = false;
            if (self.pingTimer) { clearInterval(self.pingTimer); self.pingTimer = null; }
            self._emit('onDisconnected');
          }
        };
      });
    }

    async createWSRoom(serverUrl, profile, config) {
      this.disconnect();
      const code = genRoomCode();
      const ws = await this._connectWS(serverUrl, code);
      ws.send(JSON.stringify({
        type: 'create_room',
        roomCode: code,
        uid: this.uid,
        name: profile.name,
        avatar: profile.avatar,
        config: config,
      }));
    }

    async joinWSRoom(serverUrl, roomCode, profile) {
      this.disconnect();
      const code = roomCode.trim().toUpperCase();
      const ws = await this._connectWS(serverUrl, code);
      ws.send(JSON.stringify({
        type: 'join_room',
        roomCode: code,
        uid: this.uid,
        name: profile.name,
        avatar: profile.avatar,
      }));
    }

    // ===== Zero-Server P2P WebRTC Mode =====
    async createP2PRoom(profile, config) {
      this.disconnect();
      const PeerCtor = await loadPeerJS();
      const code = genRoomCode();
      const peerId = 'rholdem-' + code;
      const self = this;

      return new Promise(function (resolve, reject) {
        const peer = new PeerCtor(peerId, {
          debug: 0,
          config: {
            iceServers: [
              { urls: 'stun:stun.cloudflare.com:3478' },
              { urls: 'stun:stun.l.google.com:19302' },
              { urls: 'stun:stun.miwifi.com:3478' },
            ],
          },
        });

        const timer = setTimeout(function () {
          reject(new Error('P2P 信令服务器连接超时，建议使用在线服务器模式'));
        }, 10000);

        peer.on('open', function () {
          clearTimeout(timer);
          self.peer = peer;
          self.mode = 'p2p-host';
          self.roomCode = code;
          self.connected = true;
          self.p2pHostRoom = new P2PHostRoom(
            code,
            self.uid,
            profile.name,
            profile.avatar,
            config,
            function (state, fx) { self._emit('onState', state, fx); },
            function (chat) { self._emit('onChat', chat); }
          );
          self.p2pHostRoom.broadcast(null);
          resolve(code);
        });

        peer.on('connection', function (conn) {
          let guestUid = null;
          conn.on('data', function (msg) {
            if (!self.p2pHostRoom || !msg || !msg.type) return;
            if (msg.type === 'join_room') {
              guestUid = msg.uid;
              const r = self.p2pHostRoom.addHuman(guestUid, msg.name, msg.avatar);
              if (!r.ok) {
                conn.send({ type: 'error', message: r.message });
                return;
              }
              self.p2pHostRoom.conns.set(guestUid, conn);
              self.p2pHostRoom.broadcast(null);
            } else if (msg.type === 'action' && guestUid) {
              const r = self.p2pHostRoom.applyAction(guestUid, msg.action);
              if (!r.ok) conn.send({ type: 'error', message: r.message });
            } else if (msg.type === 'rebuy' && guestUid) {
              const r = self.p2pHostRoom.rebuy(guestUid);
              if (!r.ok) conn.send({ type: 'error', message: r.message });
              else self.p2pHostRoom.broadcast(null);
            } else if (msg.type === 'next_hand' && guestUid) {
              if (self.p2pHostRoom.engine.stage === 'showdown') {
                self.p2pHostRoom.startHand();
              }
            } else if (msg.type === 'chat' && guestUid) {
              self.p2pHostRoom.broadcastChat(guestUid, msg.text);
            }
          });
          conn.on('close', function () {
            if (guestUid && self.p2pHostRoom) {
              self.p2pHostRoom.conns.delete(guestUid);
              const idx = self.p2pHostRoom.findIdx(guestUid);
              if (idx >= 0) {
                self.p2pHostRoom.engine.players[idx].connected = false;
                self.p2pHostRoom.broadcast(null);
              }
            }
          });
        });

        peer.on('error', function (err) {
          clearTimeout(timer);
          reject(new Error('P2P 建房失败：' + (err && err.message ? err.message : '网络受限')));
        });
      });
    }

    async joinP2PRoom(roomCode, profile) {
      this.disconnect();
      const PeerCtor = await loadPeerJS();
      const code = roomCode.trim().toUpperCase();
      const targetId = 'rholdem-' + code;
      const self = this;

      return new Promise(function (resolve, reject) {
        const peer = new PeerCtor(undefined, {
          debug: 0,
          config: {
            iceServers: [
              { urls: 'stun:stun.cloudflare.com:3478' },
              { urls: 'stun:stun.l.google.com:19302' },
              { urls: 'stun:stun.miwifi.com:3478' },
            ],
          },
        });

        const timer = setTimeout(function () {
          reject(new Error('连接 P2P 房间超时：请检查房间号，或改用更稳定的在线服务器模式'));
        }, 12000);

        peer.on('open', function () {
          const conn = peer.connect(targetId, { reliable: true });
          conn.on('open', function () {
            clearTimeout(timer);
            self.peer = peer;
            self.p2pConn = conn;
            self.mode = 'p2p-guest';
            self.roomCode = code;
            self.connected = true;
            conn.send({
              type: 'join_room',
              uid: self.uid,
              name: profile.name,
              avatar: profile.avatar,
            });
            resolve(code);
          });
          conn.on('data', function (msg) {
            if (!msg) return;
            if (msg.type === 'room_state') {
              self._emit('onState', msg.state, msg.fx || null);
            } else if (msg.type === 'chat') {
              self._emit('onChat', msg);
            } else if (msg.type === 'error') {
              self._emit('onError', msg.message);
            }
          });
          conn.on('close', function () {
            self.connected = false;
            self._emit('onDisconnected');
          });
          conn.on('error', function () {
            clearTimeout(timer);
            reject(new Error('无法连接到房主（NAT 受限），建议使用在线服务器模式'));
          });
        });

        peer.on('error', function (err) {
          clearTimeout(timer);
          reject(new Error('加入 P2P 房间失败：' + (err && err.message ? err.message : '未找到房间')));
        });
      });
    }

    // ===== Unified Room Commands =====
    _send(payload) {
      if (this.mode === 'ws' && this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.ws.send(JSON.stringify(payload));
      } else if (this.mode === 'p2p-guest' && this.p2pConn && this.p2pConn.open) {
        this.p2pConn.send(payload);
      } else if (this.mode === 'p2p-host' && this.p2pHostRoom) {
        const t = payload.type;
        if (t === 'add_ai') {
          const r = this.p2pHostRoom.addAI();
          if (!r.ok) this._emit('onError', r.message);
          else this.p2pHostRoom.broadcast(null);
        } else if (t === 'remove_ai') {
          const r = this.p2pHostRoom.removeAI(payload.uid);
          if (!r.ok) this._emit('onError', r.message);
          else this.p2pHostRoom.broadcast(null);
        } else if (t === 'start_game' || t === 'next_hand') {
          const r = this.p2pHostRoom.startHand();
          if (!r.ok) this._emit('onError', r.message);
        } else if (t === 'action') {
          const r = this.p2pHostRoom.applyAction(this.uid, payload.action);
          if (!r.ok) this._emit('onError', r.message);
        } else if (t === 'rebuy') {
          const r = this.p2pHostRoom.rebuy(this.uid);
          if (!r.ok) this._emit('onError', r.message);
          else this.p2pHostRoom.broadcast(null);
        } else if (t === 'chat') {
          this.p2pHostRoom.broadcastChat(this.uid, payload.text);
        }
      }
    }

    addAI() { this._send({ type: 'add_ai' }); }
    removeAI(uid) { this._send({ type: 'remove_ai', uid: uid }); }
    startGame() { this._send({ type: 'start_game' }); }
    nextHand() { this._send({ type: 'next_hand' }); }
    sendAction(action) { this._send({ type: 'action', action: action }); }
    rebuy() { this._send({ type: 'rebuy' }); }
    sendChat(text) { this._send({ type: 'chat', text: text }); }
  }

  root.Holdem = root.Holdem || {};
  root.Holdem.MultiplayerClient = MultiplayerClient;
})(typeof window !== 'undefined' ? window : globalThis);

;
// === js/app.js ===
(function () {
  'use strict';

  const Eggy = window.Holdem.Eggy;
  const Skins = window.Holdem.Skins;
  const Evaluator = window.Holdem.Evaluator;
  const Engine = window.Holdem.Engine;
  const Advisor = window.Holdem.Advisor;
  const Sound = window.Holdem.Sound;
  const MultiplayerClient = window.Holdem.MultiplayerClient;

  // First-person semicircle seat layouts (opponents across the far arc facing YOU; seat 0 is YOUR foreground hands!)
  const SEAT_LAYOUTS = {
    2: [
      { x: 50, y: 95, bx: 50, by: 71, far: false },
      { x: 50, y: 9, bx: 50, by: 28, far: true },
    ],
    3: [
      { x: 50, y: 95, bx: 50, by: 71, far: false },
      { x: 20, y: 16, bx: 31, by: 34, far: true },
      { x: 80, y: 16, bx: 69, by: 34, far: true },
    ],
    4: [
      { x: 50, y: 95, bx: 50, by: 71, far: false },
      { x: 6, y: 46, bx: 23, by: 52, far: false },
      { x: 50, y: 9, bx: 50, by: 28, far: true },
      { x: 94, y: 46, bx: 77, by: 52, far: false },
    ],
    5: [
      { x: 50, y: 95, bx: 50, by: 71, far: false },
      { x: 5, y: 56, bx: 22, by: 59, far: false },
      { x: 22, y: 13, bx: 33, by: 31, far: true },
      { x: 78, y: 13, bx: 67, by: 31, far: true },
      { x: 95, y: 56, bx: 78, by: 59, far: false },
    ],
    6: [
      { x: 50, y: 95, bx: 50, by: 71, far: false },
      { x: 4, y: 60, bx: 21, by: 61, far: false },
      { x: 14, y: 19, bx: 28, by: 35, far: true },
      { x: 50, y: 7, bx: 50, by: 27, far: true },
      { x: 86, y: 19, bx: 72, by: 35, far: true },
      { x: 96, y: 60, bx: 79, by: 61, far: false },
    ],
  };

  const HAND_RANKING_EXAMPLES = [
    { name: '1. 皇家同花顺', desc: '同花色的 10-J-Q-K-A', cards: ['As', 'Ks', 'Qs', 'Js', 'Ts'] },
    { name: '2. 同花顺', desc: '同花色的连续五张牌', cards: ['9h', '8h', '7h', '6h', '5h'] },
    { name: '3. 四条', desc: '四张相同点数 + 一张单牌', cards: ['Kc', 'Kd', 'Kh', 'Ks', '4d'] },
    { name: '4. 葫芦', desc: '三条 + 一对', cards: ['Qh', 'Qd', 'Qs', '9c', '9s'] },
    { name: '5. 同花', desc: '五张同花色但非顺子', cards: ['Ad', 'Jd', '8d', '6d', '2d'] },
    { name: '6. 顺子', desc: '五张连续点数（A可作1用）', cards: ['Tc', '9d', '8h', '7s', '6c'] },
    { name: '7. 三条', desc: '三张相同点数 + 两张单牌', cards: ['7s', '7h', '7d', 'Ac', '9h'] },
    { name: '8. 两对', desc: '两组对子 + 一张单牌', cards: ['Js', 'Jh', '5d', '5c', 'Kd'] },
    { name: '9. 一对', desc: '两张相同点数 + 三张单牌', cards: ['Ah', 'Ad', 'Kc', '8s', '3h'] },
    { name: '10. 高牌', desc: '无法组成以上任何牌型', cards: ['As', 'Qh', '9d', '6c', '2s'] },
  ];

  // App State
  let currentView = 'home'; // 'home' | 'game'
  let currentSkinId = loadSavedSkin();
  let engine = null;
  let onlineState = null;
  let mpClient = null;
  let selectedTransport = 'ws';
  let selectedAvatar = loadSavedAvatar();
  let chatMessages = [];

  let aiTimer = null;
  let runoutTimer = null;
  let speedMode = 'normal';
  let peekMode = false;
  let advisorEnabled = true;
  let currentRaiseAmount = 0;
  let prevCommunityCount = 0;
  let prevHandNumber = 0;
  let prevStage = 'idle';
  let prevPot = 0;
  let cachedAdviceKey = '';
  let cachedAdvice = null;

  // DOM References
  const elHomeScreen = document.getElementById('home-screen');
  const elGameShell = document.getElementById('game-shell');
  const elFpStage = document.getElementById('fp-stage');
  const elPokerTable = document.getElementById('poker-table');
  const elBrandTitle = document.getElementById('brand-title');
  const elBrandSub = document.getElementById('brand-sub');
  const elWmMain = document.getElementById('wm-main');
  const elWmSub = document.getElementById('wm-sub');
  const elMetaHand = document.getElementById('meta-hand');
  const elMetaBlinds = document.getElementById('meta-blinds');
  const elMetaStage = document.getElementById('meta-stage');
  const elPotBadge = document.getElementById('pot-badge');
  const elPotAmount = document.getElementById('pot-amount');
  const elSidePots = document.getElementById('side-pots');
  const elCommunity = document.getElementById('community-cards');
  const elBanner = document.getElementById('banner-area');
  const elSeats = document.getElementById('seats-layer');
  const elFxLayer = document.getElementById('fx-layer');
  const elHumanEval = document.getElementById('human-hand-eval');
  const elActionControls = document.getElementById('action-controls');
  const elLogDrawer = document.getElementById('log-drawer');
  const elLogList = document.getElementById('log-list');
  const elChatDrawer = document.getElementById('chat-drawer');
  const elChatList = document.getElementById('chat-list');
  const elAdvisorPanel = document.getElementById('advisor-panel');
  const elAdvisorBody = document.getElementById('advisor-body');
  const elBtnOnline = document.getElementById('btn-online');
  const elBtnChat = document.getElementById('btn-chat');
  const elBtnAdvisor = document.getElementById('btn-advisor');
  const elBtnPeek = document.getElementById('btn-peek');
  const elBtnSound = document.getElementById('btn-sound');
  const elBtnSettings = document.getElementById('btn-settings');
  const elBtnNewGame = document.getElementById('btn-new-game');

  function loadSavedSkin() {
    try {
      const saved = localStorage.getItem('holdem_skin_v2');
      if (saved && Skins.get(saved)) return saved;
    } catch (e) {}
    return 'eggy';
  }

  function loadSavedAvatar() {
    try {
      const saved = localStorage.getItem('holdem_eggy_avatar');
      if (saved && Eggy.isEggyId(saved)) return saved;
    } catch (e) {}
    return 'E1';
  }

  function renderAvatarHtml(avatarVal, sizePx) {
    if (Eggy.isEggyId(avatarVal)) {
      return Eggy.renderSvg(avatarVal, sizePx || 34);
    }
    return escapeHtml(avatarVal || '😎');
  }

  function isOnline() {
    return onlineState !== null;
  }

  function clearTimers() {
    if (aiTimer) { clearTimeout(aiTimer); aiTimer = null; }
    if (runoutTimer) { clearTimeout(runoutTimer); runoutTimer = null; }
  }

  function formatNum(n) {
    return Number(n || 0).toLocaleString('en-US');
  }

  // ===== Ambient Tavern Dust Motes =====
  function initAmbientMotes() {
    const container = document.getElementById('ambient-motes');
    if (!container) return;
    container.innerHTML = '';
    for (let i = 0; i < 24; i++) {
      const m = document.createElement('div');
      m.className = 'mote';
      const size = 2 + Math.random() * 3.5;
      m.style.width = size + 'px';
      m.style.height = size + 'px';
      m.style.left = (Math.random() * 100) + '%';
      m.style.top = (20 + Math.random() * 80) + '%';
      m.style.animationDuration = (7 + Math.random() * 10) + 's';
      m.style.animationDelay = (-Math.random() * 14) + 's';
      container.appendChild(m);
    }
  }

  // ===== Subtle First-Person Head Parallax =====
  function initFirstPersonParallax() {
    const arena = document.getElementById('fp-arena');
    if (!arena || !elFpStage) return;
    arena.addEventListener('mousemove', function (e) {
      if (currentView !== 'game') return;
      const rect = arena.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      elFpStage.style.setProperty('--cam-ry', (nx * 2.2).toFixed(2) + 'deg');
      elFpStage.style.setProperty('--cam-rx', (-ny * 1.6).toFixed(2) + 'deg');
    });
    arena.addEventListener('mouseleave', function () {
      elFpStage.style.setProperty('--cam-ry', '0deg');
      elFpStage.style.setProperty('--cam-rx', '0deg');
    });
  }

  // ===== Eggy Character Picker (Home + Online Lobby) =====
  function selectPlayerEggy(eggyId) {
    if (!Eggy.isEggyId(eggyId)) return;
    selectedAvatar = eggyId;
    try { localStorage.setItem('holdem_eggy_avatar', eggyId); } catch (e) {}
    const emblem = document.getElementById('home-emblem');
    if (emblem) {
      emblem.innerHTML = Eggy.renderSvg(eggyId, 52);
    }
    renderEggyPickers();
    if (engine) {
      applySkinToLocalAI(Skins.get(currentSkinId));
      if (currentView === 'game') render();
    }
  }

  function renderEggyPickers() {
    const homeGrid = document.getElementById('home-eggy-grid');
    if (homeGrid) {
      homeGrid.innerHTML = '';
      Eggy.LIST.forEach(function (ch) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'eggy-pick-btn' + (ch.id === selectedAvatar ? ' active' : '');
        btn.innerHTML = Eggy.renderSvg(ch, 46) + '<span>' + ch.name + '</span>';
        btn.onclick = function () {
          selectPlayerEggy(ch.id);
          Sound.playChip();
        };
        homeGrid.appendChild(btn);
      });
    }

    const onlinePicker = document.getElementById('avatar-picker');
    if (onlinePicker) {
      onlinePicker.innerHTML = '';
      Eggy.LIST.forEach(function (ch) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'avatar-opt' + (ch.id === selectedAvatar ? ' active' : '');
        btn.title = ch.name;
        btn.innerHTML = Eggy.renderSvg(ch, 34);
        btn.onclick = function () {
          selectPlayerEggy(ch.id);
          Sound.playChip();
        };
        onlinePicker.appendChild(btn);
      });
    }
  }

  // ===== Skin System (Eggy Party / Liar's Tavern / Noir / Cyber) =====
  function applySkinToLocalAI(skin) {
    if (!engine || !skin || !skin.aiCast) return;
    // Update human avatar & name in Eggy theme
    const myEggy = Eggy.getById(selectedAvatar);
    if (skin.isEggyTheme && myEggy) {
      engine.players[0].avatar = myEggy.id;
      engine.players[0].title = myEggy.name;
    } else {
      engine.players[0].avatar = selectedAvatar;
      engine.players[0].title = '玩家';
    }

    // Build non-duplicate Eggy cast if user picked one of the AI's Eggies!
    let castList = skin.aiCast;
    if (skin.isEggyTheme) {
      const others = Eggy.LIST.filter(function (c) { return c.id !== selectedAvatar; });
      const titles = ['软萌紧凶', '疾风松凶', '稳健元气', '甜心跟注', '冷静算牌', '暗黑大佬', '国宝萌蛋'];
      // Prioritize Dongdong羊 & 闪电狗 & 蛋小绿 & 蛋小黄 first
      const preferredIds = ['E2', 'E3', 'E4', 'E1', 'E5', 'E6', 'E7', 'E8'];
      const sortedOthers = preferredIds
        .filter(function (id) { return id !== selectedAvatar; })
        .map(function (id) { return Eggy.getById(id); })
        .filter(Boolean);
      castList = sortedOthers.map(function (c, i) {
        return { name: c.name, title: titles[i % titles.length], avatar: c.id };
      });
    }

    for (let i = 1; i < engine.players.length; i++) {
      const cast = castList[(i - 1) % castList.length];
      engine.players[i].name = cast.name;
      engine.players[i].title = cast.title;
      engine.players[i].avatar = cast.avatar;
    }
  }

  function applySkin(skinId) {
    const skin = Skins.get(skinId);
    currentSkinId = skin.id;
    try { localStorage.setItem('holdem_skin_v2', skin.id); } catch (e) {}

    Skins.LIST.forEach(function (s) {
      document.body.classList.remove('skin-' + s.id);
    });
    document.body.classList.add('skin-' + skin.id);

    elBrandTitle.textContent = skin.name + ' · 德州扑克';
    elBrandSub.textContent = skin.en;
    elWmMain.textContent = skin.watermarkMain;
    elWmSub.textContent = skin.watermarkSub;

    const homeTitle = document.getElementById('home-title');
    const homeEyebrow = document.getElementById('home-eyebrow');
    if (homeTitle) homeTitle.textContent = skin.name + ' · 德州扑克';
    if (homeEyebrow) homeEyebrow.textContent = skin.en + ' · FIRST-PERSON POKER';

    const homeDesc = document.getElementById('home-skin-desc');
    if (homeDesc) homeDesc.textContent = skin.name + '：' + skin.desc;

    applySkinToLocalAI(skin);
    renderSkinCards('home-skin-grid');
    renderSkinCards('modal-skin-grid');
    if (currentView === 'game' && (engine || onlineState)) {
      render();
    }
  }

  function renderSkinCards(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    Skins.LIST.forEach(function (skin) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'skin-card' + (skin.id === currentSkinId ? ' active' : '');
      const previewRight = skin.isEggyTheme
        ? '<span>🐑⚡</span>'
        : '<span>' + skin.aiCast[0].avatar + skin.aiCast[1].avatar + '</span>';
      btn.innerHTML =
        '<div class="skin-swatch" style="background:' + skin.previewGradient + ';">' +
          '<span>' + skin.en + '</span>' +
          previewRight +
        '</div>' +
        '<div class="skin-card-name">' +
          '<span>' + skin.name + '</span>' +
          '<span class="skin-card-tag">' + skin.tag + '</span>' +
        '</div>' +
        '<div class="skin-card-desc">' + skin.desc + '</div>';
      btn.onclick = function () {
        applySkin(skin.id);
        Sound.playCard();
      };
      container.appendChild(btn);
    });
  }

  // ===== View Switching (Home Lobby <-> First-Person Game Table) =====
  function showHomeView() {
    clearTimers();
    if (mpClient && mpClient.isActive()) {
      mpClient.disconnect();
    }
    onlineState = null;
    chatMessages = [];
    currentView = 'home';
    document.body.classList.add('view-home');
    elHomeScreen.classList.remove('hidden');
    elGameShell.classList.add('hidden');
    document.getElementById('modal-gameover').classList.add('hidden');
    document.getElementById('modal-online').classList.add('hidden');
    elChatDrawer.classList.add('hidden');
  }

  function showGameView() {
    currentView = 'game';
    document.body.classList.remove('view-home');
    elHomeScreen.classList.add('hidden');
    elGameShell.classList.remove('hidden');
  }

  // ===== Unified State Snapshot Adapter =====
  function getViewState() {
    if (onlineState) return onlineState;
    const isShowdown = engine.stage === 'showdown';
    return {
      isOnline: false,
      mySeatIndex: 0,
      isHost: true,
      inGame: true,
      config: Object.assign({ allowAdvisor: true }, engine.config),
      smallBlind: engine.smallBlind,
      bigBlind: engine.bigBlind,
      handNumber: engine.handNumber,
      stage: engine.stage,
      stageLabel: engine.getStageLabel(),
      pot: engine.pot,
      pots: isShowdown ? engine.pots : engine.calculatePots(),
      currentBet: engine.currentBet,
      minRaise: engine.minRaise,
      raisesThisRound: engine.raisesThisRound,
      dealerIndex: engine.dealerIndex,
      sbIndex: engine.sbIndex,
      bbIndex: engine.bbIndex,
      activeIndex: engine.activeIndex,
      runoutMode: engine.runoutMode,
      communityCards: engine.communityCards,
      winners: engine.winners,
      winningCardIds: Array.from(engine.winningCardIds || []),
      logs: engine.logs,
      players: engine.players,
      availableActions: engine.activeIndex === 0 ? engine.getAvailableActions(0) : null,
      myHandEval: engine.getHumanHandEval(),
      gameOver: engine.gameOver,
    };
  }

  function toVisualIndex(seatIndex, view) {
    const n = view.players.length;
    if (n === 0) return 0;
    const anchor = view.mySeatIndex >= 0 ? view.mySeatIndex : 0;
    return (seatIndex - anchor + n) % n;
  }

  function getVisualLayout(visualIndex, totalSeats) {
    const clamped = Math.max(2, Math.min(6, totalSeats || 6));
    const layout = SEAT_LAYOUTS[clamped] || SEAT_LAYOUTS[6];
    return layout[visualIndex] || { x: 50, y: 50, bx: 50, by: 50, far: false };
  }

  // ===== Visual FX Helpers =====
  function spawnChipFlight(fromX, fromY, toX, toY, count, colorClass) {
    const num = Math.min(8, Math.max(1, count || 3));
    for (let i = 0; i < num; i++) {
      (function (idx) {
        setTimeout(function () {
          const chip = document.createElement('div');
          chip.className = 'fx-chip' + (colorClass ? ' ' + colorClass : '');
          chip.style.left = (fromX + (Math.random() - 0.5) * 3) + '%';
          chip.style.top = (fromY + (Math.random() - 0.5) * 3) + '%';
          elFxLayer.appendChild(chip);

          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              chip.style.left = (toX + (Math.random() - 0.5) * 2.5) + '%';
              chip.style.top = (toY + (Math.random() - 0.5) * 2.5) + '%';
              chip.style.transform = 'translate(-50%, -50%) scale(0.82) rotate(' + (180 + Math.random() * 180) + 'deg)';
            });
          });
          setTimeout(function () { chip.style.opacity = '0'; }, 420);
          setTimeout(function () { if (chip.parentNode) chip.parentNode.removeChild(chip); }, 680);
        }, idx * 45);
      })(i);
    }
  }

  function spawnSparkles(xPct, yPct, count) {
    const n = count || 16;
    const colors = ['#ffe08a', '#34d399', '#38bdf8', '#ffffff', '#f59e0b'];
    for (let i = 0; i < n; i++) {
      const sp = document.createElement('div');
      sp.className = 'fx-sparkle';
      sp.style.left = xPct + '%';
      sp.style.top = yPct + '%';
      const angle = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.4;
      const dist = 36 + Math.random() * 68;
      sp.style.setProperty('--dx', Math.round(Math.cos(angle) * dist) + 'px');
      sp.style.setProperty('--dy', Math.round(Math.sin(angle) * dist) + 'px');
      sp.style.background = colors[i % colors.length];
      sp.style.boxShadow = '0 0 10px ' + colors[i % colors.length];
      elFxLayer.appendChild(sp);
      setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 950);
    }
  }

  function spawnToast(xPct, yPct, text, isAllIn) {
    const toast = document.createElement('div');
    toast.className = 'fx-toast' + (isAllIn ? ' toast-allin' : '');
    toast.style.left = xPct + '%';
    toast.style.top = yPct + '%';
    toast.textContent = text;
    elFxLayer.appendChild(toast);
    setTimeout(function () { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 1400);
  }

  function spawnChatBubble(seatIndex, text) {
    if (currentView !== 'game') return;
    const view = getViewState();
    const vIdx = toVisualIndex(seatIndex, view);
    const pos = getVisualLayout(vIdx, view.players.length);
    const bubble = document.createElement('div');
    bubble.className = 'fx-chat-bubble';
    bubble.style.left = pos.x + '%';
    bubble.style.top = Math.max(8, pos.y - 10) + '%';
    bubble.textContent = text;
    elFxLayer.appendChild(bubble);
    setTimeout(function () { if (bubble.parentNode) bubble.parentNode.removeChild(bubble); }, 3500);
  }

  function spawnShockwave(xPct, yPct) {
    const sw = document.createElement('div');
    sw.className = 'fx-shockwave';
    sw.style.left = xPct + '%';
    sw.style.top = yPct + '%';
    elFxLayer.appendChild(sw);
    setTimeout(function () { if (sw.parentNode) sw.parentNode.removeChild(sw); }, 780);
  }

  function spawnStreetRipple() {
    const rp = document.createElement('div');
    rp.className = 'fx-street-ripple';
    elFxLayer.appendChild(rp);
    setTimeout(function () { if (rp.parentNode) rp.parentNode.removeChild(rp); }, 800);
  }

  function spawnConfetti(xPct, yPct, count) {
    const n = count || 22;
    const palette = ['#ffd026', '#ff6b81', '#38bdf8', '#34d399', '#a855f7', '#ffffff'];
    for (let i = 0; i < n; i++) {
      const cf = document.createElement('div');
      cf.className = 'fx-confetti';
      cf.style.left = xPct + '%';
      cf.style.top = yPct + '%';
      const angle = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.5;
      const dist = 48 + Math.random() * 96;
      cf.style.setProperty('--dx', Math.round(Math.cos(angle) * dist) + 'px');
      cf.style.setProperty('--dy', Math.round(Math.sin(angle) * dist - 22) + 'px');
      cf.style.setProperty('--rot', Math.round((Math.random() - 0.5) * 720) + 'deg');
      cf.style.background = palette[i % palette.length];
      elFxLayer.appendChild(cf);
      setTimeout(function () { if (cf.parentNode) cf.parentNode.removeChild(cf); }, 1200);
    }
  }

  function triggerAllInFlash(seatIndex, view) {
    elPokerTable.classList.remove('allin-flash', 'table-shake');
    void elPokerTable.offsetWidth;
    elPokerTable.classList.add('allin-flash', 'table-shake');
    const pos = getVisualLayout(toVisualIndex(seatIndex, view), view.players.length);
    spawnShockwave(pos.x, pos.y);
    spawnChipFlight(pos.x, pos.y, 50, 38, 7, 'chip-red');
    spawnToast(pos.x, pos.y - 6, '🔥 ALL-IN!', true);
  }

  function triggerBetChipFX(seatIndex, actionType, view) {
    const v = view || getViewState();
    const pos = getVisualLayout(toVisualIndex(seatIndex, v), v.players.length);
    if (actionType === 'allin') triggerAllInFlash(seatIndex, v);
    else if (actionType === 'raise') {
      spawnShockwave(pos.x, pos.y);
      spawnChipFlight(pos.x, pos.y, pos.bx, pos.by, 4, '');
    } else if (actionType === 'call' || actionType === 'blind') {
      spawnChipFlight(pos.x, pos.y, pos.bx, pos.by, 2, 'chip-blue');
    }
  }

  function triggerWinCelebration(view) {
    const v = view || getViewState();
    v.players.forEach(function (p, idx) {
      if (p.wonAmount > 0) {
        const pos = getVisualLayout(toVisualIndex(idx, v), v.players.length);
        spawnChipFlight(50, 38, pos.x, pos.y, 8, '');
        setTimeout(function () {
          spawnSparkles(pos.x, pos.y, 20);
          spawnConfetti(pos.x, pos.y, 24);
          spawnToast(pos.x, pos.y - 8, '+' + formatNum(p.wonAmount), false);
        }, 260);
      }
    });
  }

  // ===== Card DOM Builder =====
  function createCardEl(card, options) {
    const opts = options || {};
    const div = document.createElement('div');
    const sizeClass = opts.size ? ' ' + opts.size : '';
    const animClass = opts.anim ? ' ' + opts.anim : '';

    if (opts.hidden || !card) {
      div.className = 'card card-back' + sizeClass + animClass;
      if (opts.delay) div.style.animationDelay = opts.delay + 'ms';
      if (opts.fromX !== undefined) div.style.setProperty('--from-x', opts.fromX + 'px');
      if (opts.fromY !== undefined) div.style.setProperty('--from-y', opts.fromY + 'px');
      return div;
    }

    let extra = '';
    if (opts.winning) extra += ' winning-card';
    if (opts.dimmed) extra += ' dimmed-card';
    if (opts.revealedOpp) extra += ' revealed-opp';

    div.className = 'card suit-' + card.suit + sizeClass + animClass + extra;
    if (opts.delay) div.style.animationDelay = opts.delay + 'ms';
    if (opts.fromX !== undefined) div.style.setProperty('--from-x', opts.fromX + 'px');
    if (opts.fromY !== undefined) div.style.setProperty('--from-y', opts.fromY + 'px');

    div.innerHTML =
      '<div class="card-corner">' +
      '<span class="card-rank">' + card.label + '</span>' +
      '<span class="card-suit-sm">' + card.symbol + '</span>' +
      '</div>' +
      '<div class="card-center-pip">' + card.symbol + '</div>' +
      '<div class="card-corner bottom">' +
      '<span class="card-rank">' + card.label + '</span>' +
      '<span class="card-suit-sm">' + card.symbol + '</span>' +
      '</div>';
    return div;
  }

  function renderHandRankingsModal() {
    const container = document.getElementById('ranks-body');
    container.innerHTML = '';
    HAND_RANKING_EXAMPLES.forEach(function (item) {
      const row = document.createElement('div');
      row.className = 'rank-item';
      const meta = document.createElement('div');
      meta.className = 'rank-meta';
      meta.innerHTML = '<h4>' + item.name + '</h4><p>' + item.desc + '</p>';

      const cardsWrap = document.createElement('div');
      cardsWrap.className = 'rank-cards';
      item.cards.forEach(function (code) {
        const card = Evaluator.parseCard(code);
        cardsWrap.appendChild(createCardEl(card, { size: 'mini' }));
      });
      row.appendChild(meta);
      row.appendChild(cardsWrap);
      container.appendChild(row);
    });
  }

  // ===== GTO AI Advisor Rendering =====
  function renderAdvisor(view) {
    elAdvisorPanel.classList.toggle('hidden', !advisorEnabled);
    elBtnAdvisor.classList.toggle('active', advisorEnabled);
    if (!advisorEnabled) return;

    if (isOnline() && !(view.config && view.config.allowAdvisor)) {
      elAdvisorBody.innerHTML =
        '<div class="advisor-idle">⚖️ 当前线上房间已关闭 AI 提示（公平竞技模式）。<br/>房主可在创建房间时勾选开启。</div>';
      return;
    }

    const myIdx = view.mySeatIndex;
    const me = myIdx >= 0 ? view.players[myIdx] : null;

    if (view.stage === 'idle' || !me) {
      elAdvisorBody.innerHTML = '<div class="advisor-idle">等待发牌后，AI 顾问将实时计算你的真实胜率与 GTO 最优策略。</div>';
      return;
    }
    if (me.folded) {
      elAdvisorBody.innerHTML = '<div class="advisor-idle">本局你已弃牌，正在观察对手走势…</div>';
      return;
    }
    if (view.stage === 'showdown') {
      const msg = me.wonAmount > 0
        ? '本局获胜 +' + formatNum(me.wonAmount) + '！准备迎接下一局。'
        : '本局已结算，可悬停对手手牌复盘牌型，按 Space 开启下一局。';
      elAdvisorBody.innerHTML = '<div class="advisor-idle">' + msg + '</div>';
      return;
    }
    if (view.runoutMode) {
      elAdvisorBody.innerHTML = '<div class="advisor-idle">🔥 已进入全下对决阶段，等待公共牌全部发出。</div>';
      return;
    }
    if (view.activeIndex !== myIdx) {
      const activeP = view.players[view.activeIndex];
      elAdvisorBody.innerHTML =
        '<div class="advisor-idle">⏳ 等待 <strong>' +
        (activeP ? activeP.name : '对手') +
        '</strong> 行动…<br/>轮到你时将自动给出顶尖 GTO 策略建议</div>';
      return;
    }

    const turnKey =
      (isOnline() ? view.roomCode : 'local') + '|' + view.handNumber + '|' + view.stage + '|' +
      view.pot + '|' + view.currentBet + '|' + me.roundBet + '|' + view.raisesThisRound;

    if (cachedAdviceKey !== turnKey || !cachedAdvice) {
      const adapter = {
        players: view.players,
        communityCards: view.communityCards,
        stage: view.stage,
        pot: view.pot,
        smallBlind: view.smallBlind,
        bigBlind: view.bigBlind,
        currentBet: view.currentBet,
        minRaise: view.minRaise,
        raisesThisRound: view.raisesThisRound,
        dealerIndex: view.dealerIndex,
        getAvailableActions: function () { return view.availableActions; },
      };
      cachedAdvice = Advisor.getAdvice(adapter, myIdx);
      cachedAdviceKey = turnKey;
    }

    const adv = cachedAdvice;
    if (!adv) return;

    const eqPct = (adv.equity * 100).toFixed(1) + '%';
    const oddsPct = adv.potOdds > 0 ? (adv.potOdds * 100).toFixed(1) + '%' : '免费';
    const eqClass = adv.equity >= 0.58 ? 'eq-high' : (adv.equity >= 0.34 ? 'eq-mid' : 'eq-low');
    const callOrCheckName = adv.potOdds > 0 ? '跟注' : '过牌';

    elAdvisorBody.innerHTML =
      '<div class="advisor-rec-row rec-' + adv.actionType + '">' +
        '<div class="advisor-rec-main">' +
          '<span class="advisor-rec-sub">最优推荐 · ' + adv.texture.tag + '</span>' +
          '<span class="advisor-rec-action">' + adv.actionLabel + '</span>' +
        '</div>' +
        '<button id="btn-adopt-advice" class="btn-adopt">⚡ 采纳</button>' +
      '</div>' +
      '<div class="gto-mix-wrap">' +
        '<div class="gto-mix-bar">' +
          '<div class="mix-seg seg-raise" style="width:' + adv.mix.raise + '%"></div>' +
          '<div class="mix-seg seg-call" style="width:' + adv.mix.call + '%"></div>' +
          '<div class="mix-seg seg-fold" style="width:' + adv.mix.fold + '%"></div>' +
        '</div>' +
        '<div class="gto-mix-legend">' +
          '<span>加注 ' + adv.mix.raise + '%</span>' +
          '<span>' + callOrCheckName + ' ' + adv.mix.call + '%</span>' +
          '<span>弃牌 ' + adv.mix.fold + '%</span>' +
        '</div>' +
      '</div>' +
      '<div class="advisor-metrics">' +
        '<div class="metric-box ' + eqClass + '"><span>胜率</span><strong>' + eqPct + '</strong></div>' +
        '<div class="metric-box"><span>底池赔率</span><strong>' + oddsPct + '</strong></div>' +
        '<div class="metric-box"><span>SPR</span><strong>' + adv.spr.toFixed(1) + '</strong></div>' +
        '<div class="metric-box"><span>位置</span><strong>' + adv.position.code + '</strong></div>' +
      '</div>' +
      '<div class="advisor-reason">' + adv.reason + '</div>';

    const adoptBtn = document.getElementById('btn-adopt-advice');
    if (adoptBtn) {
      adoptBtn.onclick = function () {
        const cur = getViewState();
        if (cur.activeIndex !== cur.mySeatIndex) return;
        if (adv.actionType === 'raise') submitPlayerAction({ type: 'raise', amount: adv.recommendedAmount });
        else if (adv.actionType === 'allin') submitPlayerAction({ type: 'allin' });
        else submitPlayerAction({ type: adv.actionType });
      };
    }
  }

  // ===== Online Lobby Modal Rendering =====
  function renderOnlineModal() {
    const connectView = document.getElementById('online-connect-view');
    const roomView = document.getElementById('online-room-view');

    if (!onlineState) {
      connectView.classList.remove('hidden');
      roomView.classList.add('hidden');
      return;
    }

    connectView.classList.add('hidden');
    roomView.classList.remove('hidden');

    document.getElementById('lobby-room-code').textContent = onlineState.roomCode;
    document.getElementById('lobby-count-label').textContent =
      '已入座玩家 (' + onlineState.players.length + '/' + onlineState.config.maxPlayers + ')';

    const inviteInfo = inspectInviteUrl();
    const urlEl = document.getElementById('lobby-invite-url');
    const warnEl = document.getElementById('lobby-link-warning');
    if (urlEl) urlEl.textContent = '邀请链接：' + inviteInfo.url;
    if (warnEl) {
      if (inviteInfo.warning) {
        warnEl.textContent = inviteInfo.warning;
        warnEl.classList.remove('hidden');
      } else {
        warnEl.classList.add('hidden');
      }
    }

    const btnAddAi = document.getElementById('btn-add-ai');
    const btnStart = document.getElementById('btn-start-online');
    const btnBackTable = document.getElementById('btn-back-table');

    btnAddAi.classList.toggle('hidden', !onlineState.isHost || onlineState.players.length >= onlineState.config.maxPlayers);
    btnBackTable.classList.toggle('hidden', !onlineState.inGame);

    if (onlineState.inGame) {
      btnStart.classList.add('hidden');
    } else {
      btnStart.classList.remove('hidden');
      btnStart.disabled = !onlineState.isHost || onlineState.players.length < 2;
      btnStart.textContent = onlineState.isHost
        ? (onlineState.players.length < 2 ? '至少需要 2 人才能开局' : '🚀 开始牌局')
        : '⏳ 等待房主开始…';
    }

    const roster = document.getElementById('lobby-roster');
    roster.innerHTML = '';
    onlineState.players.forEach(function (p) {
      const item = document.createElement('div');
      item.className = 'roster-item';
      const onlineDot = '<span class="status-dot' + (p.connected === false ? ' offline' : '') + '"></span>';
      const rightHtml =
        onlineState.isHost && p.isAI && (!onlineState.inGame || onlineState.stage === 'showdown')
          ? '<button class="quick-btn" data-remove-ai="' + p.uid + '">移除</button>'
          : '<span class="roster-meta">🪙 ' + formatNum(p.chips) + '</span>';

      item.innerHTML =
        '<div class="roster-left">' +
          '<span class="roster-av">' + renderAvatarHtml(p.avatar, 32) + '</span>' +
          '<div>' +
            '<div class="roster-name">' + escapeHtml(p.name) + (p.uid === onlineState.myUid ? ' (你)' : '') + '</div>' +
            '<div class="roster-meta">' + onlineDot + escapeHtml(p.title) + '</div>' +
          '</div>' +
        '</div>' +
        rightHtml;
      roster.appendChild(item);
    });

    roster.querySelectorAll('[data-remove-ai]').forEach(function (btn) {
      btn.onclick = function () {
        if (mpClient) mpClient.removeAI(btn.getAttribute('data-remove-ai'));
      };
    });
  }

  // ===== Main First-Person Render =====
  function render() {
    if (currentView !== 'game') return;
    const view = getViewState();
    const online = isOnline();

    elBtnOnline.classList.toggle('in-room', online);
    elBtnOnline.textContent = online ? '🌐 房间 ' + view.roomCode : '🌐 线上联机';
    elBtnChat.classList.toggle('hidden', !online);
    elBtnPeek.classList.toggle('hidden', online);
    elBtnSettings.classList.toggle('hidden', online);
    elBtnNewGame.classList.toggle('hidden', online);

    elMetaHand.textContent = '#' + view.handNumber;
    elMetaBlinds.textContent = view.smallBlind + ' / ' + view.bigBlind;
    elMetaStage.textContent = view.stageLabel;

    elPotAmount.textContent = formatNum(view.pot);
    if (view.pot > prevPot && view.pot > 0) {
      elPotBadge.classList.remove('pot-bump');
      void elPotBadge.offsetWidth;
      elPotBadge.classList.add('pot-bump');
    }
    prevPot = view.pot;

    elSidePots.innerHTML = '';
    const contestedPots = (view.pots || []).filter(function (p) { return !p.isUncalled; });
    const hasAllIn = view.players.some(function (p) { return p.allIn && !p.folded && !p.out; });
    if (contestedPots.length > 1 && (hasAllIn || view.stage === 'showdown')) {
      contestedPots.forEach(function (p) {
        const pill = document.createElement('span');
        pill.className = 'side-pot-pill';
        pill.textContent = p.name + ': ' + formatNum(p.amount);
        elSidePots.appendChild(pill);
      });
    }

    // Community cards
    const isShowdown = view.stage === 'showdown';
    const justEnteredShowdown = isShowdown && prevStage !== 'showdown';
    const winCardSet = new Set(view.winningCardIds || []);
    const hasWinCards = isShowdown && winCardSet.size > 0;

    elCommunity.innerHTML = '';
    for (let i = 0; i < 5; i++) {
      if (i < view.communityCards.length) {
        const card = view.communityCards[i];
        const isNewCard = i >= prevCommunityCount;
        const isWinCard = hasWinCards && winCardSet.has(card.id);
        const isDimmed = hasWinCards && !isWinCard;
        elCommunity.appendChild(
          createCardEl(card, {
            anim: isNewCard ? 'flip-reveal' : '',
            delay: isNewCard ? (i - prevCommunityCount) * 115 : 0,
            winning: isWinCard,
            dimmed: isDimmed,
          })
        );
      } else {
        const slot = document.createElement('div');
        slot.className = 'card-slot';
        elCommunity.appendChild(slot);
      }
    }
    if (view.communityCards.length > prevCommunityCount && view.communityCards.length >= 3) {
      spawnStreetRipple();
    }
    prevCommunityCount = view.communityCards.length;

    // Banner
    if (isShowdown && view.winners && view.winners.length > 0) {
      const parts = view.winners.map(function (w) {
        return w.name + ' 赢得 ' + formatNum(w.amount) + ' (' + w.handDetail + ')';
      });
      elBanner.textContent = '🎉 ' + parts.join(' ｜ ');
      elBanner.classList.remove('hidden');
    } else if (online && !view.inGame) {
      elBanner.textContent = '🌐 房间 ' + view.roomCode + ' 等待开局中 · 点击顶部「房间」邀请好友或开局';
      elBanner.classList.remove('hidden');
    } else {
      elBanner.classList.add('hidden');
    }

    // First-Person Seats
    const isNewHand = view.handNumber !== prevHandNumber && view.handNumber > 0;
    const inHandCount = view.players.filter(function (p) { return !p.out && !p.folded; }).length;
    elSeats.innerHTML = '';

    view.players.forEach(function (p, idx) {
      const vIdx = toVisualIndex(idx, view);
      const pos = getVisualLayout(vIdx, view.players.length);
      const isMe = idx === view.mySeatIndex;
      const isWinner = isShowdown && p.wonAmount > 0;
      const isActive = view.activeIndex === idx && !isShowdown && view.stage !== 'idle';

      const seat = document.createElement('div');
      let classes = 'seat';
      if (isMe) classes += ' human-seat';
      else if (pos.far) classes += ' depth-far';
      if (p.out) classes += ' eliminated';
      else if (p.folded) classes += ' folded';
      if (isActive) classes += ' active-turn';
      if (isWinner) classes += ' winner-seat';
      seat.className = classes;
      seat.style.left = pos.x + '%';
      seat.style.top = pos.y + '%';

      // Hole Cards + Seated 3D Animated Eggy Character!
      const cardsDiv = document.createElement('div');
      cardsDiv.className = 'seat-cards';
      const showFace =
        isMe ||
        (!online && peekMode && !p.out) ||
        (isShowdown && !p.folded && inHandCount > 1 && !p.out);

      const fromX = Math.round((50 - pos.x) * 3.2);
      const fromY = Math.round((45 - pos.y) * 2.2);

      (p.cards || []).forEach(function (card, cIdx) {
        const actuallyVisible = showFace && card !== null;
        const isWinCard = actuallyVisible && hasWinCards && isWinner && winCardSet.has(card.id);
        let anim = '';
        let delay = 0;
        if (isNewHand) {
          anim = 'deal-fly';
          delay = (vIdx * 2 + cIdx) * 45;
        } else if (justEnteredShowdown && !isMe && actuallyVisible && (online || !peekMode)) {
          anim = 'flip-reveal';
          delay = cIdx * 100;
        }
        cardsDiv.appendChild(
          createCardEl(card, {
            size: isMe ? 'hero-card' : 'small',
            hidden: !actuallyVisible,
            anim: anim,
            delay: delay,
            fromX: fromX,
            fromY: fromY,
            winning: isWinCard,
            revealedOpp: !isMe && actuallyVisible,
          })
        );
      });

      const activeSkin = Skins.get(currentSkinId);
      const showEggyMascot = activeSkin.isEggyTheme || Eggy.isEggyId(p.avatar);
      const eggyChar = showEggyMascot ? Eggy.resolveForPlayer(p, idx) : null;

      // Determine live expressive Eggy mood & action reaction!
      let eggyMood = 'idle';
      let actAnimClass = '';
      if (isWinner) eggyMood = 'win';
      else if (p.folded) eggyMood = 'fold';
      else if (isActive) eggyMood = 'thinking';
      else if (p.lastActionType === 'allin') { eggyMood = 'allin'; actAnimClass = ' act-allin'; }
      else if (p.lastActionType === 'raise') { eggyMood = 'raise'; actAnimClass = ' act-raise'; }
      else if (p.lastActionType === 'call' || p.lastActionType === 'check') { eggyMood = 'happy'; actAnimClass = ' act-' + p.lastActionType; }

      if (!isMe && showEggyMascot && eggyChar && !p.out) {
        const eggyStage = document.createElement('div');
        eggyStage.className = 'seat-eggy-stage';
        const mascot = document.createElement('div');
        mascot.className = 'eggy-mascot' + actAnimClass;
        mascot.innerHTML = Eggy.renderSvg(eggyChar, 82, eggyMood);
        if (pos.x > 55) {
          eggyStage.appendChild(cardsDiv);
          eggyStage.appendChild(mascot);
        } else {
          eggyStage.appendChild(mascot);
          eggyStage.appendChild(cardsDiv);
        }
        seat.appendChild(eggyStage);
      } else {
        seat.appendChild(cardsDiv);
      }

      // Player Pod + Action Tag
      const pod = document.createElement('div');
      pod.className = 'seat-pod';

      const badges = document.createElement('div');
      badges.className = 'seat-badges';
      if (idx === view.dealerIndex && !p.out) badges.innerHTML += '<span class="role-chip role-dealer">D</span>';
      if (idx === view.sbIndex && view.stage !== 'idle' && !p.out) badges.innerHTML += '<span class="role-chip role-sb">SB</span>';
      if (idx === view.bbIndex && view.stage !== 'idle' && !p.out) badges.innerHTML += '<span class="role-chip role-bb">BB</span>';
      pod.appendChild(badges);

      const avatar = document.createElement('div');
      avatar.className = 'seat-avatar' + (showEggyMascot ? ' is-eggy' : '');
      avatar.innerHTML = showEggyMascot && eggyChar ? Eggy.renderSvg(eggyChar, 36, eggyMood) : escapeHtml(p.avatar);

      const info = document.createElement('div');
      info.className = 'seat-info';
      let handTagHtml = '';
      if (isShowdown && p.handEval && !p.folded && inHandCount > 1) {
        handTagHtml = '<div class="seat-hand-tag">' + p.handEval.detail + '</div>';
      } else if (!online && peekMode && !isMe && !p.out && !p.folded && p.cards && p.cards.length === 2 && p.cards[0]) {
        const peekEval = Evaluator.evaluateBest(p.cards.concat(view.communityCards));
        handTagHtml = '<div class="seat-hand-tag">' + peekEval.detail + '</div>';
      } else if (p.connected === false) {
        handTagHtml = '<div class="seat-hand-tag" style="color:#f87171;">已离线</div>';
      } else if (p.out) {
        handTagHtml = '<div class="seat-hand-tag" style="color:#94a3b8;">已出局</div>';
      }

      const displayName = isMe ? (online ? p.name + ' (你)' : '你 · 第一视角') : p.name;
      info.innerHTML =
        '<div class="seat-name-row">' +
        '<span class="seat-name">' + displayName + '</span>' +
        '<span class="seat-title">' + p.title + '</span>' +
        '</div>' +
        '<div class="seat-chips">🪙 ' + formatNum(p.chips) + '</div>' +
        handTagHtml;

      pod.appendChild(avatar);
      pod.appendChild(info);

      // Build action tag if present
      let statusEl = null;
      if (isWinner) {
        statusEl = document.createElement('div');
        statusEl.className = 'action-tag win';
        statusEl.textContent = '赢得 +' + formatNum(p.wonAmount);
      } else if (isActive && !isMe) {
        statusEl = document.createElement('div');
        statusEl.className = 'action-tag thinking';
        statusEl.textContent = '思考中…';
      } else if (p.lastAction && !p.out) {
        statusEl = document.createElement('div');
        statusEl.className = 'action-tag ' + (p.lastActionType || 'blind');
        statusEl.textContent = p.lastAction;
      }

      if (isMe) {
        const selfCol = document.createElement('div');
        selfCol.className = 'fp-self-col';
        if (statusEl) selfCol.appendChild(statusEl);
        selfCol.appendChild(pod);
        seat.appendChild(selfCol);
      } else {
        seat.appendChild(pod);
        if (statusEl) seat.appendChild(statusEl);
      }

      elSeats.appendChild(seat);

      if (p.roundBet > 0 && !isShowdown) {
        const betPill = document.createElement('div');
        betPill.className = 'seat-bet-pill';
        betPill.style.left = pos.bx + '%';
        betPill.style.top = pos.by + '%';
        betPill.innerHTML = '<span class="chip-dot" style="width:10px;height:10px;"></span>' + formatNum(p.roundBet);
        elSeats.appendChild(betPill);
      }
    });

    prevHandNumber = view.handNumber;
    prevStage = view.stage;

    const me = view.mySeatIndex >= 0 ? view.players[view.mySeatIndex] : null;
    if (me && me.folded) {
      elHumanEval.textContent = '已弃牌';
      elHumanEval.style.color = '#94a3b8';
    } else if (view.myHandEval) {
      elHumanEval.textContent = view.myHandEval.detail;
      elHumanEval.style.color = '#7ee7b8';
    } else {
      elHumanEval.textContent = '等待发牌';
      elHumanEval.style.color = '#98a9bc';
    }

    renderLogs(view);
    renderControls(view);
    renderAdvisor(view);
    if (online) renderOnlineModal();
  }

  function renderLogs(view) {
    elLogList.innerHTML = '';
    (view.logs || []).forEach(function (entry) {
      const div = document.createElement('div');
      div.className = 'log-item ' + entry.type;
      div.textContent = entry.text;
      elLogList.appendChild(div);
    });
  }

  function renderChatList() {
    elChatList.innerHTML = '';
    chatMessages.forEach(function (m) {
      const div = document.createElement('div');
      div.className = 'chat-msg';
      div.innerHTML = '<strong>' + (Eggy.isEggyId(m.avatar) ? '🥚' : escapeHtml(m.avatar)) + ' ' + escapeHtml(m.sender) + ':</strong>' + escapeHtml(m.text);
      elChatList.appendChild(div);
    });
    elChatList.scrollTop = elChatList.scrollHeight;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderControls(view) {
    elActionControls.innerHTML = '';
    const online = isOnline();
    const myIdx = view.mySeatIndex;
    const me = myIdx >= 0 ? view.players[myIdx] : null;

    if (view.stage === 'idle') {
      if (online) {
        if (view.isHost) {
          const btn = document.createElement('button');
          btn.className = 'btn btn-primary';
          btn.textContent = view.players.length < 2 ? '点击邀请好友或添加AI' : '🚀 开始发牌';
          btn.onclick = function () {
            if (view.players.length < 2) openOnlineModal();
            else mpClient.startGame();
          };
          elActionControls.appendChild(btn);
        } else {
          const pill = document.createElement('div');
          pill.className = 'waiting-pill';
          pill.textContent = '⏳ 等待房主开始牌局…';
          elActionControls.appendChild(pill);
        }
      } else {
        const startBtn = document.createElement('button');
        startBtn.className = 'btn btn-primary';
        startBtn.textContent = '开始发牌';
        startBtn.onclick = startLocalHand;
        elActionControls.appendChild(startBtn);
      }
      return;
    }

    if (view.stage === 'showdown') {
      if (online) {
        if (me && me.chips <= 0) {
          const rebuyBtn = document.createElement('button');
          rebuyBtn.className = 'btn btn-gold';
          rebuyBtn.textContent = '💰 补充筹码重返牌桌';
          rebuyBtn.onclick = function () { mpClient.rebuy(); };
          elActionControls.appendChild(rebuyBtn);
        }
        const activeCount = view.players.filter(function (p) { return p.chips > 0; }).length;
        if (activeCount >= 2) {
          const nextBtn = document.createElement('button');
          nextBtn.className = 'btn btn-primary';
          nextBtn.textContent = '下一局 (Space)';
          nextBtn.onclick = function () { mpClient.nextHand(); };
          elActionControls.appendChild(nextBtn);
        } else {
          const pill = document.createElement('div');
          pill.className = 'waiting-pill';
          pill.textContent = '等待出局玩家补充筹码后继续…';
          elActionControls.appendChild(pill);
        }
      } else if (view.gameOver) {
        const resultBtn = document.createElement('button');
        resultBtn.className = 'btn btn-gold';
        resultBtn.textContent = view.gameOver === 'victory' ? '查看夺冠结算' : '筹码耗尽 · 重新开始';
        resultBtn.onclick = showGameOverModal;
        elActionControls.appendChild(resultBtn);
      } else {
        const nextBtn = document.createElement('button');
        nextBtn.className = 'btn btn-primary';
        nextBtn.textContent = '下一局 (Space)';
        nextBtn.onclick = startLocalHand;
        elActionControls.appendChild(nextBtn);
      }
      return;
    }

    if (view.runoutMode) {
      const pill = document.createElement('div');
      pill.className = 'waiting-pill';
      pill.textContent = '🔥 全下对决 · 正在依次发出公共牌…';
      elActionControls.appendChild(pill);
      return;
    }

    if (view.activeIndex !== myIdx) {
      const activePlayer = view.players[view.activeIndex];
      const pill = document.createElement('div');
      pill.className = 'waiting-pill';
      pill.textContent = activePlayer ? '⏳ ' + activePlayer.name + ' 正在思考…' : '等待中…';
      elActionControls.appendChild(pill);
      return;
    }

    const avail = view.availableActions;
    if (!avail) return;

    currentRaiseAmount = Math.max(
      avail.minRaiseTotal,
      Math.min(avail.maxRaiseTotal, currentRaiseAmount || avail.minRaiseTotal)
    );

    if (avail.canRaise) {
      const raisePanel = document.createElement('div');
      raisePanel.className = 'raise-panel';

      const quickBets = document.createElement('div');
      quickBets.className = 'quick-bets';

      const potAfterCall = view.pot + avail.callAmount;
      const presets = [
        { label: '最小', val: avail.minRaiseTotal },
        { label: '1/2池', val: Math.round(avail.currentBet + potAfterCall * 0.5) },
        { label: '3/4池', val: Math.round(avail.currentBet + potAfterCall * 0.75) },
        { label: '底池', val: Math.round(avail.currentBet + potAfterCall) },
      ];

      const slider = document.createElement('input');
      slider.type = 'range';
      slider.className = 'raise-slider';
      slider.min = avail.minRaiseTotal;
      slider.max = avail.maxRaiseTotal;
      slider.step = Math.max(1, view.smallBlind);
      slider.value = currentRaiseAmount;

      const valLabel = document.createElement('span');
      valLabel.className = 'raise-val';
      valLabel.textContent = formatNum(currentRaiseAmount);

      presets.forEach(function (pr) {
        const clamped = Math.max(avail.minRaiseTotal, Math.min(avail.maxRaiseTotal, pr.val));
        const qb = document.createElement('button');
        qb.className = 'quick-btn';
        qb.textContent = pr.label;
        qb.onclick = function () {
          currentRaiseAmount = clamped;
          slider.value = clamped;
          valLabel.textContent = formatNum(clamped);
          const raiseBtnEl = document.getElementById('btn-raise-exec');
          if (raiseBtnEl) {
            raiseBtnEl.textContent =
              (avail.currentBet === 0 ? '下注 ' : '加注至 ') + formatNum(clamped) + ' (R)';
          }
        };
        quickBets.appendChild(qb);
      });

      slider.oninput = function () {
        currentRaiseAmount = parseInt(slider.value, 10);
        valLabel.textContent = formatNum(currentRaiseAmount);
        const raiseBtnEl = document.getElementById('btn-raise-exec');
        if (raiseBtnEl) {
          raiseBtnEl.textContent =
            (avail.currentBet === 0 ? '下注 ' : '加注至 ') + formatNum(currentRaiseAmount) + ' (R)';
        }
      };

      raisePanel.appendChild(quickBets);
      raisePanel.appendChild(slider);
      raisePanel.appendChild(valLabel);
      elActionControls.appendChild(raisePanel);
    }

    const btnGroup = document.createElement('div');
    btnGroup.className = 'action-buttons';

    const foldBtn = document.createElement('button');
    foldBtn.className = 'btn btn-fold';
    foldBtn.textContent = '弃牌 (F)';
    foldBtn.onclick = function () { submitPlayerAction({ type: 'fold' }); };
    btnGroup.appendChild(foldBtn);

    if (avail.canCheck) {
      const checkBtn = document.createElement('button');
      checkBtn.className = 'btn btn-check';
      checkBtn.textContent = '过牌 (C)';
      checkBtn.onclick = function () { submitPlayerAction({ type: 'check' }); };
      btnGroup.appendChild(checkBtn);
    } else if (avail.canCall) {
      const callBtn = document.createElement('button');
      callBtn.className = avail.isCallAllIn ? 'btn btn-allin' : 'btn btn-call';
      callBtn.textContent =
        (avail.isCallAllIn ? '全下跟注 ' : '跟注 ') + formatNum(avail.callAmount) + ' (C)';
      callBtn.onclick = function () { submitPlayerAction({ type: 'call' }); };
      btnGroup.appendChild(callBtn);
    }

    if (avail.canRaise) {
      const raiseBtn = document.createElement('button');
      raiseBtn.id = 'btn-raise-exec';
      raiseBtn.className = 'btn btn-raise';
      raiseBtn.textContent =
        (avail.currentBet === 0 ? '下注 ' : '加注至 ') + formatNum(currentRaiseAmount) + ' (R)';
      raiseBtn.onclick = function () {
        submitPlayerAction({ type: 'raise', amount: currentRaiseAmount });
      };
      btnGroup.appendChild(raiseBtn);

      const allInBtn = document.createElement('button');
      allInBtn.className = 'btn btn-allin';
      allInBtn.textContent = '全下 ' + formatNum(avail.maxRaiseTotal) + ' (A)';
      allInBtn.onclick = function () { submitPlayerAction({ type: 'allin' }); };
      btnGroup.appendChild(allInBtn);
    }

    elActionControls.appendChild(btnGroup);
  }

  function playActionSound(actionType) {
    if (actionType === 'fold') Sound.playFold();
    else if (actionType === 'check') Sound.playCheck();
    else if (actionType === 'allin') Sound.playAllIn();
    else Sound.playChip();
  }

  function submitPlayerAction(action) {
    if (isOnline()) {
      if (!mpClient || onlineState.activeIndex !== onlineState.mySeatIndex) return;
      currentRaiseAmount = 0;
      cachedAdviceKey = '';
      mpClient.sendAction(action);
      return;
    }

    if (engine.activeIndex !== 0) return;
    const res = engine.applyAction(0, action);
    if (!res.ok) return;

    const actType = engine.players[0].lastActionType;
    playActionSound(actType);
    triggerBetChipFX(0, actType);
    if (res.stageChanged && !res.handEnded) {
      setTimeout(function () { Sound.playCard(); }, 130);
    }
    if (res.handEnded) onLocalHandEnded();
    currentRaiseAmount = 0;
    cachedAdviceKey = '';
    render();
    scheduleLocalNextStep();
  }

  function onLocalHandEnded() {
    triggerWinCelebration();
    if (engine.players[0].wonAmount > 0) Sound.playWin();
    if (engine.gameOver) setTimeout(showGameOverModal, 1100);
  }

  function scheduleLocalNextStep() {
    clearTimers();
    if (currentView !== 'game' || isOnline() || engine.stage === 'idle' || engine.stage === 'showdown') return;

    if (engine.runoutMode) {
      const delay = speedMode === 'fast' ? 500 : 950;
      runoutTimer = setTimeout(function () {
        const res = engine.advanceStage();
        if (res.showdown) onLocalHandEnded();
        else Sound.playCard();
        render();
        scheduleLocalNextStep();
      }, delay);
      return;
    }

    const active = engine.players[engine.activeIndex];
    if (active && !active.isHuman) {
      const delay = speedMode === 'fast' ? 300 : 680 + Math.random() * 420;
      aiTimer = setTimeout(function () {
        const idx = engine.activeIndex;
        const decision = engine.getAIDecision(idx);
        if (!decision) return;
        const res = engine.applyAction(idx, decision);
        if (res.ok) {
          const actType = engine.players[idx].lastActionType;
          playActionSound(actType);
          triggerBetChipFX(idx, actType);
          if (res.stageChanged && !res.handEnded) {
            setTimeout(function () { Sound.playCard(); }, 120);
          }
          if (res.handEnded) onLocalHandEnded();
          render();
          scheduleLocalNextStep();
        }
      }, delay);
    }
  }

  function startLocalHand() {
    clearTimers();
    prevCommunityCount = 0;
    prevPot = 0;
    currentRaiseAmount = 0;
    cachedAdviceKey = '';
    cachedAdvice = null;
    const res = engine.startHand();
    if (!res.ok) {
      render();
      showGameOverModal();
      return;
    }
    Sound.playCard();
    if (engine.sbIndex >= 0) triggerBetChipFX(engine.sbIndex, 'blind');
    if (engine.bbIndex >= 0) triggerBetChipFX(engine.bbIndex, 'blind');
    render();
    scheduleLocalNextStep();
  }

  function showGameOverModal() {
    const modal = document.getElementById('modal-gameover');
    const icon = document.getElementById('gameover-icon');
    const title = document.getElementById('gameover-title');
    const desc = document.getElementById('gameover-desc');
    const btnRebuy = document.getElementById('btn-rebuy');

    if (engine.gameOver === 'victory') {
      icon.textContent = '🏆';
      title.textContent = '恭喜！你赢得了整场牌局！';
      desc.textContent =
        '经过 ' + engine.handNumber + ' 局激战，你淘汰了所有对手，最终筹码达到 ' +
        formatNum(engine.players[0].chips) + '！';
      btnRebuy.classList.add('hidden');
    } else {
      icon.textContent = '💸';
      title.textContent = '筹码已耗尽';
      desc.textContent =
        '你在第 ' + engine.handNumber + ' 局遗憾出局。可以补充初始筹码继续留在当前牌桌，或开启全新牌局。';
      btnRebuy.classList.remove('hidden');
    }
    modal.classList.remove('hidden');
  }

  function initLocalTournament(customConfig) {
    clearTimers();
    onlineState = null;
    engine = new Engine(customConfig);
    applySkinToLocalAI(Skins.get(currentSkinId));
    prevCommunityCount = 0;
    prevHandNumber = 0;
    prevStage = 'idle';
    prevPot = 0;
    cachedAdviceKey = '';
    cachedAdvice = null;
    elChatDrawer.classList.add('hidden');
    document.getElementById('modal-gameover').classList.add('hidden');
    showGameView();
    startLocalHand();
  }

  // ===== Online Multiplayer Integration =====
  function setOnlineStatus(msg, isOk) {
    const el = document.getElementById('online-status-msg');
    el.textContent = msg || '';
    el.classList.toggle('ok', !!isOk);
  }

  function initMultiplayerClient() {
    mpClient = new MultiplayerClient({
      onState: function (state, fx) {
        const wasInGame = onlineState ? onlineState.inGame : false;
        onlineState = state;
        clearTimers();

        if (currentView !== 'game') {
          showGameView();
        }
        if (!wasInGame && state.inGame) {
          document.getElementById('modal-online').classList.add('hidden');
        }

        if (fx) {
          if (fx.event === 'deal') {
            prevCommunityCount = 0;
            prevPot = 0;
            Sound.playCard();
            if (state.sbIndex >= 0) triggerBetChipFX(state.sbIndex, 'blind', state);
            if (state.bbIndex >= 0) triggerBetChipFX(state.bbIndex, 'blind', state);
          } else if (fx.event === 'street') {
            Sound.playCard();
          } else if (fx.event === 'action') {
            playActionSound(fx.actionType);
            if (fx.seatIndex !== undefined) triggerBetChipFX(fx.seatIndex, fx.actionType, state);
            if (fx.stageChanged) setTimeout(function () { Sound.playCard(); }, 130);
          } else if (fx.event === 'win') {
            if (fx.seatIndex !== undefined && fx.actionType) {
              triggerBetChipFX(fx.seatIndex, fx.actionType, state);
            }
            triggerWinCelebration(state);
            const me = state.players[state.mySeatIndex];
            if (me && me.wonAmount > 0) Sound.playWin();
          }
        }

        render();
      },
      onChat: function (msg) {
        chatMessages.push(msg);
        if (chatMessages.length > 60) chatMessages.shift();
        renderChatList();
        if (msg.seatIndex !== undefined) spawnChatBubble(msg.seatIndex, msg.text);
      },
      onError: function (message) {
        setOnlineStatus(message, false);
      },
      onDisconnected: function () {
        if (onlineState) {
          setOnlineStatus('与房间连接已断开，请重新加入或返回大厅', false);
          openOnlineModal();
        }
      },
      onLeft: function () {
        showHomeView();
      },
    });
  }

  function openOnlineModal() {
    setOnlineStatus('');
    renderOnlineModal();
    document.getElementById('modal-online').classList.remove('hidden');
  }

  function getInviteUrl() {
    if (!onlineState) return '';
    const isP2P = mpClient && (mpClient.mode === 'p2p-host' || mpClient.mode === 'p2p-guest');
    let base = window.location.href.split('?')[0];
    if (window.location.protocol === 'file:' && !isP2P) {
      const srv = document.getElementById('online-server-url').value.trim();
      if (srv) {
        base = srv.replace(/^ws:/, 'http:').replace(/^wss:/, 'https:').replace(/\/ws$/, '');
      }
    }
    return base + '?room=' + onlineState.roomCode + (isP2P ? '&p2p=1' : '');
  }

  function inspectInviteUrl() {
    const url = getInviteUrl();
    if (!url) return { url: '', shareable: false, warning: '' };
    if (url.indexOf('file://') === 0) {
      return {
        url: url,
        shareable: false,
        warning:
          '⚠️ 这是本地文件路径 (file:///)，好友无法打开！请打开公网部署网址后再建房并复制邀请链接。',
      };
    }
    if (/^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/i.test(url)) {
      return {
        url: url,
        shareable: false,
        warning:
          '⚠️ 这是本机地址 (localhost)，异地好友无法访问！请通过公网网址打开本页面后再建房复制链接。',
      };
    }
    if (/^https?:\/\/(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/i.test(url)) {
      return {
        url: url,
        shareable: true,
        warning: 'ℹ️ 这是局域网地址，仅限同一 Wi-Fi 好友进入；异地请使用公网网址。',
      };
    }
    return { url: url, shareable: true, warning: '' };
  }

  function copyToClipboard(text, okLabel) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        setOnlineStatus(okLabel, true);
      }).catch(function () {
        window.prompt('请手动复制：', text);
      });
    } else {
      window.prompt('请手动复制：', text);
    }
  }

  function toggleAdvisor() {
    advisorEnabled = !advisorEnabled;
    if (currentView === 'game') renderAdvisor(getViewState());
  }

  function togglePeekMode() {
    if (isOnline()) return;
    peekMode = !peekMode;
    elBtnPeek.textContent = peekMode ? '👁️ 明牌' : '👁️ 暗牌';
    elBtnPeek.classList.toggle('peek-active', peekMode);
    render();
  }

  // ===== Event Bindings =====
  function bindEvents() {
    // Home Screen Mode Buttons
    document.getElementById('btn-home-vs-ai').onclick = function () {
      const players = parseInt(document.getElementById('home-ai-players').value, 10);
      const chips = parseInt(document.getElementById('home-ai-chips').value, 10);
      const sb = parseInt(document.getElementById('home-ai-blinds').value, 10);
      document.getElementById('set-players').value = String(players);
      document.getElementById('set-chips').value = String(chips);
      document.getElementById('set-blinds').value = String(sb);
      initLocalTournament({
        playerCount: players,
        startingChips: chips,
        smallBlind: sb,
        bigBlind: sb * 2,
        blindIncreaseEvery: 0,
      });
    };

    document.getElementById('btn-home-create-room').onclick = function () {
      openOnlineModal();
    };

    document.getElementById('btn-home-join-room').onclick = function () {
      const quickCode = document.getElementById('home-quick-code').value.trim().toUpperCase();
      if (quickCode) {
        document.getElementById('online-room-code').value = quickCode;
      }
      openOnlineModal();
      setTimeout(function () {
        const input = document.getElementById('online-room-code');
        if (input) input.focus();
      }, 60);
    };

    document.getElementById('btn-back-home').onclick = showHomeView;
    document.getElementById('btn-gameover-home').onclick = showHomeView;

    document.getElementById('btn-skin').onclick = function () {
      renderSkinCards('modal-skin-grid');
      document.getElementById('modal-skins').classList.remove('hidden');
    };

    elBtnOnline.onclick = openOnlineModal;

    elBtnChat.onclick = function () {
      elChatDrawer.classList.toggle('hidden');
      elLogDrawer.classList.add('hidden');
    };
    document.getElementById('btn-close-chat').onclick = function () {
      elChatDrawer.classList.add('hidden');
    };

    document.querySelectorAll('.quick-emoji').forEach(function (btn) {
      btn.onclick = function () {
        if (isOnline() && mpClient) mpClient.sendChat(btn.getAttribute('data-msg'));
      };
    });

    function sendChatFromInput() {
      const inp = document.getElementById('chat-input');
      const txt = inp.value.trim();
      if (!txt || !isOnline() || !mpClient) return;
      mpClient.sendChat(txt);
      inp.value = '';
    }
    document.getElementById('btn-send-chat').onclick = sendChatFromInput;
    document.getElementById('chat-input').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') sendChatFromInput();
    });

    // Online Lobby Modal Controls (Eggy avatar picker is bound dynamically in renderEggyPickers)
    renderEggyPickers();

    const tabWs = document.getElementById('tab-ws');
    const tabP2p = document.getElementById('tab-p2p');
    const wsRow = document.getElementById('ws-server-row');

    function setTransportTab(mode) {
      selectedTransport = mode;
      tabWs.classList.toggle('active', mode === 'ws');
      tabP2p.classList.toggle('active', mode === 'p2p');
      wsRow.classList.toggle('hidden', mode !== 'ws');
    }
    tabWs.onclick = function () { setTransportTab('ws'); };
    tabP2p.onclick = function () { setTransportTab('p2p'); };

    const serverInput = document.getElementById('online-server-url');
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      serverInput.value = window.location.origin;
    } else {
      serverInput.value = 'https://royal-texas-holdem.onrender.com';
    }

    document.getElementById('btn-create-room').onclick = async function () {
      const name = document.getElementById('online-name').value.trim() || '玩家';
      const sb = parseInt(document.getElementById('on-blinds').value, 10);
      const config = {
        maxPlayers: parseInt(document.getElementById('on-max-players').value, 10),
        startingChips: parseInt(document.getElementById('on-chips').value, 10),
        smallBlind: sb,
        bigBlind: sb * 2,
        allowAdvisor: document.getElementById('on-allow-advisor').checked,
      };
      setOnlineStatus('正在创建联机房间…', true);
      try {
        if (selectedTransport === 'ws') {
          await mpClient.createWSRoom(serverInput.value, { name: name, avatar: selectedAvatar }, config);
        } else {
          await mpClient.createP2PRoom({ name: name, avatar: selectedAvatar }, config);
        }
        setOnlineStatus('房间创建成功！分享房间号或链接给好友即可加入', true);
      } catch (err) {
        setOnlineStatus(err.message || '创建房间失败', false);
      }
    };

    document.getElementById('btn-join-room').onclick = async function () {
      const code = document.getElementById('online-room-code').value.trim().toUpperCase();
      const name = document.getElementById('online-name').value.trim() || '玩家';
      if (code.length < 4) {
        setOnlineStatus('请输入正确的 6 位房间号', false);
        return;
      }
      setOnlineStatus('正在加入房间 ' + code + '…', true);
      try {
        if (selectedTransport === 'ws') {
          await mpClient.joinWSRoom(serverInput.value, code, { name: name, avatar: selectedAvatar });
        } else {
          await mpClient.joinP2PRoom(code, { name: name, avatar: selectedAvatar });
        }
        setOnlineStatus('已成功加入房间！', true);
      } catch (err) {
        setOnlineStatus(err.message || '加入房间失败', false);
      }
    };

    document.getElementById('btn-copy-code').onclick = function () {
      if (onlineState) copyToClipboard(onlineState.roomCode, '✅ 已复制房间号：' + onlineState.roomCode);
    };
    document.getElementById('btn-copy-link').onclick = function () {
      if (!onlineState) return;
      const info = inspectInviteUrl();
      if (!info.shareable) {
        copyToClipboard(info.url, info.warning);
        setOnlineStatus(info.warning, false);
      } else {
        copyToClipboard(info.url, info.warning || '✅ 已复制公网邀请链接，异地好友打开即可直接进入！');
      }
    };
    document.getElementById('btn-add-ai').onclick = function () {
      if (mpClient) mpClient.addAI();
    };
    document.getElementById('btn-start-online').onclick = function () {
      if (mpClient) mpClient.startGame();
    };
    document.getElementById('btn-back-table').onclick = function () {
      document.getElementById('modal-online').classList.add('hidden');
    };
    document.getElementById('btn-leave-room').onclick = showHomeView;

    // Standard UI Controls
    elBtnAdvisor.onclick = toggleAdvisor;
    document.getElementById('btn-close-advisor').onclick = function () {
      advisorEnabled = false;
      if (currentView === 'game') renderAdvisor(getViewState());
    };
    elBtnPeek.onclick = togglePeekMode;

    elBtnSound.onclick = function () {
      Sound.enabled = !Sound.enabled;
      elBtnSound.textContent = Sound.enabled ? '🔊 音效' : '🔇 静音';
    };

    document.getElementById('btn-log').onclick = function () {
      elLogDrawer.classList.toggle('hidden');
      elChatDrawer.classList.add('hidden');
    };
    document.getElementById('btn-close-log').onclick = function () {
      elLogDrawer.classList.add('hidden');
    };

    document.getElementById('btn-ranks').onclick = function () {
      document.getElementById('modal-ranks').classList.remove('hidden');
    };
    document.getElementById('btn-settings').onclick = function () {
      document.getElementById('modal-settings').classList.remove('hidden');
    };
    document.getElementById('btn-new-game').onclick = function () {
      if (!isOnline() && engine) initLocalTournament(engine.config);
    };

    document.querySelectorAll('[data-close]').forEach(function (btn) {
      btn.onclick = function () {
        document.getElementById(btn.getAttribute('data-close')).classList.add('hidden');
      };
    });

    document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
      backdrop.onclick = function (e) {
        if (e.target === backdrop && backdrop.id !== 'modal-gameover') {
          backdrop.classList.add('hidden');
        }
      };
    });

    document.getElementById('btn-apply-settings').onclick = function () {
      const playerCount = parseInt(document.getElementById('set-players').value, 10);
      const startingChips = parseInt(document.getElementById('set-chips').value, 10);
      const sb = parseInt(document.getElementById('set-blinds').value, 10);
      const blindIncreaseEvery = parseInt(document.getElementById('set-blind-up').value, 10);
      speedMode = document.getElementById('set-speed').value;
      const fourColor = document.getElementById('set-four-color').value === 'four';
      document.body.classList.toggle('four-color', fourColor);
      document.getElementById('modal-settings').classList.add('hidden');
      initLocalTournament({
        playerCount: playerCount,
        startingChips: startingChips,
        smallBlind: sb,
        bigBlind: sb * 2,
        blindIncreaseEvery: blindIncreaseEvery,
      });
    };

    document.getElementById('btn-rebuy').onclick = function () {
      engine.players[0].chips = engine.config.startingChips;
      engine.players[0].out = false;
      engine.gameOver = null;
      engine.addLog('你补充了 ' + engine.config.startingChips + ' 筹码重返牌桌', 'system');
      document.getElementById('modal-gameover').classList.add('hidden');
      startLocalHand();
    };
    document.getElementById('btn-restart-all').onclick = function () {
      if (engine) initLocalTournament(engine.config);
    };

    // Keyboard shortcuts
    document.addEventListener('keydown', function (e) {
      if (currentView !== 'game') return;
      if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'SELECT')) {
        return;
      }
      if (!document.getElementById('modal-settings').classList.contains('hidden')) return;
      if (!document.getElementById('modal-ranks').classList.contains('hidden')) return;
      if (!document.getElementById('modal-gameover').classList.contains('hidden')) return;
      if (!document.getElementById('modal-online').classList.contains('hidden')) return;
      if (!document.getElementById('modal-skins').classList.contains('hidden')) return;

      const view = getViewState();
      const key = e.key.toLowerCase();
      if (key === 'h') {
        toggleAdvisor();
        return;
      }
      if (key === ' ' && view.stage === 'showdown') {
        e.preventDefault();
        if (isOnline()) mpClient.nextHand();
        else if (!view.gameOver) startLocalHand();
        return;
      }

      if (view.activeIndex !== view.mySeatIndex || view.stage === 'showdown' || view.stage === 'idle') return;
      const avail = view.availableActions;
      if (!avail) return;

      if (key === 'f') submitPlayerAction({ type: 'fold' });
      else if (key === 'c') {
        if (avail.canCheck) submitPlayerAction({ type: 'check' });
        else if (avail.canCall) submitPlayerAction({ type: 'call' });
      } else if (key === 'r' && avail.canRaise) {
        submitPlayerAction({ type: 'raise', amount: currentRaiseAmount || avail.minRaiseTotal });
      } else if (key === 'a' && avail.canRaise) {
        submitPlayerAction({ type: 'allin' });
      }
    });

    // Check URL invite params (?room=XXXXXX&p2p=1) -> stay on home background & open join modal pre-filled
    const params = new URLSearchParams(window.location.search);
    const inviteRoom = params.get('room');
    if (inviteRoom) {
      document.getElementById('online-room-code').value = inviteRoom.toUpperCase();
      document.getElementById('home-quick-code').value = inviteRoom.toUpperCase();
      if (params.get('p2p') === '1') setTransportTab('p2p');
      else setTransportTab('ws');
      setTimeout(openOnlineModal, 140);
    }
  }

  // Boot directly to the Mode-Selection Home Lobby (do NOT auto-start a game!)
  initAmbientMotes();
  initFirstPersonParallax();
  renderHandRankingsModal();
  initMultiplayerClient();
  bindEvents();
  selectPlayerEggy(selectedAvatar);
  applySkin(currentSkinId);
  // Support ?autostart=1 purely for automated screenshot verification
  if (new URLSearchParams(window.location.search).get('autostart') === '1') {
    initLocalTournament({ playerCount: 6, startingChips: 2000, smallBlind: 10, bigBlind: 20, blindIncreaseEvery: 0 });
  }
})();

;