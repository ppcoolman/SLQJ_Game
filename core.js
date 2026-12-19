"use strict";

const CONFIG = {
  storageKey: "SLQJ_SAVE_V1",
  namePlaceholder: "Y/N",
  defaultPlayerName: "我",
  maxNameLength: 12,
  maxSaveBytes: 262144,
  maxCharacters: 3,
  typeSpeed: 42,
  assetTimeout: 8000,
  warning: "不要相信所有規則，祂在看著你",
  paths: {
    bg: "assets/bg/",
    cg: "assets/cg/",
    character: "assets/characters/",
    bgm: "assets/bgm/",
    sfx: "assets/sfx/",
    voice: "assets/voice/"
  },
  extensions: { bg: ".webp", cg: ".webp", character: ".webp", bgm: ".mp3", sfx: ".mp3", voice: ".mp3" },
  volume: { bgm: 0.55, sfx: 1, voice: 1 },
  bgmFade: { cross: 1500, stop: 300, skip: 1200 },
  bgmOnce: ["bgm_ending", "bgm_ending_a"],
  bgmRouting: "auto",
  vfx: { "vfx-shake": 400, "vfx-blood": 1400, "vfx-glitch": 700, "vfx-fade-white": 0 },
  characterEffects: ["ghost-flicker", "holy-glow"],
  pauses: { "，": 110, "、": 70, "。": 240, "！": 240, "？": 240, "…": 150, "：": 130, "；": 150, "\n": 200 },
  endings: {
    a: {
      track: "bgm_ending_a",
      duration: 180,
      creditsUntil: 51.0,
      revealAt: 139.0,
      tapKey: "k",
      photo: { src: "cg_group_photo_ending", fit: "contain"},
      credits: [
        ["指導教授", "李綉玲"],
        ["畢業專題教授", "余風"],
        ["製作人／劇本統籌／系統整合", "張孟翔"],
        ["編劇", "林洢安、張孟翔"],
        ["角色設計與立繪美術", "二一"],
        ["周邊設計", "陳科宇"],
        ["前端遊戲引擎工程", "Claude Fable 5.2、張孟翔"],
        ["系統架構與技術指導", "Gemini"],
        ["片尾主題曲演唱與編曲", "Suno AI"],
        ["片尾主題曲作詞", "張孟翔"],
        ["背景音樂素材", "フリーBGM 素材庫"],
        ["特別感謝", "所有參與測試的師長與同學"]
      ],
      spotlights: [
        { start: 51.0, end: 65.0, id: "shen", face: "guilty", quote: "看見真相，卻以沉默換取明哲保身" },
        { start: 65.0, end: 79.0, id: "su", face: "pale", quote: "流言如刃，在嫉妒中推波助瀾" },
        { start: 79.0, end: 93.0, id: "guo", face: "serious", quote: "屈從權勢，在筆錄上寫下虛假證詞" },
        { start: 93.0, end: 108.0, id: "zhao", face: "normal", quote: "仗勢欺凌，將無辜之人逼入絕境" },
        { start: 108.0, end: 124.5, id: "teacher", face: "creepy", quote: "喪女之痛化為執念，召集二十年後的審判" },
        { start: 124.5, end: 139.0, id: "bai", face: "sad", effect: "holy-glow", quote: "這句對不起遲了二十年，至少別再移開視線" }
      ],
      lyrics: [
  {"start":23.55,"end":30.27,"text":"窗簾縫隙 切開微亮的晨曦"},
  {"start":30.27,"end":37.7,"text":"指尖還留著 昨晚粉筆灰的涼意"},
  {"start":37.7,"end":44.56,"text":"手機螢幕 亮起紀念日的提醒"},
  {"start":44.56,"end":50.06,"text":"可我還聽見 十點零一分的鐘鳴"},
  {"start":52.28,"end":54.8,"text":"曾經我也 撿起落水的筆記"},
  {"start":54.8,"end":59.34,"text":"卻在視線交會前 假裝低頭繫鞋帶逃離"},
  {"start":59.34,"end":63.29,"text":"如果差點 又一次選擇了沉默"},
  {"start":63.29,"end":69.29,"text":"這場漫長的夢 算不算真的醒過"},
  {"start":69.73,"end":73.76,"text":"我們都學會 用安靜保護自己"},
  {"start":73.76,"end":80.83,"text":"在走廊的鏡子裡 避開求救的倒影"},
  {"start":80.83,"end":85.08,"text":"就算最後 終於說出那句對不起"},
  {"start":85.08,"end":89.21,"text":"空桌上的刮痕 還是刻在原地"},
  {"start":89.21,"end":94.67,"text":"沒關係 妳輕輕笑著說沒關係"},
  {"start":94.67,"end":100.67,"text":"卻比責備 更讓人無法呼吸"},
  {"start":124.54,"end":131.67,"text":"名牌上的名字 重新被誰叫起","style":"whisper"},
  {"start":131.67,"end":139.04,"text":"新聞裡的舊案 終於有了結局","style":"whisper"},
  {"start":139.04,"end":148.15,"text":"翻開相簿中央 妳靜靜看著我"},
  {"start":148.15,"end":158.06,"text":"像在提醒 別再移開眼睛"},
  {"start":158.06,"end":166.68,"text":"二十年的雨 還沒完全停","style":"whisper"},
  {"start":166.68,"end":171.68,"text":"這一次 我不會忘記","style":"whisper"}
  ]
    },
    b: {
      track: "bgm_ending",
      duration: 152,
      creditsUntil: 47.0,
      revealAt: 128.0,
      tapKey: "k",
      photo: { src: "cg_group_photo_ending", fit: "contain"},
      credits: [
        ["指導教授", "李綉玲"],
        ["畢業專題教授", "余風"],
        ["製作人／劇本統籌／系統整合", "張孟翔"],
        ["編劇", "林洢安、張孟翔"],
        ["角色設計與立繪美術", "二一"],
        ["周邊設計", "陳科宇"],
        ["前端遊戲引擎工程", "Claude Fable 5.2、張孟翔"],
        ["系統架構與技術指導", "Gemini"],
        ["片尾主題曲演唱與編曲", "Suno AI"],
        ["片尾主題曲作詞", "張孟翔"],
        ["背景音樂素材", "フリーBGM 素材庫"],
        ["特別感謝", "所有參與測試的師長與同學"]
      ],
      spotlights: [
        { start: 47.0, end: 56.0, id: "shen", face: "guilty", quote: "看見真相，卻以沉默換取明哲保身" },
        { start: 56.0, end: 71.5, id: "su", face: "pale", quote: "流言如刃，在嫉妒中推波助瀾" },
        { start: 71.5, end: 83.0, id: "guo", face: "serious", quote: "屈從權勢，在筆錄上寫下虛假證詞" },
        { start: 83.0, end: 100.0, id: "zhao", face: "afraid", quote: "仗勢欺凌，將無辜之人逼入絕境" },
        { start: 100.0, end: 106.0, id: "teacher", face: "sad", quote: "喪女之痛化為執念，召集二十年後的審判" },
        { start: 106.0, end: 128.0, id: "bai", face: "catsmile", effect: "holy-glow", quote: "永遠停留在那年盛夏，終獲遲來的道歉" }
      ],
      lyrics: [
        { start: 18.42, end: 23.57, text: "粉筆灰落在 無人的講台" },
        { start: 23.57, end: 27.49, text: "二十年的蟬鳴 還困在腦海" },
        { start: 27.49, end: 32.5, text: "沒有寄件人的信 誰把門推開" },
        { start: 32.5, end: 36.09, text: "時鐘停在 十點零一分的黑白" },
        { start: 36.09, end: 43.94, text: "數不清的座位 多出了一個誰" },
        { start: 43.94, end: 48.46, text: "廣播裡的雜訊 問著誰在說謊話" },
        { start: 48.46, end: 52.3, text: "如果沉默也算 一種無聲的罪" },
        { start: 52.3, end: 60.6, text: "那場青春的雨 該怎麼擦乾眼淚" },
        { start: 63.19, end: 68.01, text: "聽見了嗎 那年盛夏最後的嘆息" },
        { start: 68.01, end: 72.67, text: "在規則的縫隙裡 我一直看著你" },
        { start: 72.67, end: 76.85, text: "一次又一次 重啟破碎的記憶" },
        { start: 76.85, end: 81.33, text: "只為等一句 遲來的對不起" },
        { start: 81.33, end: 89.72, text: "當謊言終於落地 黑夜化作白光散去" },
        { start: 89.72, end: 97.02, text: "別忘了我 曾存在於你的青春裡" },
        { start: 116.93, end: 124.32, text: "名牌上的名字 鏡子裡的倒影" },
        { start: 124.32, end: 134.82, text: "在無盡的輪迴盡頭 我們終於清醒" },
        { start: 138.08, end: 142.71, text: "聽見了嗎 那年盛夏最後的嘆息", style: "whisper" },
        { start: 142.71, end: 147.09, text: "當教室的碎片 隨風慢慢隱去", style: "whisper" },
        { start: 147.09, end: 151.28, text: "陽光灑落清晨 像一場漫長的夢境" },
        { start: 151.28, end: 156.98, text: "翻開相簿中央 我依然微笑看著你" },
        { start: 174.31, end: 179.81, text: "原來我們 從未忘記", style: "whisper" },
        { start: 182.16, end: 185.16, text: "那個夏天……", style: "whisper" },
        { start: 186.99, end: 191.69, text: "白青夏的秘密", style: "whisper" }
      ]
    }
  }
};

CONFIG.ending = CONFIG.endings.b;

const CHARACTERS = {
  YN: { name: "Y/N", color: "#E0E0E0" },
  teacher: { name: "班導師", color: "#8B3A2B", ink: "#B8604E" },
  bai: { name: "白青夏", color: "#A3B8C2" },
  zhao: { name: "趙威翰", color: "#D9383A" },
  su: { name: "蘇語彤", color: "#D64550" },
  shen: { name: "沈明哲", color: "#2E5A6B", ink: "#47839A" },
  guo: { name: "郭建浩", color: "#4A7C59" },
  system: { name: "系統", color: "#FF1E1E" }
};

