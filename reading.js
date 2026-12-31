/* Pronunciation notes for the lesson corpus. Keys are complete surface forms.
   Keep spelling, inflection and sound changes separate. */
const readingSteps=(()=>{
const table=s=>Object.fromEntries(s.trim().split('\n').map(line=>{const [key,...values]=line.split('|');return [key,values.length===1?values[0]:values]}));
const forms=table(`
안녕하세요|안녕하다 → 안녕하- + -세요（礼貌问候）
보고|보다 → 보- + -고（接 싶다 表示想见）
싶었어요|싶다 → 싶- + -었-（过去）+ -어요
불러요|부르다 → 부르- + -어요 → 불러요（르 不规则，前面加 ㄹ，르 变 러）
사랑해요|사랑하다 → 사랑하- + -여요 → 사랑해요
고마워요|고맙다 → 고맙- + -어요 → 고마우- + -어요 → 고마워요（ㅂ 不规则）
행복해요|행복하다 → 행복하- + -여요 → 행복해요
좋아요|좋다 → 좋- + -아요
알아요|알다 → 알- + -아요
질러요|지르다 → 지르- + -어요 → 질러요（르 不规则）
응원해|응원하다 → 응원하- + -여 → 응원해
줘서|주다 → 주- + -어서 → 주어서 → 줘서
주세요|주다 → 주- + -세요（请求）
준비됐어요|준비되다 → 준비되- + -었- + -어요 → 준비되었어요 → 준비됐어요
와|오다 → 오- + -아 → 와
좋은|좋다 → 좋- + -은（修饰名词）
같아요|같다 → 같- + -아요
기대해|기대하다 → 기대하- + -여 → 기대해
만나요|만나다 → 만나- + -아요 → 만나요（ㅏ 合并）
빨라요|빠르다 → 빠르- + -아요 → 빨라요（르 不规则）
노래해요|노래하다 → 노래하- + -여요 → 노래해요
일어나세요|일어나다 → 일어나- + -세요
찍어요|찍다 → 찍- + -어요
싶어요|싶다 → 싶- + -어요
먹어요|먹다 → 먹- + -어요
가요|가다 → 가- + -아요 → 가요
와요|오다 → 오- + -아요 → 와요
제|저 + 의 → 저의 → 제（我的）
마셔요|마시다 → 마시- + -어요 → 마셔요
쉬어요|쉬다 → 쉬- + -어요
갔어요|가다 → 가- + -았- + -어요 → 갔어요
나아요|낫다 → 낫- + -아요 → 나아요（ㅅ 不规则，去掉 ㅅ）
끝났어요|끝나다 → 끝나- + -았- + -어요 → 끝났어요
기다려|기다리다 → 기다리- + -어 → 기다려
바빠서|바쁘다 → 바쁘- + -아서 → 바빠서（去 ㅡ）
많이|많다 → 많- + -이（副词）
공연이라고|공연 + 이다 → 공연 + 이- + -라고（引用）
만날|만나다 → 만나- + -ㄹ → 만날
있어요|있다 → 있- + -어요
춤춰요|춤추다 → 춤추- + -어요 → 춤춰요
갈|가다 → 가- + -ㄹ → 갈
읽을|읽다 → 읽- + -을
함께해요|함께하다 → 함께하- + -여요 → 함께해요
일해요|일하다 → 일하- + -여요 → 일해요
한|하나 → 한（量词前）
기다리세요|기다리다 → 기다리- + -세요
앉으세요|앉다 → 앉- + -으세요
크게|크다 → 크- + -게
응원해요|응원하다 → 응원하- + -여요 → 응원해요
없으니까|없다 → 없- + -으니까（原因）
세|셋 → 세（量词前）
왔어요|오다 → 오- + -았- + -어요 → 왔어요
없어요|없다 → 없- + -어요
작은|작다 → 작- + -은
오세요|오다 → 오- + -세요
계세요|계시다 → 계시- + -어요 → 계세요（敬语常用形式）
끝나지|끝나다 → 끝나- + -지
않았어요|않다 → 않- + -았- + -어요
가지|가다 → 가- + -지（接否定）
않아요|않다 → 않- + -아요
들어|듣다 → 듣- + -어 → 들어（ㄷ 不规则，ㄷ 变 ㄹ）
보세요|보다 → 보- + -세요
먹어|먹다 → 먹- + -어
봐요|보다 → 보- + -아요 → 봐요
있으면|있다 → 있- + -으면（如果）
오면|오다 → 오- + -면（如果）
멀지만|멀다 → 멀- + -지만（虽然）
바쁘지만|바쁘다 → 바쁘- + -지만（虽然）
공부해요|공부하다 → 공부하- + -여요 → 공부해요
들으면서|듣다 → 듣- + -으면서 → 들으면서（ㄷ 变 ㄹ）
걸어요|걷다 → 걷- + -어요 → 걸어요（ㄷ 变 ㄹ）
노래하면서|노래하다 → 노래하- + -면서（一边）
춰요|추다 → 추- + -어요 → 춰요
출발하기|출발하다 → 출발하- + -기（动作名词化）
확인하세요|확인하다 → 확인하- + -세요
도착한|도착하다 → 도착하- + -ㄴ → 도착한
전화하세요|전화하다 → 전화하- + -세요
보려고|보다 → 보- + -려고（目的）
사려고|사다 → 사- + -려고（目的）
섰어요|서다 → 서- + -었- + -어요 → 섰어요
넓다고|넓다 → 넓- + -다고（转述）
해요|하다 → 하- + -여요 → 해요
가깝다고|가깝다 → 가깝- + -다고（转述）
찾느라고|찾다 → 찾- + -느라고（忙于）
놓쳤어요|놓치다 → 놓치- + -었- + -어요 → 놓쳤어요
찍느라고|찍다 → 찍- + -느라고（忙于）
봤어요|보다 → 보- + -았- + -어요 → 봤어요
좋아하게|좋아하다 → 좋아하- + -게
됐어요|되다 → 되- + -었- + -어요 → 되었어요 → 됐어요
배우게|배우다 → 배우- + -게
아니라|아니다 → 아니- + -라
잘할|잘하다 → 잘하- + -ㄹ → 잘할
뿐만|뿐 + 만（只）
오더라도|오다 → 오- + -더라도（即使）
계속됩니다|계속되다 → 계속되- + -ㅂ니다 → 계속됩니다
늦더라도|늦다 → 늦- + -더라도（即使）
매진돼서|매진되다 → 매진되- + -어서 → 매진되어서 → 매진돼서
돌아갈|돌아가다 → 돌아가- + -ㄹ → 돌아갈
없었어요|없다 → 없- + -었- + -어요
기다릴|기다리다 → 기다리- + -ㄹ → 기다릴
비해|비하다 → 비하- + -여 → 비해
늘었다|늘다 → 늘- + -었- + -다
늘어남에|늘어나다 → 늘어나- + -ㅁ → 늘어남 + 에
따라|따르다 → 따르- + -아 → 따라（去 ㅡ）
높아졌다고|높아지다 → 높아지- + -었- + -다고 → 높아졌다고
볼|보다 → 보- + -ㄹ → 볼
중요하다고|중요하다 → 중요하- + -다고
입어요|입다 → 입- + -어요
피어요|피다 → 피- + -어요
협력해요|협력하다 → 협력하- + -여요 → 협력해요
축하해요|축하하다 → 축하하- + -여요 → 축하해요
나요|나다 → 나- + -아요 → 나요
감사합니다|감사하다 → 감사하- + -ㅂ니다 → 감사합니다
먹을|먹다 → 먹- + -을
기뻐서|기쁘다 → 기쁘- + -어서 → 기뻐서（去 ㅡ）
웃어요|웃다 → 웃- + -어요
싶어서|싶다 → 싶- + -어서
전화해요|전화하다 → 전화하- + -여요 → 전화해요
오니까|오다 → 오- + -니까（原因）
가져가요|가져가다 → 가져가- + -아요 → 가져가요
어때요|어떻다 → 어떻- + -어요 → 어때요（ㅎ 不规则）
이렇게|이렇다 → 이렇- + -게
반갑게|반갑다 → 반갑- + -게
맞아주셔서|맞다 → 맞- + -아 + 주- + -시- + -어서 → 맞아주셔서
너무너무|너무 + 너무（重复加强语气）
행복한|행복하다 → 행복하- + -ㄴ → 행복한
보내봐요|보내다 → 보내- + -어 → 보내 + 봐요（보아 → 봐）
함께한|함께하다 → 함께하- + -ㄴ → 함께한
즐거우셨나요|즐겁다 → 즐거우-（ㅂ 不规则）+ -시- + -었- + -나요 → 즐거우셨나요
파악하셨나요|파악하다 → 파악하- + -시- + -었- + -나요 → 파악하셨나요
고생하셨다는|고생하다 → 고생하- + -시- + -었- + -다는 → 고생하셨다는
찍읍시다|찍다 → 찍- + -읍시다（一起做）
가볼까요|가다 → 가- + -아 → 가 + 보- + -ㄹ까요 → 가볼까요
다같이|다 + 같이（通常分写）
했잖아요|하다 → 하- + -였- + -잖아요 → 했잖아요
재밌게|재밌다 → 재밌- + -게
즐기려면|즐기다 → 즐기- + -려면
안전하게|안전하다 → 안전하- + -게
즐겨야|즐기다 → 즐기- + -어야 → 즐겨야
되겠죠|되다 → 되- + -겠- + -지요 → 되겠죠
좋은데|좋다 → 좋- + -은데
다들|다 + 들（大家）
마시고|말다 → 마-（ㄹ 脱落）+ -시- + -고
응원해주셨으면|응원하다 → 응원해 + 주- + -시- + -었- + -으면 → 응원해주셨으면
좋겠고|좋다 → 좋- + -겠- + -고
힘들|힘들다 → 힘들- + -ㄹ（已有 ㄹ，不重复）
지칠|지치다 → 지치- + -ㄹ → 지칠
있잖아요|있다 → 있- + -잖아요
`);
const changes=table(`
밭|받|音节末的 ㅌ 收成 ㄷ
옷|옫|音节末的 ㅅ 读作 ㄷ
좋습니다|조씀니다|ㅎ 后的 ㅅ 紧音化为 ㅆ，ㅂ 遇 ㄴ 鼻音化为 ㅁ
싶었어요|시퍼써요|连音 · ㅍ 移到 어 前，ㅆ 移到下一个 어 前
텐션이|텐셔니|连音 · ㄴ 移到 이 前
전에|저네|连音 · ㄴ 移到 에 前
같이|가치|口盖音化 · ㅌ 遇后缀 이 读 ㅊ
행복해요|행보캐요|送气化 · ㄱ + ㅎ → ㅋ
기분이|기부니|连音 · ㄴ 移到 이 前
좋아요|조아요|ㅎ 脱落 · 元音词尾前不读 ㅎ
많이|마니|ㅎ 脱落后 ㄴ 连到 이
알아요|아라요|连音 · ㄹ 移到 아 前
박수|박쑤|紧音化 · ㄱ 后的 ㅅ → ㅆ
준비됐어요|준비돼써요|连音 · ㅆ 移到 어 前
좋은|조은|ㅎ 脱落
것|걷|在辅音前，收音 ㅅ 读作 ㄷ
같아요|가타요|连音 · ㅌ 移到 아 前
다음에|다으메|连音 · ㅁ 移到 에 前
시간이|시가니|连音 · ㄴ 移到 이 前
함께|함께|ㄲ 本身就是紧音
일어나세요|이러나세요|连音 · ㄹ 移到 어 前
찍어요|찌거요|连音 · ㄱ 移到 어 前
싶어요|시퍼요|连音 · ㅍ 移到 어 前
밥을|바블|连音 · ㅂ 移到 으 前
먹어요|머거요|连音 · ㄱ 移到 어 前
오늘은|오느른|连音 · ㄹ 移到 으 前
물을|무를|连音 · ㄹ 移到 으 前
집에서|지베서|连音 · ㅂ 移到 에 前
집에|지베|连音 · ㅂ 移到 에 前
갔어요|가써요|连音 · ㅆ 移到 어 前
오늘이|오느리|连音 · ㄹ 移到 이 前
못|몯|收音 ㅅ 在辅音前读 ㄷ
끝났어요|끈나써요|ㅌ 先归为 ㄷ，遇 ㄴ 鼻音化为 ㄴ，再把 ㅆ 连到 어
있어요|이써요|连音 · ㅆ 移到 어 前
먹고|먹꼬|紧音化 · ㄱ 后的 ㄱ → ㄲ
글을|그를|连音 · ㄹ 移到 으 前
읽을|일글|双收音连音 · ㄹ 留下，ㄱ 移到 으 前
저녁까지|저녁까지|까지 本身以紧音 ㄲ 开头
일해요|일해요|保留 ㄹ 与 ㅎ 的读法
앉으세요|안즈세요|双收音连音 · ㄴ 留下，ㅈ 移到 으 前
날이니까|나리니까|连音 · ㄹ 移到 이 前
없으니까|업쓰니까|双收音连音 · ㅂ 留下，ㅅ 移到 으 前读 ㅆ
왔어요|와써요|连音 · ㅆ 移到 어 前
원이에요|워니에요|连音 · ㄴ 移到 이 前
삼월이에요|사뭐리에요|连音 · ㅁ 移到 월 前，ㄹ 移到 이 前
없어요|업써요|双收音连音 · ㅂ 留下，ㅅ 移到 어 前读 ㅆ
작은|자근|连音 · ㄱ 移到 으 前
선생님이|선생니미|连音 · ㅁ 移到 이 前
끝나지|끈나지|ㅌ 归为 ㄷ，遇 ㄴ 鼻音化为 ㄴ
않았어요|아나써요|ㅎ 脱落，ㄴ 与 ㅆ 分别连到后面的元音
않아요|아나요|ㅎ 脱落，ㄴ 连到 아
음식을|음시글|连音 · ㄱ 移到 으 前
먹어|머거|连音 · ㄱ 移到 어 前
있으면|이쓰면|连音 · ㅆ 移到 으 前
음악을|으마글|连音 · ㅁ、ㄱ 分别移到后面的元音前
걸어요|거러요|连音 · 变形后的 ㄹ 移到 어 前
춤을|추믈|连音 · ㅁ 移到 으 前
확인하세요|화긴하세요|连音 · ㄱ 移到 이 前
도착한|도차칸|送气化 · ㄱ + ㅎ → ㅋ
줄을|주를|连音 · ㄹ 移到 으 前
섰어요|서써요|连音 · ㅆ 移到 어 前
넓다고|널따고|ㄼ 留 ㄹ，后面的 ㄷ 紧音化为 ㄸ
역이|여기|连音 · ㄱ 移到 이 前
가깝다고|가깝따고|紧音化 · ㅂ 后的 ㄷ → ㄸ
찾느라고|찬느라고|ㅈ 归为 ㄷ，遇 ㄴ 鼻音化为 ㄴ
첫|첟|收音 ㅅ 在辅音前读 ㄷ
곡을|고글|连音 · ㄱ 移到 으 前
놓쳤어요|노쳐써요|ㅎ 遇 ㅊ 不另发音，ㅆ 连到 어
사진을|사지늘|连音 · ㄴ 移到 으 前
찍느라고|찡느라고|鼻音化 · ㄱ 遇 ㄴ → ㅇ
봤어요|봐써요|连音 · ㅆ 移到 어 前
좋아하게|조아하게|좋 后接元音，收音 ㅎ 脱落
됐어요|돼써요|连音 · ㅆ 移到 어 前
한국어를|한구거를|连音 · ㄱ 移到 어 前
계속됩니다|계속뙴니다|紧音化 · ㄱ 后 ㄷ → ㄸ，再鼻音化 · ㅂ + ㄴ → ㅁ + ㄴ
늦더라도|늗떠라도|ㅈ 归为 ㄷ，后面的 ㄷ 紧音化为 ㄸ
수밖에|수바께|连音 · ㄲ 移到 에 前
없었어요|업써써요|ㅄ 留 ㅂ，ㅅ 连读为 ㅆ，었 的 ㅆ 再连到 어
작년에|장녀네|ㄱ 遇 ㄴ 鼻音化为 ㅇ，ㄴ 连到 에
관객이|관개기|连音 · ㄱ 移到 이 前
늘었다|느럳따|ㄹ 连到 어，ㅆ 归为 ㄷ，后面的 ㄷ 紧音化
백오십|배고십|连读 · ㄱ 移到 오 前
늘어남에|느러나메|连音 · ㄹ、ㅁ 分别移到后面的元音前
횟수도|회쑤도|间音 ㅅ · 后面的 ㅅ 紧音化（也可读 횓쑤도）
지역에|지여게|连音 · ㄱ 移到 에 前
가격이|가겨기|连音 · ㄱ 移到 이 前
관심이|관시미|连音 · ㅁ 移到 이 前
높아졌다고|노파젇따고|ㅍ 连到 아，졌 的 ㅆ 归为 ㄷ，ㄷ 紧音化
있다|읻따|셨 的收音 ㅆ 在辅音前读 [ㄷ]，后面 다 开头的 ㄷ 紧读为 [ㄸ]
옷을|오슬|连音 · ㅅ 移到 으 前
입어요|이버요|连音 · ㅂ 移到 어 前
꽃이|꼬치|连音 · ㅊ 移到 이 前
밭에|바테|连音 · ㅌ 移到 에 前
책을|채글|连音 · ㄱ 移到 으 前
읽고|일꼬|双收音 ㄺ 在 ㄱ 前保留 ㄹ，词尾 ㄱ 紧音化为 ㄲ
입니다|임니다|鼻音化 · ㅂ 遇 ㄴ 读 ㅁ，读作 imnida
마이입니다|마이임니다|鼻音化 · ㅂ 遇 ㄴ 读 ㅁ。입니다 → [임니다] → imnida
공연이라고|공여니라고|连音 · ㄴ 移到 이 前
협력해요|혐녀캐요|ㄹ 先变 ㄴ，ㅂ 再变 ㅁ，ㄱ + ㅎ 送气化为 ㅋ
설날에|설라레|流音化 · ㄹ + ㄴ → ㄹ + ㄹ，末尾 ㄹ 连到 에
축하해요|추카해요|送气化 · ㄱ + ㅎ → ㅋ
서울역에서|서울려게서|서울 + 역 加 ㄴ，再流音化为 ㄹ，ㄱ 连到 에
콧물이|콘무리|ㅅ 归为 ㄷ，遇 ㅁ 鼻音化为 ㄴ，ㄹ 连到 이
감사합니다|감사함니다|鼻音化 · 합니다 → [함니다]，ㅂ 遇 ㄴ 读 ㅁ
먹을|머글|连音 · ㄱ 移到 으 前
학교에서|학꾜에서|紧音化 · ㄱ 后的 ㄱ → ㄲ
웃어요|우서요|连音 · ㅅ 移到 어 前
싶어서|시퍼서|连音 · ㅍ 移到 어 前
우산을|우사늘|连音 · ㄴ 移到 으 前
가져가요|가저가요|져 在这里读 저
에스파입니다|에스파임니다|鼻音化 · ㅂ 遇 ㄴ 读 ㅁ。입니다 → [임니다] → imnida
이렇게|이러케|送气化 · ㅎ + ㄱ → ㅋ
반갑게|반갑께|紧音化 · ㅂ 后的 ㄱ → ㄲ
맞아주셔서|마자주셔서|连音 · ㅈ 移到 아 前
저희|저히|辅音开头的 희 读 히
투어의|투어에|助词 의 在口语里也可读 에
마지막이거든요|마지마기거든요|ㄱ 连到 이
저희랑|저히랑|희 读 히
재밌고|재믿꼬|ㅆ 归为 ㄷ，ㄱ 紧音化为 ㄲ
행복한|행보칸|送气化 · ㄱ + ㅎ → ㅋ
저희와|저히와|희 读 히
즐거우셨나요|즐거우션나요|ㅆ 归为 ㄷ，遇 ㄴ 鼻音化为 ㄴ
파악하셨나요|파아카션나요|ㄱ + ㅎ → ㅋ，ㅆ 归为 ㄷ 后遇 ㄴ 变 ㄴ
고생하셨다는|고생하셛따는|ㅆ 归为 ㄷ，ㄷ 紧音化为 ㄸ
말을|마를|连音 · ㄹ 移到 으 前
찍읍시다|찌급씨다|ㄱ 连到 으，ㅂ 后的 ㅅ 紧音化
다같이|다가치|口盖音化 · ㅌ + 이 → 치
저희가|저히가|희 读 히
했잖아요|핻짜나요|ㅆ 归为 ㄷ，ㅈ 紧音化，ㅎ 脱落后 ㄴ 连到 아
재밌게|재믿께|ㅆ 归为 ㄷ，ㄱ 紧音化为 ㄲ
되겠죠|되겓쪼|ㅆ 归为 ㄷ，ㅈ 紧音化，죠 的元音读 ㅗ
좋은데|조은데|ㅎ 脱落
응원해주셨으면|응원해주셔쓰면|连音 · ㅆ 移到 으 前
좋겠고|조켇꼬|ㅎ + ㄱ → ㅋ，ㅆ 归为 ㄷ，ㄱ 紧音化
사실은|사시른|连音 · ㄹ 移到 으 前
있고|읻꼬|ㅆ 归为 ㄷ，ㄱ 紧音化为 ㄲ
있잖아요|읻짜나요|ㅆ 归为 ㄷ，ㅈ 紧音化，ㅎ 脱落后 ㄴ 连到 아
`);
// Keep the accepted pronunciation and its explanation together.
const initial='g kk n d tt r m b pp s ss _ j jj ch k t p h'.split(' ');
const vowel='a ae ya yae eo e yeo ye o wa wae oe yo u wo we wi yu eu ui i'.split(' ');
function roman(spoken){
 let last='',out='';
 for(const c of spoken){
  const n=c.charCodeAt(0)-44032,lead=Math.floor(n/588),tail=n%28;
  const start=lead===11?'':lead===5&&last==='l'?'l':initial[lead];
  last=({0:'',1:'k',4:'n',7:'t',8:'l',16:'m',17:'p',21:'ng'})[tail];
  if(last===undefined)throw Error('未处理收音 '+spoken);
  out+=start+vowel[Math.floor(n/28)%21]+last;
 }
 return out;
}
// Explain contraction separately from the pronunciation of the written form.
const joining=table(`
가요|가다 去掉 다，留下 가-。末尾元音 ㅏ，选 -아요。|가 + 아요 → 가아요（只展示拼接过程）|没有收音，两个 ㅏ 合为一个。实际写 가요。
만나요|만나다 去掉 다，留下 만나-。末尾元音 ㅏ，选 -아요。|만나 + 아요 → 만나아요（只展示拼接过程）|相邻的 ㅏ 合并，写 만나요。
나요|나다 → 나-，末尾是 ㅏ，选 -아요。|나 + 아요 → 나아요（这里只展示拼接）→ 나요。不同于 낫다 的 나아요。
와요|오다 → 오-，元音 ㅗ，选 -아요。|오 + 아요 → 오아요 → 와요（ㅗ + ㅏ → ㅘ）。
봐요|보다 → 보-，元音 ㅗ，选 -아요。|보 + 아요 → 보아요 → 봐요（ㅗ + ㅏ → ㅘ）。
갔어요|가다 → 가-，元音 ㅏ，过去用 -았-。|가 + 았 + 어요 → 가았어요（仅拆解）→ 갔어요。两个 ㅏ 合并，保留收音 ㅆ。
왔어요|오다 → 오-，元音 ㅗ，过去用 -았-。|오 + 았 + 어요 → 오았어요 → 왔어요。ㅗ + ㅏ → ㅘ，保留 ㅆ。
봤어요|보다 → 보-，元音 ㅗ，过去用 -았-。|보 + 았 + 어요 → 보았어요 → 봤어요（ㅗ + ㅏ → ㅘ）。
마셔요|마시다 → 마시-，末尾 ㅣ，选 -어요。|마시 + 어요 → 마시어요 → 마셔요（ㅣ + ㅓ → ㅕ）。
기다려|기다리다 → 기다리-，末尾 ㅣ，选 -어。|기다리 + 어 → 기다리어 → 기다려（ㅣ + ㅓ → ㅕ）。
줘서|주다 → 주-，元音 ㅜ，选 -어서。|주 + 어서 → 주어서 → 줘서（ㅜ + ㅓ → ㅝ）。
나아요|낫다 → 낫-，元音 ㅏ，选 -아요。|ㅅ 不规则，在元音前去 ㅅ → 나 + 아요。这里两个 ㅏ 分开保留，写 나아요。
고마워요|고맙다 → 고맙-。ㅂ 不规则，遇元音时 ㅂ 变 우。|고마우 + 어요 → 고마우어요 → 고마워요（ㅜ + ㅓ → ㅝ）。
바빠서|바쁘다 → 바쁘-。去掉末尾 ㅡ，看前一个音节 바 的 ㅏ，选 -아서。|바ㅃ + 아서 → 바빠서。
기뻐서|기쁘다 → 기쁘-。去掉 ㅡ，看 기 的 ㅣ，选 -어서。|기ㅃ + 어서 → 기뻐서。
빨라요|빠르다 → 빠르-。르 不规则，看 빠 的 ㅏ，选 -아요。|빠 加收音 ㄹ → 빨。르 和词尾结合，变成 라요。빨 + 라요 → 빨라요。
불러요|부르다 → 부르-。르 不规则，看 부 的 ㅜ，选 -어요。|부 加收音 ㄹ → 불。르 和词尾结合，变成 러요。불 + 러요 → 불러요。
질러요|지르다 → 지르-。르 不规则，看 지 的 ㅣ，选 -어요。|지 加收音 ㄹ → 질。르 和词尾结合，变成 러요。질 + 러요 → 질러요。
읽고|읽다 去掉 다，留下 읽-。|-고 连接动作，不按元音选择。읽 + 고 → 읽고。
읽을|읽다 → 읽-，有双收音 ㄺ，选 -을。|읽 + 을 → 읽을。
거예요|것 → 거（口语）。거 没有收音，接 예요 → 거예요。
`);
const formNotes={
 '세요':'词干没有收音，用礼貌敬语结尾 -세요。',
 '으세요':'词干有普通收音，用礼貌敬语结尾 -으세요。',
 '은':'形容词词干有普通收音，用 -은 修饰后面的名词。',
 '을':'词干有普通收音，用 -을 修饰后面的名词。',
 '으니까':'有普通收音，用 -으니까 表示原因。',
 '니까':'没有收音，用 -니까 表示原因。',
 '으면':'有普通收音，用 -으면 表示条件。',
 '면':'没有收音，用 -면 表示条件。',
 '려고':'没有收音，用 -려고 表示目的。',
 '면서':'没有收音，用 -면서 表示同时进行。',
 '고':'直接接 -고，具体意思看后面接的词。',
 '지':'接 -지，后接 않다 表示否定。',
 '게':'接 -게，说明方式或与后面的动词搭配。',
 '기':'接 -기，把动作当作一件事来讲。',
 '지만':'接 -지만，表示“虽然……但是……”。',
 '더라도':'接 -더라도，表示“即使……也……”。',
 '느라고':'接 -느라고，说明忙着做某事造成的结果。',
 '다고':'形容词后接 -다고，引出转述或判断。',
 '습니다':'有普通收音，正式陈述用 -습니다。',
 '읍시다':'有普通收音，用 -읍시다 提议一起行动。',
 '려면':'没有收音，用 -려면 表示“如果想……”。',
 '은데':'形容词词干有普通收音，用 -은데 交代背景。',
 '잖아요':'用 -잖아요 提醒对方已经知道的事。',
 '이':'接 -이，变成修饰动作的副词。',
 '라':'接 -라，常见于 뿐만 아니라（不仅……）。',
 '어':'词干元音是 ㅓ，选 -어。',
 '어서':'词干元音是 ㅣ，选 -어서 表示原因。',
 '어요':'词干末元音不是 ㅏ 或 ㅗ，接 -어요。',
 '아요':'词干末元音是 ㅏ，接 -아요。'
};
function regularBuild(w,form){
 const m=form.match(/^([가-힣]+)다 → ([가-힣]+)- \+ (.+)$/);
 if(!m||m[1]!==m[2]||m[3].includes('→'))return null;
 const root=m[1],parts=m[3].replace(/（[^）]*）/g,'').split(/\s*\+\s*/).map(s=>s.replaceAll('-',''));
 if(root+parts.join('')!==w)return null;
 const out=[root+'다 去掉 다，留下 '+root+'-。'];
 if(parts.length===1&&['세요','으세요'].includes(parts[0])){
  const suffix=parts[0],mark=suffix==='세요'?'시':'으시';
  out.push('用 -(으)시- 尊敬做动作的人。',root+' 末尾'+(mark==='시'?'没有收音':'有普通收音')+'，选 -'+mark+'-。',root+' + '+mark+' → '+root+mark+'-','礼貌结尾常用 -'+suffix+'，这里写 '+w+'。');
 }else if(parts.length===2&&['었','았'].includes(parts[0])){
  out.push('过去标记用 -'+parts[0]+'-。',root+' + '+parts[0]+' → '+root+parts[0],root+parts[0]+' + '+parts[1]+' → '+w);
 }else if(parts.length===1&&formNotes[parts[0]]){
  out.push(formNotes[parts[0]],root+' + '+parts[0]+' → '+w);
 }else return null;
 return out;
}
const specialBuilds={
 '계세요':['계시다 是 있다 表示“在”的敬语。','去掉 다，留下 계시-。','词干已有敬语 시，不再加一次。','日常礼貌形式常说 계세요。'],
 '맞아주셔서':[
  '맞다（迎接）去掉 다，留下 맞-。','맞 的元音是 ㅏ，接 -아。','맞 + 아 → 맞아',
  '주다 表示为别人做某事，去掉 다 留下 주-。','맞아 + 주다 → 맞아주다（欢迎、迎接）',
  '这里是粉丝欢迎我们，用 -(으)시- 表达对粉丝的尊敬。','看最后的 주，不看前面的 맞。','주 没有收音，选 -시-。','주 + 시 → 주시-',
  '后面要说感谢，用 -아/어서 引出感谢的原因。','시 的元音是 ㅣ，选 -어서。','주시 + 어서 → 주시어서','ㅣ 和 ㅓ 合成 ㅕ，시어 缩成 셔。','주시어서 → 주셔서','맞아 + 주셔서 → 맞아주셔서'
 ],
 '마시고':['这里是 말다（不要），不是 마시다（喝）。','말- 在 ㅅ 前去掉 ㄹ，留下 마-。','为尊敬听众，去掉 ㄹ 后接 -시-。마 + 시 → 마시','마시 + 고 → 마시고'],
 '공연이라고':['공연 的末尾有收音 ㄴ。','转述名词判断时，有收音用 이라고。','공연 + 이라고 → 공연이라고'],
 '힘들':['힘들다 去掉 다，留下 힘들-。','修饰 때 时用 -(으)ㄹ。','已有 ㄹ，不再重复加，写 힘들。']
};
function honorPast(w){
 const spec={
  즐거우셨나요:['즐겁다 去掉 다，ㅂ 不规则变为 우，得到 즐거우-。','즐거우','나요','礼貌提问'],
  파악하셨나요:['파악하다 去掉 다，留下 파악하-。','파악하','나요','礼貌提问'],
  고생하셨다는:['고생하다（辛苦）去掉 다，留下 고생하-。','고생하','다는','转述并修饰后面的名词'],
  응원해주셨으면:['응원하다 去掉 다，留下 응원하-。응원하 + 여 → 응원하여。하여 缩成 해，得到 응원해。接 주다 表示为别人应援，取词干 주-。응원해 + 주 → 응원해주-。','응원해주','으면','表示条件或愿望']
 }[w];
 if(!spec)return null;
 const [intro,root,end,use]=spec;
 const out=[intro,'用 -(으)시- 尊敬这里说到的人。词干末尾没有收音，选 -시-。',root+' + 시 → '+root+'시','加过去标记 -었-。'+root+'시 + 었 → '+root+'시었','ㅣ 和 ㅓ 合成 ㅕ，保留收音 ㅆ。',root+'시었 → '+root+'셨'];
 if(w!=='고생하셨다는')out.push(root+'셨 + '+end+' → '+w+'（'+use+'）');
 return out;
}

function expandedBuild(w,form){
 const fixed={
 즐기려면:['즐기다（享受、尽兴）去掉 다，留下 즐기-。','“如果想……”用 -(으)려면。기 没有收音，选 -려면。','즐기 + 려면 → 즐기려면（如果想玩得尽兴）'],
 즐겨야:['즐기다（享受、尽兴）去掉 다，留下 즐기-。','后面接 되다 表示“得……”。기 的元音是 ㅣ，选 -어야。','즐기 + 어야 → 즐기어야','기 和 어 连写时，ㅣ + ㅓ → ㅕ，기어 缩成 겨。','즐기어야 → 즐겨야'],
 되겠죠:['되다 去掉 다，留下 되-。','这里 -겠- 带有推想的语气。','되 + 겠 → 되겠-','用 -지요 向听众确认。','되겠 + 지요 → 되겠지요','口语中把两个音节 지요 缩成一个音节 죠。','되겠지요 → 되겠죠'],
 좋겠고:['좋다 去掉 다，留下 좋-。','겠 在这里表达愿望，前面接 -으면 时常表示“希望……”。','좋 + 겠 → 좋겠-','接 -고 继续说下一件事。','좋겠 + 고 → 좋겠고'],
 제:['저 表示“我”，의 表示所属。','저 + 의 → 저의（我的）','口语里 저의 常缩成 제。'],
 거예요:['것 在口语中常简化为 거。','거 没有收音，后接 예요。','거 + 예요 → 거예요'],
 와:['오다（来）去掉 다，留下 오-。','元音是 ㅗ，选 -아。','오 + 아 → 오아（拼接示意）','ㅗ 和 ㅏ 合成 ㅘ，写 와。'],
 가져가요:['가져가다 去掉 다，留下 가져가-。','末尾元音是 ㅏ，接 -아요。','가져가 + 아요 → 가져가아요（仅展示拼接）','两个 ㅏ 合为一个，写 가져가요。'],
 어때요:['어떻다 去掉 다，留下 어떻-。','接 -어요 时发生 ㅎ 不规则变化。','떻 的 ㅎ 脱落，元音变为 ㅐ，得到 때。','어때 + 요 → 어때요（怎么样？）'],
 계속됩니다:['계속되다 去掉 다，留下 계속되-。','되 没有收音，正式陈述用 -ㅂ니다。','되 + ㅂ → 됩','계속됩 + 니다 → 계속됩니다'],
 늘어남에:['늘어나다 去掉 다，留下 늘어나-。','나 没有收音，把 ㅁ 写在下方。','늘어나 + ㅁ → 늘어남','늘어남 + 에 → 늘어남에，后接 따라 表示“随着增加”。'],
 따라:['따르다 去掉 다，留下 따르-。','这里末尾 ㅡ 脱落，看前一个音节 따 的 ㅏ，选 -아。','르 去掉 ㅡ，剩下的 ㄹ 和 ㅏ 拼成 라。','따 + 라 → 따라'],
 보내봐요:['보내다 去掉 다，留下 보내-。','내 的元音是 ㅐ，选 -어。','보내 + 어 → 보내어','내어 可以缩成 내，得到 보내。','表示“试一试”用 보다，보아요 缩成 봐요。','보내 + 봐요 → 보내봐요（试着度过吧）'],
 가볼까요:['가다 去掉 다，留下 가-。','가 + 아 → 가（两个 ㅏ 合并）','加 보다 表示尝试，取词干 보-。','보 没有收音，提议用 -ㄹ까요。','보 + ㄹ → 볼','가 + 볼까요 → 가볼까요（要不要试试看？）'],
 했잖아요:['하다 去掉 다，留下 하-。','过去标记用 -였-。하 + 였 → 하였-','하였 缩成 했。','接 -잖아요 提醒对方已知的事。','했 + 잖아요 → 했잖아요'],
 매진돼서:['매진되다 去掉 다，留下 매진되-。','되 的元音是 ㅚ，表示原因接 -어서。','매진되 + 어서 → 매진되어서','되어 缩为 돼，写 매진돼서。']
 };
 if(fixed[w])return fixed[w];
 const past={
  준비됐어요:['준비되','었','되어 → 돼，保留 ㅆ','어요'],
  됐어요:['되','었','되어 → 돼，保留 ㅆ','어요'],
  끝났어요:['끝나','았','两个 ㅏ 合并，保留 ㅆ','어요'],
  섰어요:['서','었','两个 ㅓ 合并，保留 ㅆ','어요'],
  놓쳤어요:['놓치','었','ㅣ 和 ㅓ 合成 ㅕ，保留 ㅆ','어요'],
  높아졌다고:['높아지','었','ㅣ 和 ㅓ 合成 ㅕ，保留 ㅆ','다고']
 }[w];
 if(past){
  const [stem,marker,note,end]=past,base=w.slice(0,-end.length);
  return [stem+'다 去掉 다，留下 '+stem+'-。','末尾元音'+(marker==='았'?'是 ㅏ':'不是 ㅏ 或 ㅗ')+'，过去用 -'+marker+'-。',stem+' + '+marker+' → '+stem+marker+'（拼接示意）',note+'，写 '+base+'。',base+' + '+end+' → '+w];
 }
 const ending=form.match(/^([가-힣]+)다 → [가-힣]+- \+ -(ㄴ|ㄹ|여) →/);
 if(!ending)return null;
 const [,stem,suffix]=ending;
 if(suffix==='여')return [stem+'다 去掉 다，留下 '+stem+'-。','하다 类接 -여。',stem+' + 여 → '+stem+'여','하여 缩成 해，写 '+w+'。'];
 return [stem+'다 去掉 다，留下 '+stem+'-。','词干没有收音，把 '+suffix+' 写到最后一个音节下方。',stem+' + '+suffix+' → '+w];
}

function steps(w,form){
 const expanded=expandedBuild(w,form||'');if(expanded)return expanded;
 if(w==='안녕하세요')return course[24].guide.rows.at(-1)[1].split('\n');
 if(specialBuilds[w])return specialBuilds[w];
 const polite=honorPast(w);if(polite)return polite;

 if(['듣다','걷다'].includes(wordData.index[w])&&['들어','들으면서','걸어요'].includes(w)){
  const root=wordData.index[w],ending={들어:'어',들으면서:'으면서',걸어요:'어요'}[w];
  const base=root==='듣다'?'들':'걸';
  return [root+' 去掉 다，留下 '+root[0]+'-。','接元音开头的 -'+ending+'，这里的 ㄷ 变为 ㄹ。',base+' + '+ending+' → '+w];
 }
 if(w==='에스파입니다')return ['에스파 是组合名，正式介绍用 이다。','이다 去掉 다，留下 이-。','이 没有收音，接 -ㅂ니다。','이 + ㅂ → 입。','입 + 니다 → 입니다。','에스파 + 입니다 → 에스파입니다。'];
 if(w==='입니다')return ['이다 去掉 다，留下 이-。','이- 没有收音，选 -ㅂ니다。','이 + ㅂ → 입。입 + 니다 → 입니다。'];
 if(w.endsWith('입니다'))return [w.slice(0,-3)+' 后接 이다（是）。去掉 다，留下 이-。','이- 没有收音，正式陈述选 -ㅂ니다。','이 + ㅂ → 입。입 + 니다 → 입니다。合起来写 '+w+'。'];
 if(joining[w])return [].concat(joining[w]);
 if(!form)return [];
 const stem=wordData.index[w]?.replace(/다$/,'');
 if(w.endsWith('해요')&&stem?.endsWith('하'))return [stem+'다 去掉 다，留下 '+stem+'-。하다 类用 -여요。',stem+' + 여요 → '+stem+'여요 → '+w+'（하여 → 해）。'];
 if(w.endsWith('합니다'))return [stem+'다 去掉 다，留下 '+stem+'-。하 没有收音，选 -ㅂ니다。','하 + ㅂ → 합。합 + 니다 → 합니다。合起来写 '+w+'。'];
 if(['춰요','춤춰요'].includes(w))return [stem+'다 → '+stem+'-。元音 ㅜ，选 -어요。',stem+' + 어요 → '+stem+'어요 → '+w+'（ㅜ + ㅓ → ㅝ）。'];
 if(['먹어요','좋아요','있어요','없어요','웃어요','입어요','알아요','같아요','싶어요','찍어요'].includes(w)){
  const ending=w.slice(-2);
  const v='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'[Math.floor((stem.charCodeAt(stem.length-1)-44032)/28)%21];
  return [stem+'다 去掉 다，留下 '+stem+'-。最后的元音是 '+v+'，选 -'+ending+'。',stem+' 有收音，直接拼写 '+stem+' + '+ending+' → '+w+'。'];
 }
 const regular=regularBuild(w,form);if(regular)return regular;
 if(form.includes('-시- + -었-'))return [form,'敬语 시 和过去时 었 合并，ㅣ + ㅓ → ㅕ，保留 ㅆ，写作 셨。'];
 if(form.includes(' + -ㄹ →'))return [form,'词干没有收音，把 ㄹ 写到最后一个音节下方。'];
 if(form.includes(' + -ㄴ →'))return [form,'把 ㄴ 写作词干最后一个音节的收音。'];
 if(form.includes(' + -고'))return [form,'-고 直接接在词干后，具体意思看后面接什么。'];
 return [form];
}
function structure(w){
 if(['가','나','다'].includes(w))return w+' = '+({가:'ㄱ',나:'ㄴ',다:'ㄷ'})[w]+' + ㅏ';
 if(w==='입니다')return '이다 → 이- + -ㅂ니다 → 입니다';
 if(w.endsWith('입니다'))return w.slice(0,-3)+' + 이다 → 이- + -ㅂ니다（正式陈述）→ 입니다 → '+w;
 if(forms[w])return forms[w];
 if(w.endsWith('고')&&wordData.index[w]===w.slice(0,-1)+'다')return wordData.index[w]+' → '+w.slice(0,-1)+'- + -고';
 if(wordData.notes[w])return wordData.notes[w];
 return '';
}
function analyze(text){
 const words=text.match(/[가-힣]+/g)||[];
 const rows=words.map(w=>{
  const [spoken=w,why]=changes[w]||[];
  return {w,form:structure(w),spoken,why};
 });
 function boundary(i,left,right,note){
  if(left)rows[i-1].spoken=left;
  if(right)rows[i].spoken=right;
  rows[i].join=note;
 }
 for(let i=1;i<rows.length;i++){
  const a=words[i-1],b=words[i],pair=a+' '+b;
  if(/^(갈|볼|먹을|읽을|돌아갈|기다릴)$/.test(a)&&/^(수|수밖에|거예요)$/.test(b)||pair==='만날 거예요')
   boundary(i,null,rows[i].spoken.replace(/^수/,'쑤').replace(/^거/,'꺼'),'修饰名词的 -(으)ㄹ 后，ㅅ → ㅆ、ㄱ → ㄲ（紧音化）');
  if(pair==='밭 아래'){rows[i-1].why='实词前先把 ㅌ 收成 ㄷ，再移到下一个音节。';boundary(i,'바','다래','独立实词前，ㅌ → ㄷ，再连到 아래 的 아')}
  if(pair==='잘할 뿐만')rows[i].join='뿐 本身以紧音 ㅃ 开头';
  if(pair==='것 같아요')boundary(i,null,'까타요','것 的收音后，ㄱ → ㄲ');
  if(pair==='마지막 날이니까'||pair==='마지막 노래예요')boundary(i,'마지망',null,'ㄱ 遇下一个词的 ㄴ，鼻音化为 ㅇ');
  if(pair==='마지막 공연이라고')boundary(i,null,'꽁여니라고','连读时 ㄱ 后面的 ㄱ 紧音化，연 的 ㄴ 连到 이');
  if(pair==='못 가요')boundary(i,null,'까요','못 后面的 ㄱ 紧音化为 ㄲ');
  if(pair==='못 봤어요')boundary(i,null,'뽜써요','못 后面的 ㅂ 紧音化为 ㅃ');
  if(pair==='첫 곡을')boundary(i,null,'꼬글','첫 后面的 ㄱ 紧音化为 ㄲ');
  if(pair==='관객 수가')boundary(i,null,'쑤가','ㄱ 后面的 ㅅ 紧音化为 ㅆ');
  if(pair==='백 명에서')boundary(i,'뱅',null,'ㄱ 遇 ㅁ 鼻音化为 ㅇ');
  if(pair==='백오십 명으로')boundary(i,'배고심',null,'ㅂ 遇 ㅁ 鼻音化为 ㅁ');
  if(pair==='꼭 전하고')boundary(i,null,'쩐하고','ㄱ 后面的 ㅈ 紧音化为 ㅉ');
  if(pair==='지칠 때도'||pair==='힘들 때도')rows[i].join='때 本身以紧音 ㄸ 开头';
 }
 for(const r of rows)r.rr=roman(r.spoken);
 return rows;
}
function grammarLesson(w,form,previous,next){
 if(['만나요','나요','나아요'].includes(w))return 1;
 if(['전에','후에'].includes(w))return 31;
 if(w==='지역에'&&next==='따라')return 40;
 if(w==='작년에'&&next==='비해'||['명으로','명에서'].includes(w))return 39;
 if(w==='주세요'&&previous!=='기다려'&&previous!=='기대해'&&previous!=='찍어')return 17;
 if(w==='있잖아요')return null;
 if(w==='즐기려면'||w==='즐겨야')return 27;
 if(w==='되겠죠')return 7;
 if(w==='마시고')return 18;
 if(w==='고생하셨다는')return 24;
 if(/입니다$/.test(w))return 3;
 if(/싶/.test(next||'')&&w.endsWith('고')||/^싶/.test(w)||/^(주세요|기다려|기대해)$/.test(w))return 9;
 if(/^있/.test(next||'')&&w.endsWith('고')||previous?.endsWith('고')&&/^있/.test(w))return 12;
 if(next==='거예요'||w==='거예요')return 11;
 if(w==='볼'&&next==='수'||w==='수'&&next==='있다'||w==='있다'&&previous==='수')return 41;
 if(next==='수'||w==='수'||previous==='수')return 14;
 if(next==='수밖에'||w==='수밖에'||previous==='수밖에')return 38;
 if(w==='때도')return 16;
 if(w==='해요'&&previous?.endsWith('다고'))return 33;
 if(/^(먹어|들어|가볼까요|보내봐요)$/.test(w)||/^(먹어|들어)$/.test(previous)&&/^(보세요|봐요)$/.test(w))return 26;
 if(next==='볼')return 41;
 if(/^(맞아주셔서|줘서|바빠서|기뻐서|싶어서|매진돼서)$/.test(w))return 10;
 if(/^(한|세|명이)$/.test(w))return 20;
 if(/^(원이에요|삼월이에요)$/.test(w))return 21;
 for(const [part,id] of [['话题',2],['主语',2],['宾语',4],['是……（正式）',3],['是……',3],['时间或地点',5],['在、从',5],['从……起',15],['直到',15],['也',16],['只',16],['因为是……',19],['比',29],['不仅',36],['引用“是……”',33]]){
  if(form.endsWith('· '+part))return id;
 }
 const groups=[
 [41,/^(높아졌다고|중요하다고)$/],[40,/^(따라|늘어남에)$/],[39,/^비해$/],[37,/더라도$/],[36,/^(뿐만|아니라|잘할)$/],[35,/^(배우게|좋아하게|됐어요)$/],[34,/느라고$/],[33,/다고$|^공연이라고$/],[32,/려고$/],[31,/^(전에|후에|출발하기|도착한)$/],[30,/면서$/],[29,/보다$/],[28,/지만$/],[27,/면$/],[25,/^(끝나지|가지|않아요|않았어요)$/],[24,/^(계세요|오세요)|셨/],[23,/^(작은|좋은|행복한)$/],[22,/^(있어요|없어요)$/],[19,/니까$/],[18,/세요$/],[13,/고$/],[7,/나요$|^어때요$/],[6,/었|았|했|갔|왔|봤|졌|웠|섰|쳤|났/],[3,/예요$|이에요$/],[1,/아요$|어요$|해요$|가요$|봐요$|와요$|셔요$|춰요$|쉬어요$/]
 ];
 if(w==='안녕하세요')return 24;
 return groups.find(([,re])=>re.test(w))?.[0]??null;
}
function soundLesson(note){
 return [['口盖',47],['腭化',47],['流音',50],['鼻音',48],['送气',51],['间音',56],['紧音',53],['紧读',53],['连音',43],['独立实词',44],['连读',43],['ㅎ 脱落',52],['ㄴ 添加',55]].find(([term])=>note.includes(term))?.[1]??null;
}
function orderedSteps(parts){
 const result=[];
 for(const part of parts){
  for(const sentence of part.split(/(?<=。)/).filter(Boolean)){
   const pieces=sentence.replace(/（[^）]*）/g,m=>m.replaceAll(' → ',' ⇒ ')).split(/\s*→\s*/);
   if(pieces.length<3)result.push(sentence);
   else{
    const clean=x=>x.replaceAll(' ⇒ ',' → ');
    result.push(clean(pieces[0]+' → '+pieces[1]));
    for(let i=2;i<pieces.length;i++){
     const prev=pieces[i-1].split(/[，。]/).pop().replace(/（[^）]*）/g,'');
     result.push(clean(prev+' → '+pieces[i]));
    }
   }
  }
 }
 return result;
}
function explain(line,label,value,target){
 const p=document.createElement('div');p.className='reading-note';
 const parts=Array.isArray(value)?orderedSteps(value):[value];
 const tag=document.createElement('span');tag.textContent=label;p.append(tag);
 const text=document.createElement(target==null?'span':'a');
 if(target!=null){
  text.href='#lesson-'+lessonNumber(target);text.dataset.explain=target;
  text.title='第 '+lessonNumber(target)+' 课 · '+course[target].title;
  text.setAttribute('aria-label',parts.join(' ')+'，查看'+text.title);
 }
 if(parts.length===1)text.textContent=parts[0];
 else{
  const ol=document.createElement('ol');ol.className='derive';
  for(const step of parts){const li=document.createElement('li');li.textContent=step;ol.append(li)}
  text.append(ol);
 }
 p.append(text);line.append(p);
}

function attach(el,text){
 if(!el||!text||el.dataset.steps)return;
 const words=text.match(/[가-힣]+/g)||[];
 if(!words.length||words.some(w=>!wordData.index[w]))return;
 const rows=analyze(text);
 const box=document.createElement('details'),summary=document.createElement('summary'),body=document.createElement('div');
 box.className='reading-steps';
 let at=0; summary.textContent=text.replace(/[가-힣]+/g,()=>rows[at++].rr);
 summary.setAttribute('aria-label',summary.textContent+'，展开拼读过程');
 box.append(summary,body);
 const add=(node,tag,value)=>{const e=document.createElement(tag);e.textContent=value;node.append(e);return e};
 add(body,'small','按常见连读示范，停顿时读法可能不同。罗马音辅助跟读。');
 for(const [position,{w,form,spoken,why,join,rr}] of rows.entries()){
  const line=add(body,'div','');
  add(line,'strong',w+' → ['+spoken+'] · '+rr);
  const target=grammarLesson(w,form,rows[position-1]?.w,rows[position+1]?.w);
  const build=steps(w,form);
  if(w==='맞아주셔서'){
   explain(line,'迎接',build.slice(0,5),9);
   explain(line,'敬语',build.slice(5,9),24);
   explain(line,'原因',build.slice(9),10);
  }else if(build.length)explain(line,'构成',build,target);
  if(w==='고생하셨다는'){
   explain(line,'转述',['要修饰后面的 말（话），用 -다고 하는 的缩略形式 -다는。','고생하셨 + 다는 → 고생하셨다는','고생하셨다는 말 就是“您辛苦了”这句话。'],33);
   explain(line,'音变',['셨 的收音 ㅆ 在辅音前读 [ㄷ]，所以 셨 在这里读 [셛]。','后一个音节 다 的开头 ㄷ 受前面收音影响，紧读为 [ㄸ]。','셨다 → [셛따]，拼写仍是 셨다。'],53);
  }else if(w==='되겠죠'){
   if(rows[position-1]?.w==='즐겨야')explain(line,'连起来看','즐겨야 돼요 是“得玩得尽兴”。这里说 안전하게 즐겨야 되겠죠?，是在提醒大家“玩得尽兴也要注意安全，对吧？”',27);
   explain(line,'音变',['겠 的收音 ㅆ 在辅音前收成 [ㄷ]，这里读 [겓]。','后面 죠 的 ㅈ 受前面收音影响，紧读为 ㅉ。','죠 的元音在这里读作 ㅗ，紧读后是 [쪼]。','되겠죠 → [되겓쪼]，拼写不变。'],53);
  }else if(why)explain(line,'音变',why,soundLesson(why));
  if(join)explain(line,'连读',join,soundLesson(join));
  if(!form&&!why&&!join)add(line,'p','按原音节读，无额外变化。');
  if(spoken.length>1)add(line,'small',Array.from(spoken,(c,i)=>c+' '+(i&&spoken[i-1].charCodeAt(0)%28===(44032+8)%28&&Math.floor((c.charCodeAt(0)-44032)/588)===5?'l'+roman(c).slice(1):roman(c))).join(' · '));
 }
 el.dataset.steps='1';el.replaceChildren(box);
}
function mount(root){
 for(const el of root.querySelectorAll('.example .roman,.featured .roman,.auto-live-example .roman')){
  const prev=el.previousElementSibling;
  if(prev)attach(el,prev.textContent);
 }
}
return {analyze,attach,mount,steps,roman};
})();
if(typeof window!=='undefined'){
 window.mountReadings=readingSteps.mount;
 window.feedbackReading=(el,detail,right)=>{
  const sentence=document.createElement('div'),kr=document.createElement('p'),rr=document.createElement('div'),zh=document.createElement('p');
  sentence.className='example answer-reading';kr.className='kr';rr.className='roman';
  kr.textContent=detail.text;zh.textContent=detail.meaning;
  sentence.append(kr,rr,zh);
  el.replaceChildren(right?'答对了！':'再记一次：',sentence);
  linkKorean(sentence);readingSteps.attach(rr,detail.text);
 };
 readingSteps.mount(document);
}

if(typeof document!=='undefined')document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-explain]');if(!a)return;
 e.preventDefault();
 const root=document.querySelector('#content'),target=Number(a.dataset.explain);
 const before={mode:state.mode,page:state.page,unit:state.unit};
 const old=[...root.childNodes],offset=scrollY;
 root.replaceChildren();state.mode='system';state.page='system';state.unit=target;render();
 const back=document.createElement('button');back.className='text-button return-example';back.textContent='‹ 返回例句';
 root.querySelector('[data-open-lessons]').after(back);
 back.onclick=()=>{
  Object.assign(state,before);render();root.replaceChildren(...old);
  a.focus({preventScroll:true});window.scrollTo({top:offset,behavior:'instant'});
 };
 window.scrollTo({top:0,behavior:'instant'});
});
