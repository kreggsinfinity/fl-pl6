// Daily Video History Log & Topic Registry
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "The 'It's Like...' Trap: Mastering Similes for Smoother Comparisons",
    "date": "2026-10-16T03:46:22.027883",
    "duration_sec": 1249.58,
    "duration_min": 20.83,
    "video_file": "podcast_ep1_20261016_032746.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 2,
    "topic": "The 'So...' Spiral: Escaping Repetitive Speech and Sounding More Natural",
    "date": "2026-10-16T12:28:22.220767",
    "duration_sec": 1301.88,
    "duration_min": 21.7,
    "video_file": "podcast_ep2_20261016_121438.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "Stop Saying 'Make' Everything: Unlock 10 Powerful Verbs for Confident English",
    "date": "2026-10-17T11:50:56.474950",
    "duration_sec": 1307.18,
    "duration_min": 21.79,
    "video_file": "podcast_ep3_20261017_113149.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "Beyond 'Very': Supercharging Your Adjectives for Impactful English",
    "date": "2026-10-18T12:15:19.389237",
    "duration_sec": 1285.97,
    "duration_min": 21.43,
    "video_file": "podcast_ep4_20261018_120105.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "From 'Actually...' to Authentic: Charming Your Way Through Conversations",
    "date": "2026-10-19T14:48:31.866137",
    "duration_sec": 1324.92,
    "duration_min": 22.08,
    "video_file": "podcast_ep5_20261019_143333.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "The 'Kind Of' Crutch: Sounding More Decisive and Direct in English",
    "date": "2026-10-20T12:57:35.096572",
    "duration_sec": 1226.09,
    "duration_min": 20.43,
    "video_file": "podcast_ep6_20261020_123934.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 7,
    "topic": "The 'Um...' Abyss: Conquering Hesitation and Sounding Like a Native Speaker",
    "date": "2026-10-21T13:11:04.703862",
    "duration_sec": 1181.47,
    "duration_min": 19.69,
    "video_file": "podcast_ep7_20261021_125143.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 8,
    "topic": "The 'Have To' Hangover: Breaking Free from Obligation and Sounding More Expressive",
    "date": "2026-10-22T13:12:58.642613",
    "duration_sec": 1207.46,
    "duration_min": 20.12,
    "video_file": "podcast_ep8_20261022_125414.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "The 'Just' Jam: How to Sound Less Apologetic and More Assertive",
    "date": "2026-10-23T13:14:17.091726",
    "duration_sec": 1260.43,
    "duration_min": 21.01,
    "video_file": "podcast_ep9_20261023_125434.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "The 'Can I?' Conundrum: Mastering Polite Requests & Confident Asks",
    "date": "2026-10-24T12:23:03.697071",
    "duration_sec": 1241.95,
    "duration_min": 20.7,
    "video_file": "podcast_ep10_20261024_115615.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "The 'Could You?' Conundrum: From Polite Requests to Powerful Influence",
    "date": "2026-10-25T12:56:04.242168",
    "duration_sec": 1307.52,
    "duration_min": 21.79,
    "video_file": "podcast_ep11_20261025_122821.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "The 'Like, Totally!' Loophole: Escaping Overused Fillers and Sounding Effortlessly Cool",
    "date": "2026-10-26T14:35:15.935476",
    "duration_sec": 1323.29,
    "duration_min": 22.05,
    "video_file": "podcast_ep12_20261026_140530.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 13,
    "topic": "The 'Go' Get-Up: Unlocking 10 Dynamic Verbs to Replace Generic 'Go' Sentences",
    "date": "2026-10-27T13:33:52.312887",
    "duration_sec": 1405.63,
    "duration_min": 23.43,
    "video_file": "podcast_ep13_20261027_130626.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 14,
    "topic": "The 'I Think That...' Tangle: Unraveling Tentative Talk for Clearer Confidence",
    "date": "2026-10-28T14:24:06.546296",
    "duration_sec": 1329.0,
    "duration_min": 22.15,
    "video_file": "podcast_ep14_20261028_135708.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 15,
    "topic": "Top 10 Preposition Traps That Trip Up Everyone",
    "date": "2026-10-29T14:25:54.908942",
    "duration_sec": 1371.14,
    "duration_min": 22.85,
    "video_file": "podcast_ep15_20261029_140435.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "False Friends: Words That Don't Mean What You Think",
    "date": "2026-10-30T14:13:10.559591",
    "duration_sec": 1372.99,
    "duration_min": 22.88,
    "video_file": "podcast_ep16_20261030_135731.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 17,
    "topic": "The 'No Problem' Paradox: Sounding Grateful AND Genuine in English",
    "date": "2026-10-31T13:50:26.801535",
    "duration_sec": 1297.3,
    "duration_min": 21.62,
    "video_file": "podcast_ep17_20261031_133110.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "The 'You Know?' Nuisance: Ditching This Filler for Effortless Flow",
    "date": "2026-11-01T14:24:47.896168",
    "duration_sec": 1242.29,
    "duration_min": 20.7,
    "video_file": "podcast_ep18_20261101_141224.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "The 'I Feel Like...' Fad: Expressing Emotions Without Sounding Unsure",
    "date": "2026-11-02T17:13:46.014167",
    "duration_sec": 1309.37,
    "duration_min": 21.82,
    "video_file": "podcast_ep19_20261102_165808.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 20,
    "topic": "The 'Actually...' Avalanche: Taming Tentative Talk for True Confidence",
    "date": "2026-11-03T15:16:42.055743",
    "duration_sec": 1263.1,
    "duration_min": 21.05,
    "video_file": "podcast_ep20_20261103_145817.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "Beyond 'Sorry': Mastering Graceful Apologies and Positive Rephrasing",
    "date": "2026-11-04T15:37:46.664939",
    "duration_sec": 1349.4,
    "duration_min": 22.49,
    "video_file": "podcast_ep21_20261104_151848.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 22,
    "topic": "The 'Can' vs. 'Could' Conundrum: From Politeness to Power Moves",
    "date": "2026-11-05T15:39:54.164736",
    "duration_sec": 1245.45,
    "duration_min": 20.76,
    "video_file": "podcast_ep22_20261105_152028.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "The 'It's a Bit...' Blurring: Finding Your Voice Beyond Vague Descriptions",
    "date": "2026-11-06T15:10:24.014781",
    "duration_sec": 1287.45,
    "duration_min": 21.46,
    "video_file": "podcast_ep23_20261106_145515.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 24,
    "topic": "The 'Well...' Wonderland: Escaping Hesitation and Finding Your Fluent Voice",
    "date": "2026-11-07T14:11:44.523974",
    "duration_sec": 1343.23,
    "duration_min": 22.39,
    "video_file": "podcast_ep24_20261107_135150.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 25,
    "topic": "The 'It Is What It Is' Illusion: Saying More Than Nothing for Genuine Connection",
    "date": "2026-11-08T14:29:15.511223",
    "duration_sec": 1329.89,
    "duration_min": 22.16,
    "video_file": "podcast_ep25_20261108_141303.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 26,
    "topic": "The 'Literally' Labyrinth: Navigating Hyperbole Without Losing Credibility",
    "date": "2026-11-09T17:40:45.551723",
    "duration_sec": 1267.73,
    "duration_min": 21.13,
    "video_file": "podcast_ep26_20261109_172201.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 27,
    "topic": "The 'This Is What I Mean...' Maze: Unlocking Clarity When Words Fail You",
    "date": "2026-11-10T15:45:50.570921",
    "duration_sec": 1218.43,
    "duration_min": 20.31,
    "video_file": "podcast_ep27_20261110_153039.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 28,
    "topic": "The 'Like' Labyrinth: Escaping the Filler and Finding Your Authentic Voice",
    "date": "2026-11-12T16:14:26.967940",
    "duration_sec": 1268.13,
    "duration_min": 21.14,
    "video_file": "podcast_ep28_20261112_155518.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 29,
    "topic": "The 'For Example' Fumble: Beyond Basic Illustrations to Compelling Clarity",
    "date": "2026-11-13T15:32:08.647846",
    "duration_sec": 1307.09,
    "duration_min": 21.78,
    "video_file": "podcast_ep29_20261113_151624.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "The 'Could Have, Should Have, Would Have' Hangover: Mastering Past Regrets with Confidence",
    "date": "2026-11-14T14:14:21.996404",
    "duration_sec": 1191.1,
    "duration_min": 19.85,
    "video_file": "podcast_ep30_20261114_140310.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "The 'I Guess...' Ghost: Stop Sounding Undecided and Embrace Your Voice",
    "date": "2026-11-15T14:53:21.912705",
    "duration_sec": 1250.54,
    "duration_min": 20.84,
    "video_file": "podcast_ep31_20261115_143849.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "The 'Uh-huh' Overload: From Passive Nodding to Active Engagement",
    "date": "2026-11-16T17:11:22.879774",
    "duration_sec": 1334.02,
    "duration_min": 22.23,
    "video_file": "podcast_ep32_20261116_165454.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 33,
    "topic": "The 'To Be Honest...' Trap: Ditch the Disclaimer, Speak with True Confidence",
    "date": "2026-11-17T17:01:44.411189",
    "duration_sec": 1254.43,
    "duration_min": 20.91,
    "video_file": "podcast_ep33_20261117_164921.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 34,
    "topic": "The 'At The End Of The Day...' End Game: Cutting Through Clutter for Clearer Communication",
    "date": "2026-11-18T16:40:52.657419",
    "duration_sec": 1284.67,
    "duration_min": 21.41,
    "video_file": "podcast_ep34_20261118_162047.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 35,
    "topic": "The 'Sort Of' Shuffle: Stepping Out of Ambiguity into Clarity",
    "date": "2026-11-19T16:42:02.663631",
    "duration_sec": 1226.93,
    "duration_min": 20.45,
    "video_file": "podcast_ep35_20261119_162922.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 36,
    "topic": "The 'Basically' Black Hole: Escaping Vague Talk for Vibrant Verbiage",
    "date": "2026-11-20T16:22:05.393134",
    "duration_sec": 1347.07,
    "duration_min": 22.45,
    "video_file": "podcast_ep36_20261120_160117.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 37,
    "topic": "The 'So...' Syndrome: From Filler to Fluent Flow",
    "date": "2026-11-21T15:33:22.455844",
    "duration_sec": 1270.85,
    "duration_min": 21.18,
    "video_file": "podcast_ep37_20261121_151443.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 38,
    "topic": "The 'Should Of' Slip-Up: Mastering Past Possibilities & Moving Forward with Confidence",
    "date": "2026-11-22T15:29:50.885530",
    "duration_sec": 1267.41,
    "duration_min": 21.12,
    "video_file": "podcast_ep38_20261122_151153.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 39,
    "topic": "The 'Just' and 'Only' Jumble: Sounding More Confident, Less Apologetic",
    "date": "2026-11-23T19:27:12.875137",
    "duration_sec": 1229.02,
    "duration_min": 20.48,
    "video_file": "podcast_ep39_20261123_190914.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 40,
    "topic": "Saying 'I am fine, thank you' Like a Robot",
    "date": "2026-11-24T19:04:28.960146",
    "duration_sec": 1204.7,
    "duration_min": 20.08,
    "video_file": "podcast_ep40_20261124_184725.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 41,
    "topic": "The 'Kind Of' Quagmire: From Hesitant Hum to Confident Command",
    "date": "2026-11-25T18:06:32.814804",
    "duration_sec": 1223.04,
    "duration_min": 20.38,
    "video_file": "podcast_ep41_20261125_175422.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 42,
    "topic": "The 'Actually, I Mean...' Avalanche: From Awkward Rephrasing to Elegant Eloquence",
    "date": "2026-11-26T17:55:25.453036",
    "duration_sec": 1272.38,
    "duration_min": 21.21,
    "video_file": "podcast_ep42_20261126_173912.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 43,
    "topic": "The 'Ask Me If I Care' Attitude: Saying 'No' Without Burning Bridges",
    "date": "2026-11-27T17:37:44.800378",
    "duration_sec": 1317.17,
    "duration_min": 21.95,
    "video_file": "podcast_ep43_20261127_172237.mp4",
    "platform": "None"
  },
  {
    "episode": 44,
    "topic": "The 'Can I Borrow?' Conundrum: Asking for Favors Smoothly & Politely",
    "date": "2026-11-28T16:19:33.264608",
    "duration_sec": 1253.42,
    "duration_min": 20.89,
    "video_file": "podcast_ep44_20261128_160537.mp4",
    "platform": "None"
  },
  {
    "episode": 45,
    "topic": "The 'What's Up?' Wake-Up Call: From Casual Greetings to Confident Conversations",
    "date": "2026-11-29T16:23:28.291549",
    "duration_sec": 1267.87,
    "duration_min": 21.13,
    "video_file": "podcast_ep45_20261129_160827.mp4",
    "platform": "None"
  },
  {
    "episode": 46,
    "topic": "The 'I'm Not Sure' Slump: From Hesitation to Confident Declarations",
    "date": "2026-11-30T20:24:37.907912",
    "duration_sec": 1236.65,
    "duration_min": 20.61,
    "video_file": "podcast_ep46_20261130_200647.mp4",
    "platform": "None"
  },
  {
    "episode": 47,
    "topic": "The 'What Do You Mean?' Minefield: Asking for Clarity Without Sounding Annoyed",
    "date": "2026-12-02T04:29:44.470949",
    "duration_sec": 1305.86,
    "duration_min": 21.76,
    "video_file": "podcast_ep47_20261202_041430.mp4",
    "platform": "None"
  },
  {
    "episode": 48,
    "topic": "The 'Make' vs 'Do' Showdown",
    "date": "2026-12-03T09:10:47.623745",
    "duration_sec": 1318.51,
    "duration_min": 21.98,
    "video_file": "podcast_ep48_20261203_085256.mp4",
    "platform": "None"
  },
  {
    "episode": 49,
    "topic": "The 'You Know' Nuance: From Filler Filler to Fluent Friendliness",
    "date": "2026-12-04T16:08:04.727189",
    "duration_sec": 1247.23,
    "duration_min": 20.79,
    "video_file": "podcast_ep49_20261204_155033.mp4",
    "platform": "None"
  },
  {
    "episode": 50,
    "topic": "The 'No Worries!' Nuance: Mastering Casual 'It's Okay' with Native Polish",
    "date": "2026-12-05T16:33:12.647031",
    "duration_sec": 1333.54,
    "duration_min": 22.23,
    "video_file": "podcast_ep50_20261205_161531.mp4",
    "platform": "None"
  },
  {
    "episode": 51,
    "topic": "The 'Going To' vs. 'Going To Be' Gambit: Future Tense Without the Tension",
    "date": "2026-12-06T16:34:13.097845",
    "duration_sec": 1228.85,
    "duration_min": 20.48,
    "video_file": "podcast_ep51_20261206_161648.mp4",
    "platform": "None"
  },
  {
    "episode": 52,
    "topic": "The 'It's Like...' Slip-Up: From Vague Comparisons to Vivid Descriptions",
    "date": "2026-12-07T21:06:06.915824",
    "duration_sec": 1235.16,
    "duration_min": 20.59,
    "video_file": "podcast_ep52_20261207_205149.mp4",
    "platform": "None"
  },
  {
    "episode": 53,
    "topic": "The 'I'm Trying My Best' Excuse: From Apology to Authority",
    "date": "2026-12-08T19:41:31.615296",
    "duration_sec": 1281.6,
    "duration_min": 21.36,
    "video_file": "podcast_ep53_20261208_192704.mp4",
    "platform": "None"
  },
  {
    "episode": 54,
    "topic": "The 'Could You Repeat That?' Reflex: From Confused Blinking to Confident Clarification",
    "date": "2026-12-09T22:31:07.528738",
    "duration_sec": 1235.35,
    "duration_min": 20.59,
    "video_file": "podcast_ep54_20261209_221547.mp4",
    "platform": "None"
  },
  {
    "episode": 55,
    "topic": "The 'Can You Hear Me?' Conundrum: Mastering Online Communication Glitches",
    "date": "2026-12-11T00:11:07.636838",
    "duration_sec": 1258.15,
    "duration_min": 20.97,
    "video_file": "podcast_ep55_20261210_235641.mp4",
    "platform": "None"
  },
  {
    "episode": 56,
    "topic": "The 'Perfectly Imperfect' Pronunciation: Owning Your Accent with Confidence",
    "date": "2026-12-12T00:39:32.239679",
    "duration_sec": 1304.97,
    "duration_min": 21.75,
    "video_file": "podcast_ep56_20261212_002202.mp4",
    "platform": "None"
  },
  {
    "episode": 57,
    "topic": "The 'It Depends' Dilemma: From Vague Answers to Confident, Contextual Clarity",
    "date": "2026-12-12T23:11:16.995752",
    "duration_sec": 1212.17,
    "duration_min": 20.2,
    "video_file": "podcast_ep57_20261212_230002.mp4",
    "platform": "None"
  },
  {
    "episode": 58,
    "topic": "The 'I Think...' Tangle: From Hesitation to Assertive Expression",
    "date": "2026-12-13T22:55:42.148769",
    "duration_sec": 1228.73,
    "duration_min": 20.48,
    "video_file": "podcast_ep58_20261213_224417.mp4",
    "platform": "None"
  },
  {
    "episode": 59,
    "topic": "The 'You Should Have Told Me!' Nightmare: Turning Past Grievances into Graceful Conversations",
    "date": "2026-12-15T03:35:55.076652",
    "duration_sec": 1141.32,
    "duration_min": 19.02,
    "video_file": "podcast_ep59_20261215_032550.mp4",
    "platform": "None"
  },
  {
    "episode": 60,
    "topic": "The 'For Example' Fumble: From 'Like' to 'Legit' Explanations",
    "date": "2026-12-16T03:09:32.745155",
    "duration_sec": 1199.13,
    "duration_min": 19.99,
    "video_file": "podcast_ep60_20261216_025312.mp4",
    "platform": "None"
  },
  {
    "episode": 61,
    "topic": "The 'I Will Be There' Bluff: From Vague Promises to Reliable Commitments",
    "date": "2026-12-16T18:04:21.374447",
    "duration_sec": 1207.22,
    "duration_min": 20.12,
    "video_file": "podcast_ep61_20261216_175241.mp4",
    "platform": "None"
  },
  {
    "episode": 62,
    "topic": "The 'What's the Big Deal?' Slip-Up: Turning Small Talk into Significant Statements",
    "date": "2026-12-17T14:22:21.325634",
    "duration_sec": 1348.51,
    "duration_min": 22.48,
    "video_file": "podcast_ep62_20261217_140654.mp4",
    "platform": "None"
  },
  {
    "episode": 63,
    "topic": "The 'Um...' Undercurrent: Drowning Out Hesitation for Effortless Flow",
    "date": "2026-12-18T14:02:36.315235",
    "duration_sec": 1231.97,
    "duration_min": 20.53,
    "video_file": "podcast_ep63_20261218_134434.mp4",
    "platform": "None"
  },
  {
    "episode": 64,
    "topic": "The 'Could I Maybe Possibly' Maze: Unlocking Directness with Kindness",
    "date": "2026-12-19T13:18:31.315262",
    "duration_sec": 1327.68,
    "duration_min": 22.13,
    "video_file": "podcast_ep64_20261219_130351.mp4",
    "platform": "None"
  },
  {
    "episode": 65,
    "topic": "Over-Apologizing in English",
    "date": "2026-12-20T13:27:16.350567",
    "duration_sec": 1316.47,
    "duration_min": 21.94,
    "video_file": "podcast_ep65_20261220_130933.mp4",
    "platform": "None"
  },
  {
    "episode": 66,
    "topic": "The 'Whatever!' Whisper: From Dismissive to Diplomatic Responses",
    "date": "2026-12-21T17:00:09.517011",
    "duration_sec": 1217.71,
    "duration_min": 20.3,
    "video_file": "podcast_ep66_20261221_164616.mp4",
    "platform": "None"
  },
  {
    "episode": 67,
    "topic": "The 'Sorry, I Don't Understand' Spiral: From Confusion to Clarity with Confidence",
    "date": "2026-12-22T15:09:58.585580",
    "duration_sec": 1271.3,
    "duration_min": 21.19,
    "video_file": "podcast_ep67_20261222_145321.mp4",
    "platform": "None"
  },
  {
    "episode": 68,
    "topic": "The 'Too Much' Trap: Saying 'Enough' Without Sounding Rude",
    "date": "2026-12-23T15:05:04.470202",
    "duration_sec": 1282.03,
    "duration_min": 21.37,
    "video_file": "podcast_ep68_20261223_144509.mp4",
    "platform": "None"
  },
  {
    "episode": 69,
    "topic": "The 'So, Like...' Symphony: From Filler Frenzy to Fluent Flow",
    "date": "2026-12-24T14:59:56.830726",
    "duration_sec": 1253.54,
    "duration_min": 20.89,
    "video_file": "podcast_ep69_20261224_144536.mp4",
    "platform": "None"
  },
  {
    "episode": 70,
    "topic": "The 'My Bad' Moment: Owning Your Oopsies with Grace and Gusto",
    "date": "2026-12-25T14:52:21.463385",
    "duration_sec": 1260.53,
    "duration_min": 21.01,
    "video_file": "podcast_ep70_20261225_143825.mp4",
    "platform": "None"
  },
  {
    "episode": 71,
    "topic": "The 'Just Sayin'' Slip-Up: From Passive Aggression to Polite Persuasion",
    "date": "2026-12-26T14:14:39.120044",
    "duration_sec": 1252.41,
    "duration_min": 20.87,
    "video_file": "podcast_ep71_20261226_140303.mp4",
    "platform": "None"
  },
  {
    "episode": 72,
    "topic": "The 'Is It Just Me?' Inquiry: Navigating Shared Experiences & Avoiding Social Awkwardness",
    "date": "2026-12-27T14:38:42.079628",
    "duration_sec": 1222.13,
    "duration_min": 20.37,
    "video_file": "podcast_ep72_20261227_142136.mp4",
    "platform": "None"
  },
  {
    "episode": 73,
    "topic": "The 'Actually...' Antidote: Polite Corrections Without the Sting",
    "date": "2026-12-28T17:50:48.546817",
    "duration_sec": 1248.93,
    "duration_min": 20.82,
    "video_file": "podcast_ep73_20261228_173839.mp4",
    "platform": "None"
  },
  {
    "episode": 74,
    "topic": "The 'Kind Of' Quandary: From Vague Vagueness to Vivid Verbiage",
    "date": "2026-12-29T15:56:03.313354",
    "duration_sec": 1274.35,
    "duration_min": 21.24,
    "video_file": "podcast_ep74_20261229_154238.mp4",
    "platform": "None"
  },
  {
    "episode": 75,
    "topic": "The 'Let's Sync Up' Shuffle: Mastering Collaborative English Without the Chaos",
    "date": "2026-12-30T15:13:07.152156",
    "duration_sec": 1266.58,
    "duration_min": 21.11,
    "video_file": "podcast_ep75_20261230_145831.mp4",
    "platform": "None"
  },
  {
    "episode": 76,
    "topic": "The 'You See?' Symphony: From Confusing Fillers to Confident Connections",
    "date": "2026-12-31T15:30:13.437883",
    "duration_sec": 1299.89,
    "duration_min": 21.66,
    "video_file": "podcast_ep76_20261231_151152.mp4",
    "platform": "None"
  },
  {
    "episode": 77,
    "topic": "The 'As Soon As Possible' Tightrope: Balancing Urgency and Politeness",
    "date": "2027-01-01T15:53:50.295707",
    "duration_sec": 1302.98,
    "duration_min": 21.72,
    "video_file": "podcast_ep77_20270101_154232.mp4",
    "platform": "None"
  },
  {
    "episode": 78,
    "topic": "The 'Basically...' Blindspot: From Filler to Focused Clarity",
    "date": "2027-01-02T14:39:10.726553",
    "duration_sec": 1242.69,
    "duration_min": 20.71,
    "video_file": "podcast_ep78_20270102_142143.mp4",
    "platform": "None"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