const SCRIPT = {
  1: [
    { if: { minLoop: 2 }, bg: "room_morning", bgm: "bgm_mystery", text: "（你再次從床上猛然驚醒。斷片的記憶殘留著血腥味，這已經是第 {loop} 次了。）" },
    { if: { maxLoop: 1 }, bg: "room_morning", bgm: "bgm_mystery", text: "二十年前，光明高中三年甲班畢業前夕發生了一起意外。班上一名白姓學生在舊校舍頂樓墜樓身亡，警方以意外結案，沒有人被追究責任。" },
    { if: { maxLoop: 1 }, text: "直到二十年後，所有人收到一封沒有寄件人的邀請函，邀請參加畢業二十週年同學會。" },
    { speaker: "YN", text: "今天是母校光明高中的同學會，二十年過去了，大家不知道變成什麼樣……明天還是我和伴侶的結婚紀念日，盥洗一下就出門吧。" },
    { bg: "classroom_normal", bgFade: true, text: "（你前往邀請函指定的新開密室逃脫店，主題正是『學校』。現場見到了趙威翰、蘇語彤、沈明哲、郭建浩等老同學。）" },
    { show: [{ id: "zhao", face: "normal" }, { id: "su", face: "normal" }, { id: "shen", face: "normal" }], speaker: "zhao", text: "跟我們以前的學校教室還真像呀！這密室老闆挺有錢的嘛，連走廊跟廁所都做出來了。" },
    { speaker: "shen", text: "……不覺得這間教室，有點太像我們當時的三年甲班了嗎？" },
    { speaker: "su", text: "奇怪，我玩過很多密室逃脫，通常工作人員會過來引導進度呀！怎麼連對講機都沒有？" },
    { text: "（你環顧教室，注意到角落多出來的一張空桌。桌角有被美工刀反覆刻劃的痕跡，浮著一層薄薄的粉筆灰。）" },
    { speaker: "YN", text: "奇怪，我記得以前班上沒排這麼擠啊……那張桌子怎麼空著，上面還寫過什麼被刮掉了？" },
    { speaker: "shen", text: "別想太多啦，應該是密室店家為了還原舊教室，特地去二手市場收來的課桌椅吧。" },
    { sfx: "door_slam", vfx: "vfx-shake", hide: "all", show: [{ id: "teacher", face: "smile" }], text: "（教室門突然被用力拉開。召集同學會的班導師走了進來，手裡捧著一疊復刻的舊式藍色塑膠名牌。）" },
    { speaker: "teacher", text: "各位同學，我拜託老闆讓我當今天的 NPC。這是我照以前學號重做的名牌，每個人都別在胸前，比較有氣氛喔。" },
    { show: [{ id: "zhao", face: "normal" }, { id: "su", face: "normal" }], speaker: "zhao", text: "哇靠，老師連名牌都復刻出來了喔？蘇語彤妳快別上去，待會玩起來才像真的回到高中啦！" },
    { cg: { src: "blackboard_rules", caption: ["【密室逃脫規則】", "規則一：晚上十點後請勿離開校舍。", "規則二：若有人向你提起二十年前發生的事，請立刻離開現場。", "規則三：請確認參與者始終為二十四人。（不含老師）", "規則四：若聽見校內廣播，請停止交談並仔細聆聽。", "規則五：若發現同學名牌上的姓名與本人不符，請勿指出。", "規則六：若有人聲稱自己已經參加過這場同學會，請相信他。"] }, sfx: "chalk", text: "（老師轉身在黑板上寫下六條規則。你這才發現，這次密室逃脫的主題竟然是恐怖向的。）" },
    { speaker: "YN", text: "（二十年前的事……難道是指當年那場墜樓命案嗎？）" },
    { cg: null, bgm: "bgm_crisis", bgDim: true, hide: "all", show: [{ id: "teacher", face: "creepy" }], text: "（你一抬頭，卻看到班導師正直勾勾地笑著盯著你看，一股寒意頓時竄上脊背。）" },
    { bgm: null, sfx: "scream", vfx: ["vfx-shake", "vfx-blood"], text: "（突然，教室外傳來淒厲的尖叫！只見剛剛獨自踏出教室門的一位同學，瞬間倒在血泊當中。）" },
    { cg: { src: "night_2201_teacher", swap: "night_2201_monster", instant: true }, vfx: "vfx-glitch", speaker: "YN", text: "（22 點01 分……規則一是真的！只是為什麼大家都喊有怪物殺了他，我卻清楚看到是班導師動的手？！）" },
    { speaker: "system", text: "參與者一人死亡，其他存活者重啟遊戲。下一局玩家人數減少一人。" },
    { vfx: "vfx-glitch", sfx: "tv_off", wait: 800, loop: { act: 2 } }
  ],
  2: [
    { label: "act2_start", bg: "classroom_normal", bgDim: false, bgm: "bgm_mystery", cg: null, hide: "all", text: "（再次睜開眼時，你又回到了密室的教室裡。這真的是密室逃脫嗎……還是大家都被困在輪迴裡了？）" },
    { show: [{ id: "zhao", face: "normal" }, { id: "su", face: "normal" }, { id: "shen", face: "normal" }], text: "（大家依舊在重複上一輪的寒暄，只有你記得剛才十點零一分的血泊。你低頭想確認人數，視線卻突然停在蘇語彤胸前。）" },
    { speaker: "YN", text: "（等等……蘇語彤別著的名牌，上面寫的根本不是她的名字。那三個工整的藍字，是『白青夏』！）" },
    { sfx: "chalk", vfx: "vfx-glitch", text: "（黑板第五條浮現腦海：名牌與本人不符時請勿指出。可窗戶玻璃的倒影裡，蘇語彤身後卻多了一道模糊人影。）" },
    { prompt: "系統顯示：蘇語彤戴著名為「白青夏」的名牌，你要怎麼做？", choices: [{ text: "遵守規則五，假裝沒看見", goto: "act2_conceal" }, { text: "違背規則五，當眾指認異常", set: { revealedDeath: true, blackboardWritten: true }, goto: "act2_reveal" }] },
    { label: "act2_conceal", hide: ["zhao", "shen"], show: [{ id: "su", face: "normal" }], speaker: "YN", text: "（不行，剛剛十點零一分才有人違規慘死……規則五說不能指出，我還是裝作沒看到好了。）" },
    { speaker: "su", text: "Y/N，你幹嘛一直盯著我發呆？快點啦，老師已經在講台上等我們開始遊戲了耶。" },
    { vfx: "vfx-glitch", sfx: "tv_off", text: "（你嚥下到嘴邊的話，卻感覺教室裡的空氣越來越黏稠。不管怎麼走動，時鐘永遠卡在開場前的那一刻……）" },
    { hide: "all", speaker: "system", text: "未找到突破口，記憶迴圈重啟。不要盲目相信所有規則。" },
    { vfx: "vfx-glitch", sfx: "tv_off", wait: 800, goto: "act2_start" },
    { label: "act2_reveal", sfx: "broadcast_noise", speaker: "YN", text: "蘇語彤，妳別錯名牌了！妳胸前寫的是『白青夏』，而且這已經是第二輪了，剛才有人在門口死了！" },
    { show: [{ id: "su", face: "shocked" }], vfx: "vfx-shake", speaker: "su", text: "蛤？你在講什麼瘋話啦！我哪有拿錯——咦？這名字怎麼會是……我剛剛明明看是我的名字啊！" },
    { show: [{ id: "zhao", face: "angry" }, { id: "su", face: "pale" }, { id: "shen", face: "confused" }], speaker: "zhao", text: "喂 Y/N，你不要自己在那邊裝神弄鬼喔！什麼第二輪、什麼白青夏，我們班有這個人嗎？" },
    { speaker: "system", text: "關鍵突破確認——規則五為偽造規則。有人刻意調換了名牌上的名字，試圖掩蓋那個人的存在。" },
    { cg: { src: "blackboard_rules", tone: "red", caption: ["不要相信所有規則"] }, sfx: "chalk", vfx: "vfx-shake", text: "（你衝上講台抓起粉筆，漫天粉筆灰裡，你在六條規則上方重重劃下紅字：『不要相信所有規則』。）" },
    { cg: null, hide: ["zhao", "su"], show: [{ id: "shen", face: "normal" }], speaker: "shen", text: "先冷靜！如果原本有二十四人，上一輪真的少了一個，現在應該有二十三個……可我數了兩遍，這裡只有二十二人。" },
    { show: [{ id: "bai", face: "sad", effect: "ghost-flicker" }], speaker: "YN", text: "怎麼可能只有二十二個！你看角落那張有刮痕的空桌，第二十三個人不就坐在那裡嗎？那是白青夏啊！" },
    { show: [{ id: "shen", face: "confused" }], speaker: "shen", text: "……那張桌子明明是空的。Y/N，你說的『白青夏』，到底是誰？" },
    { vfx: "vfx-glitch", sfx: "tv_off", wait: 800, loop: { act: 3 } }
  ],
  3: [
    { bg: "classroom_dark", bgDim: true, bgm: "bgm_mystery", cg: null, hide: "all", text: "（遊戲再次重啟。但這一次，教室裡的學生只剩下六個人：白青夏、趙威翰、蘇語彤、郭建浩、沈明哲，以及 Y/N。）" },
    { speaker: "YN", text: "（我試圖找出我們這幾個人之間的共同點，卻怎麼都理不出頭緒……）" },
    { sfx: "broadcast_noise", bgm: "bgm_crisis", speaker: "system", name: "校園廣播", text: "你們之中，有人殺了人。" },
    { show: [{ id: "su", face: "pale" }], vfx: "vfx-shake", speaker: "su", text: "我沒有殺人！我沒有殺人！！" },
    { speaker: "system", name: "校園廣播", text: "蘇語彤，說謊。懲罰機制啟動——死亡。" },
    { cg: { src: "cg_su_dragged", caption: ["說謊者，失去參與遊戲的權利。"] }, sfx: "scream", hide: "su", text: "（兩名黑衣人瞬間從陰影中竄出將蘇語彤強行拖走，她再也沒有參與遊戲的權利了。）" },
    { cg: null, speaker: "system", name: "校園廣播", text: "警告！說謊者，將受到處罰。" },
    { speaker: "YN", text: "所以……蘇語彤當年真的殺人了？" },
    { show: [{ id: "guo", face: "serious" }, { id: "zhao", face: "angry" }], speaker: "guo", text: "不，她只能算是間接殺人。真正的兇手應該是……" },
    { text: "（一直沉默的郭建浩罕見地開了口，目光直直看向趙威翰。後者頓時惱羞成怒。）" },
    { speaker: "zhao", text: "郭建浩你少血口噴人！我沒有——" },
    { sfx: "axe_slash", vfx: ["vfx-shake", "vfx-blood"], cg: { src: "cg_axe_execution.mp4", tone: "red", caption: ["懲罰執行"] }, hide: "zhao", text: "（趙威翰話還沒說完，一把巨斧猛然從天而降，精準劈斷了他的脖子！周圍尖叫聲四起。）" },
    { speaker: "YN", text: "（只要說謊就會被立刻抹殺……看來全場的人包括我自己，當年都有可能參與過那場事件。）" },
    { speaker: "system", text: "存活人數不足以推進進度，系統即將重啟下一輪。" },
    { vfx: "vfx-glitch", sfx: "tv_off", wait: 800, loop: { act: 4 } }
  ],
  4: [
    { bg: "classroom_dark", bgDim: false, bgm: "bgm_mystery", cg: null, hide: "all", text: "（六個人再次回到教室。不同的是，這一次，所有人臉上都帶著上一輪被殺害的驚恐記憶。）" },
    { speaker: "YN", text: "各位，既然死過一次都記起來了，讓我來整理一下大家的證詞吧。切記——絕對不能說謊。" },
    { show: [{ id: "shen", face: "guilty" }], speaker: "shen", text: "……當年我看見死者長期被霸凌，但我為了明哲保身，沒有說出口，也沒有幫助她。" },
    { text: "（廣播沒有任何反應，看來沈明哲沒有說謊。）" },
    { show: [{ id: "su", face: "pale" }], speaker: "su", text: "我、我想當初是因為我忌妒她，故意在班上散播惡意謠言，才間接逼死了白青夏……" },
    { hide: ["shen", "su"], show: [{ id: "bai", face: "sad", effect: "ghost-flicker" }], speaker: "YN", text: "（白青夏？！這個從第一輪就安靜坐在角落、只有我看得見的女孩，竟然就是二十年前墜樓身亡的同學！）" },
    { hide: "bai", show: [{ id: "guo", face: "serious" }, { id: "zhao", face: "angry" }], speaker: "guo", text: "我是當年的目擊證人。趙威翰威脅我，如果敢說出真相，他政客父親就會動用關係毀掉我的繁星計畫，所以我做了偽證。" },
    { speaker: "zhao", text: "郭建浩你少在那邊演好人！當時是你自己怕事才簽筆錄的，再說班導師本來就看我爸不爽，處處針對我耶！" },
    { show: [{ id: "zhao", face: "normal" }], speaker: "zhao", text: "我只是開她幾個玩笑而已，誰知道她自己心理素質那麼差跑去跳樓？這也能算在我頭上喔？" },
    { prompt: "系統顯示：趙威翰正試圖推卸責任，你要如何追問？", choices: [{ text: "追問他動用父親權勢向師長施壓的細節", goto: "act4_press_direct" }, { text: "順著他的話，質疑班導師當年是否偏心", set: { hesitated: true }, goto: "act4_misled" }] },
    { label: "act4_misled", hide: "guo", show: [{ id: "zhao", face: "normal" }], speaker: "YN", text: "說的也是，班導師當年確實對你特別嚴格……那你跟白青夏之間，真的只是普通的口角嗎？" },
    { speaker: "zhao", text: "對嘛！我就說我也是受害者啊，大家高中不都這樣吵來吵去，哪知道她會那麼極端——" },
    { sfx: "broadcast_noise", vfx: ["vfx-glitch", "vfx-shake"], bgm: "bgm_crisis", speaker: "system", name: "校園廣播", text: "警告！偵測到刻意偏離真相與包庇說詞。再逃避核心問題，全體將啟動處罰機制。" },
    { show: [{ id: "guo", face: "serious" }, { id: "zhao", face: "afraid" }], speaker: "guo", text: "Y/N，別被他牽著鼻子走了！剛才那把斧頭你忘了嗎？直接問他，他爸當年到底找了誰施壓！", goto: "act4_press_direct" },
    { label: "act4_press_direct", show: [{ id: "zhao", face: "angry" }, { id: "guo", face: "serious" }], speaker: "YN", text: "別轉移焦點！如果只是普通玩笑，你為什麼要動用你爸的政商關係，向其他老師施壓、讓全班孤立她？" },
    { sfx: "broadcast_noise", vfx: "vfx-shake", hide: "guo", show: [{ id: "zhao", face: "afraid" }], speaker: "zhao", text: "你、你怎麼會知道這件事……！不對，廣播開了，我沒有想說謊，別砍下來、別砍下來！" },
    { speaker: "zhao", text: "好啦我說！我確實討厭班導師針對我，所以我故意整白青夏，還叫我爸施壓學校把事情壓下去……" },
    { show: [{ id: "su", face: "shocked" }], speaker: "su", text: "（倒抽一口冷氣）我雖然嫉妒她才跟著造謠，但沒想到你連老師都買通，真的把她逼到走投無路……", act: 5 }
  ],
  5: [
    { bg: "classroom_dark", bgm: "bgm_crisis", hide: "all", show: [{ id: "zhao", face: "afraid" }, { id: "guo", face: "serious" }], speaker: "YN", text: "真相已經很清楚了。要打破這個輪迴，只有我們所有人答應離開後一起去自首，沒有別條路。" },
    { hide: "guo", show: [{ id: "zhao", face: "angry" }], speaker: "zhao", text: "自首？開什麼玩笑！我爸現在還在政壇，我一進去整個人生就毀了！要坐牢你們自己去，我要走了！" },
    { sfx: "door_slam", vfx: "vfx-shake", hide: "all", text: "（趙威翰猛地衝向教室後門，死命轉動門把卻紋絲不動。走廊玻璃窗的反光裡，時鐘指針正停在十點零一分。）" },
    { vfx: "vfx-glitch", show: [{ id: "teacher", face: "sad", effect: "ghost-flicker" }], text: "（緊接著，門外貼上一張蒼白扭曲的臉——是班導師。她隔著玻璃直勾勾盯著趙威翰，嘴角裂開駭人的弧度。）" },
    { sfx: "scream", vfx: "vfx-shake", hide: "teacher", show: [{ id: "zhao", face: "afraid" }], speaker: "zhao", text: "啊——！！門打不開！她就在外面看我！不要過來、我不是故意的，放我出去！！" },
    { show: [{ id: "guo", face: "serious" }, { id: "zhao", face: "afraid" }], speaker: "guo", text: "趙威翰，你給我站起來！二十年前你拿繁星計畫威脅我做偽證，我忍了你二十年，今天別想再逃！" },
    { speaker: "guo", text: "要坐牢我陪你一起去坐！你再裝死拖大家下水，我們所有人就一起爛死在這間教室裡！" },
    { speaker: "zhao", text: "（渾身發抖，滑坐在地）……好、我去自首！我什麼都認！只要能離開這裡，我明天就去警局……" },
    { label: "act5_confess", hide: "all", show: [{ id: "shen", face: "guilty" }, { id: "su", face: "pale" }], speaker: "shen", text: "我也去。沉默了二十年，也該有個交代了……Y/N，現在只剩你還沒開口了。" },
    { prompt: "教室裡安靜得只剩粉筆灰落下的錯覺，所有目光都集中到你身上。", choices: [{ text: "我當年什麼都沒做，我只是剛好跟她同班。", set: { hesitated: true }, goto: "act5_lie" }, { text: "其實我當年幫過她……但我最後還是移開了視線。", goto: "act5_route_check" }] },
    { label: "act5_lie", hide: "all", speaker: "YN", text: "我跟他們不一樣！我沒造謠、沒做偽證，也沒動手霸凌她，我當年根本什麼都沒做！" },
    { sfx: "broadcast_noise", vfx: ["vfx-glitch", "vfx-shake"], speaker: "system", name: "校園廣播", text: "Y/N，說謊。在最需要援手的那一刻選擇轉身，你比誰都清楚自己的名字。" },
    { sfx: "tv_off", vfx: "vfx-glitch", text: "（廣播雜訊瞬間吞沒整間教室，黑暗從四面八方湧來。你還沒來得及辯解，意識便再度墜入輪迴……）" },
    { vfx: "vfx-glitch", sfx: "tv_off", wait: 800, loop: { act: 5 } },
    { label: "act5_route_check", if: { flags: { hesitated: true } }, goto: "act5_style_a" },
    { goto: "act5_style_b" },
    { label: "act5_style_a", bgm: null, hide: "all", show: [{ id: "bai", face: "sad", effect: "ghost-flicker" }], speaker: "YN", text: "……我說不出『我沒做錯』這句話。高三那年，她筆記本被丟進水溝，是我偷偷撿起來放回她桌上的。" },
    { speaker: "YN", text: "可後來趙威翰盯上她、全班都裝不認識她時，我怕下一個輪到自己，就再也沒敢跟她對到眼。" },
    { speaker: "YN", text: "我連在走廊鏡子裡看到她的倒影，都假裝低頭綁鞋帶。白青夏……這句對不起遲了二十年，對不起。" },
    { bgm: "bgm_redemption", show: [{ id: "bai", face: "smile", effect: "holy-glow" }], text: "（話音落地，角落那道微弱的影子不再閃爍。一層柔和的白光漫開，教室裡每個人終於都看見了白青夏。）" },
    { speaker: "bai", text: "……大家終於看見我了。原來只要不再裝作沒事，名字就會重新被記起來呢。" },
    { show: [{ id: "bai", face: "darksad", effect: "holy-glow" }], speaker: "bai", text: "這場同學會是我媽媽召集的。前年她撐不下去走了，執念太深，才把你們困在十點零一分裡不斷重來。" },
    { show: [{ id: "bai", face: "catsmile", effect: "holy-glow" }], speaker: "bai", text: "Y/N，你當年放回我桌上的筆記本，我有收到喔。雖然你後來移開了視線，但謝謝你今天沒有再沉默。" },
    { text: "（門外的黑影依然停在走廊，卻像是被什麼擋住，再也推不開那扇門。教室的牆面開始像粉筆灰般剝落。）" },
    { speaker: "bai", text: "媽媽，可以了，已經夠了，他們已經答應去認錯了。我們不要再留在這間教室裡了，回家吧。" },
    { cg: { src: "cg_mother_daughter_light_b.mp4"}, text: "（白青夏走向門口，輕輕抱住門外不再猙獰的身影。她回頭看了你一眼，像停留在相簿中央那樣笑著。）" },
    { text: "（刺眼卻不冰冷的白光淹沒了多出來的那個座位。二十年的蟬鳴，終於在這一刻安靜了下來。）" },
    { vfx: "vfx-fade-white", wait: 4500, act: 6 },
    { label: "act5_style_b", bgm: null, hide: "all", show: [{ id: "bai", face: "sad", effect: "ghost-flicker" }], speaker: "YN", text: "（深吸一口氣，聲音發顫）我不能說謊……我不是無辜的！高三那年，我其實幫過白青夏一次！" },
    { speaker: "YN", text: "她被鎖在掃具間時，是我偷偷把門打開的。可當趙威翰帶人走過來，我卻怕得要死，轉身就跑了！" },
    { speaker: "YN", text: "從那天起，連在鏡子倒影裡撞見她求救的眼神，我都硬是移開視線！白青夏，這句遲來的對不起，我欠妳二十年！" },
    { bgm: "bgm_redemption", vfx: "vfx-shake", show: [{ id: "bai", face: "smile", effect: "holy-glow" }], text: "（話剛喊出口，緊繃到快窒息的空氣驟然一鬆！白光自角落綻放，白青夏不再是模糊殘影，清晰出現在眾人眼前。）" },
    { speaker: "bai", text: "我等這一句，真的等了好久好久……大家終於肯直視我，而不是把我當成多出來的那個座位了。" },
    { show: [{ id: "bai", face: "darksad", effect: "holy-glow" }], speaker: "bai", text: "這場輪迴是我媽媽設的。她前年熬不過喪女的痛，走了以後化作執念，非要逼你們說出真相才肯罷休。" },
    { show: [{ id: "bai", face: "smile", effect: "holy-glow" }], speaker: "bai", text: "Y/N，你幫我打開掃具間那天，我一直記得。謝謝你最後還是鼓起勇氣，替那個夏天說了對不起。" },
    { sfx: "break", text: "（走廊上的黑影劇烈晃動了一下，卻在終局條件達成後徹底卸下戾氣。整間密室如粉筆灰般寸寸崩解！）" },
    { speaker: "bai", text: "媽，別哭了，已經沒事了！別再困在十點零一分的黑夜裡了，我帶妳回家，好不好？" },
    { cg: { src: "cg_mother_daughter_light_a.mp4"}, text: "（白青夏張開雙手撲向門外的班導師，母女倆在碎裂的光影中緊緊相擁。臨別前，她朝眾人露出相簿中央般的燦爛笑容。）" },
    { text: "（漫天白光溫柔吞沒了整間三年甲班。這場困住所有人二十年的盛夏噩夢，終於迎來清晨。）" },
    { vfx: "vfx-fade-white", wait: 4500, act: 6 }
  ],
  6: [
    { vfxOff: "vfx-fade-white", cg: null, hide: "all" },
    { prompt: "系統顯示：請選擇是否揭開真相？", choices: [{ text: "是（迎向明日）", set: { truthExposed: true }, goto: "act6_route_check" }, { text: "否（埋葬秘密）", set: { truthExposed: false }, goto: "reset_all" }] },
    { label: "reset_all", speaker: "system", text: "你選擇再次將秘密埋葬。輪迴重啟。" },
    { vfx: "vfx-glitch", sfx: "tv_off", wait: 800, loop: { act: 1 } },
    { label: "act6_route_check", if: { flags: { hesitated: true } }, goto: "ending_a" },
    { goto: "ending_b" },
    { label: "ending_a", bg: "room_morning", bgFade: true, bgm: "bgm_redemption", text: "（清晨的陽光透過窗簾縫隙照進房裡，手機亮起伴侶的訊息：『結婚紀念日快樂。』可你指尖仍殘留著粉筆灰的冰冷。）" },
    { text: "（電視正播報著晨間新聞：『二十年前光明高中墜樓案重啟調查，多名當事人已於今晨陸續前往警局說明……』）" },
    { prompt: "手機相簿跳出了一則新通知。", choices: [{ text: "打開手機相簿", goto: "photo_ending_a" }] },
    { label: "photo_ending_a", endingMv: "a" },
    { text: "（點開手機相簿，裡頭靜靜躺著一張二十週年同學會合照。白青夏站在人群中央微微抿嘴笑著，像是在提醒你別再忘記。）" },
    { speaker: "YN", text: "（我輕輕鎖上螢幕。有些錯就算道歉了也不會消失，但至少這一次，我不會再移開視線了。）" },
    { prompt: "《聲厲奇噤－同學會怪談》 END A：無聲的見證\n（若全程直面真相不曾動搖，或許能看見不一樣的結局。）", choices: [{ text: "重新開始新的輪迴", goto: "restart_clean" }] },
    { label: "ending_b", bg: "room_morning", bgFade: true, bgm: "bgm_redemption", text: "（溫熱的晨光灑滿整張床，你大口喘著氣醒來，眼角還帶著未乾的淚痕。手機亮起伴侶的訊息：『結婚紀念日快樂。』）" },
    { text: "（電視正播報著晨間新聞：『二十年前光明高中霸凌與偽證案迎來突破，當年涉案人士已於今晨集體向警方自首！』）" },
    { prompt: "手機相簿跳出了一則新通知。", choices: [{ text: "打開手機相簿", goto: "photo_ending_b" }] },
    { label: "photo_ending_b", endingMv: "b" },
    { text: "（打開手機相簿，那張原本不該存在的大合照正靜靜亮著。相簿中央的白青夏笑得比誰都燦爛，彷彿終於走出那個夏天。）" },
    { speaker: "YN", text: "（窗外響起清脆的鳥鳴，二十年的蟬鳴徹底消散了。謝謝妳願意等我們這麼久……再見了，白青夏。）" },
    { prompt: "《聲厲奇噤－同學會怪談》 END B：盛夏的告白（TRUE END）", choices: [{ text: "重新開始新的輪迴", goto: "restart_clean" }] },
    { label: "restart_clean", returnToTitle: true }
  ]
};

