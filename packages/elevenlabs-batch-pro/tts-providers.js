(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.ElevenTtsProviders = api;
}(typeof globalThis !== 'undefined' ? globalThis : this, () => {
  // ==========================================
  // 1. Google Gemini TTS & Cloud TTS 音色目录
  // ==========================================
  const GEMINI_VOICES = [
    { ShortName: 'Zephyr', Gender: 'Female', Trait: '明亮清澈 (Bright)' },
    { ShortName: 'Kore', Gender: 'Female', Trait: '坚定自然 (Firm)' },
    { ShortName: 'Leda', Gender: 'Female', Trait: '年轻活力 (Youthful)' },
    { ShortName: 'Aoede', Gender: 'Female', Trait: '轻快自然 (Breezy)' },
    { ShortName: 'Callirrhoe', Gender: 'Female', Trait: '随和自然 (Easy-going)' },
    { ShortName: 'Autonoe', Gender: 'Female', Trait: '明亮温暖 (Bright)' },
    { ShortName: 'Despina', Gender: 'Female', Trait: '柔和顺滑 (Smooth)' },
    { ShortName: 'Erinome', Gender: 'Female', Trait: '清晰知性 (Clear)' },
    { ShortName: 'Laomedeia', Gender: 'Female', Trait: '欢快活泼 (Upbeat)' },
    { ShortName: 'Achernar', Gender: 'Female', Trait: '轻柔温婉 (Soft)' },
    { ShortName: 'Gacrux', Gender: 'Female', Trait: '成熟稳重 (Mature)' },
    { ShortName: 'Pulcherrima', Gender: 'Female', Trait: '清朗直接 (Forward)' },
    { ShortName: 'Vindemiatrix', Gender: 'Female', Trait: '温柔亲切 (Gentle)' },
    { ShortName: 'Sulafat', Gender: 'Female', Trait: '温暖治愈 (Warm)' },
    { ShortName: 'Puck', Gender: 'Male', Trait: '欢快有活力 (Upbeat)' },
    { ShortName: 'Charon', Gender: 'Male', Trait: '沉稳播音 (Informative)' },
    { ShortName: 'Fenrir', Gender: 'Male', Trait: '激昂有力 (Excitable)' },
    { ShortName: 'Orus', Gender: 'Male', Trait: '坚定浑厚 (Firm)' },
    { ShortName: 'Enceladus', Gender: 'Male', Trait: '轻柔磁性 (Breathy)' },
    { ShortName: 'Iapetus', Gender: 'Male', Trait: '清晰磁性 (Clear)' },
    { ShortName: 'Umbriel', Gender: 'Male', Trait: '随和松弛 (Easy-going)' },
    { ShortName: 'Algieba', Gender: 'Male', Trait: '顺滑磁性 (Smooth)' },
    { ShortName: 'Algenib', Gender: 'Male', Trait: '低沉沙哑 (Gravelly)' },
    { ShortName: 'Rasalgethi', Gender: 'Male', Trait: '叙述解说 (Informative)' },
    { ShortName: 'Alnilam', Gender: 'Male', Trait: '坚定沉稳 (Firm)' },
    { ShortName: 'Schedar', Gender: 'Male', Trait: '平稳自然 (Even)' },
    { ShortName: 'Achird', Gender: 'Male', Trait: '亲切友好 (Friendly)' },
    { ShortName: 'Zubenelgenubi', Gender: 'Male', Trait: '随性自然 (Casual)' },
    { ShortName: 'Sadachbia', Gender: 'Male', Trait: '生动活泼 (Lively)' },
    { ShortName: 'Sadaltager', Gender: 'Male', Trait: '博学沉稳 (Knowledgeable)' }
  ];

  const GEMINI_PERSONA_VOICES = [
    { id: 'Vindemiatrix_Prayer', baseVoice: 'Vindemiatrix', Gender: 'Female', Trait: '虔诚祈祷女声 (Prayer & Blessing)', prompt: 'Speak in a deeply reverent, warm, compassionate prayer and blessing tone with gentle pauses: ' },
    { id: 'Sulafat_Healing', baseVoice: 'Sulafat', Gender: 'Female', Trait: '心灵治愈女声 (Warm Healing)', prompt: 'Speak in a warm, soothing, comforting, emotionally healing tone: ' },
    { id: 'Kore_Scripture', baseVoice: 'Kore', Gender: 'Female', Trait: '圣经朗诵女声 (Scripture Reading)', prompt: 'Speak in a clear, solemn, faithful scripture-reading tone with measured pacing: ' },
    { id: 'Aoede_Story', baseVoice: 'Aoede', Gender: 'Female', Trait: '深情故事女声 (Emotional Storyteller)', prompt: 'Speak as an expressive, heartfelt storyteller with natural emotional dynamics: ' },
    { id: 'Despina_Bedtime', baseVoice: 'Despina', Gender: 'Female', Trait: '睡前哄睡女声 (Soft Bedtime)', prompt: 'Speak in a very soft, calm, tranquil bedtime whisper-warm tone: ' },
    { id: 'Leda_Reels', baseVoice: 'Leda', Gender: 'Female', Trait: '短视频爆款女声 (Viral Reels)', prompt: 'Speak in an engaging, crisp, captivating short-video narrator tone: ' },
    { id: 'Erinome_News', baseVoice: 'Erinome', Gender: 'Female', Trait: '新闻主播女声 (News Anchor)', prompt: 'Speak as a professional, articulate, authoritative broadcast news anchor: ' },
    { id: 'Gacrux_Documentary', baseVoice: 'Gacrux', Gender: 'Female', Trait: '纪录片知性女声 (Documentary)', prompt: 'Speak in a mature, thoughtful, cinematic documentary narrator tone: ' },
    { id: 'Zephyr_Commercial', baseVoice: 'Zephyr', Gender: 'Female', Trait: '品牌广告女声 (Bright Commercial)', prompt: 'Speak in a bright, polished, inspiring commercial voiceover tone: ' },
    { id: 'Achernar_Whisper', baseVoice: 'Achernar', Gender: 'Female', Trait: '空灵轻柔女声 (Gentle Whisper)', prompt: 'Speak in a delicate, breathy, intimate, gentle tone: ' },
    { id: 'Callirrhoe_Podcast', baseVoice: 'Callirrhoe', Gender: 'Female', Trait: '播客电台女声 (Cozy Podcast)', prompt: 'Speak in a relaxed, conversational, friendly podcast host tone: ' },
    { id: 'Autonoe_Audiobook', baseVoice: 'Autonoe', Gender: 'Female', Trait: '有声书旁白女声 (Audiobook)', prompt: 'Speak as a warm, engaging audiobook narrator with clear articulation: ' },
    { id: 'Orus_Pastor', baseVoice: 'Orus', Gender: 'Male', Trait: '庄重牧师祈祷男声 (Reverent Pastor)', prompt: 'Speak as a deep, solemn, compassionate pastor offering a heartfelt prayer and blessing: ' },
    { id: 'Charon_Bible', baseVoice: 'Charon', Gender: 'Male', Trait: '圣经浑厚旁白男声 (Biblical Narrator)', prompt: 'Speak in a resonant, timeless, authoritative biblical narrator voice: ' },
    { id: 'Fenrir_Trailer', baseVoice: 'Fenrir', Gender: 'Male', Trait: '史诗电影预告男声 (Epic Movie Trailer)', prompt: 'Speak in a powerful, dramatic, cinematic movie trailer voice: ' },
    { id: 'Algenib_Elder', baseVoice: 'Algenib', Gender: 'Male', Trait: '慈祥长者智者男声 (Wise Elder)', prompt: 'Speak as a wise, gentle, gravelly-voiced elder sharing life wisdom: ' },
    { id: 'Sadaltager_Doc', baseVoice: 'Sadaltager', Gender: 'Male', Trait: '大国纪录片男声 (Documentary Master)', prompt: 'Speak in a deep, knowledgeable, composed documentary narrator tone: ' },
    { id: 'Puck_Reels', baseVoice: 'Puck', Gender: 'Male', Trait: '短视频高能男声 (Viral Creator)', prompt: 'Speak in a punchy, energetic, hook-driven short-video creator tone: ' },
    { id: 'Algieba_Radio', baseVoice: 'Algieba', Gender: 'Male', Trait: '深夜电台磁性男声 (Late Night Radio)', prompt: 'Speak in a smooth, velvet, intimate late-night radio host voice: ' },
    { id: 'Iapetus_Anchor', baseVoice: 'Iapetus', Gender: 'Male', Trait: '权威新闻播音男声 (News Broadcast)', prompt: 'Speak as a crisp, steady, authoritative television news anchor: ' },
    { id: 'Enceladus_Gentle', baseVoice: 'Enceladus', Gender: 'Male', Trait: '温柔治愈男声 (Gentle Comfort)', prompt: 'Speak in a soft, breathy, reassuring, comforting male voice: ' },
    { id: 'Rasalgethi_Story', baseVoice: 'Rasalgethi', Gender: 'Male', Trait: '悬疑故事解说男声 (Suspense Story)', prompt: 'Speak as an intriguing, steady, immersive story and mystery narrator: ' },
    { id: 'Alnilam_Sermon', baseVoice: 'Alnilam', Gender: 'Male', Trait: '坚定布道演讲男声 (Inspiring Sermon)', prompt: 'Speak in a firm, uplifting, conviction-filled inspirational speaker tone: ' },
    { id: 'Achird_Podcast', baseVoice: 'Achird', Gender: 'Male', Trait: '温暖邻家青年男声 (Friendly Host)', prompt: 'Speak in a warm, natural, approachable conversational host tone: ' }
  ];

  const GOOGLE_CLOUD_VOICES = [
    { id: 'en-US-Chirp3-HD-Kore', locale: 'en-US', gender: 'Female', label: 'Cloud Chirp3-HD Kore · 超拟真美式女声', fallbackGemini: 'Kore' },
    { id: 'en-US-Chirp3-HD-Aoede', locale: 'en-US', gender: 'Female', label: 'Cloud Chirp3-HD Aoede · 超拟真轻快女声', fallbackGemini: 'Aoede' },
    { id: 'en-US-Chirp3-HD-Leda', locale: 'en-US', gender: 'Female', label: 'Cloud Chirp3-HD Leda · 超拟真活力女声', fallbackGemini: 'Leda' },
    { id: 'en-US-Chirp3-HD-Zephyr', locale: 'en-US', gender: 'Female', label: 'Cloud Chirp3-HD Zephyr · 超拟真清澈女声', fallbackGemini: 'Zephyr' },
    { id: 'en-US-Chirp3-HD-Puck', locale: 'en-US', gender: 'Male', label: 'Cloud Chirp3-HD Puck · 超拟真活力男声', fallbackGemini: 'Puck' },
    { id: 'en-US-Chirp3-HD-Charon', locale: 'en-US', gender: 'Male', label: 'Cloud Chirp3-HD Charon · 超拟真沉稳男声', fallbackGemini: 'Charon' },
    { id: 'en-US-Chirp3-HD-Fenrir', locale: 'en-US', gender: 'Male', label: 'Cloud Chirp3-HD Fenrir · 超拟真激昂男声', fallbackGemini: 'Fenrir' },
    { id: 'en-US-Chirp3-HD-Orus', locale: 'en-US', gender: 'Male', label: 'Cloud Chirp3-HD Orus · 超拟真浑厚男声', fallbackGemini: 'Orus' },
    { id: 'en-US-Journey-F', locale: 'en-US', gender: 'Female', label: 'Cloud Journey-F · 拟真叙事美式女声', fallbackGemini: 'Aoede' },
    { id: 'en-US-Journey-O', locale: 'en-US', gender: 'Female', label: 'Cloud Journey-O · 温暖对话美式女声', fallbackGemini: 'Sulafat' },
    { id: 'en-US-Journey-D', locale: 'en-US', gender: 'Male', label: 'Cloud Journey-D · 磁性叙事美式男声', fallbackGemini: 'Charon' },
    { id: 'en-US-Studio-O', locale: 'en-US', gender: 'Female', label: 'Cloud Studio-O · 录音棚级播音女声', fallbackGemini: 'Erinome' },
    { id: 'en-US-Studio-Q', locale: 'en-US', gender: 'Male', label: 'Cloud Studio-Q · 录音棚级播音男声', fallbackGemini: 'Iapetus' },
    { id: 'en-US-Neural2-C', locale: 'en-US', gender: 'Female', label: 'Cloud Neural2-C · 知性美式女声', fallbackGemini: 'Kore' },
    { id: 'en-US-Neural2-E', locale: 'en-US', gender: 'Female', label: 'Cloud Neural2-E · 温柔美式女声', fallbackGemini: 'Vindemiatrix' },
    { id: 'en-US-Neural2-F', locale: 'en-US', gender: 'Female', label: 'Cloud Neural2-F · 清亮美式女声', fallbackGemini: 'Zephyr' },
    { id: 'en-US-Neural2-G', locale: 'en-US', gender: 'Female', label: 'Cloud Neural2-G · 亲切美式女声', fallbackGemini: 'Callirrhoe' },
    { id: 'en-US-Neural2-H', locale: 'en-US', gender: 'Female', label: 'Cloud Neural2-H · 甜美美式女声', fallbackGemini: 'Leda' },
    { id: 'en-US-Neural2-A', locale: 'en-US', gender: 'Male', label: 'Cloud Neural2-A · 沉稳美式男声', fallbackGemini: 'Orus' },
    { id: 'en-US-Neural2-D', locale: 'en-US', gender: 'Male', label: 'Cloud Neural2-D · 浑厚解说美式男声', fallbackGemini: 'Charon' },
    { id: 'en-US-Neural2-I', locale: 'en-US', gender: 'Male', label: 'Cloud Neural2-I · 温和青年美式男声', fallbackGemini: 'Achird' },
    { id: 'en-US-Neural2-J', locale: 'en-US', gender: 'Male', label: 'Cloud Neural2-J · 阳光播客美式男声', fallbackGemini: 'Puck' },
    { id: 'en-GB-Neural2-A', locale: 'en-GB', gender: 'Female', label: 'Cloud Neural2-A · 优雅英式女声', fallbackGemini: 'Erinome' },
    { id: 'en-GB-Neural2-C', locale: 'en-GB', gender: 'Female', label: 'Cloud Neural2-C · 知性英式女声', fallbackGemini: 'Gacrux' },
    { id: 'en-GB-Neural2-B', locale: 'en-GB', gender: 'Male', label: 'Cloud Neural2-B · 绅士英式男声', fallbackGemini: 'Sadaltager' },
    { id: 'en-GB-Neural2-D', locale: 'en-GB', gender: 'Male', label: 'Cloud Neural2-D · 浑厚英式男声', fallbackGemini: 'Orus' },
    { id: 'en-AU-Neural2-A', locale: 'en-AU', gender: 'Female', label: 'Cloud Neural2-A · 自然澳式女声', fallbackGemini: 'Aoede' },
    { id: 'en-AU-Neural2-B', locale: 'en-AU', gender: 'Male', label: 'Cloud Neural2-B · 磁性澳式男声', fallbackGemini: 'Umbriel' },
    { id: 'en-IN-Neural2-A', locale: 'en-IN', gender: 'Female', label: 'Cloud Neural2-A · 自然印式女声', fallbackGemini: 'Despina' },
    { id: 'en-IN-Neural2-B', locale: 'en-IN', gender: 'Male', label: 'Cloud Neural2-B · 沉稳印式男声', fallbackGemini: 'Schedar' },
    { id: 'cmn-CN-Wavenet-A', locale: 'zh-CN', gender: 'Female', label: 'Cloud WaveNet-A · 普通话甜美女声', fallbackGemini: 'Leda' },
    { id: 'cmn-CN-Wavenet-D', locale: 'zh-CN', gender: 'Female', label: 'Cloud WaveNet-D · 普通话知性女声', fallbackGemini: 'Kore' },
    { id: 'cmn-CN-Wavenet-B', locale: 'zh-CN', gender: 'Male', label: 'Cloud WaveNet-B · 普通话沉稳男声', fallbackGemini: 'Charon' },
    { id: 'cmn-CN-Wavenet-C', locale: 'zh-CN', gender: 'Male', label: 'Cloud WaveNet-C · 普通话浑厚播音男声', fallbackGemini: 'Orus' },
    { id: 'cmn-TW-Wavenet-A', locale: 'zh-TW', gender: 'Female', label: 'Cloud WaveNet-A · 台湾国语温柔女声', fallbackGemini: 'Vindemiatrix' },
    { id: 'cmn-TW-Wavenet-B', locale: 'zh-TW', gender: 'Male', label: 'Cloud WaveNet-B · 台湾国语温和男声', fallbackGemini: 'Achird' },
    { id: 'yue-HK-Standard-A', locale: 'zh-HK', gender: 'Female', label: 'Cloud Standard-A · 香港粤语自然女声', fallbackGemini: 'Callirrhoe' },
    { id: 'yue-HK-Standard-B', locale: 'zh-HK', gender: 'Male', label: 'Cloud Standard-B · 香港粤语沉稳男声', fallbackGemini: 'Alnilam' },
    { id: 'es-ES-Neural2-A', locale: 'es-ES', gender: 'Female', label: 'Cloud Neural2-A · 西班牙语女声', fallbackGemini: 'Aoede' },
    { id: 'es-ES-Neural2-B', locale: 'es-ES', gender: 'Male', label: 'Cloud Neural2-B · 西班牙语男声', fallbackGemini: 'Orus' },
    { id: 'es-US-Neural2-A', locale: 'es-US', gender: 'Female', label: 'Cloud Neural2-A · 美式西语女声', fallbackGemini: 'Sulafat' },
    { id: 'es-US-Neural2-B', locale: 'es-US', gender: 'Male', label: 'Cloud Neural2-B · 美式西语男声', fallbackGemini: 'Charon' },
    { id: 'pt-BR-Neural2-A', locale: 'pt-BR', gender: 'Female', label: 'Cloud Neural2-A · 巴西葡语女声', fallbackGemini: 'Kore' },
    { id: 'pt-BR-Neural2-B', locale: 'pt-BR', gender: 'Male', label: 'Cloud Neural2-B · 巴西葡语男声', fallbackGemini: 'Orus' },
    { id: 'fr-FR-Neural2-A', locale: 'fr-FR', gender: 'Female', label: 'Cloud Neural2-A · 法语优雅女声', fallbackGemini: 'Despina' },
    { id: 'fr-FR-Neural2-B', locale: 'fr-FR', gender: 'Male', label: 'Cloud Neural2-B · 法语磁性男声', fallbackGemini: 'Algieba' },
    { id: 'de-DE-Neural2-F', locale: 'de-DE', gender: 'Female', label: 'Cloud Neural2-F · 德语清晰女声', fallbackGemini: 'Erinome' },
    { id: 'de-DE-Neural2-B', locale: 'de-DE', gender: 'Male', label: 'Cloud Neural2-B · 德语沉稳男声', fallbackGemini: 'Alnilam' },
    { id: 'ja-JP-Neural2-B', locale: 'ja-JP', gender: 'Female', label: 'Cloud Neural2-B · 日语温柔女声', fallbackGemini: 'Achernar' },
    { id: 'ja-JP-Neural2-C', locale: 'ja-JP', gender: 'Male', label: 'Cloud Neural2-C · 日语磁性男声', fallbackGemini: 'Iapetus' },
    { id: 'ko-KR-Neural2-A', locale: 'ko-KR', gender: 'Female', label: 'Cloud Neural2-A · 韩语自然女声', fallbackGemini: 'Leda' },
    { id: 'ko-KR-Neural2-C', locale: 'ko-KR', gender: 'Male', label: 'Cloud Neural2-C · 韩语沉稳男声', fallbackGemini: 'Schedar' }
  ];

  const GOOGLE_TRANSLATE_VOICES = [
    { locale: 'zh-CN', tl: 'zh-CN', label: '中文 - 普通话 (zh-CN)', shortLabel: '普通话' },
    { locale: 'zh-TW', tl: 'zh-TW', label: '中文 - 台湾国语 (zh-TW)', shortLabel: '台湾国语' },
    { locale: 'zh-HK', tl: 'yue', label: '中文 - 香港粤语 (zh-HK)', shortLabel: '香港粤语' },
    { locale: 'en-US', tl: 'en-US', label: '英语 - 美国 (en-US)', shortLabel: '美式英语' },
    { locale: 'en-GB', tl: 'en-GB', label: '英语 - 英国 (en-GB)', shortLabel: '英式英语' },
    { locale: 'en-AU', tl: 'en-AU', label: '英语 - 澳大利亚 (en-AU)', shortLabel: '澳式英语' },
    { locale: 'en-CA', tl: 'en-CA', label: '英语 - 加拿大 (en-CA)', shortLabel: '加式英语' },
    { locale: 'en-IN', tl: 'en-IN', label: '英语 - 印度 (en-IN)', shortLabel: '印式英语' },
    { locale: 'en-IE', tl: 'en-IE', label: '英语 - 爱尔兰 (en-IE)', shortLabel: '爱尔兰英语' },
    { locale: 'en-ZA', tl: 'en-ZA', label: '英语 - 南非 (en-ZA)', shortLabel: '南非英语' },
    { locale: 'en-NZ', tl: 'en-NZ', label: '英语 - 新西兰 (en-NZ)', shortLabel: '新西兰英语' },
    { locale: 'en-SG', tl: 'en-SG', label: '英语 - 新加坡 (en-SG)', shortLabel: '新加坡英语' },
    { locale: 'en-NG', tl: 'en-NG', label: '英语 - 尼日利亚 (en-NG)', shortLabel: '尼日利亚英语' },
    { locale: 'ja-JP', tl: 'ja-JP', label: '日语 - 日本 (ja-JP)', shortLabel: '日语' },
    { locale: 'ko-KR', tl: 'ko-KR', label: '韩语 - 韩国 (ko-KR)', shortLabel: '韩语' },
    { locale: 'es-ES', tl: 'es-ES', label: '西班牙语 - 西班牙 (es-ES)', shortLabel: '西班牙语(欧)' },
    { locale: 'es-MX', tl: 'es-MX', label: '西班牙语 - 墨西哥 (es-MX)', shortLabel: '西班牙语(墨)' },
    { locale: 'es-US', tl: 'es-US', label: '西班牙语 - 美国 (es-US)', shortLabel: '西班牙语(美)' },
    { locale: 'es-AR', tl: 'es-AR', label: '西班牙语 - 阿根廷 (es-AR)', shortLabel: '西班牙语(阿)' },
    { locale: 'es-CO', tl: 'es-CO', label: '西班牙语 - 哥伦比亚 (es-CO)', shortLabel: '西班牙语(哥)' },
    { locale: 'pt-BR', tl: 'pt-BR', label: '葡萄牙语 - 巴西 (pt-BR)', shortLabel: '葡萄牙语(巴)' },
    { locale: 'pt-PT', tl: 'pt-PT', label: '葡萄牙语 - 葡萄牙 (pt-PT)', shortLabel: '葡萄牙语(葡)' },
    { locale: 'fr-FR', tl: 'fr-FR', label: '法语 - 法国 (fr-FR)', shortLabel: '法语(法)' },
    { locale: 'fr-CA', tl: 'fr-CA', label: '法语 - 加拿大 (fr-CA)', shortLabel: '法语(加)' },
    { locale: 'de-DE', tl: 'de-DE', label: '德语 - 德国 (de-DE)', shortLabel: '德语' },
    { locale: 'it-IT', tl: 'it-IT', label: '意大利语 - 意大利 (it-IT)', shortLabel: '意大利语' },
    { locale: 'ru-RU', tl: 'ru-RU', label: '俄语 - 俄罗斯 (ru-RU)', shortLabel: '俄语' },
    { locale: 'ar-SA', tl: 'ar', label: '阿拉伯语 (ar-SA)', shortLabel: '阿拉伯语' },
    { locale: 'hi-IN', tl: 'hi-IN', label: '印地语 - 印度 (hi-IN)', shortLabel: '印地语' },
    { locale: 'tl-PH', tl: 'tl', label: '菲律宾语 - 塔加洛语 (tl-PH)', shortLabel: '菲律宾语' },
    { locale: 'id-ID', tl: 'id-ID', label: '印尼语 - 印度尼西亚 (id-ID)', shortLabel: '印尼语' },
    { locale: 'ms-MY', tl: 'ms', label: '马来语 - 马来西亚 (ms-MY)', shortLabel: '马来语' },
    { locale: 'vi-VN', tl: 'vi-VN', label: '越南语 - 越南 (vi-VN)', shortLabel: '越南语' },
    { locale: 'th-TH', tl: 'th-TH', label: '泰语 - 泰国 (th-TH)', shortLabel: '泰语' },
    { locale: 'tr-TR', tl: 'tr-TR', label: '土耳其语 - 土耳其 (tr-TR)', shortLabel: '土耳其语' },
    { locale: 'pl-PL', tl: 'pl-PL', label: '波兰语 - 波兰 (pl-PL)', shortLabel: '波兰语' },
    { locale: 'nl-NL', tl: 'nl-NL', label: '荷兰语 - 荷兰 (nl-NL)', shortLabel: '荷兰语' },
    { locale: 'uk-UA', tl: 'uk', label: '乌克兰语 - 乌克兰 (uk-UA)', shortLabel: '乌克兰语' },
    { locale: 'el-GR', tl: 'el', label: '希腊语 - 希腊 (el-GR)', shortLabel: '希腊语' },
    { locale: 'cs-CZ', tl: 'cs', label: '捷克语 - 捷克 (cs-CZ)', shortLabel: '捷克语' },
    { locale: 'sv-SE', tl: 'sv', label: '瑞典语 - 瑞典 (sv-SE)', shortLabel: '瑞典语' },
    { locale: 'da-DK', tl: 'da', label: '丹麦语 - 丹麦 (da-DK)', shortLabel: '丹麦语' },
    { locale: 'fi-FI', tl: 'fi', label: '芬兰语 - 芬兰 (fi-FI)', shortLabel: '芬兰语' },
    { locale: 'nb-NO', tl: 'no', label: '挪威语 - 挪威 (nb-NO)', shortLabel: '挪威语' },
    { locale: 'he-IL', tl: 'iw', label: '希伯来语 - 以色列 (he-IL)', shortLabel: '希伯来语' },
    { locale: 'hu-HU', tl: 'hu', label: '匈牙利语 - 匈牙利 (hu-HU)', shortLabel: '匈牙利语' },
    { locale: 'ro-RO', tl: 'ro', label: '罗马尼亚语 - 罗马尼亚 (ro-RO)', shortLabel: '罗马尼亚语' },
    { locale: 'bn-IN', tl: 'bn', label: '孟加拉语 (bn-IN)', shortLabel: '孟加拉语' },
    { locale: 'ta-IN', tl: 'ta', label: '泰米尔语 (ta-IN)', shortLabel: '泰米尔语' },
    { locale: 'te-IN', tl: 'te', label: '泰卢固语 (te-IN)', shortLabel: '泰卢固语' },
    { locale: 'ur-PK', tl: 'ur', label: '乌尔都语 (ur-PK)', shortLabel: '乌尔都语' },
    { locale: 'sw-KE', tl: 'sw', label: '斯瓦希里语 (sw-KE)', shortLabel: '斯瓦希里语' }
  ];

  const DEFAULT_GEMINI_TTS_MODEL = 'gemini-3.8-flash-tts';
  const GEMINI_TTS_MODELS = [
    'gemini-3.8-flash-tts',
    'gemini-3.8-flash-lite-tts',
    'gemini-3.1-flash-tts-preview',
    'gemini-2.5-flash-preview-tts',
    'gemini-2.5-pro-preview-tts'
  ];

  const GEMINI_STYLE_PROMPTS = {
    natural: '',
    calm: 'Say in a calm, warm, reverent tone: ',
    upbeat: 'Say in an upbeat, energetic, engaging tone: ',
    narrative: 'Say in a clear, steady, storytelling narrator tone: ',
    gentle: 'Say in a soft, gentle, comforting tone: '
  };

  function isKeylessGoogleVoice(voiceId) {
    return String(voiceId || '').trim().startsWith('gtrans:');
  }

  function buildGeminiVoiceCatalog() {
    const out = [];
    for (const tv of GOOGLE_TRANSLATE_VOICES) {
      out.push({
        id: `gtrans:${tv.locale}`,
        shortName: tv.locale,
        name: `Google免费_${tv.shortLabel}`,
        displayName: `🌐 免Key直连 · ${tv.label}`,
        group: 'free',
        gender: 'Neutral',
        locale: tv.locale,
        tl: tv.tl,
        requiresKey: false,
        prompt: ''
      });
    }
    for (const p of GEMINI_PERSONA_VOICES) {
      out.push({
        id: `gemini:${p.id}`,
        shortName: p.id,
        name: p.Trait.split(' (')[0],
        displayName: `🎭 ${p.Trait}`,
        group: 'persona',
        gender: p.Gender,
        locale: 'multi',
        baseVoice: p.baseVoice,
        requiresKey: true,
        prompt: p.prompt
      });
    }
    for (const v of GEMINI_VOICES) {
      out.push({
        id: `gemini:${v.ShortName}`,
        shortName: v.ShortName,
        name: v.ShortName,
        displayName: `✨ ${v.ShortName} · ${v.Trait}`,
        group: 'native',
        gender: v.Gender,
        locale: 'multi',
        baseVoice: v.ShortName,
        requiresKey: true,
        prompt: ''
      });
    }
    for (const c of GOOGLE_CLOUD_VOICES) {
      out.push({
        id: `cloud:${c.id}`,
        shortName: c.id,
        name: c.id,
        displayName: `☁️ ${c.label}`,
        group: 'cloud',
        gender: c.gender,
        locale: c.locale,
        fallbackGemini: c.fallbackGemini,
        requiresKey: true,
        prompt: ''
      });
    }
    return out;
  }

  function redactSecrets(text) {
    return String(text || '')
      .replace(/AIza[0-9A-Za-z_-]{20,}/g, '[REDACTED_GEMINI_KEY]')
      .replace(/AQ\.[0-9A-Za-z._-]{20,}/g, '[REDACTED_GEMINI_KEY]')
      .replace(/((?:Bearer|Basic|Token)\s+)[A-Za-z0-9._+/=-]{12,}/gi, '$1[REDACTED_KEY]')
      .replace(/key=[0-9A-Za-z._-]{16,}/gi, 'key=[REDACTED]');
  }

  function maskSecretKey(key) {
    const k = String(key || '').trim();
    if (k.length <= 10) return k ? '***' : '';
    return `${k.slice(0, 6)}...${k.slice(-4)}`;
  }

  function cleanCandidateGeminiKey(candidate) {
    return String(candidate || '')
      .replace(/[\u200B-\u200D\uFEFF]/g, '')
      .trim()
      .replace(/^["'`(<[{]+|["'`)>\]}.,;:]+$/g, '');
  }

  function extractGeminiKeysFromLine(line) {
    const found = [];
    const seen = new Set();
    const push = (val) => {
      const k = cleanCandidateGeminiKey(val);
      if (!k || k.length < 16 || /\s/.test(k) || k.includes('@') || /^https?:\/\//i.test(k)) return;
      if (!seen.has(k)) {
        seen.add(k);
        found.push(k);
      }
    };

    const text = String(line || '').trim();
    if (!text) return found;

    // 1) Match all modern Google AI Studio AQ. keys and legacy AIza keys anywhere on the line
    const prefixedMatches = text.match(/(?:AQ\.[0-9A-Za-z._-]{20,}|AIza[0-9A-Za-z_-]{20,})/g);
    if (prefixedMatches && prefixedMatches.length) {
      for (const m of prefixedMatches) push(m);
      return found;
    }

    // 2) Match labeled env/header formats
    const labeled = text.match(/(?:GEMINI_API_KEY|GOOGLE_API_KEY|VERTEX_API_KEY|API_KEY|X-Goog-Api-Key)\s*[:=]\s*["'`]?([A-Za-z0-9._-]{16,})/i);
    if (labeled) {
      push(labeled[1]);
      return found;
    }

    // 3) Fallback: inspect whitespace/CSV-separated tokens for raw API keys (skip emails/URLs/headers)
    const tokens = text.split(/[\s,;\t]+/).filter(Boolean);
    for (const rawTok of tokens) {
      const tok = cleanCandidateGeminiKey(rawTok);
      if (/^[A-Za-z0-9._-]{24,}$/.test(tok) && !tok.includes('@') && !/^https?:\/\//i.test(tok) && !/^[A-Za-z_-]+$/.test(tok)) {
        push(tok);
      }
    }
    return found;
  }

  function parseGeminiKeys(raw) {
    const seen = new Set();
    const out = [];
    const pushKey = (candidate) => {
      const k = cleanCandidateGeminiKey(candidate);
      if (!k || k.length < 16 || /\s/.test(k)) return;
      if (!seen.has(k)) {
        seen.add(k);
        out.push(k);
      }
    };

    if (Array.isArray(raw)) {
      for (const item of raw) {
        if (typeof item === 'string') {
          for (const k of extractGeminiKeysFromLine(item)) pushKey(k);
        } else if (item && typeof item === 'object') {
          const val = item.key || item.apiKey || item.api_key || item.token || item.value;
          if (val) {
            for (const k of extractGeminiKeysFromLine(val)) pushKey(k);
          }
        }
      }
      return out;
    }

    const str = String(raw || '').trim();
    if (!str) return out;
    if ((str.startsWith('[') && str.endsWith(']')) || (str.startsWith('{') && str.endsWith('}'))) {
      try {
        const parsed = JSON.parse(str);
        if (Array.isArray(parsed)) return parseGeminiKeys(parsed);
        if (parsed && Array.isArray(parsed.gemini_api_key_items)) return parseGeminiKeys(parsed.gemini_api_key_items);
        if (parsed && Array.isArray(parsed.gemini_api_keys)) return parseGeminiKeys(parsed.gemini_api_keys);
        if (parsed && Array.isArray(parsed.keys)) return parseGeminiKeys(parsed.keys);
        if (parsed && Array.isArray(parsed.tts_keys)) return parseGeminiKeys(parsed.tts_keys);
      } catch (_) {}
    }

    const lines = str.split(/[\r\n;]+/);
    for (const line of lines) {
      for (const k of extractGeminiKeysFromLine(line)) pushKey(k);
    }
    return out;
  }

  function parseGeminiKeyEntries(raw) {
    const seen = new Set();
    const entries = [];
    const add = (key, alias = '') => {
      const cleanKey = cleanCandidateGeminiKey(key);
      if (!cleanKey || cleanKey.length < 16 || /\s/.test(cleanKey) || seen.has(cleanKey)) return;
      seen.add(cleanKey);
      const cleanAlias = String(alias || '')
        .replace(/^["'`\s,:=\t-]+|["'`\s,:=\t-]+$/g, '')
        .slice(0, 48);
      entries.push({ alias: cleanAlias, key: cleanKey });
    };

    if (Array.isArray(raw)) {
      for (const item of raw) {
        if (typeof item === 'string') {
          for (const e of parseGeminiKeyEntries(item)) add(e.key, e.alias);
        } else if (item && typeof item === 'object') {
          const rawKey = item.key || item.apiKey || item.api_key || item.token || item.value || '';
          const rawAlias = item.alias || item.name || item.label || item.email || '';
          const keys = extractGeminiKeysFromLine(rawKey);
          for (const k of keys) add(k, rawAlias);
        }
      }
      return entries;
    }

    const str = String(raw || '').trim();
    if (!str) return entries;
    if ((str.startsWith('[') && str.endsWith(']')) || (str.startsWith('{') && str.endsWith('}'))) {
      try {
        const parsed = JSON.parse(str);
        if (Array.isArray(parsed)) return parseGeminiKeyEntries(parsed);
        const list = parsed.gemini_api_key_items || parsed.gemini_api_keys || parsed.tts_keys || parsed.keys || (parsed.key || parsed.apiKey || parsed.api_key ? [parsed] : null);
        if (Array.isArray(list)) return parseGeminiKeyEntries(list);
      } catch (_) {}
    }

    const lines = str.split(/\r\n|\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const keys = extractGeminiKeysFromLine(trimmed);
      if (!keys.length) continue;
      if (keys.length === 1) {
        const key = keys[0];
        let remainder = trimmed.replace(key, ' ');
        remainder = remainder
          .replace(/(?:GEMINI_API_KEY|GOOGLE_API_KEY|VERTEX_API_KEY|API_KEY|X-Goog-Api-Key)\s*[:=]?/gi, ' ')
          .replace(/^[\s,"'`\t:;-]+|[\s,"'`\t:;-]+$/g, '');
        const aliasParts = remainder.split(/[\t,;]+/).map(s => s.replace(/^["'`\s]+|["'`\s]+$/g, '')).filter(Boolean);
        const candidateAlias = aliasParts[0] || '';
        const ignoredHeader = /^(key|api[_ -]?key|gemini|token|状态|备注)$/i.test(candidateAlias);
        add(key, ignoredHeader ? '' : candidateAlias);
      } else {
        for (const k of keys) add(k, '');
      }
    }
    return entries;
  }

  function base64ToUint8Array(base64) {
    const clean = String(base64 || '').replace(/\s+/g, '');
    if (typeof atob === 'function') {
      const bin = atob(clean);
      const out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out;
    }
    if (typeof Buffer !== 'undefined') {
      const buf = Buffer.from(clean, 'base64');
      return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
    }
    throw new Error('Base64 decoder unavailable');
  }

  function wrapPcm16ToWav(pcmBytes, sampleRate = 24000, numChannels = 1, bitsPerSample = 16) {
    const pcm = pcmBytes instanceof Uint8Array ? pcmBytes : new Uint8Array(pcmBytes || 0);
    const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
    const blockAlign = numChannels * (bitsPerSample / 8);
    const dataSize = pcm.byteLength;
    const out = new Uint8Array(44 + dataSize);
    const dv = new DataView(out.buffer);
    const writeAscii = (offset, s) => {
      for (let i = 0; i < s.length; i++) out[offset + i] = s.charCodeAt(i);
    };
    writeAscii(0, 'RIFF');
    dv.setUint32(4, 36 + dataSize, true);
    writeAscii(8, 'WAVE');
    writeAscii(12, 'fmt ');
    dv.setUint32(16, 16, true);
    dv.setUint16(20, 1, true);
    dv.setUint16(22, numChannels, true);
    dv.setUint32(24, sampleRate, true);
    dv.setUint32(28, byteRate, true);
    dv.setUint16(32, blockAlign, true);
    dv.setUint16(34, bitsPerSample, true);
    writeAscii(36, 'data');
    dv.setUint32(40, dataSize, true);
    out.set(pcm, 44);
    return out;
  }

  function formatSrtTimestampMs(totalMs) {
    const clamped = Math.max(0, Math.round(Number(totalMs) || 0));
    const hours = Math.floor(clamped / 3600000);
    const minutes = Math.floor((clamped % 3600000) / 60000);
    const seconds = Math.floor((clamped % 60000) / 1000);
    const millis = clamped % 1000;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')},${String(millis).padStart(3, '0')}`;
  }

  function buildSrtFromText(text, totalDurationSec = 0) {
    const clean = String(text || '').trim();
    if (!clean) return '';
    const sentences = clean.split(/(?<=[.!?。！？；;\n])\s*/).map(s => s.trim()).filter(Boolean);
    if (!sentences.length) {
      const endMs = Math.max(1500, Math.round((totalDurationSec || 3) * 1000));
      return `1\n00:00:00,000 --> ${formatSrtTimestampMs(endMs)}\n${clean}\n`;
    }
    const weights = sentences.map(s => Math.max(1, Array.from(s).filter(c => !/\s/.test(c)).length));
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    const totalMs = totalDurationSec > 0.2
      ? Math.round(totalDurationSec * 1000)
      : Math.max(1500, totalWeight * 160);

    let cursorMs = 0;
    return sentences.map((line, idx) => {
      const durMs = idx === sentences.length - 1
        ? Math.max(300, totalMs - cursorMs)
        : Math.max(400, Math.round((weights[idx] / totalWeight) * totalMs));
      const start = formatSrtTimestampMs(cursorMs);
      cursorMs += durMs;
      const end = formatSrtTimestampMs(cursorMs);
      return `${idx + 1}\n${start} --> ${end}\n${line}\n`;
    }).join('\n');
  }

  function buildSrtFromMetadata(cues, fallbackText = '') {
    if (!Array.isArray(cues) || !cues.length) {
      return buildSrtFromText(fallbackText, 0);
    }
    return cues.map((cue, idx) => {
      const startMs = Math.round(Number(cue.offset || 0) / 10000);
      const durMs = Math.max(500, Math.round(Number(cue.duration || 0) / 10000));
      return `${idx + 1}\n${formatSrtTimestampMs(startMs)} --> ${formatSrtTimestampMs(startMs + durMs)}\n${cue.text}\n`;
    }).join('\n');
  }

  function buildGeminiEndpoints(apiKey, modelId) {
    const key = String(apiKey || '').trim();
    const safeModel = encodeURIComponent(modelId || DEFAULT_GEMINI_TTS_MODEL);
    const headers = {
      'Content-Type': 'application/json',
      'x-goog-api-key': key
    };
    const developerEndpoint = {
      kind: 'developer',
      url: `https://generativelanguage.googleapis.com/v1beta/models/${safeModel}:generateContent`,
      headers
    };
    if (key.startsWith('AIza')) {
      return [developerEndpoint];
    }
    // Modern Google AI Studio keys start with AQ. and target generativelanguage.googleapis.com first;
    // keep aiplatform.googleapis.com only as secondary fallback for genuine Vertex AI Express keys.
    return [
      developerEndpoint,
      {
        kind: 'vertex',
        url: `https://aiplatform.googleapis.com/v1/publishers/google/models/${safeModel}:generateContent`,
        headers
      }
    ];
  }

  function buildGeminiEndpoint(apiKey, modelId) {
    return buildGeminiEndpoints(apiKey, modelId)[0];
  }

  function resolveGeminiModelChain(model) {
    const clean = String(model || '').trim();
    if (clean === 'gemini-3.8-flash-lite-tts') {
      return ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts'];
    }
    if (clean === 'gemini-3.1-flash-tts-preview') {
      return ['gemini-3.1-flash-tts-preview', 'gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts', 'gemini-2.5-flash-preview-tts'];
    }
    if (clean === 'gemini-2.5-flash-preview-tts') {
      return ['gemini-2.5-flash-preview-tts', 'gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts'];
    }
    if (clean === 'gemini-2.5-pro-preview-tts') {
      return ['gemini-2.5-pro-preview-tts', 'gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts', 'gemini-2.5-flash-preview-tts'];
    }
    return ['gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts'];
  }

  function isGeminiKeyFatalError(err) {
    if (!err) return false;
    const status = Number(err.status || 0);
    const msg = String(err.message || '').toLowerCase();
    if (status === 401) return true;
    if (status === 400 && (msg.includes('api key') || msg.includes('api_key_invalid'))) return true;
    if (status === 403 && (msg.includes('api key') || msg.includes('permission') || msg.includes('location') || msg.includes('region'))) return true;
    return false;
  }

  function formatGeminiFriendlyError(err) {
    const raw = redactSecrets(err?.message || '请检查 Gemini API Key 或网络');
    const status = Number(err?.status || 0);
    const lower = raw.toLowerCase();
    if (status === 429 || lower.includes('resource_exhausted') || lower.includes('quota') || lower.includes('limit: 0')) {
      return `Gemini 免费 Key 配额受限/已达上限（免费版每个项目约 3 次/分、10 次/天；或当前代理地区不支持）。建议换不同谷歌邮箱的免费 Key、切欧美/日新节点，或直接改选「🌐 免Key直连」音色。原始信息：${raw.slice(0, 140)}`;
    }
    if (status === 400 && (lower.includes('api key') || lower.includes('api_key_invalid'))) {
      return `Gemini API Key 无效，请检查是否复制完整（支持新版 AQ. 或旧版 AIza 开头）。原始信息：${raw.slice(0, 120)}`;
    }
    if (lower.includes('aiplatform.googleapis.com') || lower.includes('agent platform api')) {
      return `当前密钥被 Google 识别为企业 Vertex 项目且未启用 Agent Platform API；建议直接使用 Google AI Studio 免费 Key（AQ. 或 AIza 开头），或改选「🌐 免Key直连」音色。原始信息：${raw.slice(0, 120)}`;
    }
    if (status === 403 && (lower.includes('location') || lower.includes('region') || lower.includes('country'))) {
      return `当前网络地区暂不支持 Gemini API，请切换至美国/日本/新加坡等节点，或直接改选「🌐 免Key直连」音色。原始信息：${raw.slice(0, 120)}`;
    }
    return raw;
  }

  function splitTextForGoogleTranslate(text, maxChars = 180) {
    const clean = String(text || '').replace(/\r\n?/g, '\n').trim();
    if (!clean) return [];
    const lenOf = s => Array.from(s).length;
    if (lenOf(clean) <= maxChars) return [clean];

    const out = [];
    const pushPiece = (piece) => {
      const p = String(piece || '').trim();
      if (!p) return;
      if (lenOf(p) <= maxChars) {
        out.push(p);
        return;
      }
      // Split by clause punctuation or whitespace, then hard slice
      const subParts = p.split(/(?<=[，,、：:;\s])\s*/).filter(Boolean);
      let buf = '';
      for (const part of subParts) {
        if (lenOf(part) > maxChars) {
          if (buf.trim()) { out.push(buf.trim()); buf = ''; }
          const chars = Array.from(part);
          for (let i = 0; i < chars.length; i += maxChars) {
            const slice = chars.slice(i, i + maxChars).join('').trim();
            if (slice) out.push(slice);
          }
          continue;
        }
        const cand = buf ? `${buf}${/^[A-Za-z0-9]/.test(part) && /[A-Za-z0-9]$/.test(buf) ? ' ' : ''}${part}` : part;
        if (lenOf(cand) <= maxChars) {
          buf = cand;
        } else {
          if (buf.trim()) out.push(buf.trim());
          buf = part;
        }
      }
      if (buf.trim()) out.push(buf.trim());
    };

    const sentences = clean.split(/(?<=[。！？!?；;\n])\s*/).filter(Boolean);
    let current = '';
    for (const s of sentences) {
      if (lenOf(s) > maxChars) {
        if (current.trim()) { out.push(current.trim()); current = ''; }
        pushPiece(s);
        continue;
      }
      const cand = current ? `${current} ${s}` : s;
      if (lenOf(cand) <= maxChars) {
        current = cand;
      } else {
        if (current.trim()) out.push(current.trim());
        current = s;
      }
    }
    if (current.trim()) out.push(current.trim());
    return out;
  }

  function stripLeadingId3v2(u8) {
    if (!u8 || u8.byteLength < 10) return u8;
    if (u8[0] === 0x49 && u8[1] === 0x44 && u8[2] === 0x33) {
      const size = ((u8[6] & 0x7f) << 21) | ((u8[7] & 0x7f) << 14) | ((u8[8] & 0x7f) << 7) | (u8[9] & 0x7f);
      const offset = 10 + size;
      if (offset < u8.byteLength) return u8.subarray(offset);
    }
    return u8;
  }

  async function synthesizeGoogleTranslate({ text, voiceId = 'gtrans:zh-CN', signal, fetchImpl }) {
    const cleanText = String(text || '').trim();
    if (!cleanText) throw new Error('配音文案不能为空');
    const doFetch = fetchImpl || fetch;
    const rawLocale = String(voiceId || 'gtrans:zh-CN').replace(/^gtrans:/, '').split(':')[0].trim() || 'zh-CN';
    const entry = GOOGLE_TRANSLATE_VOICES.find(v => v.locale.toLowerCase() === rawLocale.toLowerCase()) || {
      locale: rawLocale,
      tl: rawLocale,
      shortLabel: rawLocale
    };
    const tl = entry.tl || entry.locale || 'zh-CN';
    const chunks = splitTextForGoogleTranslate(cleanText, 180);
    if (!chunks.length) throw new Error('配音文案不能为空');

    const audioBuffers = [];
    for (let i = 0; i < chunks.length; i++) {
      if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
      const chunk = chunks[i];
      const urls = [
        `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(chunk)}&tl=${encodeURIComponent(tl)}&ttsspeed=1&client=tw-ob`,
        `https://translate.googleapis.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(chunk)}&tl=${encodeURIComponent(tl)}&ttsspeed=1&client=gtx`
      ];
      let chunkBytes = null;
      let lastErr = null;
      for (const url of urls) {
        try {
          const resp = await doFetch(url, { method: 'GET', signal });
          if (!resp.ok) {
            lastErr = new Error(`HTTP ${resp.status}`);
            continue;
          }
          const ct = String(resp.headers && typeof resp.headers.get === 'function' ? resp.headers.get('content-type') || '' : '').toLowerCase();
          if (ct.includes('text/html')) {
            lastErr = new Error('Google 免费接口返回验证页，请稍后重试或切换网络节点');
            continue;
          }
          const ab = await resp.arrayBuffer();
          if (ab && ab.byteLength > 0) {
            const u8 = new Uint8Array(ab);
            chunkBytes = i > 0 ? stripLeadingId3v2(u8) : u8;
            break;
          }
        } catch (err) {
          if (err && err.name === 'AbortError') throw err;
          lastErr = err;
        }
      }
      if (!chunkBytes || !chunkBytes.byteLength) {
        throw new Error(`连接 Google 免费免 Key 语音服务失败：${lastErr?.message || '请检查网络连接，或先在 chrome://extensions/ 刷新插件权限后重试'}`);
      }
      audioBuffers.push(chunkBytes);
    }

    const mp3Bytes = concatUint8Arrays(audioBuffers);
    const blob = typeof Blob === 'function' ? new Blob([mp3Bytes], { type: 'audio/mpeg' }) : null;
    return {
      blob,
      bytes: mp3Bytes,
      mimeType: 'audio/mpeg',
      ext: 'mp3',
      srt: buildSrtFromText(cleanText, 0),
      voiceName: `Google免费_${entry.shortLabel || entry.locale}`,
      usedKeyMasked: '免 Key 直连',
      modelUsed: 'google-translate-free'
    };
  }

  async function callGeminiNativeOnce({ text, voiceName, apiKey, modelId, promptPrefix = '', signal, fetchImpl }) {
    const doFetch = fetchImpl || fetch;
    const endpoints = buildGeminiEndpoints(apiKey, modelId);

    const runEndpoint = async (endpoint, prefixToUse) => {
      const promptText = prefixToUse ? `${prefixToUse}${text}` : text;
      const { url, headers } = endpoint;
      const body = {
        contents: [{ parts: [{ text: promptText }] }],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName
              }
            }
          }
        }
      };

      const resp = await doFetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
        signal
      });

      if (!resp.ok) {
        let errMsg = `HTTP ${resp.status}`;
        try {
          const errJson = await resp.json();
          errMsg = errJson?.error?.message || errJson?.message || errMsg;
        } catch (_) {
          try {
            const txt = await resp.text();
            if (txt) errMsg = txt.slice(0, 180);
          } catch (__) {}
        }
        const err = new Error(redactSecrets(errMsg));
        err.status = resp.status;
        err.endpointKind = endpoint.kind;
        throw err;
      }

      const data = await resp.json();
      const part = data?.candidates?.[0]?.content?.parts?.find(p => p?.inlineData?.data);
      if (!part?.inlineData?.data) {
        const reason = data?.candidates?.[0]?.finishReason || data?.promptFeedback?.blockReason || '';
        const err = new Error(reason ? `Gemini TTS 未返回音频 (${reason})` : 'Gemini TTS 未返回音频数据');
        err.noAudio = true;
        err.endpointKind = endpoint.kind;
        throw err;
      }

      const rawBytes = base64ToUint8Array(part.inlineData.data);
      const mime = String(part.inlineData.mimeType || '').toLowerCase();
      let sampleRate = 24000;
      const rateMatch = mime.match(/rate=(\d+)/);
      if (rateMatch) sampleRate = parseInt(rateMatch[1], 10) || 24000;

      const isRawPcm = mime.includes('pcm') || mime.includes('l16') || (!mime.includes('mp3') && !mime.includes('wav') && !mime.includes('mpeg'));
      const finalBytes = isRawPcm ? wrapPcm16ToWav(rawBytes, sampleRate, 1, 16) : rawBytes;
      const finalMime = isRawPcm ? 'audio/wav' : (mime.includes('wav') ? 'audio/wav' : 'audio/mpeg');
      const ext = finalMime === 'audio/wav' ? 'wav' : 'mp3';
      const durationSec = isRawPcm ? rawBytes.byteLength / (sampleRate * 2) : 0;
      const blob = typeof Blob === 'function' ? new Blob([finalBytes], { type: finalMime }) : null;

      return {
        blob,
        bytes: finalBytes,
        mimeType: finalMime,
        ext,
        durationSec,
        srt: buildSrtFromText(text, durationSec),
        modelUsed: modelId
      };
    };

    const runWithPromptFallback = async (endpoint) => {
      try {
        return await runEndpoint(endpoint, promptPrefix);
      } catch (err) {
        if (err && err.noAudio && promptPrefix) {
          return await runEndpoint(endpoint, '');
        }
        throw err;
      }
    };

    try {
      return await runWithPromptFallback(endpoints[0]);
    } catch (primaryErr) {
      if (!primaryErr || primaryErr.name === 'AbortError' || endpoints.length < 2) throw primaryErr;
      const status = Number(primaryErr.status || 0);
      const msg = String(primaryErr.message || '').toLowerCase();
      const isRegionBlocked = status === 403 && (msg.includes('location') || msg.includes('region') || msg.includes('country'));
      const canTryVertex = !isRegionBlocked && (status === 400 || status === 401 || status === 403);
      if (!canTryVertex) throw primaryErr;
      try {
        return await runWithPromptFallback(endpoints[1]);
      } catch (vertexErr) {
        const vMsg = String(vertexErr?.message || '').toLowerCase();
        // If Vertex fails because Agent Platform API isn't enabled, preserve the primary AI Studio error
        if (vMsg.includes('aiplatform.googleapis.com') || vMsg.includes('has not been used in project') || vMsg.includes('agent platform api')) {
          throw primaryErr;
        }
        throw vertexErr;
      }
    }
  }

  let geminiKeyCursor = 0;

  async function synthesizeGemini({
    text,
    voiceId = 'gtrans:zh-CN',
    keys = [],
    model = DEFAULT_GEMINI_TTS_MODEL,
    style = 'natural',
    customPrompt = '',
    rate = '+0%',
    signal,
    fetchImpl
  }) {
    const cleanText = String(text || '').trim();
    if (!cleanText) throw new Error('配音文案不能为空');
    const doFetch = fetchImpl || fetch;
    const rawVoice = String(voiceId || 'gtrans:zh-CN').trim();

    // 0) Free keyless Google Translate TTS (52 languages, works immediately without any API key)
    if (isKeylessGoogleVoice(rawVoice)) {
      return await synthesizeGoogleTranslate({ text: cleanText, voiceId: rawVoice, signal, fetchImpl: doFetch });
    }

    const usableKeys = parseGeminiKeys(keys);
    if (!usableKeys.length) {
      throw new Error('当前音色需要免费的 Google AI Studio Gemini API Key（用免费 Gmail 即可领取）；也可直接改选「🌐 免Key直连」音色免 Key 生成！');
    }

    const startIdx = (geminiKeyCursor++) % usableKeys.length;
    const orderedKeys = usableKeys.map((_, idx) => usableKeys[(startIdx + idx) % usableKeys.length]);

    // 1) Cloud TTS voice: try Cloud TTS REST first, then seamlessly fallback to matching Gemini voice
    if (rawVoice.startsWith('cloud:')) {
      const cloudId = rawVoice.slice('cloud:'.length);
      const cv = GOOGLE_CLOUD_VOICES.find(v => v.id === cloudId) || {
        id: cloudId,
        locale: cloudId.split('-').slice(0, 2).join('-') || 'en-US',
        fallbackGemini: 'Kore',
        label: cloudId
      };
      const ratePct = parseInt(String(rate || '+0%'), 10) || 0;
      const speakingRate = Math.max(0.5, Math.min(2.0, 1 + ratePct / 100));
      const langCode = cv.id.startsWith('cmn-') || cv.id.startsWith('yue-')
        ? cv.id.split('-').slice(0, 2).join('-')
        : cv.locale;

      for (const apiKey of orderedKeys) {
        if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
        try {
          const resp = await doFetch('https://texttospeech.googleapis.com/v1/text:synthesize', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-Goog-Api-Key': apiKey
            },
            body: JSON.stringify({
              input: { text: cleanText },
              voice: { languageCode: langCode, name: cv.id },
              audioConfig: { audioEncoding: 'MP3', speakingRate }
            }),
            signal
          });
          if (resp.ok) {
            const json = await resp.json();
            if (json && json.audioContent) {
              const mp3Bytes = base64ToUint8Array(json.audioContent);
              const blob = typeof Blob === 'function' ? new Blob([mp3Bytes], { type: 'audio/mpeg' }) : null;
              return {
                blob,
                bytes: mp3Bytes,
                mimeType: 'audio/mpeg',
                ext: 'mp3',
                srt: buildSrtFromText(cleanText, 0),
                voiceName: cv.id,
                usedKeyMasked: maskSecretKey(apiKey),
                modelUsed: 'google-cloud-tts'
              };
            }
          }
        } catch (err) {
          if (err && err.name === 'AbortError') throw err;
        }
      }
      // Fallback seamlessly to native Gemini TTS
      return await synthesizeGemini({
        text: cleanText,
        voiceId: `gemini:${cv.fallbackGemini || 'Kore'}`,
        keys: usableKeys,
        model,
        style,
        customPrompt,
        rate,
        signal,
        fetchImpl: doFetch
      });
    }

    // 2) Native Gemini TTS (30 Prebuilt + 24 Curated Persona Voices)
    const spec = rawVoice.startsWith('gemini:') ? rawVoice.slice('gemini:'.length) : rawVoice;
    const persona = GEMINI_PERSONA_VOICES.find(p => p.id.toLowerCase() === spec.toLowerCase());
    const targetShortName = persona ? persona.baseVoice : spec;
    const validVoiceObj = GEMINI_VOICES.find(v => v.ShortName.toLowerCase() === String(targetShortName).toLowerCase());
    const validVoice = validVoiceObj ? validVoiceObj.ShortName : 'Kore';
    const voiceLabel = persona ? persona.Trait.split(' (')[0] : validVoice;

    const cleanCustom = String(customPrompt || '').trim();
    const prefix = cleanCustom
      ? (cleanCustom.endsWith(':') || cleanCustom.endsWith('：') ? `${cleanCustom} ` : `${cleanCustom}: `)
      : ((persona ? persona.prompt : '') || GEMINI_STYLE_PROMPTS[style] || '');

    const modelsToTry = resolveGeminiModelChain(model);
    const deadKeys = new Set();
    let bestErr = null;

    for (const modelId of modelsToTry) {
      let modelNotFound = false;
      for (const apiKey of orderedKeys) {
        if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
        if (deadKeys.has(apiKey)) continue;
        try {
          const res = await callGeminiNativeOnce({
            text: cleanText,
            voiceName: validVoice,
            apiKey,
            modelId,
            promptPrefix: prefix,
            signal,
            fetchImpl: doFetch
          });
          return {
            ...res,
            voiceName: voiceLabel,
            usedKeyMasked: maskSecretKey(apiKey)
          };
        } catch (err) {
          if (err && err.name === 'AbortError') throw err;
          if (!bestErr || (bestErr.status === 404 && err.status !== 404)) bestErr = err;
          if (isGeminiKeyFatalError(err)) {
            deadKeys.add(apiKey);
            continue;
          }
          if (err && err.status === 404) {
            modelNotFound = true;
            break;
          }
        }
      }
      if (deadKeys.size >= orderedKeys.length) break;
      if (modelNotFound) continue;
    }

    throw new Error(`Google Gemini 语音合成失败：${formatGeminiFriendlyError(bestErr)}`);
  }

  async function testGeminiKeys({ keys = [], model = DEFAULT_GEMINI_TTS_MODEL, fetchImpl } = {}) {
    const usable = parseGeminiKeys(keys);
    if (!usable.length) throw new Error('请先输入至少一个 Gemini API Key');
    const modelsToTry = resolveGeminiModelChain(model);
    const results = [];
    for (const key of usable) {
      const masked = maskSecretKey(key);
      let passedModel = '';
      let lastErr = null;
      for (const modelId of modelsToTry) {
        try {
          await callGeminiNativeOnce({
            text: 'Hello, Gemini voice studio is ready.',
            voiceName: 'Kore',
            apiKey: key,
            modelId,
            fetchImpl
          });
          passedModel = modelId;
          break;
        } catch (err) {
          if (!lastErr || (lastErr.status === 404 && err.status !== 404)) lastErr = err;
          if (isGeminiKeyFatalError(err)) break;
        }
      }
      if (passedModel) {
        results.push({ key, masked, valid: true, model: passedModel, message: `✅ 可用 (${passedModel})` });
      } else {
        results.push({
          key,
          masked,
          valid: false,
          model: modelsToTry[0],
          message: `❌ 失败：${formatGeminiFriendlyError(lastErr).slice(0, 140)}`
        });
      }
    }
    return results;
  }

  // ==========================================
  // 2. Microsoft Edge 免费在线神经语音 (纯 JS Sec-MS-GEC + WebSocket)
  // ==========================================
  const EDGE_TRUSTED_CLIENT_TOKEN = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';
  const EDGE_BASE_HOST = 'speech.platform.bing.com';
  const EDGE_BASE_PATH = '/consumer/speech/synthesize/readaloud';
  const EDGE_VOICES_URL = `https://${EDGE_BASE_HOST}${EDGE_BASE_PATH}/voices/list?trustedclienttoken=${EDGE_TRUSTED_CLIENT_TOKEN}`;
  const EDGE_CHROMIUM_FULL = '143.0.3650.75';
  const EDGE_SEC_MS_GEC_VERSION = `2-${EDGE_CHROMIUM_FULL}`;
  const EDGE_WIN_EPOCH_SECONDS = 11644473600;
  const EDGE_TICKS_PER_SECOND = 10000000;

  const _SHA256_INITIAL = [
    0x6A09E667, 0xBB67AE85, 0x3C6EF372, 0xA54FF53A,
    0x510E527F, 0x9B05688C, 0x1F83D9AB, 0x5BE0CD19
  ];
  const _SHA256_STATE = [
    0xFD9FBEA2, 0x91243CE7, 0xBE499094, 0xCD2E1E0A,
    0x6C006F49, 0x04BD35AB, 0xFEB0A7E4, 0x03EFFBD2
  ];
  const _SHA256_SCHEDULE = [
    0xEB24BF9E, 0x1558691F, 0xA0C09EE2, 0x0CFA32BA,
    0xA622EE8C, 0xD1DD9491, 0xC0DD25A0, 0xF9E70AB6,
    0xF0C31573, 0x7058CE4E, 0x7188E606, 0x00E5AB33,
    0xD258B060, 0x72766564
  ];
  const _SHA256_ROUND_CONSTANTS = [
    0x428A2F98, 0x71374491, 0xB5C0FBCF, 0xE9B5DBA5, 0x3956C25B, 0x59F111F1, 0x923F82A4, 0xAB1C5ED5,
    0xD807AA98, 0x12835B01, 0x243185BE, 0x550C7DC3, 0x72BE5D74, 0x80DEB1FE, 0x9BDC06A7, 0xC19BF174,
    0xE49B69C1, 0xEFBE4786, 0x0FC19DC6, 0x240CA1CC, 0x2DE92C6F, 0x4A7484AA, 0x5CB0A9DC, 0x76F988DA,
    0x983E5152, 0xA831C66D, 0xB00327C8, 0xBF597FC7, 0xC6E00BF3, 0xD5A79147, 0x06CA6351, 0x14292967,
    0x27B70A85, 0x2E1B2138, 0x4D2C6DFC, 0x53380D13, 0x650A7354, 0x766A0ABB, 0x81C2C92E, 0x92722C85,
    0xA2BFE8A1, 0xA81A664B, 0xC24B8B70, 0xC76C51A3, 0xD192E819, 0xD6990624, 0xF40E3585, 0x106AA070,
    0x19A4C116, 0x1E376C08, 0x2748774C, 0x34B0BCB5, 0x391C0CB3, 0x4ED8AA4A, 0x5B9CCA4F, 0x682E6FF3,
    0x748F82EE, 0x78A5636F, 0x84C87814, 0x8CC70208, 0x90BEFFFA, 0xA4506CEB, 0xBEF9A3F7, 0xC67178F2
  ];
  const _SHA256_ADJUSTMENT = 0xC9DC06A7;
  const _SHA256_BLOCK_CONSTANTS = [
    ..._SHA256_ROUND_CONSTANTS.slice(0, 14),
    _SHA256_ADJUSTMENT,
    ..._SHA256_ROUND_CONSTANTS.slice(15)
  ];
  const _CS64_COEFFICIENTS = [
    [0xE82E91B1, 0xB32700D0], [0x44DE24C6, 0x88DFF51D], [0x3BEB65BC, 0x29514038], [0xC89C5933, 0xB328CBDF],
    [0x8D1EC211, 0xD405B4D5], [0x314EF5D5, 0x26E55F3C], [0xE92491B1, 0x607801C6], [0xF0A5B9D5, 0x82B2C1FB],
    [0x06064CF3, 0xFA51A3DA], [0xDA79FA60, 0x207CC464], [0xBED20560, 0x3C3C74F3], [0x89F9C9F8, 0xD2D14B61],
    [0x35FA38C6, 0xBB04A2C1], [0xCB49E3C6, 0xC5626167]
  ];

  const _rotr32 = (v, n) => ((v >>> n) | (v << (32 - n))) >>> 0;
  const _rol16 = v => ((v << 16) | (v >>> 16)) >>> 0;
  const _sigma0 = v => (_rotr32(v, 7) ^ _rotr32(v, 18) ^ (v >>> 3)) >>> 0;
  const _sigma1 = v => (_rotr32(v, 17) ^ _rotr32(v, 19) ^ (v >>> 10)) >>> 0;
  const _u32Mul = (a, b) => Math.imul(a, b) >>> 0;
  const _toHexUpper = u8 => Array.from(u8, b => b.toString(16).padStart(2, '0')).join('').toUpperCase();

  function _expandSha256Schedule(words, firstWord = 16) {
    for (let i = firstWord; i < 64; i++) {
      words.push((_sigma1(words[i - 2]) + words[i - 7] + _sigma0(words[i - 15]) + words[i - 16]) >>> 0);
    }
  }

  function _sha256Rounds(state, words, firstRound = 0) {
    let [a, b, c, d, e, f, g, h] = state;
    const constants = firstRound === 14 ? _SHA256_BLOCK_CONSTANTS : _SHA256_ROUND_CONSTANTS;
    for (let i = firstRound; i < 64; i++) {
      const s1 = _rotr32(e, 6) ^ _rotr32(e, 11) ^ _rotr32(e, 25);
      const ch = (g ^ (e & (f ^ g))) >>> 0;
      const t1 = (h + s1 + ch + constants[i] + words[i]) >>> 0;
      const s0 = _rotr32(a, 2) ^ _rotr32(a, 13) ^ _rotr32(a, 22);
      const maj = ((a & b) | (c & (a | b))) >>> 0;
      const t2 = (s0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0;
      d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    return [a, b, c, d, e, f, g, h];
  }

  function _sha256Init(d7) {
    const dv = new DataView(d7.buffer, d7.byteOffset, d7.byteLength);
    const words = new Array(14).fill(0);
    words.push(((d7[0] << 16) | (d7[1] << 8) | d7[2]) >>> 0);
    words.push(dv.getUint32(3, false));
    for (let i = 16; i < 30; i++) {
      let value = _SHA256_SCHEDULE[i - 16];
      if (i - 2 >= 14) {
        value = (value + (i === 16 ? (_sigma1(words[i - 2]) ^ 0x000B92C0) : _sigma1(words[i - 2]))) >>> 0;
      }
      if (i - 7 >= 14) value = (value + words[i - 7]) >>> 0;
      if (i - 15 >= 14) {
        value = (value + (i === 29 ? (_sigma0(words[i - 15]) ^ 0x059C0B80) : _sigma0(words[i - 15]))) >>> 0;
      }
      words.push(value >>> 0);
    }
    words.push((_sigma1(words[28]) + words[23] + _sigma0(words[15]) + words[14] + _SHA256_ADJUSTMENT - _SHA256_ROUND_CONSTANTS[14]) >>> 0);
    _expandSha256Schedule(words, 31);
    const working = _sha256Rounds(_SHA256_STATE, words, 14);
    return _SHA256_INITIAL.map((x, idx) => (x + working[idx]) >>> 0);
  }

  function _sha256Digest(data) {
    const length = 57 + data.length;
    const padZeroCount = ((55 - length) % 64 + 64) % 64;
    const tail = data.subarray(7);
    const padded = new Uint8Array(tail.length + 1 + padZeroCount + 8);
    padded.set(tail, 0);
    padded[tail.length] = 0x80;
    const dv = new DataView(padded.buffer);
    dv.setBigUint64(padded.length - 8, BigInt(length * 8), false);
    let state = _sha256Init(data.subarray(0, 7));
    for (let offset = 0; offset < padded.length; offset += 64) {
      const words = [];
      for (let j = 0; j < 16; j++) words.push(dv.getUint32(offset + j * 4, false));
      _expandSha256Schedule(words, 16);
      const working = _sha256Rounds(state, words, 0);
      state = state.map((x, idx) => (x + working[idx]) >>> 0);
    }
    const out = new Uint8Array(32);
    const odv = new DataView(out.buffer);
    for (let i = 0; i < 8; i++) odv.setUint32(i * 4, state[i], false);
    return out;
  }

  function _cs64Digest(data, digest) {
    const ddv = new DataView(digest.buffer);
    const keyA = (ddv.getUint32(0, true) | 1) >>> 0;
    const keyB = (ddv.getUint32(4, true) | 1) >>> 0;
    const factors = [_u32Mul(keyA, 0x82893933), _u32Mul(keyB, 0x82893933)];
    const terms = _CS64_COEFFICIENTS.map(([coeff], idx) => _u32Mul(coeff, factors[idx % 2]));
    const offsets = _CS64_COEFFICIENTS.map(([, off]) => off >>> 0);
    const prefixed = new Uint8Array(1 + data.length);
    prefixed.set(data, 1);
    const rem = (4 - (prefixed.length % 4)) % 4;
    const padded = new Uint8Array(prefixed.length + rem);
    padded.set(prefixed, 0);
    const pdv = new DataView(padded.buffer);
    const words = [];
    for (let i = 0; i < padded.length; i += 4) words.push(pdv.getUint32(i, true));
    if (words.length % 2 === 1) words.push(0);
    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      let term = _u32Mul(word, i % 2 === 0 ? keyA : keyB);
      let offset = _u32Mul(_rol16(word), i % 2 === 0 ? 0xEF0569FB : 0xC31713DB);
      if (i === 0) {
        term = (term + _u32Mul(0xF2F90B1A, factors[0])) >>> 0;
        offset = (offset + 0x0B1A0000) >>> 0;
      }
      terms.push(term);
      offsets.push(offset);
    }
    let swapAcc = 0, swapLast = 0, state = 0, acc = 0;
    for (let i = 0; i < terms.length; i += 2) {
      const x = terms[i], y = terms[i + 1];
      let t = _rol16((offsets[i] + x) >>> 0);
      let q = _u32Mul(t, 0x76F50F34);
      swapAcc = (swapAcc + ((_u32Mul(_rol16(q), 0xC3EFEA97) + q) >>> 0)) >>> 0;
      t = _rol16((offsets[i + 1] + y) >>> 0);
      q = _u32Mul(t, 0x1881CE3C);
      swapLast = (_u32Mul(_rol16(q), 0x35BD1EC9) + q) >>> 0;
      swapAcc = (swapAcc + swapLast) >>> 0;

      state = (_u32Mul(state, keyA) + x) >>> 0;
      state = _u32Mul(_rol16(state), 0xCF98B111);
      state = _u32Mul(_rol16(state), 0x87085B9F);
      state = _u32Mul(_rol16(state), 0x12CEB96D);
      state = _u32Mul(_rol16(state), 0x257E1D83);
      acc = (acc + state) >>> 0;
      t = (_u32Mul(state, keyB) + y) >>> 0;
      t = _u32Mul(_rol16(t), 0xA27416F5);
      t = _u32Mul(_rol16(t), 0xD38396FF);
      state = _u32Mul(_rol16(_u32Mul(_rol16(t), 0x7C932B89)), 0xBFA49F69);
      acc = (acc + state) >>> 0;
    }
    const cs = new Uint8Array(8);
    const cdv = new DataView(cs.buffer);
    cdv.setUint32(0, (swapLast ^ state) >>> 0, true);
    cdv.setUint32(4, (swapAcc ^ acc) >>> 0, true);
    return `${_toHexUpper(cs)}-${_toHexUpper(digest)}`;
  }

  let edgeClockSkewSeconds = 0;

  function adjustEdgeClockSkew(dateHeader) {
    if (!dateHeader) return false;
    const parsed = Date.parse(dateHeader);
    if (!Number.isFinite(parsed)) return false;
    const serverSec = parsed / 1000;
    const localSec = Date.now() / 1000 + edgeClockSkewSeconds;
    edgeClockSkewSeconds += serverSec - localSec;
    return true;
  }

  function generateSecMsGec(nowMs = Date.now()) {
    let seconds = Math.floor(nowMs / 1000 + edgeClockSkewSeconds + EDGE_WIN_EPOCH_SECONDS);
    seconds -= seconds % 300;
    const ticks = seconds * EDGE_TICKS_PER_SECOND;
    const ascii = `${ticks.toFixed(0)}${EDGE_TRUSTED_CLIENT_TOKEN}`;
    const bytes = new Uint8Array(ascii.length);
    for (let i = 0; i < ascii.length; i++) bytes[i] = ascii.charCodeAt(i) & 0xff;
    return _cs64Digest(bytes, _sha256Digest(bytes));
  }

  function edgeDateString(nowMs = Date.now()) {
    const date = new Date(nowMs + edgeClockSkewSeconds * 1000);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${days[date.getUTCDay()]} ${months[date.getUTCMonth()]} ${String(date.getUTCDate()).padStart(2, '0')} ${date.getUTCFullYear()} ${String(date.getUTCHours()).padStart(2, '0')}:${String(date.getUTCMinutes()).padStart(2, '0')}:${String(date.getUTCSeconds()).padStart(2, '0')} GMT+0000 (Coordinated Universal Time)`;
  }

  const EDGE_FALLBACK_VOICES = [
    { ShortName: 'zh-CN-XiaoxiaoNeural', FriendlyName: 'Microsoft Xiaoxiao Online (Natural) - Chinese (Mainland)', Locale: 'zh-CN', Gender: 'Female', LocalName: '晓晓', DisplayName: 'Xiaoxiao' },
    { ShortName: 'zh-CN-YunxiNeural', FriendlyName: 'Microsoft Yunxi Online (Natural) - Chinese (Mainland)', Locale: 'zh-CN', Gender: 'Male', LocalName: '云希', DisplayName: 'Yunxi' },
    { ShortName: 'zh-CN-YunjianNeural', FriendlyName: 'Microsoft Yunjian Online (Natural) - Chinese (Mainland)', Locale: 'zh-CN', Gender: 'Male', LocalName: '云健', DisplayName: 'Yunjian' },
    { ShortName: 'zh-CN-XiaoyiNeural', FriendlyName: 'Microsoft Xiaoyi Online (Natural) - Chinese (Mainland)', Locale: 'zh-CN', Gender: 'Female', LocalName: '晓伊', DisplayName: 'Xiaoyi' },
    { ShortName: 'en-US-AvaMultilingualNeural', FriendlyName: 'Microsoft AvaMultilingual Online (Natural) - English (United States)', Locale: 'en-US', Gender: 'Female', LocalName: 'Ava Multilingual', DisplayName: 'Ava Multilingual' },
    { ShortName: 'en-US-EmmaMultilingualNeural', FriendlyName: 'Microsoft EmmaMultilingual Online (Natural) - English (United States)', Locale: 'en-US', Gender: 'Female', LocalName: 'Emma Multilingual', DisplayName: 'Emma Multilingual' },
    { ShortName: 'en-US-AndrewMultilingualNeural', FriendlyName: 'Microsoft AndrewMultilingual Online (Natural) - English (United States)', Locale: 'en-US', Gender: 'Male', LocalName: 'Andrew Multilingual', DisplayName: 'Andrew Multilingual' },
    { ShortName: 'en-US-BrianMultilingualNeural', FriendlyName: 'Microsoft BrianMultilingual Online (Natural) - English (United States)', Locale: 'en-US', Gender: 'Male', LocalName: 'Brian Multilingual', DisplayName: 'Brian Multilingual' },
    { ShortName: 'en-US-AriaNeural', FriendlyName: 'Microsoft Aria Online (Natural) - English (United States)', Locale: 'en-US', Gender: 'Female', LocalName: 'Aria', DisplayName: 'Aria' },
    { ShortName: 'en-US-JennyNeural', FriendlyName: 'Microsoft Jenny Online (Natural) - English (United States)', Locale: 'en-US', Gender: 'Female', LocalName: 'Jenny', DisplayName: 'Jenny' },
    { ShortName: 'en-US-GuyNeural', FriendlyName: 'Microsoft Guy Online (Natural) - English (United States)', Locale: 'en-US', Gender: 'Male', LocalName: 'Guy', DisplayName: 'Guy' },
    { ShortName: 'en-US-ChristopherNeural', FriendlyName: 'Microsoft Christopher Online (Natural) - English (United States)', Locale: 'en-US', Gender: 'Male', LocalName: 'Christopher', DisplayName: 'Christopher' },
    { ShortName: 'en-GB-SoniaNeural', FriendlyName: 'Microsoft Sonia Online (Natural) - English (United Kingdom)', Locale: 'en-GB', Gender: 'Female', LocalName: 'Sonia', DisplayName: 'Sonia' },
    { ShortName: 'en-GB-RyanNeural', FriendlyName: 'Microsoft Ryan Online (Natural) - English (United Kingdom)', Locale: 'en-GB', Gender: 'Male', LocalName: 'Ryan', DisplayName: 'Ryan' },
    { ShortName: 'it-IT-ElsaNeural', FriendlyName: 'Microsoft Elsa Online (Natural) - Italian (Italy)', Locale: 'it-IT', Gender: 'Female', LocalName: 'Elsa', DisplayName: 'Elsa' },
    { ShortName: 'it-IT-DiegoNeural', FriendlyName: 'Microsoft Diego Online (Natural) - Italian (Italy)', Locale: 'it-IT', Gender: 'Male', LocalName: 'Diego', DisplayName: 'Diego' }
  ];

  function normalizeEdgeVoice(v) {
    const shortName = String(v?.ShortName || v?.shortName || v?.id || '').replace(/^edge:/, '').trim();
    const locale = String(v?.Locale || v?.locale || '').trim() || shortName.split('-').slice(0, 2).join('-');
    const gender = String(v?.Gender || v?.gender || '').trim();
    const shortLabel = shortName.replace(/^[a-z]{2,3}-[A-Z]{2,4}-/, '').replace(/Neural$/i, '');
    const friendly = String(v?.FriendlyName || v?.DisplayName || v?.LocalName || shortLabel || shortName).trim();
    return {
      id: `edge:${shortName}`,
      shortName,
      name: shortLabel || shortName,
      displayName: `${shortLabel || shortName} (${locale} · ${gender === 'Female' ? '女' : gender === 'Male' ? '男' : gender || 'Neural'})`,
      friendlyName: friendly,
      locale,
      gender
    };
  }

  function escapeXml(value) {
    return String(value || '')
      .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ' ')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function formatSignedPercent(val) {
    const n = Math.max(-50, Math.min(100, Math.round(Number(val) || 0)));
    return `${n >= 0 ? '+' : ''}${n}%`;
  }

  function formatSignedHz(val) {
    const n = Math.max(-50, Math.min(50, Math.round(Number(val) || 0)));
    return `${n >= 0 ? '+' : ''}${n}Hz`;
  }

  function buildEdgeSsml(text, options = {}) {
    const voice = String(options.voice || 'zh-CN-XiaoxiaoNeural').replace(/^edge:/, '').trim() || 'zh-CN-XiaoxiaoNeural';
    const rate = typeof options.rate === 'number' ? formatSignedPercent(options.rate) : (String(options.rate || '+0%').trim() || '+0%');
    const pitch = typeof options.pitch === 'number' ? formatSignedHz(options.pitch) : (String(options.pitch || '+0Hz').trim() || '+0Hz');
    const parts = voice.split('-');
    const locale = parts.length >= 2 ? `${parts[0]}-${parts[1]}` : 'en-US';
    return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${locale}"><voice name="${voice}"><prosody rate="${rate}" pitch="${pitch}">${escapeXml(text)}</prosody></voice></speak>`;
  }

  function parseEdgeHeaders(text) {
    const headers = {};
    for (const line of String(text || '').split(/\r\n|\n|\r/)) {
      const idx = line.indexOf(':');
      if (idx > -1) headers[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
    }
    return headers;
  }

  const EDGE_DNR_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0';

  async function ensureEdgeDnrRules(customEnsure) {
    if (typeof customEnsure === 'function') return await customEnsure();
    const isExtPage = typeof location !== 'undefined' && location && location.protocol === 'chrome-extension:';
    if (isExtPage && (typeof chrome === 'undefined' || !chrome.declarativeNetRequest || typeof chrome.declarativeNetRequest.updateSessionRules !== 'function')) {
      return { ok: false, missingPermission: true, reason: 'declarativeNetRequest_unavailable' };
    }
    if (typeof chrome !== 'undefined' && chrome.declarativeNetRequest && typeof chrome.declarativeNetRequest.updateSessionRules === 'function') {
      try {
        await chrome.declarativeNetRequest.updateSessionRules({
          removeRuleIds: [9101, 9102],
          addRules: [
            {
              id: 9101,
              priority: 2,
              action: {
                type: 'modifyHeaders',
                requestHeaders: [
                  { header: 'Origin', operation: 'set', value: 'chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold' },
                  { header: 'User-Agent', operation: 'set', value: EDGE_DNR_UA },
                  { header: 'Pragma', operation: 'set', value: 'no-cache' },
                  { header: 'Cache-Control', operation: 'set', value: 'no-cache' }
                ]
              },
              condition: {
                requestDomains: ['speech.platform.bing.com'],
                resourceTypes: ['websocket', 'xmlhttprequest', 'other']
              }
            }
          ]
        });
        return { ok: true, direct: true };
      } catch (err) {
        return { ok: false, error: err && err.message ? err.message : String(err) };
      }
    }
    if (typeof chrome !== 'undefined' && chrome?.runtime?.sendMessage) {
      return await new Promise(resolve => {
        try {
          chrome.runtime.sendMessage({ type: 'ensureEdgeTtsRules' }, res => {
            if (chrome.runtime && chrome.runtime.lastError) {
              resolve({ ok: false, error: chrome.runtime.lastError.message });
            } else {
              resolve(res || { ok: false, reason: 'no_response' });
            }
          });
        } catch (err) {
          resolve({ ok: false, error: err && err.message ? err.message : String(err) });
        }
      });
    }
    return { ok: false, skipped: true };
  }

  async function fetchEdgeVoices({ fetchImpl, ensureRules } = {}) {
    await ensureEdgeDnrRules(ensureRules);
    const doFetch = fetchImpl || fetch;
    try {
      const resp = await doFetch(EDGE_VOICES_URL);
      const serverDate = resp.headers && typeof resp.headers.get === 'function' ? resp.headers.get('date') : '';
      if (serverDate) adjustEdgeClockSkew(serverDate);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const list = await resp.json();
      if (Array.isArray(list) && list.length > 0) {
        return { voices: list.map(normalizeEdgeVoice), source: 'online' };
      }
    } catch (_) {}
    return { voices: EDGE_FALLBACK_VOICES.map(normalizeEdgeVoice), source: 'fallback' };
  }

  function concatUint8Arrays(chunks) {
    const total = chunks.reduce((sum, c) => sum + c.byteLength, 0);
    const out = new Uint8Array(total);
    let offset = 0;
    for (const c of chunks) {
      out.set(c, offset);
      offset += c.byteLength;
    }
    return out;
  }

  function randomConnectId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID().replace(/-/g, '');
    }
    let s = '';
    for (let i = 0; i < 32; i++) s += Math.floor(Math.random() * 16).toString(16);
    return s;
  }

  function synthesizeEdgeOnce({ text, voiceId, rate = '+0%', pitch = '+0Hz', signal, WebSocketImpl, timeoutMs = 45000 }) {
    const WsCtor = WebSocketImpl || (typeof WebSocket !== 'undefined' ? WebSocket : null);
    if (!WsCtor) return Promise.reject(new Error('当前环境不支持 WebSocket'));

    const shortName = String(voiceId || 'zh-CN-XiaoxiaoNeural').replace(/^edge:/, '').trim() || 'zh-CN-XiaoxiaoNeural';
    const requestId = randomConnectId();
    const wsUrl = `wss://${EDGE_BASE_HOST}${EDGE_BASE_PATH}/edge/v1?TrustedClientToken=${EDGE_TRUSTED_CLIENT_TOKEN}&ConnectionId=${requestId}&Sec-MS-GEC=${generateSecMsGec()}&Sec-MS-GEC-Version=${EDGE_SEC_MS_GEC_VERSION}`;
    const ssml = buildEdgeSsml(text, { voice: shortName, rate, pitch });

    return new Promise((resolve, reject) => {
      if (signal?.aborted) return reject(new DOMException('Aborted', 'AbortError'));
      const ws = new WsCtor(wsUrl);
      ws.binaryType = 'arraybuffer';

      const audioChunks = [];
      const cues = [];
      let audioReceived = false;
      let settled = false;
      let timer = null;

      const finish = (err, result) => {
        if (settled) return;
        settled = true;
        if (timer) clearTimeout(timer);
        if (signal && onAbort) signal.removeEventListener('abort', onAbort);
        try { if (ws.readyState === 0 || ws.readyState === 1) ws.close(); } catch (_) {}
        if (err) reject(err);
        else resolve(result);
      };

      const resetTimer = () => {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => finish(new Error('微软在线配音超时，请检查网络后重试')), timeoutMs);
      };

      const onAbort = () => finish(new DOMException('Aborted', 'AbortError'));
      if (signal) signal.addEventListener('abort', onAbort, { once: true });
      resetTimer();

      ws.onopen = () => {
        resetTimer();
        const cfgPayload = {
          context: {
            synthesis: {
              audio: {
                metadataoptions: {
                  sentenceBoundaryEnabled: 'true',
                  wordBoundaryEnabled: 'false'
                },
                outputFormat: 'audio-24khz-48kbitrate-mono-mp3'
              }
            }
          }
        };
        ws.send(
          `X-Timestamp:${edgeDateString()}\r\nContent-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n${JSON.stringify(cfgPayload)}\r\n`
        );
        ws.send(
          `X-RequestId:${requestId}\r\nContent-Type:application/ssml+xml\r\nX-Timestamp:${edgeDateString()}Z\r\nPath:ssml\r\n\r\n${ssml}`
        );
      };

      ws.onmessage = async (event) => {
        resetTimer();
        try {
          if (typeof event.data === 'string') {
            const splitAt = event.data.indexOf('\r\n\r\n');
            const headerStr = splitAt >= 0 ? event.data.slice(0, splitAt) : event.data;
            const body = splitAt >= 0 ? event.data.slice(splitAt + 4) : '';
            const headers = parseEdgeHeaders(headerStr);
            if (headers.Path === 'audio.metadata' && body) {
              try {
                const meta = JSON.parse(body);
                for (const item of (meta.Metadata || [])) {
                  if ((item.Type === 'SentenceBoundary' || item.Type === 'WordBoundary') && item.Data) {
                    const cueText = item.Data.text?.Text || item.Data.Text || '';
                    if (cueText) {
                      cues.push({
                        offset: Number(item.Data.Offset || 0),
                        duration: Number(item.Data.Duration || 0),
                        text: cueText
                      });
                    }
                  }
                }
              } catch (_) {}
            } else if (headers.Path === 'turn.end') {
              if (!audioReceived) {
                finish(new Error('微软服务未返回音频，请稍后重试'));
              } else {
                const mp3Bytes = concatUint8Arrays(audioChunks);
                const blob = typeof Blob === 'function' ? new Blob([mp3Bytes], { type: 'audio/mpeg' }) : null;
                finish(null, {
                  blob,
                  bytes: mp3Bytes,
                  mimeType: 'audio/mpeg',
                  ext: 'mp3',
                  srt: buildSrtFromMetadata(cues, text),
                  voiceName: shortName.replace(/^[a-z]{2,3}-[A-Z]{2,4}-/, '').replace(/Neural$/i, '') || shortName
                });
              }
            }
          } else {
            let ab = event.data;
            if (ab && typeof ab.arrayBuffer === 'function') ab = await ab.arrayBuffer();
            if (!(ab instanceof ArrayBuffer)) return;
            const u8 = new Uint8Array(ab);
            if (u8.byteLength < 2) return;
            const headerLen = new DataView(ab).getUint16(0, false);
            if (2 + headerLen > u8.byteLength) return;
            const headerText = new TextDecoder().decode(u8.subarray(2, 2 + headerLen));
            const headers = parseEdgeHeaders(headerText);
            if (headers.Path === 'audio') {
              const audioData = u8.subarray(2 + headerLen);
              if (audioData.byteLength > 0) {
                audioChunks.push(audioData.slice());
                audioReceived = true;
              }
            }
          }
        } catch (err) {
          finish(err);
        }
      };

      ws.onerror = () => {
        if (audioReceived && audioChunks.length > 0) {
          const mp3Bytes = concatUint8Arrays(audioChunks);
          const blob = typeof Blob === 'function' ? new Blob([mp3Bytes], { type: 'audio/mpeg' }) : null;
          finish(null, {
            blob,
            bytes: mp3Bytes,
            mimeType: 'audio/mpeg',
            ext: 'mp3',
            srt: buildSrtFromMetadata(cues, text),
            voiceName: shortName.replace(/^[a-z]{2,3}-[A-Z]{2,4}-/, '').replace(/Neural$/i, '') || shortName
          });
          return;
        }
        finish(new Error('连接微软 Edge-TTS 服务失败，请检查网络或重试'));
      };

      ws.onclose = (ev) => {
        if (settled) return;
        if (audioReceived && audioChunks.length > 0) {
          const mp3Bytes = concatUint8Arrays(audioChunks);
          const blob = typeof Blob === 'function' ? new Blob([mp3Bytes], { type: 'audio/mpeg' }) : null;
          finish(null, {
            blob,
            bytes: mp3Bytes,
            mimeType: 'audio/mpeg',
            ext: 'mp3',
            srt: buildSrtFromMetadata(cues, text),
            voiceName: shortName.replace(/^[a-z]{2,3}-[A-Z]{2,4}-/, '').replace(/Neural$/i, '') || shortName
          });
          return;
        }
        finish(new Error(`微软语音连接提前关闭 (code ${ev?.code || 0})`));
      };
    });
  }

  async function synthesizeEdge({
    text,
    voiceId = 'edge:zh-CN-XiaoxiaoNeural',
    rate = '+0%',
    pitch = '+0Hz',
    signal,
    ensureRules,
    fetchImpl,
    WebSocketImpl,
    timeoutMs = 45000
  }) {
    const cleanText = String(text || '').trim();
    if (!cleanText) throw new Error('配音文案不能为空');
    const ruleCheck = await ensureEdgeDnrRules(ensureRules);
    if (ruleCheck && ruleCheck.missingPermission) {
      throw new Error('微软语音所需扩展权限尚未生效：请先打开 chrome://extensions/ 点击本插件卡片右下角的「🔄 刷新」按钮，再重新打开窗口即可正常使用。');
    }
    let lastError = null;
    let voicesHttpStatus = 0;
    for (let attempt = 0; attempt < 3; attempt++) {
      if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
      if (attempt > 0) await ensureEdgeDnrRules(ensureRules);
      try {
        return await synthesizeEdgeOnce({ text: cleanText, voiceId, rate, pitch, signal, WebSocketImpl, timeoutMs });
      } catch (err) {
        if (err && err.name === 'AbortError') throw err;
        lastError = err;
        // Refresh clock skew from voices list Date header on failure before retry
        try {
          const doFetch = fetchImpl || fetch;
          const r = await doFetch(EDGE_VOICES_URL);
          voicesHttpStatus = r && typeof r.status === 'number' ? r.status : 0;
          const dt = r.headers && typeof r.headers.get === 'function' ? r.headers.get('date') : '';
          if (dt) adjustEdgeClockSkew(dt);
        } catch (_) {}
        if (attempt < 2) {
          await new Promise(r => setTimeout(r, 300 * (attempt + 1)));
        }
      }
    }
    const baseMsg = lastError?.message || '微软 Edge 在线配音失败';
    if (ruleCheck && ruleCheck.ok === false && !ruleCheck.skipped) {
      throw new Error(`${baseMsg}（扩展请求头规则未生效：${ruleCheck.error || ruleCheck.reason || '请到 chrome://extensions/ 刷新插件后重试'}）`);
    }
    if (voicesHttpStatus === 200) {
      throw new Error(`${baseMsg}（可访问微软语音列表，但 WebSocket 握手被拒；若刚更新插件请到 chrome://extensions/ 点「🔄 刷新」并重开窗口，或检查代理/VPN 是否拦截 wss://speech.platform.bing.com）`);
    }
    throw new Error(baseMsg);
  }

  // ==========================================
  // 3. 免信用卡免费 Key 三大引擎：Speechify / Inworld TTS-2 / Deepgram Aura-2
  // ==========================================
  const FREEKEY_PROVIDERS = {
    speechify: {
      id: 'speechify',
      name: 'Speechify',
      shortLabel: 'Speechify',
      signupUrl: 'https://platform.speechify.ai/api-keys',
      signupText: '🔑 免卡领 Speechify Key',
      hint: '免信用卡 · 每月免费 33–50 万字 · 中英 48 语 · 允许商用',
      placeholder: '粘贴 Speechify API Key（每行一个，支持 备注,Key；粘贴即自动生效）...',
      defaultModel: 'simba-3.5',
      models: [
        { id: 'simba-3.5', label: 'Simba 3.5 (多语 48 语含中文 · ~33.3万字/月免费)' },
        { id: 'simba-3.2', label: 'Simba 3.2 (英语旗舰 · 50万字/月免费)' },
        { id: 'simba-3.0', label: 'Simba 3.0 (6 语种 · 50万字/月免费)' }
      ]
    },
    inworld: {
      id: 'inworld',
      name: 'Inworld TTS-2',
      shortLabel: 'Inworld',
      signupUrl: 'https://platform.inworld.ai',
      signupText: '🔑 免卡领 Inworld Key',
      hint: '免信用卡 · 每月免费约 70 分钟 · 中英 200+ 语 · 超拟真情感',
      placeholder: '粘贴 Inworld Base64 API Key（Portal -> Manage -> API Keys，每行一个）...',
      defaultModel: 'inworld-tts-2',
      models: [
        { id: 'inworld-tts-2', label: 'Inworld TTS-2 (旗舰超拟真 · 200+ 语言含中文)' },
        { id: 'inworld-tts-2-flash', label: 'Inworld TTS-2 Flash (极速低延迟)' }
      ]
    },
    deepgram: {
      id: 'deepgram',
      name: 'Deepgram Aura-2',
      shortLabel: 'Deepgram',
      signupUrl: 'https://console.deepgram.com',
      signupText: '🔑 免卡领 Deepgram $200 Key',
      hint: '免信用卡送 $200（≈666 万字）· 主打英/日/西/法/德/意/荷（暂无中文）',
      placeholder: '粘贴 Deepgram API Key（Console -> API Keys，每行一个）...',
      defaultModel: '',
      models: []
    }
  };

  const SPEECHIFY_FALLBACK_VOICES = [
    { id: 'speechify:geffen_32', shortName: 'geffen_32', name: 'Geffen', displayName: '🔊 Geffen · 自然通用男声 (多语)', locale: 'en-US', gender: 'male' },
    { id: 'speechify:carly', shortName: 'carly', name: 'Carly', displayName: '🔊 Carly · 亲切自然女声 (多语)', locale: 'en-US', gender: 'female' },
    { id: 'speechify:george', shortName: 'george', name: 'George', displayName: '🔊 George · 沉稳播音男声 (多语)', locale: 'en-GB', gender: 'male' },
    { id: 'speechify:emily', shortName: 'emily', name: 'Emily', displayName: '🔊 Emily · 清澈温暖女声 (多语)', locale: 'en-US', gender: 'female' },
    { id: 'speechify:henry', shortName: 'henry', name: 'Henry', displayName: '🔊 Henry · 成熟旁白男声 (多语)', locale: 'en-US', gender: 'male' },
    { id: 'speechify:lisa', shortName: 'lisa', name: 'Lisa', displayName: '🔊 Lisa · 知性流畅女声 (多语)', locale: 'en-US', gender: 'female' },
    { id: 'speechify:oliver', shortName: 'oliver', name: 'Oliver', displayName: '🔊 Oliver · 绅士英式男声 (多语)', locale: 'en-GB', gender: 'male' },
    { id: 'speechify:nick', shortName: 'nick', name: 'Nick', displayName: '🔊 Nick · 活力解说男声 (多语)', locale: 'en-US', gender: 'male' }
  ];

  const INWORLD_FALLBACK_VOICES = [
    { id: 'inworld:Ashley', shortName: 'Ashley', name: 'Ashley', displayName: '🎭 Ashley · 清晰自然对话女声 (多语)', locale: 'multi', gender: 'female' },
    { id: 'inworld:Sarah', shortName: 'Sarah', name: 'Sarah', displayName: '🎭 Sarah · 温暖知性女声 (多语)', locale: 'multi', gender: 'female' },
    { id: 'inworld:Olivia', shortName: 'Olivia', name: 'Olivia', displayName: '🎭 Olivia · 优雅叙事女声 (多语)', locale: 'multi', gender: 'female' },
    { id: 'inworld:Luna', shortName: 'Luna', name: 'Luna', displayName: '🎭 Luna · 柔和治愈女声 (多语)', locale: 'multi', gender: 'female' },
    { id: 'inworld:Wendy', shortName: 'Wendy', name: 'Wendy', displayName: '🎭 Wendy · 亲切活力女声 (多语)', locale: 'multi', gender: 'female' },
    { id: 'inworld:Deborah', shortName: 'Deborah', name: 'Deborah', displayName: '🎭 Deborah · 成熟沉稳女声 (多语)', locale: 'multi', gender: 'female' },
    { id: 'inworld:Alex', shortName: 'Alex', name: 'Alex', displayName: '🎭 Alex · 活力富有表现力男声 (多语)', locale: 'multi', gender: 'male' },
    { id: 'inworld:Dennis', shortName: 'Dennis', name: 'Dennis', displayName: '🎭 Dennis · 沉稳亲切男声 (多语)', locale: 'multi', gender: 'male' },
    { id: 'inworld:Mark', shortName: 'Mark', name: 'Mark', displayName: '🎭 Mark · 磁性质感男声 (多语)', locale: 'multi', gender: 'male' },
    { id: 'inworld:Edward', shortName: 'Edward', name: 'Edward', displayName: '🎭 Edward · 深沉纪录片男声 (多语)', locale: 'multi', gender: 'male' },
    { id: 'inworld:Theodore', shortName: 'Theodore', name: 'Theodore', displayName: '🎭 Theodore · 浑厚故事男声 (多语)', locale: 'multi', gender: 'male' },
    { id: 'inworld:Clive', shortName: 'Clive', name: 'Clive', displayName: '🎭 Clive · 绅士播音男声 (多语)', locale: 'multi', gender: 'male' }
  ];

  const DEEPGRAM_FALLBACK_VOICES = [
    { id: 'deepgram:aura-2-thalia-en', shortName: 'aura-2-thalia-en', name: 'Thalia', displayName: '⚡ Thalia · 美式清晰女声 (en-US)', locale: 'en-US', gender: 'female' },
    { id: 'deepgram:aura-2-asteria-en', shortName: 'aura-2-asteria-en', name: 'Asteria', displayName: '⚡ Asteria · 美式温暖女声 (en-US)', locale: 'en-US', gender: 'female' },
    { id: 'deepgram:aura-2-andromeda-en', shortName: 'aura-2-andromeda-en', name: 'Andromeda', displayName: '⚡ Andromeda · 美式随和女声 (en-US)', locale: 'en-US', gender: 'female' },
    { id: 'deepgram:aura-2-luna-en', shortName: 'aura-2-luna-en', name: 'Luna', displayName: '⚡ Luna · 美式柔美友善女声 (en-US)', locale: 'en-US', gender: 'female' },
    { id: 'deepgram:aura-2-apollo-en', shortName: 'aura-2-apollo-en', name: 'Apollo', displayName: '⚡ Apollo · 美式自信男声 (en-US)', locale: 'en-US', gender: 'male' },
    { id: 'deepgram:aura-2-arcas-en', shortName: 'aura-2-arcas-en', name: 'Arcas', displayName: '⚡ Arcas · 美式自然男声 (en-US)', locale: 'en-US', gender: 'male' },
    { id: 'deepgram:aura-2-aries-en', shortName: 'aura-2-aries-en', name: 'Aries', displayName: '⚡ Aries · 美式温暖男声 (en-US)', locale: 'en-US', gender: 'male' },
    { id: 'deepgram:aura-2-orion-en', shortName: 'aura-2-orion-en', name: 'Orion', displayName: '⚡ Orion · 美式沉稳男声 (en-US)', locale: 'en-US', gender: 'male' },
    { id: 'deepgram:aura-2-zeus-en', shortName: 'aura-2-zeus-en', name: 'Zeus', displayName: '⚡ Zeus · 美式深沉权威男声 (en-US)', locale: 'en-US', gender: 'male' },
    { id: 'deepgram:aura-2-ama-ja', shortName: 'aura-2-ama-ja', name: 'Ama', displayName: '⚡ Ama · 日语自然女声 (ja-JP)', locale: 'ja-JP', gender: 'female' },
    { id: 'deepgram:aura-2-agustina-es', shortName: 'aura-2-agustina-es', name: 'Agustina', displayName: '⚡ Agustina · 西语沉稳女声 (es-ES)', locale: 'es-ES', gender: 'female' },
    { id: 'deepgram:aura-2-alvaro-es', shortName: 'aura-2-alvaro-es', name: 'Alvaro', displayName: '⚡ Alvaro · 西语沉稳男声 (es-ES)', locale: 'es-ES', gender: 'male' },
    { id: 'deepgram:aura-2-agathe-fr', shortName: 'aura-2-agathe-fr', name: 'Agathe', displayName: '⚡ Agathe · 法语魅力女声 (fr-FR)', locale: 'fr-FR', gender: 'female' }
  ];

  function cleanGenericProviderKey(raw, provider = '') {
    let k = String(raw || '').replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
    k = k.replace(/^(?:Authorization\s*:\s*)?(?:Bearer|Basic|Token)\s+/i, '').trim();
    k = k.replace(/^["'`(<[{]+|["'`)>\]}.,;:]+$/g, '').trim();
    if (!k || k.length < 12 || /\s/.test(k) || k.includes('@') || /^https?:\/\//i.test(k)) return '';
    if (provider === 'inworld') {
      if (!/^[A-Za-z0-9+/=._-]{16,}$/.test(k)) return '';
    } else if (!/^[A-Za-z0-9._+/=-]{12,}$/.test(k)) {
      return '';
    }
    return k;
  }

  function extractProviderKeyFromLine(line, provider = '') {
    const text = String(line || '').trim();
    if (!text || text.startsWith('#')) return { key: '', alias: '' };

    const envMatch = text.match(/(?:SPEECHIFY_API_KEY|INWORLD_API_KEY|DEEPGRAM_API_KEY|API_KEY|AUTHORIZATION)\s*[:=]\s*["'`]?(?:(?:Bearer|Basic|Token)\s+)?([A-Za-z0-9._+/=-]{12,})["'`]?/i);
    if (envMatch) {
      const k = cleanGenericProviderKey(envMatch[1], provider);
      if (k) return { key: k, alias: '' };
    }

    const authSchemeMatch = text.match(/(?:^|[\s,;])(?:Bearer|Basic|Token)\s+([A-Za-z0-9._+/=-]{12,})/i);
    if (authSchemeMatch) {
      const k = cleanGenericProviderKey(authSchemeMatch[1], provider);
      if (k) {
        const rem = text.replace(authSchemeMatch[0], ' ').replace(/^[\s,"'`\t:;-]+|[\s,"'`\t:;-]+$/g, '');
        return { key: k, alias: rem.split(/[\t,;]+/)[0]?.trim() || '' };
      }
    }

    // Split by comma/tab first (CSV / spreadsheet copy), then spaces
    const cells = text.split(/[\t,;]+/).map(s => s.trim()).filter(Boolean);
    const candidates = cells.length >= 2 ? cells : text.split(/\s+/).filter(Boolean);
    let foundKey = '';
    for (let i = candidates.length - 1; i >= 0; i--) {
      const cand = cleanGenericProviderKey(candidates[i], provider);
      if (!cand) continue;
      // Avoid mistaking short plain words or pure header labels for keys
      if (cand.length >= 16 && !/^(key|api[_-]?key|token|secret|speechify|inworld|deepgram)$/i.test(cand)) {
        foundKey = cand;
        break;
      }
    }
    if (!foundKey && candidates.length === 1) {
      const solo = cleanGenericProviderKey(candidates[0], provider);
      if (solo && solo.length >= 12) foundKey = solo;
    }
    if (!foundKey) return { key: '', alias: '' };

    let alias = '';
    if (cells.length >= 2) {
      const other = cells.find(c => !c.includes(foundKey));
      if (other) alias = other.replace(/^["'`\s]+|["'`\s]+$/g, '');
    } else if (candidates.length >= 2) {
      const other = candidates.filter(c => !c.includes(foundKey)).join(' ').trim();
      alias = other.replace(/^["'`\s:=-]+|["'`\s:=-]+$/g, '');
    }
    if (/^(alias|name|key|api[_ -]?key|备注|密钥|状态)$/i.test(alias)) alias = '';
    return { key: foundKey, alias: alias.slice(0, 48) };
  }

  function parseProviderKeyEntries(raw, provider = '') {
    const seen = new Set();
    const out = [];
    const add = (key, alias = '') => {
      const clean = cleanGenericProviderKey(key, provider);
      if (!clean || seen.has(clean)) return;
      seen.add(clean);
      out.push({ alias: String(alias || '').trim().slice(0, 48), key: clean });
    };

    if (Array.isArray(raw)) {
      for (const item of raw) {
        if (typeof item === 'string') {
          const parsed = extractProviderKeyFromLine(item, provider);
          if (parsed.key) add(parsed.key, parsed.alias);
        } else if (item && typeof item === 'object') {
          const rawKey = item.key || item.apiKey || item.api_key || item.token || item.value || '';
          const rawAlias = item.alias || item.name || item.label || item.email || '';
          const parsed = extractProviderKeyFromLine(rawKey, provider);
          if (parsed.key) add(parsed.key, rawAlias || parsed.alias);
        }
      }
      return out;
    }

    const str = String(raw || '').trim();
    if (!str) return out;
    if ((str.startsWith('[') && str.endsWith(']')) || (str.startsWith('{') && str.endsWith('}'))) {
      try {
        const parsed = JSON.parse(str);
        if (Array.isArray(parsed)) return parseProviderKeyEntries(parsed, provider);
        if (parsed && typeof parsed === 'object') {
          const list = (provider && parsed[provider]) || parsed.keys || parsed.items || (parsed.key || parsed.apiKey || parsed.api_key ? [parsed] : null);
          if (Array.isArray(list)) return parseProviderKeyEntries(list, provider);
        }
      } catch (_) {}
    }

    for (const line of str.split(/\r\n|\n/)) {
      const parsed = extractProviderKeyFromLine(line, provider);
      if (parsed.key) add(parsed.key, parsed.alias);
    }
    return out;
  }

  function parseProviderKeys(raw, provider = '') {
    return parseProviderKeyEntries(raw, provider).map(e => e.key);
  }

  function buildSrtFromSpeechMarks(speechMarks, fallbackText = '') {
    const chunks = Array.isArray(speechMarks?.chunks) ? speechMarks.chunks : [];
    if (!chunks.length) return buildSrtFromText(fallbackText, 0);
    const sentences = [];
    let currentWords = [];
    let segStart = null;
    let segEnd = 0;

    for (const ch of chunks) {
      const val = String(ch?.value || '').trim();
      if (!val) continue;
      const st = Number(ch.start_time);
      const en = Number(ch.end_time);
      if (segStart === null && Number.isFinite(st)) segStart = st;
      if (Number.isFinite(en)) segEnd = Math.max(segEnd, en);
      currentWords.push(val);
      const joinedLen = currentWords.join(' ').length;
      if (/[.!?。！？；;]$/.test(val) || joinedLen >= 68) {
        sentences.push({
          start: segStart || 0,
          end: Math.max((segStart || 0) + 300, segEnd),
          text: currentWords.join(' ')
        });
        currentWords = [];
        segStart = null;
      }
    }
    if (currentWords.length) {
      sentences.push({
        start: segStart || 0,
        end: Math.max((segStart || 0) + 300, segEnd),
        text: currentWords.join(' ')
      });
    }
    if (!sentences.length) return buildSrtFromText(fallbackText, 0);
    return sentences.map((s, idx) =>
      `${idx + 1}\n${formatSrtTimestampMs(s.start)} --> ${formatSrtTimestampMs(s.end)}\n${s.text}\n`
    ).join('\n');
  }

  async function readHttpErrorMessage(resp) {
    let msg = `HTTP ${resp.status}`;
    try {
      const j = await resp.json();
      msg = j?.error?.message || j?.err_msg || j?.message || j?.detail || (typeof j?.error === 'string' ? j.error : msg);
    } catch (_) {
      try {
        const txt = await resp.text();
        if (txt) msg = txt.slice(0, 180);
      } catch (__) {}
    }
    return redactSecrets(String(msg || `HTTP ${resp.status}`));
  }

  async function fetchSpeechifyVoices({ keys = [], fetchImpl } = {}) {
    const usable = parseProviderKeys(keys, 'speechify');
    if (!usable.length) return { voices: SPEECHIFY_FALLBACK_VOICES.slice(), source: 'fallback' };
    const doFetch = fetchImpl || fetch;
    for (const apiKey of usable) {
      try {
        const all = [];
        let cursor = '';
        for (let page = 0; page < 3; page++) {
          const url = `https://api.speechify.ai/v1/voices?limit=100${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`;
          const resp = await doFetch(url, {
            method: 'GET',
            headers: { Authorization: `Bearer ${apiKey}` }
          });
          if (!resp.ok) break;
          const data = await resp.json();
          const list = Array.isArray(data) ? data : (Array.isArray(data?.voices) ? data.voices : []);
          for (const v of list) {
            const vid = String(v?.id || v?.voice_id || '').trim();
            if (!vid) continue;
            const name = String(v?.display_name || v?.name || vid).trim();
            const locale = String(v?.locale || (Array.isArray(v?.models) && v.models[0]?.languages?.[0]?.locale) || 'multi').trim();
            const gender = String(v?.gender || '').trim();
            const tag = [locale, gender].filter(Boolean).join(' · ');
            all.push({
              id: `speechify:${vid}`,
              shortName: vid,
              name,
              displayName: `🔊 ${name}${tag ? ` (${tag})` : ''}`,
              locale,
              gender
            });
          }
          if (!Array.isArray(data) && data?.has_more && data?.next_cursor) {
            cursor = String(data.next_cursor);
          } else {
            break;
          }
        }
        if (all.length) return { voices: all, source: 'online' };
      } catch (_) {}
    }
    return { voices: SPEECHIFY_FALLBACK_VOICES.slice(), source: 'fallback' };
  }

  let speechifyKeyCursor = 0;
  async function synthesizeSpeechify({
    text,
    voiceId = 'speechify:geffen_32',
    keys = [],
    model = 'simba-3.5',
    signal,
    fetchImpl
  }) {
    const cleanText = String(text || '').trim();
    if (!cleanText) throw new Error('配音文案不能为空');
    const usableKeys = parseProviderKeys(keys, 'speechify');
    if (!usableKeys.length) {
      throw new Error('请先在左侧「🆓 免费 Key -> Speechify」中填入免费的 Speechify API Key（免信用卡，每月 33–50 万字免费）。');
    }
    const doFetch = fetchImpl || fetch;
    const rawVoice = String(voiceId || 'speechify:geffen_32').replace(/^speechify:/, '').trim() || 'geffen_32';
    const targetModel = ['simba-3.5', 'simba-3.2', 'simba-3.0'].includes(model) ? model : 'simba-3.5';
    const startIdx = (speechifyKeyCursor++) % usableKeys.length;
    const orderedKeys = usableKeys.map((_, i) => usableKeys[(startIdx + i) % usableKeys.length]);

    let lastErr = null;
    for (const apiKey of orderedKeys) {
      // Respect Speechify's 1 RPS free-tier burst limit with a short backoff when single key hits 429
      const maxAttempts = orderedKeys.length === 1 ? 3 : 1;
      for (let attempt = 0; attempt < maxAttempts; attempt++) {
        if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
        try {
          const resp = await doFetch('https://api.speechify.ai/v1/audio/speech', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${apiKey}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              input: cleanText,
              model: targetModel,
              voice_id: rawVoice,
              audio_format: 'mp3'
            }),
            signal
          });
          if (!resp.ok) {
            const errMsg = await readHttpErrorMessage(resp);
            const err = new Error(errMsg);
            err.status = resp.status;
            if (resp.status === 429 && attempt + 1 < maxAttempts) {
              await new Promise(r => setTimeout(r, 1100 * (attempt + 1)));
              continue;
            }
            throw err;
          }
          const ct = String(resp.headers && typeof resp.headers.get === 'function' ? resp.headers.get('content-type') || '' : '').toLowerCase();
          let mp3Bytes;
          let srt = buildSrtFromText(cleanText, 0);
          if (ct.includes('audio/') || ct.includes('octet-stream')) {
            mp3Bytes = new Uint8Array(await resp.arrayBuffer());
          } else {
            const data = await resp.json();
            if (!data || !data.audio_data) throw new Error('Speechify 未返回音频数据');
            mp3Bytes = base64ToUint8Array(data.audio_data);
            if (data.speech_marks) srt = buildSrtFromSpeechMarks(data.speech_marks, cleanText);
          }
          const blob = typeof Blob === 'function' ? new Blob([mp3Bytes], { type: 'audio/mpeg' }) : null;
          return {
            blob,
            bytes: mp3Bytes,
            mimeType: 'audio/mpeg',
            ext: 'mp3',
            srt,
            voiceName: rawVoice,
            usedKeyMasked: maskSecretKey(apiKey),
            modelUsed: targetModel
          };
        } catch (err) {
          if (err && err.name === 'AbortError') throw err;
          lastErr = err;
          break;
        }
      }
    }

    const st = Number(lastErr?.status || 0);
    const raw = redactSecrets(lastErr?.message || '请检查网络或 Speechify API Key');
    if (st === 401 || st === 403) throw new Error(`Speechify API Key 无效或无权限，请检查 Key 是否复制完整。(${raw})`);
    if (st === 402 || st === 429) throw new Error(`Speechify 免费额度已用完或触发 1次/秒 限速，建议降低同时生成段数或添加更多免费 Key。(${raw})`);
    throw new Error(`Speechify 语音合成失败：${raw}`);
  }

  async function testSpeechifyKeys({ keys = [], fetchImpl } = {}) {
    const usable = parseProviderKeys(keys, 'speechify');
    if (!usable.length) throw new Error('请先输入至少一个 Speechify API Key');
    const doFetch = fetchImpl || fetch;
    const results = [];
    for (const key of usable) {
      const masked = maskSecretKey(key);
      try {
        const resp = await doFetch('https://api.speechify.ai/v1/voices?limit=5', {
          method: 'GET',
          headers: { Authorization: `Bearer ${key}` }
        });
        if (!resp.ok) throw new Error(await readHttpErrorMessage(resp));
        results.push({ key, masked, valid: true, message: '✅ 可用 (Speechify API)' });
      } catch (err) {
        results.push({ key, masked, valid: false, message: `❌ 失败：${redactSecrets(err?.message || String(err)).slice(0, 120)}` });
      }
    }
    return results;
  }

  async function fetchInworldVoices({ keys = [], fetchImpl } = {}) {
    const usable = parseProviderKeys(keys, 'inworld');
    if (!usable.length) return { voices: INWORLD_FALLBACK_VOICES.slice(), source: 'fallback' };
    const doFetch = fetchImpl || fetch;
    for (const apiKey of usable) {
      try {
        const resp = await doFetch('https://api.inworld.ai/tts/v1/voices', {
          method: 'GET',
          headers: { Authorization: `Basic ${apiKey}` }
        });
        if (!resp.ok) continue;
        const data = await resp.json();
        const list = Array.isArray(data) ? data : (Array.isArray(data?.voices) ? data.voices : []);
        const mapped = [];
        for (const v of list) {
          const vid = String(v?.voiceId || v?.id || '').trim();
          if (!vid) continue;
          const name = String(v?.displayName || v?.name || vid).trim();
          const langs = Array.isArray(v?.languages) ? v.languages : [];
          const locale = langs[0] || 'multi';
          const desc = Array.isArray(v?.tags) && v.tags.length ? v.tags.slice(0, 3).join('/') : (v?.description || '').slice(0, 26);
          mapped.push({
            id: `inworld:${vid}`,
            shortName: vid,
            name,
            displayName: `${v?.isCustom ? '★ ' : '🎭 '}${name}${desc ? ` · ${desc}` : ''}`,
            locale,
            languages: langs,
            gender: (Array.isArray(v?.tags) && v.tags.find(t => /^(male|female)$/i.test(t))) || ''
          });
        }
        if (mapped.length) return { voices: mapped, source: 'online' };
      } catch (_) {}
    }
    return { voices: INWORLD_FALLBACK_VOICES.slice(), source: 'fallback' };
  }

  let inworldKeyCursor = 0;
  async function synthesizeInworld({
    text,
    voiceId = 'inworld:Ashley',
    keys = [],
    model = 'inworld-tts-2',
    signal,
    fetchImpl
  }) {
    const cleanText = String(text || '').trim();
    if (!cleanText) throw new Error('配音文案不能为空');
    const usableKeys = parseProviderKeys(keys, 'inworld');
    if (!usableKeys.length) {
      throw new Error('请先在左侧「🆓 免费 Key -> Inworld TTS-2」中填入免费的 Inworld Base64 API Key（免信用卡，每月约 70 分钟免费）。');
    }
    const doFetch = fetchImpl || fetch;
    const rawVoice = String(voiceId || 'inworld:Ashley').replace(/^inworld:/, '').trim() || 'Ashley';
    const targetModel = ['inworld-tts-2', 'inworld-tts-2-flash'].includes(model) ? model : 'inworld-tts-2';
    const chunks = splitTextForGoogleTranslate(cleanText, 1800);
    const startIdx = (inworldKeyCursor++) % usableKeys.length;
    const orderedKeys = usableKeys.map((_, i) => usableKeys[(startIdx + i) % usableKeys.length]);

    let lastErr = null;
    for (const apiKey of orderedKeys) {
      if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
      try {
        const audioParts = [];
        for (let i = 0; i < chunks.length; i++) {
          if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
          const callOnce = async (withAudioConfig) => {
            const payload = {
              text: chunks[i],
              voiceId: rawVoice,
              modelId: targetModel
            };
            if (withAudioConfig) {
              payload.audioConfig = { audioEncoding: 'MP3', sampleRateHertz: 48000 };
            }
            return await doFetch('https://api.inworld.ai/tts/v1/voice', {
              method: 'POST',
              headers: {
                Authorization: `Basic ${apiKey}`,
                'Content-Type': 'application/json'
              },
              body: JSON.stringify(payload),
              signal
            });
          };
          let resp = await callOnce(true);
          if (!resp.ok && resp.status === 400) {
            resp = await callOnce(false);
          }
          if (!resp.ok) {
            const err = new Error(await readHttpErrorMessage(resp));
            err.status = resp.status;
            throw err;
          }
          const data = await resp.json();
          const b64 = data?.audioContent || data?.audio_content || data?.audio;
          if (!b64) throw new Error('Inworld TTS 未返回音频内容');
          const u8 = base64ToUint8Array(b64);
          audioParts.push(i > 0 ? stripLeadingId3v2(u8) : u8);
        }
        const mp3Bytes = concatUint8Arrays(audioParts);
        const blob = typeof Blob === 'function' ? new Blob([mp3Bytes], { type: 'audio/mpeg' }) : null;
        return {
          blob,
          bytes: mp3Bytes,
          mimeType: 'audio/mpeg',
          ext: 'mp3',
          srt: buildSrtFromText(cleanText, 0),
          voiceName: rawVoice,
          usedKeyMasked: maskSecretKey(apiKey),
          modelUsed: targetModel
        };
      } catch (err) {
        if (err && err.name === 'AbortError') throw err;
        lastErr = err;
      }
    }

    const st = Number(lastErr?.status || 0);
    const raw = redactSecrets(lastErr?.message || '请检查网络或 Inworld API Key');
    if (st === 401 || st === 403) throw new Error(`Inworld API Key 无效，请确认复制的是 Portal 中的完整 Base64 密钥。(${raw})`);
    if (st === 402 || st === 429) throw new Error(`Inworld 免费月额度已用完或限流，可切换其他免费 Key 或平台。(${raw})`);
    throw new Error(`Inworld 语音合成失败：${raw}`);
  }

  async function testInworldKeys({ keys = [], fetchImpl } = {}) {
    const usable = parseProviderKeys(keys, 'inworld');
    if (!usable.length) throw new Error('请先输入至少一个 Inworld API Key');
    const doFetch = fetchImpl || fetch;
    const results = [];
    for (const key of usable) {
      const masked = maskSecretKey(key);
      try {
        const resp = await doFetch('https://api.inworld.ai/tts/v1/voices', {
          method: 'GET',
          headers: { Authorization: `Basic ${key}` }
        });
        if (!resp.ok) throw new Error(await readHttpErrorMessage(resp));
        results.push({ key, masked, valid: true, message: '✅ 可用 (Inworld TTS-2)' });
      } catch (err) {
        results.push({ key, masked, valid: false, message: `❌ 失败：${redactSecrets(err?.message || String(err)).slice(0, 120)}` });
      }
    }
    return results;
  }

  async function fetchDeepgramVoices({ fetchImpl } = {}) {
    const doFetch = fetchImpl || fetch;
    try {
      const resp = await doFetch('https://api.deepgram.com/v1/models', { method: 'GET' });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      const ttsList = Array.isArray(data?.tts) ? data.tts : [];
      const aura2 = ttsList.filter(item => String(item?.canonical_name || '').startsWith('aura-2-'));
      if (aura2.length) {
        const mapped = aura2.map(item => {
          const cid = String(item.canonical_name);
          const rawName = String(item.name || cid.replace(/^aura-2-/, '').replace(/-[a-z]{2}$/, ''));
          const capName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
          const langs = Array.isArray(item.languages) ? item.languages : [];
          const locale = langs.find(l => l.includes('-')) || langs[0] || 'en-US';
          const accent = item?.metadata?.accent || '';
          const tags = Array.isArray(item?.metadata?.tags) ? item.metadata.tags.slice(0, 2).join('/') : '';
          const metaStr = [accent, tags].filter(Boolean).join(' · ');
          return {
            id: `deepgram:${cid}`,
            shortName: cid,
            name: capName,
            displayName: `⚡ ${capName} (${locale})${metaStr ? ` · ${metaStr}` : ''}`,
            locale,
            languages: langs,
            gender: (Array.isArray(item?.metadata?.tags) && item.metadata.tags.includes('masculine')) ? 'male' : 'female'
          };
        });
        const langOrder = loc => loc.startsWith('en-US') ? 0 : loc.startsWith('en-') ? 1 : loc.startsWith('ja') ? 2 : 3;
        mapped.sort((a, b) => langOrder(a.locale) - langOrder(b.locale) || a.locale.localeCompare(b.locale) || a.name.localeCompare(b.name));
        return { voices: mapped, source: 'online' };
      }
    } catch (_) {}
    return { voices: DEEPGRAM_FALLBACK_VOICES.slice(), source: 'fallback' };
  }

  let deepgramKeyCursor = 0;
  async function synthesizeDeepgram({
    text,
    voiceId = 'deepgram:aura-2-thalia-en',
    keys = [],
    speed = 1.0,
    signal,
    fetchImpl
  }) {
    const cleanText = String(text || '').trim();
    if (!cleanText) throw new Error('配音文案不能为空');
    const usableKeys = parseProviderKeys(keys, 'deepgram');
    if (!usableKeys.length) {
      throw new Error('请先在左侧「🆓 免费 Key -> Deepgram Aura-2」中填入免费的 Deepgram API Key（免信用卡注册即送 $200）。');
    }
    const doFetch = fetchImpl || fetch;
    const modelId = String(voiceId || 'deepgram:aura-2-thalia-en').replace(/^deepgram:/, '').trim() || 'aura-2-thalia-en';
    const clampedSpeed = Number.isFinite(Number(speed)) ? Math.max(0.7, Math.min(1.5, Number(speed))) : 1.0;
    const chunks = splitTextForGoogleTranslate(cleanText, 1800);
    const startIdx = (deepgramKeyCursor++) % usableKeys.length;
    const orderedKeys = usableKeys.map((_, i) => usableKeys[(startIdx + i) % usableKeys.length]);

    let lastErr = null;
    for (const apiKey of orderedKeys) {
      if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
      try {
        const audioParts = [];
        for (let i = 0; i < chunks.length; i++) {
          if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
          const qs = new URLSearchParams({ model: modelId, encoding: 'mp3' });
          if (Math.abs(clampedSpeed - 1.0) >= 0.01) qs.set('speed', clampedSpeed.toFixed(2));
          const resp = await doFetch(`https://api.deepgram.com/v1/speak?${qs.toString()}`, {
            method: 'POST',
            headers: {
              Authorization: `Token ${apiKey}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text: chunks[i] }),
            signal
          });
          if (!resp.ok) {
            const err = new Error(await readHttpErrorMessage(resp));
            err.status = resp.status;
            throw err;
          }
          const ab = await resp.arrayBuffer();
          if (!ab || !ab.byteLength) throw new Error('Deepgram 未返回音频数据');
          const u8 = new Uint8Array(ab);
          audioParts.push(i > 0 ? stripLeadingId3v2(u8) : u8);
        }
        const mp3Bytes = concatUint8Arrays(audioParts);
        const blob = typeof Blob === 'function' ? new Blob([mp3Bytes], { type: 'audio/mpeg' }) : null;
        const shortLabel = modelId.replace(/^aura-2-/, '').replace(/-[a-z]{2}$/, '');
        const niceName = shortLabel ? shortLabel.charAt(0).toUpperCase() + shortLabel.slice(1) : modelId;
        return {
          blob,
          bytes: mp3Bytes,
          mimeType: 'audio/mpeg',
          ext: 'mp3',
          srt: buildSrtFromText(cleanText, 0),
          voiceName: niceName,
          usedKeyMasked: maskSecretKey(apiKey),
          modelUsed: modelId
        };
      } catch (err) {
        if (err && err.name === 'AbortError') throw err;
        lastErr = err;
      }
    }

    const st = Number(lastErr?.status || 0);
    const raw = redactSecrets(lastErr?.message || '请检查网络或 Deepgram API Key');
    if (st === 401 || st === 403) throw new Error(`Deepgram API Key 无效或权限不足，请检查 Console 中的 Key。(${raw})`);
    if (st === 402 || st === 429) throw new Error(`Deepgram 额度不足或触发限流，请检查 $200 余额或换下一个 Key。(${raw})`);
    throw new Error(`Deepgram 语音合成失败：${raw}`);
  }

  async function testDeepgramKeys({ keys = [], fetchImpl } = {}) {
    const usable = parseProviderKeys(keys, 'deepgram');
    if (!usable.length) throw new Error('请先输入至少一个 Deepgram API Key');
    const doFetch = fetchImpl || fetch;
    const results = [];
    for (const key of usable) {
      const masked = maskSecretKey(key);
      try {
        const resp = await doFetch('https://api.deepgram.com/v1/projects', {
          method: 'GET',
          headers: { Authorization: `Token ${key}` }
        });
        if (!resp.ok) throw new Error(await readHttpErrorMessage(resp));
        results.push({ key, masked, valid: true, message: '✅ 可用 (Deepgram Aura-2)' });
      } catch (err) {
        results.push({ key, masked, valid: false, message: `❌ 失败：${redactSecrets(err?.message || String(err)).slice(0, 120)}` });
      }
    }
    return results;
  }

  return {
    GEMINI_VOICES,
    GEMINI_PERSONA_VOICES,
    GOOGLE_CLOUD_VOICES,
    GOOGLE_TRANSLATE_VOICES,
    GEMINI_TTS_MODELS,
    DEFAULT_GEMINI_TTS_MODEL,
    GEMINI_STYLE_PROMPTS,
    EDGE_FALLBACK_VOICES,
    FREEKEY_PROVIDERS,
    SPEECHIFY_FALLBACK_VOICES,
    INWORLD_FALLBACK_VOICES,
    DEEPGRAM_FALLBACK_VOICES,
    isKeylessGoogleVoice,
    resolveGeminiModelChain,
    splitTextForGoogleTranslate,
    buildGeminiVoiceCatalog,
    buildGeminiEndpoint,
    buildGeminiEndpoints,
    parseGeminiKeys,
    parseGeminiKeyEntries,
    parseProviderKeys,
    parseProviderKeyEntries,
    maskSecretKey,
    redactSecrets,
    base64ToUint8Array,
    wrapPcm16ToWav,
    formatSrtTimestampMs,
    buildSrtFromText,
    buildSrtFromMetadata,
    buildSrtFromSpeechMarks,
    synthesizeGoogleTranslate,
    synthesizeGemini,
    testGeminiKeys,
    generateSecMsGec,
    adjustEdgeClockSkew,
    edgeDateString,
    normalizeEdgeVoice,
    formatSignedPercent,
    formatSignedHz,
    buildEdgeSsml,
    fetchEdgeVoices,
    synthesizeEdge,
    fetchSpeechifyVoices,
    synthesizeSpeechify,
    testSpeechifyKeys,
    fetchInworldVoices,
    synthesizeInworld,
    testInworldKeys,
    fetchDeepgramVoices,
    synthesizeDeepgram,
    testDeepgramKeys
  };
}));