const dom = {};

const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
const toList = value => (value === undefined || value === null || value === false ? [] : Array.isArray(value) ? value : [value]);
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const isRecord = value => Boolean(value) && typeof value === "object" && !Array.isArray(value);
const cssUrl = url => `url("${url.replace(/["\\]/g, "\\$&")}")`;
const cleanName = value => Array.from(String(value).replace(/\s+/g, " ").trim()).slice(0, CONFIG.maxNameLength).join("");
const playerName = () => (gameState.playerName === CONFIG.namePlaceholder ? CONFIG.defaultPlayerName : gameState.playerName);
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function assetUrl(kind, name) {
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(name) || name.includes("/")) return name;
  return CONFIG.paths[kind] + (/\.[a-z0-9]+$/i.test(name) ? name : name + CONFIG.extensions[kind]);
}

function createEmptyStage() {
  return { bg: null, bgDim: false, cg: null, characters: [], bgm: null, vfx: [] };
}

function createDefaultState() {
  return {
    playerName: CONFIG.namePlaceholder,
    loopCount: 1,
    currentAct: 1,
    lineIndex: 0,
    flags: { revealedDeath: false, blackboardWritten: false, hesitated: false, truthExposed: false },
    stage: createEmptyStage()
  };
}

const gameState = createDefaultState();

function applyState(next) {
  Object.keys(gameState).forEach(key => delete gameState[key]);
  Object.assign(gameState, next);
}

function cacheDom() {
  const ids = {
    game: "game",
    bg: "layer-bg",
    characters: "layer-characters",
    cg: "layer-cg",
    cgCaption: "cg-caption",
    vfx: "layer-vfx",
    preloader: "layer-preloader",
    ending: "layer-ending",
    endingCredits: "ending-credits",
    endingRoll: "ending-roll",
    endingList: "ending-list",
    endingMv: "ending-mv",
    endingLyrics: "ending-lyrics",
    skipButton: "btn-skip-ending",
    toolbar: "toolbar",
    loopCount: "loop-count",
    exportButton: "btn-export",
    importButton: "btn-import",
    fileInput: "file-import",
    audioIndicator: "audio-indicator",
    audioLabel: "audio-label",
    dialogueBox: "dialogue-box",
    speakerName: "speaker-name",
    dialogueShown: "dialogue-shown",
    dialoguePending: "dialogue-pending",
    modal: "system-modal",
    modalPanel: "system-modal-panel",
    modalTitle: "system-modal-title",
    modalMessage: "system-modal-message",
    modalDetail: "system-modal-detail",
    modalInput: "system-modal-input",
    modalOptions: "system-modal-options",
    progress: "progress",
    progressBar: "progress-bar",
    progressText: "progress-text",
    progressStatus: "progress-status",
    startButton: "btn-start-game",
    resetButton: "btn-reset-save",
    audioBgm: "audio-bgm",
    audioSfx: "audio-sfx",
    audioVoice: "audio-voice"
  };
  Object.entries(ids).forEach(([key, id]) => {
    dom[key] = document.getElementById(id);
  });
  dom.cgFrames = Array.from(dom.cg.querySelectorAll(".cg-frame"));
}

const Manifest = {
  cache: null,

  names() {
    if (this.cache) return this.cache;
    const names = { bg: new Set(), cg: new Set(), character: new Set(), bgm: new Set(), sfx: new Set(), voice: new Set() };
    Object.values(SCRIPT).forEach(lines => lines.forEach(line => {
      if (typeof line.bg === "string") names.bg.add(line.bg);
      if (line.cg) {
        const cg = typeof line.cg === "string" ? { src: line.cg } : line.cg;
        if (cg.src) names.cg.add(cg.src);
        if (cg.swap) names.cg.add(cg.swap);
      }
      toList(line.show).forEach(entry => {
        const spec = typeof entry === "string" ? { id: entry } : entry;
        names.character.add(`${spec.id}_${spec.face || "normal"}`);
      });
      ["bgm", "sfx", "voice"].forEach(kind => {
        if (typeof line[kind] === "string") names[kind].add(line[kind]);
      });
    }));
    const endings = Object.values(CONFIG.endings || {});
    if (CONFIG.ending) endings.push(CONFIG.ending);
    endings.forEach(item => {
      if (item.track) names.bgm.add(item.track);
      if (item.photo && item.photo.src) names.cg.add(item.photo.src);
      (item.spotlights || []).forEach(entry => names.character.add(`${entry.id}_${entry.face}`));
    });
    this.cache = names;
    return names;
  },

  urls() {
    const names = this.names();
    const isVideo = url => /\.(mp4|webm)$/i.test(url);
    const collect = kinds => kinds.flatMap(kind => Array.from(names[kind], name => assetUrl(kind, name)));
    return { images: collect(["bg", "cg", "character"]).filter(url => !isVideo(url)), audio: collect(["bgm", "sfx", "voice"]) };
  },

  signature() {
    return Object.keys(SCRIPT).map(act => `${act}:${SCRIPT[act].length}`).join(",");
  }
};

function normalizeStage(raw) {
  const stage = createEmptyStage();
  if (!isRecord(raw)) return stage;
  const known = Manifest.names();
  if (typeof raw.bg === "string" && known.bg.has(raw.bg)) stage.bg = raw.bg;
  stage.bgDim = raw.bgDim === true;
  if (isRecord(raw.cg) && known.cg.has(raw.cg.src)) {
    stage.cg = {
      src: raw.cg.src,
      swap: known.cg.has(raw.cg.swap) ? raw.cg.swap : null,
      fit: raw.cg.fit === "contain" ? "contain" : "cover",
      tone: raw.cg.tone === "red" ? "red" : null,
      at: raw.cg.at === "bottom" || raw.cg.at === "center" ? raw.cg.at : null,
      caption: toList(raw.cg.caption).filter(text => typeof text === "string").slice(0, 12).map(text => text.slice(0, 200))
    };
  }
  toList(raw.characters).slice(0, CONFIG.maxCharacters).forEach(item => {
    if (!isRecord(item) || typeof item.id !== "string" || !own(CHARACTERS, item.id)) return;
    if (stage.characters.some(entry => entry.id === item.id)) return;
    stage.characters.push({
      id: item.id,
      face: typeof item.face === "string" && /^[\w-]{1,32}$/.test(item.face) ? item.face : "normal",
      effect: CONFIG.characterEffects.includes(item.effect) ? item.effect : null
    });
  });
  if (typeof raw.bgm === "string" && known.bgm.has(raw.bgm)) stage.bgm = raw.bgm;
  stage.vfx = toList(raw.vfx).filter(name => typeof name === "string" && own(CONFIG.vfx, name) && CONFIG.vfx[name] === 0);
  return stage;
}

function normalizeState(raw, strict) {
  if (!isRecord(raw)) throw new Error("整份紀錄");
  if (strict && raw.script !== Manifest.signature()) throw new Error("劇本版本不符");
  const state = createDefaultState();
  let intact = true;
  const read = (key, valid) => {
    if (valid(raw[key])) {
      state[key] = raw[key];
      return;
    }
    if (strict) throw new Error(key);
    intact = false;
  };
  read("playerName", value => typeof value === "string" && cleanName(value).length > 0);
  state.playerName = cleanName(state.playerName);
  read("loopCount", value => Number.isInteger(value) && value >= 1);
  read("currentAct", value => Number.isInteger(value) && Array.isArray(SCRIPT[value]));
  read("lineIndex", value => Number.isInteger(value) && value >= 0 && value < (SCRIPT[state.currentAct] || []).length);
  if (isRecord(raw.flags)) {
    Object.keys(state.flags).forEach(key => {
      if (typeof raw.flags[key] === "boolean") state.flags[key] = raw.flags[key];
      else if (strict) throw new Error(`flags.${key}`);
    });
    Object.keys(raw.flags).forEach(key => {
      if (!own(state.flags, key) && typeof raw.flags[key] === "boolean" && /^[A-Za-z]\w{0,39}$/.test(key)) state.flags[key] = raw.flags[key];
    });
  } else if (strict) {
    throw new Error("flags");
  }
  if (!intact) {
    state.lineIndex = 0;
    return state;
  }
  state.stage = normalizeStage(raw.stage);
  return state;
}

const AssetPreloader = {
  status: new Map(),
  shown: 0,
  target: 0,
  settled: false,

  track(url, start) {
    return new Promise(resolve => {
      let finished = false;
      const done = status => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        this.status.set(url, status);
        resolve({ url, status });
      };
      const timer = setTimeout(() => done("deferred"), CONFIG.assetTimeout);
      try {
        start(done);
      } catch (error) {
        done("failed");
      }
    });
  },

  loadImage(url) {
    return this.track(url, done => {
      const image = new Image();
      image.onload = () => done("loaded");
      image.onerror = () => done("failed");
      image.src = url;
    });
  },

  loadAudio(url) {
    return this.track(url, done => {
      const audio = new Audio();
      audio.preload = "auto";
      audio.addEventListener("canplaythrough", () => done("loaded"), { once: true });
      audio.addEventListener("error", () => done("failed"), { once: true });
      audio.addEventListener("suspend", () => setTimeout(() => done(audio.readyState >= 2 ? "loaded" : "deferred"), 600), { once: true });
      audio.src = url;
      audio.load();
    });
  },

  load(images = [], audio = []) {
    const jobs = [...new Set(images)].map(url => this.loadImage(url)).concat([...new Set(audio)].map(url => this.loadAudio(url)));
    const total = jobs.length;
    let done = 0;
    this.shown = 0;
    this.target = total ? 0 : 100;
    this.settled = false;
    this.describe(done, total);
    const animation = this.animate();
    return Promise.all(jobs.map(job => job.then(result => {
      done += 1;
      this.target = (done / total) * 100;
      this.describe(done, total);
      return result;
    }))).then(results => {
      this.settled = true;
      this.target = 100;
      return animation.then(() => this.complete(results));
    });
  },

  animate() {
    return new Promise(resolve => {
      const frame = () => {
        const gap = this.target - this.shown;
        this.shown = gap < 0.5 ? this.target : this.shown + Math.max(0.5, gap * 0.12);
        this.render();
        if (this.settled && this.shown >= 100) resolve();
        else requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });
  },

  render() {
    const value = Math.min(100, this.shown);
    dom.progressBar.style.width = `${value.toFixed(1)}%`;
    dom.progressText.textContent = `${Math.floor(value)}%`;
    dom.progress.setAttribute("aria-valuenow", String(Math.floor(value)));
  },

  describe(done, total) {
    dom.progressStatus.textContent = total ? `正在清點素材　${done} / ${total}` : "沒有需要載入的素材";
  },

  complete(results) {
    const missing = results.filter(item => item.status === "failed").map(item => item.url);
    if (missing.length) console.warn("[AssetPreloader] 尚未就緒的素材：", missing);
    dom.progressStatus.textContent = "全部就緒";
    dom.startButton.hidden = false;
    return { total: results.length, missing };
  }
};

const Synth = {
  buffers: new WeakMap(),

  noise(context) {
    let buffer = this.buffers.get(context);
    if (!buffer) {
      buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
      const data = buffer.getChannelData(0);
      for (let index = 0; index < data.length; index += 1) data[index] = Math.random() * 2 - 1;
      this.buffers.set(context, buffer);
    }
    return buffer;
  },

  envelope(context, out, { start, duration, peak, attack = 0.005, release = 0 }) {
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + attack);
    if (release) gain.gain.setValueAtTime(peak, start + duration - release);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    gain.connect(out);
    return gain;
  },

  tone(context, out, options) {
    const { type = "sine", from, to = from, start, duration, glide = duration } = options;
    const oscillator = context.createOscillator();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(from, start);
    oscillator.frequency.exponentialRampToValueAtTime(to, start + glide);
    oscillator.connect(this.envelope(context, out, options));
    oscillator.start(start);
    oscillator.stop(start + duration + 0.05);
  },

  hiss(context, out, options) {
    const { type = "bandpass", from, to = from, q = 1, start, duration } = options;
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    source.buffer = this.noise(context);
    source.loop = true;
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, start);
    filter.frequency.exponentialRampToValueAtTime(to, start + duration);
    source.connect(filter);
    filter.connect(this.envelope(context, out, options));
    source.start(start, Math.random());
    source.stop(start + duration + 0.05);
  },

  drive(context, out, amount, level) {
    const shaper = context.createWaveShaper();
    const trim = context.createGain();
    const curve = new Float32Array(1024);
    curve.forEach((value, index) => {
      const x = index / 511.5 - 1;
      curve[index] = ((1 + amount) * x) / (1 + amount * Math.abs(x));
    });
    shaper.curve = curve;
    shaper.oversample = "2x";
    trim.gain.value = level;
    shaper.connect(trim);
    trim.connect(out);
    return shaper;
  },

  play(context, out, name, start) {
    if (!own(this.recipes, name)) return false;
    this.recipes[name](context, out, start);
    return true;
  },

  recipes: {
    door_slam(context, out, at) {
      Synth.hiss(context, out, { from: 480, to: 1700, q: 2.4, start: at, duration: 0.12, peak: 0.3, attack: 0.03 });
      Synth.tone(context, out, { from: 124, to: 34, start: at + 0.1, duration: 0.55, peak: 0.95, attack: 0.003 });
      Synth.hiss(context, out, { type: "lowpass", from: 1500, to: 150, q: 0.8, start: at + 0.1, duration: 0.34, peak: 0.85, attack: 0.002 });
      Synth.hiss(context, out, { from: 2700, to: 1900, q: 8, start: at + 0.102, duration: 0.16, peak: 0.32, attack: 0.002 });
      Synth.hiss(context, out, { type: "lowpass", from: 760, to: 130, q: 0.8, start: at + 0.19, duration: 0.22, peak: 0.36, attack: 0.002 });
    },

    chalk(context, out, at) {
      [[0, 0.13], [0.17, 0.1], [0.31, 0.17], [0.54, 0.22]].forEach(([offset, duration]) => {
        const start = at + offset;
        Synth.hiss(context, out, { from: 3300 + Math.random() * 700, to: 2400 + Math.random() * 500, q: 1.4, start, duration, peak: 0.34, attack: 0.012 });
        Synth.hiss(context, out, { type: "highpass", from: 5200, q: 0.7, start, duration: duration * 0.8, peak: 0.13, attack: 0.02 });
        Synth.hiss(context, out, { from: 1300, q: 3, start, duration: 0.02, peak: 0.26, attack: 0.001 });
      });
    },

    broadcast_noise(context, out, at) {
      Synth.hiss(context, out, { from: 1200, q: 2, start: at, duration: 0.04, peak: 0.5, attack: 0.001 });
      Synth.tone(context, out, { from: 2640, to: 2715, start: at + 0.03, duration: 0.95, peak: 0.115, attack: 0.28, release: 0.05 });
      Synth.tone(context, out, { from: 3180, to: 3100, start: at + 0.03, duration: 0.95, peak: 0.1, attack: 0.34, release: 0.05 });
      Synth.tone(context, out, { from: 5285, to: 5420, start: at + 0.2, duration: 0.78, peak: 0.03, attack: 0.3, release: 0.05 });
      Synth.hiss(context, out, { from: 1900, to: 1400, q: 0.6, start: at + 0.94, duration: 0.8, peak: 0.3, attack: 0.02, release: 0.25 });
      Synth.hiss(context, out, { type: "highpass", from: 4200, q: 0.5, start: at + 0.94, duration: 0.6, peak: 0.1, attack: 0.02 });
    },

    scream(context, out, at) {
      const torn = Synth.drive(context, out, 16, 0.42);
      Synth.tone(context, torn, { type: "sawtooth", from: 1760, to: 205, start: at, duration: 0.92, peak: 0.34, attack: 0.012, glide: 0.72 });
      Synth.tone(context, torn, { type: "sawtooth", from: 2640, to: 320, start: at + 0.01, duration: 0.72, peak: 0.2, attack: 0.02, glide: 0.6 });
      Synth.hiss(context, out, { from: 3200, to: 900, q: 1.2, start: at, duration: 0.55, peak: 0.22, attack: 0.01 });
      Synth.tone(context, out, { from: 96, to: 30, start: at + 0.07, duration: 0.85, peak: 0.95, attack: 0.004 });
      Synth.hiss(context, out, { type: "lowpass", from: 420, to: 70, q: 0.9, start: at + 0.07, duration: 0.4, peak: 0.55, attack: 0.003 });
    },

    axe_slash(context, out, at) {
      const torn = Synth.drive(context, out, 24, 0.4);
      Synth.hiss(context, out, { from: 7000, to: 520, q: 2.2, start: at, duration: 0.2, peak: 0.5, attack: 0.06 });
      Synth.tone(context, torn, { type: "sawtooth", from: 1320, to: 84, start: at + 0.15, duration: 0.32, peak: 0.4, attack: 0.004, glide: 0.2 });
      Synth.tone(context, out, { from: 86, to: 27, start: at + 0.16, duration: 1, peak: 0.95, attack: 0.003 });
      Synth.hiss(context, out, { type: "lowpass", from: 900, to: 60, q: 1, start: at + 0.16, duration: 0.45, peak: 0.75, attack: 0.002 });
      Synth.hiss(context, out, { from: 4200, to: 2400, q: 5, start: at + 0.16, duration: 0.1, peak: 0.3, attack: 0.001 });
    },

    tv_off(context, out, at) {
      Synth.hiss(context, out, { type: "highpass", from: 3000, q: 0.6, start: at, duration: 0.07, peak: 0.32, attack: 0.002 });
      Synth.tone(context, out, { type: "triangle", from: 9000, to: 55, start: at, duration: 0.42, peak: 0.3, attack: 0.004, glide: 0.34 });
      Synth.tone(context, out, { from: 150, to: 40, start: at + 0.3, duration: 0.24, peak: 0.5, attack: 0.004 });
    }
  }
};

const AudioManager = {
  context: null,
  buses: null,
  channels: {},
  decks: [],
  active: -1,
  scriptable: true,
  unlocked: false,
  muted: false,
  silentUrl: "",
  labels: { locked: "未開啟", idle: "靜候", playing: "播放中", muted: "靜音" },

  init() {
    const probe = new Audio();
    const handheldApple = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    probe.volume = 0.5;
    this.scriptable = probe.volume === 0.5 && !handheldApple;
    this.channels = { sfx: dom.audioSfx, voice: dom.audioVoice };
    this.decks = [dom.audioBgm, new Audio()].map(element => ({ element, gain: null, url: null, position: 0, target: 0, timer: 0, resume: false }));
    this.decks.forEach(deck => {
      deck.element.preload = "auto";
      deck.element.addEventListener("ended", () => this.halt(deck));
    });
    this.elements().forEach(element => {
      ["playing", "pause", "ended", "emptied", "error"].forEach(type => element.addEventListener(type, () => this.refresh()));
    });
    document.addEventListener("visibilitychange", () => this.handleVisibility());
    this.refresh();
  },

  elements() {
    return this.decks.map(deck => deck.element).concat(Object.values(this.channels));
  },

  deckOf(url) {
    return this.decks.find(deck => deck.url === url) || null;
  },

  createSilentUrl() {
    const samples = 800;
    const buffer = new ArrayBuffer(44 + samples);
    const view = new DataView(buffer);
    const write = (offset, text) => Array.from(text).forEach((letter, index) => view.setUint8(offset + index, letter.charCodeAt(0)));
    write(0, "RIFF");
    view.setUint32(4, 36 + samples, true);
    write(8, "WAVEfmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, 8000, true);
    view.setUint32(28, 8000, true);
    view.setUint16(32, 1, true);
    view.setUint16(34, 8, true);
    write(36, "data");
    view.setUint32(40, samples, true);
    new Uint8Array(buffer, 44).fill(128);
    return URL.createObjectURL(new Blob([buffer], { type: "audio/wav" }));
  },

  unlock() {
    if (this.unlocked) return;
    this.unlocked = true;
    const Context = window.AudioContext || window.webkitAudioContext;
    try {
      if (navigator.audioSession) navigator.audioSession.type = "playback";
    } catch (error) {
      console.warn("[AudioManager] 無法設定音訊工作階段：", error);
    }
    if (Context) {
      try {
        this.context = new Context();
        this.wire();
        this.wake();
        const source = this.context.createBufferSource();
        source.buffer = this.context.createBuffer(1, 1, 22050);
        source.connect(this.context.destination);
        source.start(0);
      } catch (error) {
        console.warn("[AudioManager] AudioContext 無法啟動：", error);
      }
    }
    this.silentUrl = this.createSilentUrl();
    this.elements().forEach(element => {
      const settle = () => {
        if (element.src !== this.silentUrl) return;
        element.pause();
        element.removeAttribute("src");
        element.load();
      };
      element.src = this.silentUrl;
      const result = element.play();
      if (result && result.then) result.then(settle, settle);
      else settle();
    });
    this.refresh();
  },

  wire() {
    const context = this.context;
    const limiter = context.createDynamicsCompressor();
    const routed = CONFIG.bgmRouting === "gain" || (CONFIG.bgmRouting === "auto" && !this.scriptable);
    limiter.threshold.value = -10;
    limiter.knee.value = 8;
    limiter.ratio.value = 14;
    limiter.attack.value = 0.002;
    limiter.release.value = 0.22;
    limiter.connect(context.destination);
    this.buses = { sfx: context.createGain(), bgm: context.createGain() };
    this.buses.sfx.connect(limiter);
    this.buses.bgm.connect(context.destination);
    if (routed) {
      this.decks.forEach(deck => {
        try {
          const gain = context.createGain();
          gain.gain.value = 0;
          context.createMediaElementSource(deck.element).connect(gain);
          gain.connect(this.buses.bgm);
          deck.gain = gain;
          deck.element.volume = 1;
        } catch (error) {
          console.warn("[AudioManager] BGM 無法接入 Web Audio，改為直接播放：", error);
        }
      });
    }
    this.applyMute();
  },

  wake() {
    if (!this.context || this.context.state === "running") return;
    const result = this.context.resume();
    if (result && result.catch) result.catch(() => this.refresh());
  },

  attempt(element) {
    const result = element.play();
    if (result && result.catch) result.catch(() => this.refresh());
  },

  play(channel, url) {
    const element = this.channels[channel];
    if (!element || !url) return;
    if (channel === "sfx" && AssetPreloader.status.get(url) === "failed") {
      this.synth(url);
      return;
    }
    element.loop = false;
    element.muted = this.muted;
    element.volume = CONFIG.volume[channel];
    element.src = url;
    const result = element.play();
    if (!result || !result.catch) return;
    result.catch(() => {
      if (channel === "sfx" && element.error) this.synth(url);
      this.refresh();
    });
  },

  synth(url) {
    if (!this.context || !this.buses) return false;
    const name = url.split(/[?#]/)[0].split("/").pop().replace(/\.[^.]+$/, "");
    this.wake();
    return Synth.play(this.context, this.buses.sfx, name, this.context.currentTime + 0.03);
  },

  level(deck, instant) {
    const value = Math.sin((deck.position * Math.PI) / 2) * CONFIG.volume.bgm;
    if (!deck.gain) {
      deck.element.volume = Math.min(1, Math.max(0, value));
      return;
    }
    const now = this.context.currentTime;
    if (instant) {
      deck.gain.gain.cancelScheduledValues(now);
      deck.gain.gain.setValueAtTime(value, now);
      return;
    }
    deck.gain.gain.setTargetAtTime(value, now, 0.015);
  },

  ramp(deck, target, duration, done) {
    const from = deck.position;
    const started = performance.now();
    const span = this.scriptable || deck.gain ? duration : 0;
    const step = () => {
      const progress = span > 0 ? Math.min(1, (performance.now() - started) / span) : 1;
      deck.position = from + (target - from) * progress;
      this.level(deck);
      if (progress < 1) return;
      clearInterval(deck.timer);
      if (done) deck.timer = setTimeout(done, deck.gain ? 70 : 0);
    };
    clearInterval(deck.timer);
    deck.target = target;
    deck.timer = setInterval(step, 30);
    step();
  },

  halt(deck) {
    clearInterval(deck.timer);
    deck.element.pause();
    deck.element.removeAttribute("src");
    deck.element.load();
    deck.url = null;
    deck.position = 0;
    deck.target = 0;
    deck.resume = false;
    this.level(deck, true);
    if (this.decks[this.active] === deck) this.active = -1;
    this.refresh();
  },

  cue(deck, url, once) {
    clearInterval(deck.timer);
    deck.element.pause();
    deck.url = url;
    deck.position = 0;
    deck.target = 0;
    this.level(deck, true);
    if (deck.gain) {
      if (new URL(url, location.href).origin === location.origin) deck.element.removeAttribute("crossorigin");
      else deck.element.crossOrigin = "anonymous";
    }
    deck.element.loop = !once;
    deck.element.muted = this.muted;
    deck.element.src = url;
    deck.resume = document.hidden;
    if (!document.hidden) this.attempt(deck.element);
  },

  pick(url) {
    const same = this.decks.findIndex(deck => deck.url === url);
    if (same >= 0) return same;
    const idle = this.decks.findIndex(deck => !deck.url);
    if (idle >= 0) return idle;
    if (this.active >= 0) return 1 - this.active;
    return this.decks[0].position <= this.decks[1].position ? 0 : 1;
  },

  playBgm(url, once) {
    if (!url) {
      this.stopBgm(CONFIG.bgmFade.stop);
      return;
    }
    const index = this.pick(url);
    const next = this.decks[index];
    this.decks.forEach(deck => {
      if (deck !== next && deck.url && deck.target !== 0) this.ramp(deck, 0, CONFIG.bgmFade.cross, () => this.halt(deck));
    });
    if (next.url !== url) this.cue(next, url, once);
    else if (next.element.paused && !document.hidden) this.attempt(next.element);
    if (next.target !== 1) this.ramp(next, 1, CONFIG.bgmFade.cross);
    this.active = index;
    this.refresh();
  },

  stopBgm(duration) {
    this.decks.forEach(deck => {
      if (deck.url) this.ramp(deck, 0, duration, () => this.halt(deck));
    });
    this.active = -1;
  },

  applyMute() {
    this.elements().forEach(element => {
      element.muted = this.muted;
    });
    if (!this.buses) return;
    this.buses.sfx.gain.value = this.muted ? 0 : CONFIG.volume.sfx;
    this.buses.bgm.gain.value = this.muted ? 0 : 1;
  },

  toggleMute() {
    if (!this.unlocked) return;
    this.muted = !this.muted;
    this.applyMute();
    this.refresh();
  },

  handleVisibility() {
    const hidden = document.hidden;
    this.decks.forEach(deck => {
      if (hidden) {
        deck.resume = deck.resume || (Boolean(deck.url) && !deck.element.paused && !deck.element.error);
        deck.element.pause();
      } else if (deck.resume) {
        deck.resume = false;
        if (deck.url) this.attempt(deck.element);
      }
    });
    Object.values(this.channels).forEach(element => {
      if (hidden) {
        element.dataset.resume = element.paused || element.ended || element.error ? "" : "1";
        element.pause();
      } else if (element.dataset.resume) {
        element.dataset.resume = "";
        this.attempt(element);
      }
    });
    if (!hidden) this.wake();
  },

  refresh() {
    const active = this.elements().some(element => !element.paused && !element.ended && !element.error && element.readyState >= 2 && element.src !== this.silentUrl);
    const state = !this.unlocked ? "locked" : this.muted ? "muted" : active ? "playing" : "idle";
    dom.audioIndicator.dataset.state = state;
    dom.audioIndicator.setAttribute("aria-pressed", String(this.muted));
    dom.audioLabel.textContent = this.labels[state];
  }
};

const Modal = {
  chain: Promise.resolve(),
  active: null,

  open(options) {
    const run = () => this.present(options);
    this.chain = this.chain.then(run, run);
    return this.chain;
  },

  present({ title = "系統顯示", message = "", detail = "", options = [{ label: "確認" }], input = null }) {
    return new Promise(resolve => {
      const close = index => {
        if (this.active !== close) return;
        this.active = null;
        dom.modal.hidden = true;
        dom.modalInput.onkeydown = null;
        resolve({ index, input: dom.modalInput.value });
      };
      dom.modalTitle.textContent = title;
      dom.modalTitle.hidden = !title;
      dom.modalMessage.textContent = message;
      dom.modalDetail.textContent = detail;
      dom.modalDetail.hidden = !detail;
      dom.modalInput.hidden = !input;
      dom.modalInput.value = "";
      if (input) {
        dom.modalInput.placeholder = input.placeholder || "";
        dom.modalInput.maxLength = input.maxLength || 24;
        dom.modalInput.onkeydown = event => {
          if (event.key !== "Enter" || event.isComposing || event.keyCode === 229) return;
          event.preventDefault();
          close(0);
        };
      }
      dom.modal.classList.toggle("has-input", Boolean(input));
      dom.modalOptions.replaceChildren(...options.map((option, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "system-option";
        button.textContent = option.label;
        button.addEventListener("click", () => close(index));
        return button;
      }));
      this.active = close;
      dom.modal.hidden = false;
      (input ? dom.modalInput : dom.modalPanel).focus({ preventScroll: true });
    });
  },

  dismiss() {
    if (this.active) this.active(-1);
  }
};

const SaveManager = {
  available: true,
  resumable: false,
  snapshot: "",

  init() {
    try {
      const probe = `${CONFIG.storageKey}_PROBE`;
      localStorage.setItem(probe, "1");
      localStorage.removeItem(probe);
      this.available = true;
    } catch (error) {
      this.available = false;
    }
  },

  serialize() {
    return JSON.stringify({ ...gameState, script: Manifest.signature() });
  },

  autoSave() {
    this.snapshot = this.serialize();
    try {
      localStorage.setItem(CONFIG.storageKey, this.snapshot);
      return true;
    } catch (error) {
      console.warn("[SaveManager] 自動存檔失敗：", error);
      return false;
    }
  },

  autoLoad() {
    this.resumable = false;
    try {
      const raw = localStorage.getItem(CONFIG.storageKey);
      if (!raw) return false;
      const data = JSON.parse(raw);
      if (!isRecord(data) || data.script !== Manifest.signature()) {
        const name = isRecord(data) && typeof data.playerName === "string" ? cleanName(data.playerName) : "";
        this.clear();
        if (name) gameState.playerName = name;
        return false;
      }
      applyState(normalizeState(data, false));
      this.snapshot = this.serialize();
      this.resumable = true;
    } catch (error) {
      console.warn("[SaveManager] 本機紀錄無法讀取，已略過：", error);
      this.clear();
    }
    return this.resumable;
  },

  clear() {
    try {
      localStorage.removeItem(CONFIG.storageKey);
    } catch (error) {
      console.warn("[SaveManager] 無法清除本機紀錄：", error);
    }
    applyState(createDefaultState());
    this.snapshot = "";
    this.resumable = false;
  },

  exportJSON() {
    const state = JSON.parse(this.snapshot || this.serialize());
    const payload = { _WARNING: CONFIG.warning, ...state, exportedAt: new Date().toISOString() };
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `調查報告_第${state.loopCount}次輪迴.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    return payload;
  },

  readFile(file) {
    return new Promise((resolve, reject) => {
      if (!file) {
        reject(new Error("沒有選擇檔案"));
        return;
      }
      if (file.size > CONFIG.maxSaveBytes) {
        reject(new Error("檔案過大"));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("檔案無法開啟"));
      reader.readAsText(file);
    });
  },

  async importJSON(file) {
    try {
      const next = normalizeState(JSON.parse(await this.readFile(file)), true);
      SceneDirector.cancel();
      Modal.dismiss();
      applyState(next);
      this.autoSave();
      this.resumable = true;
    } catch (error) {
      const reason = error instanceof SyntaxError ? "不是 JSON 格式" : error.message;
      await Modal.open({
        message: "這份調查報告無法讀取。\n它不是本遊戲匯出的紀錄，或者內容已被竄改。\n\n祂說過，不要動祂的紀錄。",
        detail: `損毀位置：${reason}`,
        options: [{ label: "把它放回去" }]
      });
      return false;
    }
    await Modal.open({
      message: `調查報告讀取成功，記憶已重組。\n回到第 ${gameState.loopCount} 次輪迴。`,
      options: [{ label: "繼續調查" }]
    });
    SceneDirector.begin(true);
    return true;
  }
};

const Stage = {
  nodes: new Map(),
  timers: {},

  apply(stage) {
    const snapshot = JSON.parse(JSON.stringify(stage));
    this.clear();
    gameState.stage = createEmptyStage();
    this.setBackground(snapshot.bg, false);
    this.setBgDim(snapshot.bgDim);
    this.setCg(snapshot.cg, true);
    this.showCharacters(snapshot.characters);
    this.setBgm(snapshot.bgm);
    snapshot.vfx.forEach(name => this.triggerVfx(name));
  },

  clear() {
    Object.values(this.timers).forEach(clearTimeout);
    this.timers = {};
    this.nodes.clear();
    dom.characters.replaceChildren();
    dom.characters.classList.remove("has-speaker");
    dom.characters.dataset.count = "0";
    dom.cg.querySelectorAll(".cg-video").forEach(v => {
      v.pause();
      v.remove();
    });
    dom.cg.hidden = true;
    dom.cg.classList.remove("is-visible", "is-swapping");
    dom.bg.classList.remove("is-fading");
    dom.game.style.filter = "";
    Object.keys(CONFIG.vfx).forEach(name => {
      dom.vfx.classList.remove(name);
      dom.game.classList.remove(name);
    });
  },

  setBackground(name, fade) {
    const url = name ? assetUrl("bg", name) : null;
    const paint = () => {
      dom.bg.style.setProperty("--bg-image", url ? cssUrl(url) : "none");
      dom.bg.dataset.missing = url && AssetPreloader.status.get(url) === "failed" ? `缺背景：${name}` : "";
      dom.bg.classList.remove("is-fading");
    };
    gameState.stage.bg = name || null;
    clearTimeout(this.timers.bg);
    if (!fade) {
      paint();
      return;
    }
    dom.bg.classList.add("is-fading");
    this.timers.bg = setTimeout(paint, 360);
  },

  setBgDim(active) {
    gameState.stage.bgDim = Boolean(active);
    dom.bg.classList.toggle("bg-dim-blur", Boolean(active));
  },

  setCg(cg, instant) {
    const data = !cg ? null : typeof cg === "string" ? { src: cg } : cg;
    clearTimeout(this.timers.cg);
    dom.cg.querySelectorAll(".cg-video").forEach(v => {
      v.pause();
      v.remove();
    });
    if (!data || !data.src) {
      gameState.stage.cg = null;
      dom.cg.classList.remove("is-visible", "is-swapping");
      this.timers.cg = setTimeout(() => {
        dom.cg.hidden = true;
      }, 420);
      return;
    }
    const record = {
      src: data.src,
      swap: data.swap || null,
      fit: data.fit === "contain" ? "contain" : "cover",
      tone: data.tone === "red" ? "red" : null,
      at: data.at === "bottom" || data.at === "center" ? data.at : null,
      caption: toList(data.caption).map(String)
    };
    const isVideo = /\.(mp4|webm)$/i.test(record.src);
    const urls = [record.src, record.swap].map(name => (name ? assetUrl("cg", name) : null));
    const missing = !isVideo && AssetPreloader.status.get(urls[0]) === "failed";
    const lines = record.caption.length ? record.caption : missing ? [`缺 CG：${record.src}`] : [];
    const low = record.at ? record.at === "bottom" : !missing && !record.tone && lines.length === 1;
    gameState.stage.cg = record;
    dom.cgFrames.forEach((frame, index) => frame.style.setProperty("--cg-image", !isVideo && urls[index] ? cssUrl(urls[index]) : "none"));
    if (isVideo) {
      const video = document.createElement("video");
      video.className = "cg-video";
      video.muted = true;
      video.playsInline = true;
      video.autoplay = true;
      video.loop = Boolean(data.loop);
      video.preload = "auto";
      video.src = urls[0];
      dom.cg.insertBefore(video, dom.cgCaption);
      const p = video.play();
      if (p && p.catch) p.catch(() => {});
    }
    dom.cgCaption.replaceChildren(...lines.map(text => {
      const paragraph = document.createElement("p");
      paragraph.textContent = SceneDirector.format(text);
      return paragraph;
    }));
    dom.cg.dataset.fit = record.fit;
    dom.cg.dataset.tone = record.tone || "";
    dom.cg.dataset.at = low ? "bottom" : "center";
    dom.cg.classList.toggle("is-swapping", !isVideo && Boolean(record.swap));
    dom.cg.classList.toggle("is-instant", Boolean(instant || data.instant));
    dom.cg.hidden = false;
    void dom.cg.offsetWidth;
    dom.cg.classList.add("is-visible");
    this.fitCaption();
  },

  fitCaption() {
    const caption = dom.cgCaption;
    caption.style.fontSize = "";
    caption.style.top = "";
    if (dom.cg.hidden || !caption.childElementCount) return;
    const frame = dom.game.getBoundingClientRect();
    const top = dom.toolbar.getBoundingClientRect().bottom - frame.top;
    const floor = Ending.active ? dom.endingLyrics.getBoundingClientRect().top : dom.dialogueBox.hidden ? frame.bottom : dom.dialogueBox.getBoundingClientRect().top;
    const bottom = floor - frame.top - 16;
    const low = dom.cg.dataset.at === "bottom";
    let size = parseFloat(getComputedStyle(caption).fontSize);
    for (;;) {
      const height = caption.offsetHeight;
      const center = low ? bottom - height / 2 : (top + bottom) / 2;
      caption.style.top = `${center + height * 0.08}px`;
      if (height <= bottom - top || size <= 11) break;
      size -= 1;
      caption.style.fontSize = `${size}px`;
    }
  },

  showCharacters(list) {
    const cast = gameState.stage.characters;
    toList(list).forEach(entry => {
      const spec = typeof entry === "string" ? { id: entry } : entry;
      if (!isRecord(spec) || !own(CHARACTERS, spec.id)) {
        console.warn("[Stage] 未登記的角色：", entry);
        return;
      }
      let record = cast.find(item => item.id === spec.id);
      if (!record) {
        if (cast.length >= CONFIG.maxCharacters) this.hideCharacters(cast[0].id);
        record = { id: spec.id, face: "normal", effect: null };
        cast.push(record);
      }
      if (spec.face) record.face = spec.face;
      if (spec.effect !== undefined) record.effect = CONFIG.characterEffects.includes(spec.effect) ? spec.effect : null;
      this.renderCharacter(record);
    });
    dom.characters.dataset.count = String(cast.length);
  },

  hideCharacters(target) {
    const cast = gameState.stage.characters;
    const ids = target === "all" || target === true ? cast.map(item => item.id) : toList(target);
    ids.forEach(id => {
      const index = cast.findIndex(item => item.id === id);
      const node = this.nodes.get(id);
      if (index >= 0) cast.splice(index, 1);
      if (!node) return;
      this.nodes.delete(id);
      node.style.left = `${node.offsetLeft}px`;
      node.style.width = `${node.offsetWidth}px`;
      node.classList.add("is-leaving");
      node.classList.remove("is-visible", "is-speaking");
      setTimeout(() => node.remove(), 380);
    });
    dom.characters.dataset.count = String(cast.length);
  },

  renderCharacter(record) {
    let node = this.nodes.get(record.id);
    if (!node) {
      const body = document.createElement("div");
      node = document.createElement("div");
      node.className = "character";
      node.dataset.id = record.id;
      node.style.setProperty("--speaker-color", CHARACTERS[record.id].color);
      node.style.setProperty("--ghost-speed", `${(4.2 + Math.random() * 2.6).toFixed(2)}s`);
      body.className = "character-body";
      node.appendChild(body);
      dom.characters.appendChild(node);
      this.nodes.set(record.id, node);
      void node.offsetWidth;
      node.classList.add("is-visible");
    }
    CONFIG.characterEffects.forEach(effect => node.classList.toggle(effect, record.effect === effect));
    if (node.dataset.face !== record.face) {
      node.dataset.face = record.face;
      this.renderSprite(node, record.id, record.face);
    }
    if (record.effect === "ghost-flicker") this.haunt(node);
  },

  renderSprite(node, id, face) {
    const body = node.firstElementChild;
    const url = assetUrl("character", `${id}_${face}`);
    const fallback = () => {
      if (node.dataset.face === face) body.replaceChildren(this.createPlaceholder(id, face));
    };
    if (AssetPreloader.status.get(url) === "failed") {
      fallback();
      return;
    }
    const image = new Image();
    image.className = "character-sprite";
    image.alt = CHARACTERS[id].name;
    image.draggable = false;
    image.addEventListener("error", fallback, { once: true });
    image.src = url;
    body.replaceChildren(image);
  },

  createPlaceholder(id, face) {
    const figure = document.createElement("div");
    const name = document.createElement("span");
    const label = document.createElement("span");
    figure.className = "character-sprite is-placeholder";
    name.className = "placeholder-name";
    name.textContent = CHARACTERS[id].name;
    label.className = "placeholder-face";
    label.textContent = face;
    figure.append(name, label);
    return figure;
  },

  haunt(node) {
    if (node.dataset.haunted || reducedMotion()) return;
    node.dataset.haunted = "true";
    const blink = () => {
      if (!node.isConnected || !node.classList.contains("ghost-flicker")) {
        delete node.dataset.haunted;
        return;
      }
      node.classList.add("ghost-blink");
      setTimeout(() => node.classList.remove("ghost-blink"), 60 + Math.random() * 140);
      setTimeout(blink, 1400 + Math.random() * 4200);
    };
    setTimeout(blink, 900 + Math.random() * 2400);
  },

  highlight(speaker) {
    const active = this.nodes.has(speaker);
    dom.characters.classList.toggle("has-speaker", active);
    this.nodes.forEach((node, id) => node.classList.toggle("is-speaking", active && id === speaker));
  },

  setBgm(name, fade) {
    gameState.stage.bgm = name || null;
    if (name) AudioManager.playBgm(assetUrl("bgm", name), CONFIG.bgmOnce.includes(name));
    else AudioManager.stopBgm(fade === undefined ? CONFIG.bgmFade.stop : fade);
  },

  triggerVfx(name) {
    if (!own(CONFIG.vfx, name)) {
      console.warn("[Stage] 未定義的特效：", name);
      return;
    }
    const duration = CONFIG.vfx[name];
    const targets = [dom.vfx, dom.game];
    targets.forEach(target => target.classList.remove(name));
    void dom.game.offsetWidth;
    targets.forEach(target => target.classList.add(name));
    clearTimeout(this.timers[name]);
    if (name === "vfx-glitch") this.tear(duration);
    if (duration > 0) {
      this.timers[name] = setTimeout(() => this.clearVfx(name), duration + 60);
      return;
    }
    if (!gameState.stage.vfx.includes(name)) gameState.stage.vfx.push(name);
  },

  clearVfx(name) {
    const index = gameState.stage.vfx.indexOf(name);
    if (index >= 0) gameState.stage.vfx.splice(index, 1);
    [dom.vfx, dom.game].forEach(target => target.classList.remove(name));
  },

  tear(duration) {
    const frames = ["url(#fx-glitch-a)", "url(#fx-glitch-b)", "", "url(#fx-glitch-b)", "url(#fx-glitch-a)", ""];
    let step = Math.floor(Math.random() * frames.length);
    const stop = () => {
      clearInterval(this.timers.tear);
      clearTimeout(this.timers.tearEnd);
      dom.game.style.filter = "";
    };
    stop();
    if (reducedMotion()) return;
    const paint = () => {
      dom.game.style.filter = frames[step % frames.length];
      step += 1;
    };
    paint();
    this.timers.tear = setInterval(paint, 70);
    this.timers.tearEnd = setTimeout(stop, duration);
  }
};

const UI = {
  curtain: 0,

  updateLoop() {
    dom.loopCount.textContent = String(gameState.loopCount);
  },

  openTitle() {
    clearTimeout(this.curtain);
    dom.game.dataset.phase = "loading";
    dom.preloader.hidden = false;
    dom.preloader.classList.remove("is-leaving");
  },

  closeTitle() {
    clearTimeout(this.curtain);
    dom.game.dataset.phase = "playing";
    dom.preloader.classList.add("is-leaving");
    this.curtain = setTimeout(() => {
      dom.preloader.hidden = true;
    }, 900);
  },

  showDialogue(speaker, label) {
    const character = own(CHARACTERS, speaker) ? CHARACTERS[speaker] : null;
    const name = label || (speaker === "YN" ? playerName() : character ? character.name : "");
    const tag = dom.speakerName;
    dom.dialogueBox.hidden = false;
    dom.dialogueBox.classList.remove("is-complete");
    dom.dialogueBox.classList.toggle("is-narration", !name);
    tag.hidden = !name;
    tag.textContent = name;
    if (character) {
      tag.dataset.speaker = speaker;
      tag.style.setProperty("--speaker-color", character.color);
      tag.style.setProperty("--speaker-ink", character.ink || character.color);
    } else {
      delete tag.dataset.speaker;
      tag.style.removeProperty("--speaker-color");
      tag.style.removeProperty("--speaker-ink");
    }
  },

  hideDialogue() {
    dom.dialogueBox.hidden = true;
    Stage.fitCaption();
  }
};

const Ending = {
  active: false,
  revealed: false,
  live: false,
  key: "b",
  setup: null,
  promise: null,
  resolver: null,
  source: null,
  listener: null,
  frame: 0,
  timer: 0,
  url: "",
  time: 0,
  origin: 0,
  stamp: 0,
  heard: -1,
  heardAt: 0,
  spot: null,
  lyric: null,
  taps: [],

  resolveSetup(key) {
    const pick = typeof key === "string" ? key.toLowerCase() : "b";
    this.key = CONFIG.endings && own(CONFIG.endings, pick) ? pick : "b";
    this.setup = (CONFIG.endings && CONFIG.endings[this.key]) || CONFIG.ending;
    return this.setup;
  },

  play(key) {
    if (this.active) return this.promise;
    const setup = this.resolveSetup(key);
    const now = performance.now();
    const stale = AudioManager.deckOf(assetUrl("bgm", setup.track));
    if (stale) AudioManager.halt(stale);
    clearTimeout(this.timer);
    this.active = true;
    this.revealed = false;
    this.live = false;
    this.url = assetUrl("bgm", setup.track);
    this.time = 0;
    this.origin = now;
    this.stamp = now;
    this.heard = -1;
    this.heardAt = now;
    this.spot = null;
    this.lyric = null;
    this.taps = [];
    dom.endingList.replaceChildren(...setup.credits.map(([role, person]) => {
      const entry = document.createElement("div");
      const title = document.createElement("p");
      const name = document.createElement("p");
      entry.className = "ending-credit";
      title.className = "ending-role";
      title.textContent = role;
      name.className = "ending-person";
      name.textContent = person;
      entry.append(title, name);
      return entry;
    }));
    dom.endingMv.replaceChildren();
    dom.endingLyrics.replaceChildren();
    dom.ending.classList.remove("is-revealed");
    dom.ending.dataset.stage = "credits";
    dom.ending.hidden = false;
    dom.game.dataset.ending = "on";
    UI.hideDialogue();
    this.roll(0);
    void dom.ending.offsetWidth;
    dom.ending.classList.add("is-open");
    Stage.setBgm(setup.track);
    const deck = AudioManager.deckOf(this.url);
    this.source = deck ? deck.element : null;
    this.listener = () => this.finish();
    if (this.source) this.source.addEventListener("ended", this.listener);
    this.promise = new Promise(resolve => {
      this.resolver = resolve;
    });
    this.frame = requestAnimationFrame(() => this.tick());
    return this.promise;
  },

  clock(now) {
    const deck = AudioManager.deckOf(this.url);
    const element = deck ? deck.element : null;
    const gap = now - this.stamp;
    this.stamp = now;
    this.live = false;
    if (element && !element.error && !element.paused) {
      if (element.currentTime !== this.heard) {
        this.heard = element.currentTime;
        this.heardAt = now;
      }
      if (now - this.heardAt < 3000) {
        this.origin = now - this.heard * 1000;
        this.live = true;
        return this.heard;
      }
    }
    if (gap > 400) this.origin += gap;
    return (now - this.origin) / 1000;
  },

  limit() {
    const deck = AudioManager.deckOf(this.url);
    const length = deck && !deck.element.error ? deck.element.duration : NaN;
    const fallback = this.setup ? this.setup.duration : CONFIG.ending.duration;
    return Number.isFinite(length) && length > 0 ? length : fallback;
  },

  tick() {
    if (!this.active) return;
    const setup = this.setup || CONFIG.ending;
    this.time = this.clock(performance.now());
    if (!this.live && this.time >= this.limit()) {
      this.finish();
      return;
    }
    if (!this.revealed && this.time >= setup.revealAt) this.reveal();
    if (!this.revealed) {
      this.enter(this.time < setup.creditsUntil ? "credits" : "mv");
      if (this.time < setup.creditsUntil + 1) this.roll(this.time);
      this.spotlight(this.time);
    }
    this.sing(this.time);
    this.frame = requestAnimationFrame(() => this.tick());
  },

  enter(stage) {
    if (dom.ending.dataset.stage !== stage) dom.ending.dataset.stage = stage;
  },

  roll(time) {
    const setup = this.setup || CONFIG.ending;
    const progress = Math.min(1, Math.max(0, time / setup.creditsUntil));
    const lead = dom.endingCredits.clientHeight * 0.7;
    const offset = lead - progress * (lead + dom.endingRoll.offsetHeight);
    dom.endingRoll.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  },

  spotlight(time) {
    const setup = this.setup || CONFIG.ending;
    const current = setup.spotlights.find(item => time >= item.start && time < item.end) || null;
    if (current === this.spot) return;
    this.spot = current;
    Array.from(dom.endingMv.children).forEach(node => {
      node.classList.remove("is-active");
      setTimeout(() => node.remove(), 950);
    });
    if (!current || !own(CHARACTERS, current.id)) return;
    const character = CHARACTERS[current.id];
    const slide = document.createElement("section");
    const glow = document.createElement("div");
    const figure = document.createElement("div");
    const body = document.createElement("div");
    const words = document.createElement("div");
    const name = document.createElement("h3");
    const quote = document.createElement("p");
    slide.className = "ending-slide";
    slide.style.setProperty("--speaker-color", character.color);
    slide.style.setProperty("--speaker-ink", character.ink || character.color);
    slide.style.setProperty("--span", `${(current.end - current.start).toFixed(2)}s`);
    slide.style.setProperty("--seek", `${(current.start - time).toFixed(2)}s`);
    glow.className = "ending-glow";
    figure.className = "ending-figure";
    if (CONFIG.characterEffects.includes(current.effect)) figure.classList.add(current.effect);
    figure.dataset.face = current.face;
    body.className = "ending-figure-body";
    figure.appendChild(body);
    Stage.renderSprite(figure, current.id, current.face);
    words.className = "ending-words";
    name.className = "ending-name";
    name.textContent = character.name;
    quote.className = "ending-quote";
    quote.append(...current.quote.split("，").map((part, index, parts) => {
      const column = document.createElement("span");
      column.textContent = index < parts.length - 1 ? `${part}，` : part;
      return column;
    }));
    words.append(name, quote);
    slide.append(glow, figure, words);
    dom.endingMv.appendChild(slide);
    void slide.offsetWidth;
    slide.classList.add("is-active");
  },

  sing(time) {
    const setup = this.setup || CONFIG.ending;
    const current = this.taps.length ? this.tapped(time) : setup.lyrics.find(item => time >= item.start && time < item.end) || null;
    if (current === this.lyric) return;
    this.lyric = current;
    Array.from(dom.endingLyrics.children).forEach(node => {
      node.classList.remove("is-sung");
      setTimeout(() => node.remove(), 600);
    });
    if (!current) return;
    const line = document.createElement("p");
    const words = document.createElement("span");
    line.className = "ending-lyric";
    if (current.style) line.dataset.style = current.style;
    words.textContent = current.text;
    line.appendChild(words);
    dom.endingLyrics.appendChild(line);
    void line.offsetWidth;
    line.classList.add("is-sung");
  },

  joined(index) {
    const lyrics = (this.setup || CONFIG.ending).lyrics;
    return index + 1 < lyrics.length && lyrics[index + 1].start - lyrics[index].end < 0.05;
  },

  tapped(time) {
    const index = this.taps.length - 1;
    const line = (this.setup || CONFIG.ending).lyrics[index];
    return this.joined(index) || time < this.taps[index] + line.end - line.start ? line : null;
  },

  tap() {
    if (!this.active) return;
    const lyrics = (this.setup || CONFIG.ending).lyrics;
    const index = this.taps.length;
    if (index < lyrics.length) {
      this.time = this.clock(performance.now());
      const mark = Math.round(Math.max(this.time, index ? this.taps[index - 1] + 0.01 : 0) * 100) / 100;
      this.taps.push(mark);
      this.sing(this.time);
      console.log(`[Ending.tap:${this.key}] ${String(index + 1).padStart(2, "0")}/${lyrics.length}　${mark.toFixed(2)}s　${lyrics[index].text}`);
    }
    if (this.taps.length === lyrics.length) console.log(`[Ending.tap:${this.key}] ${lyrics.length} 句全部打點完成，請以下列陣列取代 CONFIG.endings.${this.key}.lyrics：\n${this.sheet()}`);
  },

  sheet() {
    const lyrics = (this.setup || CONFIG.ending).lyrics;
    const starts = lyrics.map((line, index) => (index < this.taps.length ? this.taps[index] : line.start));
    const rows = lyrics.map((line, index) => {
      const row = { start: starts[index], end: line.end, text: line.text };
      if (index < this.taps.length) {
        const next = index + 1 < lyrics.length ? starts[index + 1] : Infinity;
        const held = row.start + line.end - line.start;
        const end = next <= row.start ? held : this.joined(index) ? next : Math.min(held, next);
        row.end = Math.round(end * 100) / 100;
      }
      if (line.style) row.style = line.style;
      return row;
    });
    return `[\n${rows.map(row => `  ${JSON.stringify(row)}`).join(",\n")}\n]`;
  },

  reveal() {
    const setup = this.setup || CONFIG.ending;
    this.revealed = true;
    this.enter("photo");
    dom.ending.classList.add("is-revealed");
    Stage.setCg(setup.photo, true);
  },

  finish(cut) {
    if (!this.active) return;
    const deck = AudioManager.deckOf(this.url);
    const singing = Boolean(deck) && !deck.element.paused && !deck.element.ended && !deck.element.error;
    if (cut) Stage.setBgm(null, CONFIG.bgmFade.skip);
    else if (!singing) Stage.setBgm(null);
    if (!this.revealed) this.reveal();
    this.close();
  },

  skip() {
    this.finish(true);
  },

  abort() {
    if (this.active) this.close();
  },

  close() {
    const resolve = this.resolver;
    const total = (this.setup || CONFIG.ending).lyrics.length;
    this.active = false;
    this.live = false;
    this.resolver = null;
    cancelAnimationFrame(this.frame);
    if (this.source) this.source.removeEventListener("ended", this.listener);
    this.source = null;
    this.listener = null;
    if (this.taps.length && this.taps.length < total) console.log(`[Ending.tap:${this.key}] 這次只打了 ${this.taps.length}/${total} 句，其餘沿用原設定：\n${this.sheet()}`);
    dom.ending.classList.remove("is-open");
    delete dom.game.dataset.ending;
    this.timer = setTimeout(() => {
      dom.ending.hidden = true;
      dom.endingMv.replaceChildren();
      dom.endingLyrics.replaceChildren();
    }, 850);
    Stage.fitCaption();
    if (resolve) resolve();
  }
};

const SceneDirector = {
  token: 0,
  typing: null,
  waiter: null,
  labels: new WeakMap(),

  get lines() {
    return SCRIPT[gameState.currentAct] || [];
  },

  begin(resume) {
    this.cancel();
    Stage.apply(resume ? gameState.stage : createEmptyStage());
    UI.updateLoop();
    UI.hideDialogue();
    return this.run(resume ? gameState.lineIndex : 0, Boolean(resume));
  },

  cancel() {
    this.token += 1;
    Ending.abort();
    if (this.typing) {
      clearTimeout(this.typing.timer);
      this.typing.resolve();
      this.typing = null;
    }
    this.release();
  },

  release() {
    const waiter = this.waiter;
    this.waiter = null;
    if (waiter) waiter();
  },

  advance() {
    AudioManager.wake();
    if (!dom.modal.hidden) return;
    if (this.typing) this.typing.finish();
    else this.release();
  },

  format(text) {
    return String(text).split(CONFIG.namePlaceholder).join(playerName()).split("{loop}").join(String(gameState.loopCount));
  },

  passes(condition) {
    if (!condition) return true;
    if (condition.minLoop !== undefined && gameState.loopCount < condition.minLoop) return false;
    if (condition.maxLoop !== undefined && gameState.loopCount > condition.maxLoop) return false;
    return Object.entries(condition.flags || {}).every(([key, value]) => gameState.flags[key] === value);
  },

  setFlags(patch) {
    Object.entries(patch).forEach(([key, value]) => {
      gameState.flags[key] = Boolean(value);
    });
  },

  locate(target, fallback) {
    if (Number.isInteger(target)) return target;
    const lines = this.lines;
    let map = this.labels.get(lines);
    if (!map) {
      map = new Map();
      lines.forEach((line, index) => {
        if (line.label) map.set(line.label, index);
      });
      this.labels.set(lines, map);
    }
    if (map.has(target)) return map.get(target);
    console.warn("[SceneDirector] 找不到標籤：", target);
    return fallback;
  },

  direct(line, silent) {
    if (line.bg !== undefined) Stage.setBackground(line.bg, Boolean(line.bgFade) && !silent);
    if (line.bgDim !== undefined) Stage.setBgDim(line.bgDim);
    if (line.cg !== undefined) Stage.setCg(line.cg, silent);
    if (line.hide) Stage.hideCharacters(line.hide);
    if (line.show) Stage.showCharacters(line.show);
    if (line.bgm !== undefined) Stage.setBgm(line.bgm);
    toList(line.vfxOff).forEach(name => Stage.clearVfx(name));
    toList(line.vfx).forEach(name => {
      if (!silent || CONFIG.vfx[name] === 0) Stage.triggerVfx(name);
    });
    Stage.highlight(line.speaker);
    if (silent) return;
    if (line.set) this.setFlags(line.set);
    if (line.sfx) AudioManager.play("sfx", assetUrl("sfx", line.sfx));
    if (line.voice) AudioManager.play("voice", assetUrl("voice", line.voice));
  },

  type(line) {
    const glyphs = Array.from(this.format(line.text));
    UI.showDialogue(line.speaker, line.name ? this.format(line.name) : "");
    return new Promise(resolve => {
      let count = 0;
      const paint = () => {
        dom.dialogueShown.textContent = glyphs.slice(0, count).join("");
        dom.dialoguePending.textContent = glyphs.slice(count).join("");
      };
      const job = {
        timer: 0,
        resolve,
        finish: () => {
          clearTimeout(job.timer);
          count = glyphs.length;
          paint();
          this.typing = null;
          dom.dialogueBox.classList.add("is-complete");
          resolve();
        }
      };
      const step = () => {
        if (count >= glyphs.length) {
          job.finish();
          return;
        }
        count += 1;
        paint();
        job.timer = setTimeout(step, CONFIG.typeSpeed + (CONFIG.pauses[glyphs[count - 1]] || 0));
      };
      this.typing = job;
      step();
      Stage.fitCaption();
    });
  },

  hold() {
    return new Promise(resolve => {
      this.waiter = resolve;
    });
  },

  async choose(line) {
    const marker = "系統顯示：";
    const prompt = this.format(line.prompt || "");
    const system = !prompt || prompt.startsWith(marker);
    const result = await Modal.open({
      title: line.title !== undefined ? this.format(line.title) : system ? "系統顯示" : "",
      message: prompt.startsWith(marker) ? prompt.slice(marker.length) : prompt,
      options: line.choices.map(choice => ({ label: this.format(choice.text) }))
    });
    return line.choices[result.index] || {};
  },

  async run(start, resume) {
    const token = this.token;
    let index = start;
    let silent = Boolean(resume);
    let idle = 0;
    while (token === this.token) {
      const lines = this.lines;
      if (idle > 500) console.warn("[SceneDirector] 劇本連續跳轉過多，已中止本幕。");
      if (index >= lines.length || idle > 500) {
        await this.reachEnd(token);
        return;
      }
      const line = lines[index];
      idle += 1;
      if (!this.passes(line.if)) {
        index += 1;
        continue;
      }
      this.direct(line, silent);
      silent = false;
      if (line.endingMv) {
        await Ending.play(typeof line.endingMv === "string" ? line.endingMv : "b");
        if (token !== this.token) return;
        idle = 0;
      }
      if (line.text || line.choices) {
        idle = 0;
        gameState.lineIndex = index;
        SaveManager.autoSave();
      }
      if (line.text) {
        await this.type(line);
        if (token !== this.token) return;
      } else {
        UI.hideDialogue();
      }
      if (line.choices) {
        const choice = await this.choose(line);
        if (token !== this.token) return;
        if (choice.set) this.setFlags(choice.set);
        index = choice.goto !== undefined ? this.locate(choice.goto, index + 1) : index + 1;
        continue;
      }
      if (line.text) {
        await this.hold();
      } else if (line.wait) {
        await sleep(line.wait);
        idle = 0;
      }
      if (token !== this.token) return;
      if (line.returnToTitle) {
        returnToTitle();
        return;
      }
      if (line.loop) {
        this.restartLoop(line.loop);
        return;
      }
      if (line.act !== undefined && Array.isArray(SCRIPT[line.act])) {
        gameState.currentAct = line.act;
        index = 0;
        continue;
      }
      index = line.goto !== undefined ? this.locate(line.goto, index + 1) : index + 1;
    }
  },

  restartLoop(target) {
    const plan = isRecord(target) ? target : {};
    this.cancel();
    if (plan.fresh) {
      gameState.loopCount = 1;
      gameState.flags = createDefaultState().flags;
    } else {
      gameState.loopCount += 1;
    }
    gameState.currentAct = Array.isArray(SCRIPT[plan.act]) ? plan.act : 1;
    gameState.lineIndex = 0;
    Stage.apply(createEmptyStage());
    UI.updateLoop();
    UI.hideDialogue();
    this.run(0, false);
  },

  async reachEnd(token) {
    const next = gameState.currentAct + 1;
    if (Array.isArray(SCRIPT[next]) && SCRIPT[next].length) {
      gameState.currentAct = next;
      await this.run(0, false);
      return;
    }
    UI.hideDialogue();
    await Modal.open({ message: "調查紀錄到此中斷。", options: [{ label: "重啟輪迴" }] });
    if (token === this.token) this.restartLoop();
  }
};

async function startGame() {
  AudioManager.unlock();
  UI.closeTitle();
  if (!SaveManager.available) {
    await Modal.open({
      message: "這個瀏覽器不讓我們留下紀錄（可能是無痕模式）。\n離開前，請用上方的「備份調查報告」自行存檔。",
      options: [{ label: "知道了" }]
    });
  }
  if (gameState.playerName === CONFIG.namePlaceholder) {
    const answer = await Modal.open({
      message: "請登記你的姓名。",
      input: { placeholder: CONFIG.defaultPlayerName, maxLength: CONFIG.maxNameLength },
      options: [{ label: "登記入場" }]
    });
    gameState.playerName = cleanName(answer.input) || CONFIG.defaultPlayerName;
  }
  SceneDirector.begin(SaveManager.resumable);
}

function returnToTitle() {
  SceneDirector.cancel();
  Modal.dismiss();
  Stage.apply(createEmptyStage());
  Object.values(AudioManager.channels).forEach(element => element.pause());
  if (AudioManager.muted) AudioManager.toggleMute();
  UI.hideDialogue();
  SaveManager.clear();
  UI.updateLoop();
  dom.resetButton.hidden = true;
  dom.startButton.hidden = false;
  UI.openTitle();
}

function bindEvents() {
  dom.startButton.addEventListener("click", () => {
    if (dom.game.dataset.phase === "loading") startGame();
  });
  dom.resetButton.addEventListener("click", () => {
    if (dom.resetButton.dataset.armed !== "true") {
      dom.resetButton.dataset.armed = "true";
      dom.resetButton.textContent = "再按一次，確定抹除";
      return;
    }
    SaveManager.clear();
    UI.updateLoop();
    dom.resetButton.hidden = true;
  });
  dom.dialogueBox.addEventListener("click", () => SceneDirector.advance());
  dom.exportButton.addEventListener("click", () => SaveManager.exportJSON());
  dom.importButton.addEventListener("click", () => dom.fileInput.click());
  dom.fileInput.addEventListener("change", () => {
    const file = dom.fileInput.files[0];
    dom.fileInput.value = "";
    if (file) SaveManager.importJSON(file);
  });
  dom.audioIndicator.addEventListener("click", () => AudioManager.toggleMute());
  dom.game.addEventListener("scroll", () => {
    dom.game.scrollTop = 0;
    dom.game.scrollLeft = 0;
  });
  window.addEventListener("resize", () => Stage.fitCaption());
  dom.skipButton.addEventListener("click", () => Ending.skip());
  document.addEventListener("keydown", event => {
    const setup = Ending.setup || CONFIG.ending;
    const tapKey = String((setup && setup.tapKey) || "").toLowerCase();
    if (event.key === "Escape" && Ending.active) {
      Ending.skip();
      return;
    }
    if (Ending.active && tapKey && !event.repeat && !event.ctrlKey && !event.metaKey && !event.altKey && (event.key.toLowerCase() === tapKey || event.code === `Key${tapKey.toUpperCase()}`)) {
      Ending.tap();
      return;
    }
    if (event.repeat || dom.game.dataset.phase !== "playing" || !dom.modal.hidden) return;
    if (event.key !== " " && event.key !== "Enter") return;
    if (event.target instanceof Element && event.target.closest("button, input, a")) return;
    event.preventDefault();
    SceneDirector.advance();
  });
}

function boot() {
  const assets = Manifest.urls();
  cacheDom();
  SaveManager.init();
  AudioManager.init();
  bindEvents();
  dom.resetButton.hidden = !SaveManager.autoLoad();
  UI.updateLoop();
  AssetPreloader.load(assets.images, assets.audio);
}

window.SLQJ = { CONFIG, CHARACTERS, SCRIPT, gameState, Manifest, AssetPreloader, Synth, AudioManager, Modal, SaveManager, Stage, UI, Ending, SceneDirector };

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();