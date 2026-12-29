/* SP-404MK2 Reference Manual v5.50을 한국어로 요약한 검색 자료.
   한 줄 = 분류|이름|영문|누르는 키|설명|순서(;로 구분)|매뉴얼 쪽|함께 찾을 말 */
window.REF = `
연주|벨로시티 고정|FIXED VELOCITY|[SHIFT]+[패드 1]|선택한 샘플을 세게 치든 약하게 치든 최대 세기 127로 재생합니다. 샘플마다 따로 정할 수 있습니다.|[SHIFT]를 누른 채 패드 1을 누릅니다;같은 조작을 다시 하면 풀립니다|24|세기 음량 일정 볼륨
연주|16단계 세기로 치기|16 VELOCITY|[SHIFT]+[패드 2]|한 샘플을 패드 16개에 세기만 다르게 펼칩니다.|쓸 샘플의 패드를 누릅니다;[SHIFT] + 패드 2;패드 1~16으로 세기를 골라 칩니다;[EXIT]로 나옵니다|24|벨로시티 고스트노트 강약
연주|헤드폰으로 먼저 듣기|CUE|[SHIFT]+[패드 3]|샘플을 헤드폰(PHONES)으로만 내보내 관객에게 들리지 않게 미리 듣습니다. 한 번에 하나만 보낼 수 있습니다.|[SHIFT] + 패드 3;[CTRL 3]으로 균형을 맞춥니다. C 쪽은 CUE로 보낸 소리, M 쪽은 LINE OUT 소리입니다;[EXIT]로 나옵니다|101|모니터 프리뷰 큐 공연
연주|크로매틱 연주|CHROMATIC|[SHIFT]+[패드 4]|샘플 하나를 음정이 다른 16개 패드로 펼쳐 건반처럼 연주합니다.|쓸 샘플의 패드를 누릅니다;[SHIFT] + 패드 4;[VALUE]를 돌려 음역을 바꿉니다;[EXIT]로 나옵니다|25|멜로디 음계 피아노 건반 음정 반음
연주|크로매틱 연주 방식|LEGATO / MONO / POLY|[REMAIN]|크로매틱 모드에서 누를 때마다 바뀝니다. 느린 깜빡임은 레가토(음이 미끄러짐), 켜짐은 모노, 빠른 깜빡임은 폴리(여러 음 동시)입니다.||25|포르타멘토 화음 코드 단음
연주|크로매틱 스케일 바꾸기|SCALE|[VALUE]|크로매틱 모드에서 누를 때마다 장조 → 단조 → 도리안 → 프리지안 → 장 펜타토닉 → 단 펜타토닉으로 바뀝니다. [ROLL]을 누른 채 [VALUE]를 돌리면 으뜸음을 고릅니다.||26|음계 루트 메이저 마이너 펜타토닉
연주|게이트 재생|GATE|[GATE]|켜면 패드를 누르는 동안만 재생하고, 끄면 칠 때마다 처음부터 재생합니다. [EXT SOURCE]에도 적용됩니다.||20|누르는동안 끊기 손떼면
연주|뱅크 전체 GATE 켜기·끄기|GATE ALL ON/OFF|[SHIFT]+[GATE]|선택한 뱅크 모든 샘플의 GATE를 한 번에 바꿉니다.||21|일괄
연주|원샷 재생|ONE-SHOT|[VALUE]+[GATE]|한 번 치면 끝까지 재생하고, 재생 중에는 다시 쳐도 무시합니다. 긴 반주를 틀 때 좋습니다. 켜지면 [GATE]가 천천히 깜빡이고 루프는 꺼집니다.|[VALUE]를 누른 채 [GATE]를 누릅니다|21|끝까지 백킹트랙
연주|루프 재생|LOOP|[LOOP]|반복 재생합니다. 켜져 있으면 패드를 칠 때마다 재생과 정지가 번갈아 됩니다. [REVERSE]까지 켜면 거꾸로 반복합니다.||21|반복
연주|핑퐁 루프|PING-PONG LOOP|[SHIFT]+[LOOP]|앞으로, 뒤로 번갈아 반복합니다. 켜지면 [LOOP]가 깜빡입니다.||22|왕복 앰비언트
연주|루프를 처음부터 다시|RETRIGGER|[HOLD]+[패드 1~16]|루프 중인 샘플을 멈추지 않고 처음부터 다시 재생합니다.|[HOLD]를 누른 채 루프 중인 패드를 칩니다|21|리트리거
연주|거꾸로 재생|REVERSE|[REVERSE]|샘플을 끝에서 처음으로 재생합니다. 재생 중에 눌러도 됩니다. 어디서부터 뒤집을지는 시스템의 Reverse Type에서 정합니다.||22|리버스 역재생 뒤집기
연주|손 떼도 계속 울리기|HOLD|[패드 1~16]+[HOLD]|GATE가 켜진 샘플을 손을 떼도 계속 재생합니다. [HOLD]를 먼저 누른 채 패드를 쳐도 됩니다.||21|홀드 유지 지속
연주|GATE 꺼진 샘플 하나만 멈추기|STOP ONE PAD|[EXIT]+[패드 1~16]|[EXIT]를 누른 채 패드를 치면 그 샘플만 멈춥니다.||21|정지 끄기
연주|모든 소리 멈추기|STOP|[SHIFT]+[EXIT]|재생 중인 샘플과 패턴을 모두 멈춥니다. [EXIT]를 빠르게 네 번 눌러도 됩니다.||28|정지 전체 비상 스톱
연주|일시정지|PAUSE|[SHIFT]+[HOLD]|재생 중인 모든 샘플을 잠시 멈춥니다. 다시 누르면 이어집니다.||28|포즈 정지
연주|롤 연타|ROLL|[ROLL]+[패드 1~16]|샘플을 일정한 간격으로 잘게 연타합니다. 동시에 네 개까지 됩니다. 패턴에는 쓸 수 없습니다.|[ROLL]을 누른 채 패드를 칩니다;재생 중이라면 [ROLL]을 눌렀다 떼는 순간 시작됩니다|23|하이햇 필인 드르륵
연주|롤 간격 정하기|ROLL SET|[SHIFT]+[ROLL]|누를 때마다 1/4 → 1/8 → 1/16 → 1/32 → 1/64 → 셋잇단 3/8 → 3/16 → 3/32 → 3/64로 바뀝니다.||23|연타 속도 트리플렛 셋잇단
연주|롤을 점점 빠르게|ROLL SPEED UP|[ROLL]+[VALUE]|롤 도중 [ROLL]을 누른 채 [VALUE]를 오른쪽으로 돌리면 간격이 짧아집니다. 원래보다 느리게는 할 수 없습니다.||24|빌드업 스네어롤
연주|패드 뮤트|PAD MUTE|[SHIFT]+[REVERSE]+[패드 1~16]|재생 중인 샘플만 골라 소리를 끕니다. 뮤트된 패드는 빨간색입니다. 다시 하면 풀립니다. 패턴이 선택된 보라색 상태에서는 [PATTERN SELECT]를 눌러 샘플 모드로 바꾼 뒤 하세요.||26|음소거 브레이크 특정소리끄기
연주|패드 뮤트 모드 고정|PAD MUTE MODE|[SHIFT]+[REVERSE]+[REMAIN]|손을 떼도 뮤트 조작 상태가 유지되어 여러 패드를 편하게 끄고 켭니다. [EXIT]로 풉니다.||26|음소거 라이브
연주|패드 묶어서 함께 울리기|PAD LINK GROUPS|[SHIFT]+[패드 7]|패드를 최대 네 개까지 묶어 하나만 쳐도 모두 울리게 합니다. 그룹은 A~J 10개입니다.|[SHIFT] + 패드 7;[VALUE]로 그룹을 고릅니다;묶을 패드를 누릅니다;[EXIT]로 끝냅니다|26|패드링크 레이어 동시재생
연주|서로 끊는 그룹|MUTE GROUP|[SHIFT]+[패드 8]|같은 그룹에서는 마지막에 친 소리만 납니다. 닫힌 하이햇이 열린 하이햇을 끊게 할 때 씁니다. 그룹당 최대 16개, A~J 10개입니다.|[SHIFT] + 패드 8;[VALUE]로 그룹을 고릅니다;넣을 패드를 누릅니다;[EXIT]로 끝냅니다|27|초크그룹 하이햇 뮤트그룹 choke
연주|뱅크 바꾸기|BANK A–J|[뱅크]|한 번 누르면 A~E(켜짐), 한 번 더 누르면 F~J(깜빡임)입니다.||19|뱅크 전환 선택
연주|뱅크 전체 음량|BANK VOLUME|[SHIFT]+[뱅크]|뱅크 하나의 음량을 통째로 조절합니다. 뱅크 사이에 샘플을 복사한 뒤 음량이 달라졌다면 이 값을 확인하세요.|[SHIFT]를 누른 채 뱅크 버튼을 누릅니다;[VALUE]로 조절합니다;[EXIT]|19|볼륨 크기
연주|소리 없이 샘플만 고르기|SELECT WITHOUT PLAYING|[VALUE]+[패드 1~16]|소리를 내지 않고 선택만 합니다. [PATTERN SELECT]가 켜져 있으면 패턴을 재생 없이 고릅니다.||162|조용히 선택
연주|동시에 칠 때 시간 차 줄이기|TIMING ALIGN|[VALUE]+[SUB PAD]|여러 샘플을 동시에 칠 때 생기는 아주 작은 시간 차를 줄입니다.||162|레이턴시 싱크
연주|라이브 모드|LIVE MODE|[SHIFT]+[REMAIN]|3초 이상 누르면 [DEL], [REC], [RESAMPLE], [COPY], [MARK]가 잠겨 공연 중 실수를 막습니다. 같은 조작으로 풉니다.||28|잠금 공연 실수방지 버튼안됨
연주|서브 패드로 방금 소리 다시 치기|SUB PAD MODE|[SUB PAD]|샘플 모드에서 방금 친 패드를 다시 울립니다. 시스템의 Sub Pad Mode에서 스킵백 전환용으로 바꿀 수 있습니다.||135|리트리거
샘플링|샘플 녹음하기|SAMPLING|[REC]|외부 소리나 기기 안의 소리를 새 샘플로 녹음합니다.|[REC]를 누르면 빈 패드가 빨갛게 깜빡입니다;[CTRL 1]로 템포, [CTRL 3]으로 외부 입력 음량을 맞춥니다;저장할 패드를 누릅니다;[REC]를 누르면 시작합니다;같은 패드나 [REC]를 다시 누르면 끝나고 저장됩니다|37|레코딩 녹음 시작 취소
샘플링|녹음 설정|RECORD SETTING|[REC] → [RECORD SETTING]|녹음 템포, 소스, 좌우 위치, 음량을 정합니다. [CTRL 1]은 템포, [CTRL 2]는 ROUTING, [CTRL 3]은 LEVEL, [SHIFT] + [CTRL 3]은 PAN입니다.||36|레벨 입력
샘플링|녹음할 소스 고르기: Mix와 ExtIn|ROUTING|[RECORD SETTING] → [CTRL 2]|Mix는 기기 소리와 외부 입력을 함께, ExtIn은 외부 입력만 녹음합니다. 반주를 틀어 놓고 내 연주만 녹음하려면 ExtIn입니다.||36|외부입력만 라우팅
샘플링|녹음 길이 정하기|SAMPLE LENGTH|[REC] → [CTRL 2]|1~32마디 또는 무제한(∞)입니다. [SHIFT] + [CTRL 2]로 박자표(1/4~7/4)를 정합니다.||36|마디 자동정지
샘플링|메트로놈|METRONOME|[SHIFT]+[패드 9]|메트로놈을 켜고 끕니다. 음량은 시스템 CLICK 탭의 Click Level, 패턴 설정 화면에서는 [SHIFT] + [CTRL 3]입니다.||38|클릭 박자소리
샘플링|카운트인|COUNT-IN|[SHIFT]+[패드 10]|녹음 전에 박자를 세어 줍니다. 누를 때마다 1마디 → 2마디 → WAIT → OFF로 바뀝니다. 샘플 녹음의 WAIT는 소리가 들어오면, 패턴 녹음의 WAIT는 패드를 치면 시작합니다.||38|예비박 자동녹음 대기
샘플링|끝을 박자에 맞춰 자르기|END SNAP|[REC] → [START/END]|녹음을 멈춘 지점 바로 앞 박자에 끝점을 자동으로 맞춥니다. 루프를 딱 떨어지게 녹음할 때 켭니다. 템포를 먼저 정하세요.||38|엔드스냅 루프길이
샘플링|리샘플링|RESAMPLE|[RESAMPLE]|들리는 소리를 이펙트째 새 샘플로 녹음합니다. 여러 샘플을 하나로 합칠 때도 씁니다.|[RESAMPLE]을 누릅니다;[RECORD SETTING]에서 ROUTING이 Mix인지 확인하고 [EXIT];빨갛게 깜빡이는 빈 패드를 누릅니다;소스 패드를 치면 녹음이 시작됩니다. [REC]로 시작해도 됩니다;녹음 중인 패드나 [REC]를 누르면 끝납니다|40|이펙트입히기 바운스 재녹음
샘플링|스킵백 샘플링|SKIP-BACK SAMPLING|[MARK] → [REC] → [패드 1~16]|녹음을 누르지 않았어도 방금 연주한 소리를 최대 25초(설정에 따라 40초)까지 되살립니다. [MARK]가 깜빡일 때만 쓸 수 있습니다.|[MARK]를 누르면 직전 소리의 파형이 나옵니다;[REC]를 누릅니다;저장할 빈 패드를 누릅니다. 저장하지 않고 [EXIT]를 누르거나 전원을 끄면 사라집니다|41|놓친연주 되돌리기 방금친거 sbs
샘플링|스킵백과 루퍼 전환|MARK FUNCTION|[SHIFT]+[VALUE]|[MARK] 버튼의 역할을 스킵백 샘플링과 루퍼 사이에서 바꿉니다. 둘을 동시에 쓸 수는 없습니다.||161|루퍼모드
샘플링|스킵백 시간 40초로 늘리기|SBS Long|[SHIFT]+[패드 13]|시스템의 MARK Function을 SBS Long으로 바꾸면 25초에서 40초로 늘어납니다.|[SHIFT] + 패드 13 → SYSTEM → GENERAL 탭;MARK Function을 SBS Long으로 바꿉니다|136|스킵백 길이
샘플링|루퍼|LOOPER|[MARK]|소리를 겹겹이 쌓는 루프 녹음입니다. 최대 16초입니다. 먼저 [SHIFT] + [VALUE]로 [MARK]의 역할을 Looper로 바꿉니다.|[MARK]로 루퍼에 들어갑니다;[CTRL 1]로 마디 수(Free, 1, 2, 4)를, [CTRL 3]으로 템포를 정합니다;[REC]로 녹음을 시작하고 멈춥니다;[RESAMPLE]로 덧녹음(오버더브)을 켭니다;[COPY] → 패드 → [VALUE]로 저장합니다;[MARK]로 나옵니다|44|오버더빙 루프스테이션 덧녹음
샘플링|루퍼에서 되돌리기·지우기|LOOPER UNDO / DELETE|[SHIFT]+[PATTERN SELECT]|방금 녹음한 층을 되돌리고, 다시 누르면 되살립니다. 멈춘 상태에서 [DEL]을 누르면 전부 지웁니다.||45|언두 리두 undo redo
샘플링|베이스·신스 소리 만들기|SOUND GENERATOR|[SHIFT]+[RECORD SETTING]|내장 신시사이저로 파형을 만들어 패드에 저장합니다. 사인, 톱니, 삼각, 펄스, 노이즈 등이 있습니다.|[SHIFT] + [RECORD SETTING];[CTRL 1] 파형, [CTRL 2] 주파수, [CTRL 3] 음량;[VALUE]로 SCALE, NOTE, OCT, ENV 등을 정합니다;패드를 쳐서 들어 봅니다;[REC] → 저장할 패드 → [REC]|46|신디사이저 오실레이터 808 서브베이스 사운드제너레이터
샘플링|입력 이펙트 걸기|INPUT FX|[RECORD SETTING] → [VALUE]|외부에서 들어오는 소리에만 이펙트를 겁니다. Auto Pitch, Vocoder, Harmony, Gt Amp Sim은 여기에서만 쓸 수 있습니다.|[REC] → [RECORD SETTING] → [VALUE];EFX Type에서 이펙트를 고릅니다;파라미터로 커서를 옮겨 [CTRL 1]~[CTRL 3]으로 조절합니다|36|마이크 보컬 오토튠 기타앰프
샘플링|외부 소리 켜기·끄기|EXT SOURCE|[EXT SOURCE]|LINE IN, INPUT, USB로 들어오는 소리를 켜고 끕니다. 빨갛게 깜빡이면 입력이 너무 큰 상태입니다.||102|외부입력 소리안남 휴대폰연결 마이크
샘플링|외부 입력 음량 조절|INPUT SETTING|[SHIFT]+[EXT SOURCE]|입력 설정 화면을 엽니다. [CTRL 3]으로 음량을 맞춥니다.||102|입력레벨 게인
편집|시작점·끝점 자르기|START/END|[START/END]|재생할 구간을 정합니다. [CTRL 1]은 시작점, [CTRL 2]는 루프 시작점(루프가 켜졌을 때), [CTRL 3]은 끝점입니다.|[START/END]를 누르고 패드를 고릅니다;[CTRL] 노브로 점을 옮깁니다;[SHIFT] + [CTRL]이나 [VALUE]를 돌려 확대합니다;[EXIT]|48|트림 다듬기 앞부분 무음 루프포인트
편집|재생하며 시작점·끝점 찍기|SET POINTS BY EAR|[START/END] → [MARK]|편집 화면에서 재생 중에 [MARK]를 누르면 시작점, 끝점 순서로 찍힙니다. [ROLL]을 누르고 있으면 끝점 직전 몇 초를 미리 듣습니다.||48|귀로
편집|점을 숫자로 입력하기|NUMERIC POSITION|[SHIFT]+[VALUE]|START/END 화면에서 위치를 숫자로 넣습니다. 패드 1~9가 숫자, 패드 10이 0입니다.||48|정밀 정확한위치
편집|시작점·끝점 초기화|RESET POINTS|[START/END] → [DEL]|시작점과 끝점을 처음 상태로 돌립니다.||48|리셋
편집|딱 소리(클릭 노이즈) 없애기|SNAP TO ZERO-CROSS|[RESAMPLE]|START/END나 마커 화면에서 켜면 점이 파형의 0 지점에 붙어 잡음이 줄어듭니다.|편집 화면을 엽니다;[RESAMPLE]을 켭니다;점이나 커서를 옮깁니다|49|클릭음 팝노이즈 틱소리 제로크로스 잡음
편집|안 쓰는 앞뒤를 완전히 잘라내기|TRUNCATE|[START/END] → [VALUE]|시작점 앞과 끝점 뒤를 데이터에서 지웁니다. 원본이 바뀌며 되돌릴 수 없습니다.|시작점과 끝점을 정합니다;[VALUE]를 눌러 메뉴를 엽니다;TRUNCATE를 고르고 [VALUE]|49|트렁케이트 용량 자르기
편집|음량 키우기|NORMALIZE|[START/END] → [VALUE]|메뉴에서 NORMALIZE를 고르면 전체 음량이 커집니다. 원본이 바뀌며 되돌릴 수 없습니다.||49|노멀라이즈 작은소리 볼륨
편집|고음 강조하기|EMPHASIS|[START/END] → [VALUE]|메뉴에서 EMPHASIS를 고르면 고음이 커집니다. 원본이 바뀌며 되돌릴 수 없습니다.||49|엠퍼시스 밝게
편집|마커 달기|MARK|[SHIFT]+[START/END]|샘플을 쪼갤 위치를 표시합니다.|패드를 고르고 [SHIFT] + [START/END];[CTRL 1]로 커서를 옮기고 [MARK]로 답니다;[CTRL 3]으로 마커를 고르고 [CTRL 2]로 옮깁니다;[DEL]로 고른 마커를 지웁니다|49|찹 슬라이스 쪼개기 마킹
편집|들으면서 마커 달기|MARK WHILE PLAYING|[SHIFT]+[START/END] → [패드 1] → [패드 2~16]|패드 1로 재생하고, 자르고 싶은 순간마다 파랗게 깜빡이는 패드를 누릅니다.||50|찹 귀로 레이지찹 lazy chop
편집|마커 자동으로 달기|AUTO MARK|[SHIFT]+[START/END] → [VALUE]|TIME DIVISION은 균등 분할(2~16), LEVEL은 일정 음량을 넘는 지점, TRANSIENT는 어택이 강한 지점(HARD, MID, SOFT)에 마커를 답니다.|마커 화면에서 [VALUE] → AUTO MARK;[VALUE]나 [CTRL 2]로 방식을, [CTRL 3]으로 값을 정합니다;[VALUE] → OK|51|오토찹 자동찹 자동슬라이스 트랜지언트
편집|마커 전부 지우기|DELETE ALL MARKERS|[SHIFT]+[START/END] → [VALUE]|메뉴에서 DELETE ALL MARKERS를 고릅니다.||52|마커삭제
편집|찹: 쪼갠 조각을 패드에 놓기|CHOP / ASSIGN TO PAD|[SHIFT]+[START/END] → [VALUE]|마커 위치에서 샘플을 나눠 여러 패드에 배정합니다.|마커를 단 뒤 [VALUE] → ASSIGN TO PAD;조각마다 놓을 패드를 누릅니다. [CTRL 2]로 조각을, [CTRL 3]으로 GATE를 정합니다;한꺼번에 놓으려면 [VALUE]를 돌려 첫 패드를 고르고 [MARK];[VALUE]를 눌러야 실제로 배정됩니다|52|찹 자르기 슬라이스 배치 초핑
편집|엔벨로프: 페이드 인·아웃|ENVELOPE|[SHIFT]+[PITCH/SPEED]|[CTRL 1] ATTACK은 서서히 커지는 시간, [CTRL 2] HOLD는 재생할 비율, [CTRL 3] RELEASE는 사라지는 시간입니다. ATTACK과 RELEASE는 최대 3초입니다.||53|어택 릴리즈 페이드인 페이드아웃 adsr
편집|음정 바꾸기|PITCH|[PITCH/SPEED] → [CTRL 2]|위아래 한 옥타브(-12~+12)입니다. VINYL MODE가 켜져 있으면 +7까지입니다. [SHIFT] + [CTRL 2]로 미세 조정합니다.||56|피치 키 조옮김 튜닝 반음
편집|재생 속도 바꾸기|SPEED|[PITCH/SPEED] → [CTRL 1]|50~150%입니다. BPM SYNC가 꺼져 있을 때만 바꿀 수 있습니다.||56|타임스트레치 느리게 빠르게
편집|샘플 음량과 좌우 위치|VOLUME / PAN|[PITCH/SPEED] → [CTRL 3]|[CTRL 3]으로 음량을, [SHIFT] + [CTRL 3]으로 좌우 위치를 정합니다. PAN 양 끝의 MONO는 한쪽 채널만 씁니다.||57|볼륨 패닝 모노
편집|바이닐 모드|VINYL MODE|[PITCH/SPEED] → [SHIFT]+[VALUE]|켜면(Yes) 레코드처럼 속도와 음정이 함께 바뀝니다. 끄면 따로 바뀝니다.|[PITCH/SPEED]를 누릅니다;[SHIFT]를 누른 채 [VALUE]를 돌립니다|57|레코드 느리면낮아짐 피치같이
편집|늘여도 자연스럽게: VARI 모드|VARI MODE|[PITCH/SPEED]|VINYL MODE가 No일 때 음질을 다듬습니다. Backing은 드럼처럼 어택이 강한 소리, Ensemble은 현악처럼 길게 이어지는 소리에 맞습니다. Ensemble은 동시 발음수를 두 배로 씁니다.||57|음질 금속성 우글거림 타임스트레치
편집|샘플에 그루브 입히기|GROOVE|[PITCH/SPEED] → [ROLL]|곧게 친 루프에 흔들림을 더합니다. [CTRL 1] Humanize는 불규칙함, [CTRL 2] Rate는 세기, [CTRL 3] Groove는 8비트·16비트 템플릿입니다. 샘플의 BPM이 정확하고 4/4박자여야 합니다.||58|스윙 휴머나이즈 셔플
편집|같은 뱅크 샘플 한꺼번에 편집|EDIT BANK TOGETHER|[REMAIN]+[CTRL 1~3]|PITCH/SPEED나 엔벨로프 화면에서 [REMAIN]을 누른 채 값을 바꾸면 같은 뱅크의 다른 샘플에도 적용됩니다.||162|일괄편집 전체
편집|같은 뮤트 그룹 한꺼번에 편집|EDIT GROUP TOGETHER|[COPY]+[CTRL 1~3]|PITCH/SPEED나 엔벨로프 화면에서 [COPY]를 누른 채 값을 바꾸면 같은 뮤트 그룹 샘플에도 적용됩니다.||163|일괄편집
편집|샘플 설정과 남은 시간 보기|SHOW PARAMETERS|[REMAIN]|누르고 있는 동안 선택한 패드의 설정이 보입니다. 재생 중이면 남은 시간이 나옵니다.||59|정보 확인
편집|샘플 설정 초기화|INIT PARAM|[SHIFT]+[패드 6]|시작점, 끝점, 템포 등 샘플 설정을 기본값으로 돌립니다.|[SHIFT] + 패드 6;[VALUE]로 OK를 고르고 누릅니다|59|리셋 원래대로
편집|패드 자리 맞바꾸기|EXCHANGE|[SHIFT]+[패드 5]|두 패드의 샘플(또는 패턴)을 서로 바꿉니다. 다른 뱅크와도 됩니다.|[SHIFT] + 패드 5;바꿀 두 패드를 누릅니다;[VALUE]나 [COPY]|60|교환 스왑 이동 옮기기
편집|샘플·패턴 복사|COPY|[COPY]|다른 패드로 복사합니다. 뱅크 버튼으로 다른 뱅크, [CTRL 3]으로 다른 프로젝트를 고를 수 있습니다. 받는 패드의 내용은 덮어써집니다.|[COPY];원본 패드, 받을 패드 순서로 누릅니다;[VALUE]나 [COPY]|60|카피 붙여넣기
편집|뱅크 통째로 복사|COPY BANK|[COPY]+[EXIT]|뱅크 전체를 다른 뱅크로 복사합니다. 받는 쪽은 덮어써집니다.|[COPY]를 누른 채 [EXIT];원본 뱅크를 누릅니다;[VALUE]를 오른쪽으로 돌려 커서를 옮깁니다;받을 뱅크를 누르고 [VALUE]|61|전체복사
편집|샘플·패턴 지우기|DELETE|[DEL]|지우면 되살릴 수 없습니다.|[DEL];지울 패드를 누릅니다;[VALUE]나 [DEL]|62|삭제
편집|뱅크 통째로 지우기|DELETE BANK|[DEL]+[EXIT]|선택한 뱅크의 샘플(또는 패턴)을 모두 지웁니다. 되살릴 수 없습니다.|[DEL]을 누른 채 [EXIT];뱅크를 누릅니다;[VALUE]|62|전체삭제
편집|뱅크 보호|BANK PROTECT|[SHIFT]+[COPY]|뱅크의 샘플과 패턴이 덮어써지거나 지워지지 않게 잠급니다.|잠글 뱅크를 고릅니다;[SHIFT] + [COPY];[VALUE]로 OK. 같은 조작으로 풉니다|61|잠금 프로텍트 protected
편집|샘플 여러 개 합치기|SAMPLE MERGE|[SHIFT]+[RESAMPLE]|최대 네 샘플을 하나로 합칩니다. SUM은 섞기, MUL은 서로 곱해 새로운 소리를 만듭니다.|[SHIFT] + [RESAMPLE];합칠 패드를 누릅니다;[CTRL 1]로 방식을, [CTRL 3]으로 패드별 음량을 정하고 [VALUE];저장할 패드를 누르고 [VALUE]|27|머지 레이어 병합 킥겹치기
편집|샘플마다 패드 색 바꾸기|PAD COLOR|[REMAIN]+[VALUE]|먼저 [SHIFT] + 패드 15의 LED 탭에서 Pad LED Mode를 SAMPLE로 바꿉니다.|색을 바꿀 패드를 누릅니다;[REMAIN]을 누른 채 [VALUE]를 돌려 Color로 갑니다;[VALUE]를 누르고 색을 고릅니다;OK에서 [VALUE]|59|led 조명 색상
편집|이름 바꾸기|RENAME|[REMAIN]+[VALUE]|샘플 이름은 23자, 프로젝트 이름은 32자까지입니다.|[REMAIN]을 누른 채 [VALUE]를 돌려 PROJECT나 NAME을 고릅니다;[VALUE]를 눌러 글자를 넣습니다;OK에서 [VALUE]|123|파일명 rename
패턴|패턴 재생|PATTERN SELECT|[PATTERN SELECT] → [패드 1~16]|패턴이 있는 패드는 보라색입니다. 재생 중 다른 패턴을 누르면 지금 패턴이 끝난 뒤 이어집니다. [EXIT]로 멈춥니다.||64|시퀀서 패턴모드 틀기
패턴|패턴 바로 바꾸기|INSTANT CHANGE|[SUB PAD]+[패드 1~16]|지금 패턴이 끝나기를 기다리지 않고 즉시 바꿉니다.||64|즉시전환
패턴|실시간으로 패턴 녹음|REAL-TIME RECORDING|[PATTERN SELECT] → [REC]|손으로 치는 대로 기록합니다. 길이만큼 반복되며 겹쳐 쌓입니다.|[PATTERN SELECT] → [REC] → 빈 패드;[REMAIN]을 눌러 Real-Time(켜짐)으로 합니다;[CTRL 1] 템포, [CTRL 2] 길이, [VALUE] 퀀타이즈;[REC]로 시작합니다;[EXIT] 한 번이면 녹음이 끝나고 저장, 두 번이면 재생도 멈춥니다|64|비트찍기 오버더브 핑거드럼
패턴|TR-REC로 패턴 찍기|TR-REC|[PATTERN SELECT] → [REC] → [REMAIN]|패드 16개를 16칸으로 써서 드럼을 찍습니다.|[PATTERN SELECT] → [REC] → 빈 패드;[REMAIN]을 눌러 TR-REC(깜빡임)로 합니다;[CTRL 1] 템포, [CTRL 2] 길이, [CTRL 3] 셔플을 정하고 [REC];[SUB PAD]를 누른 채 소리를 고릅니다;패드 1~16으로 칸을 켜고 끕니다;[VALUE]로 다음 마디로 갑니다;[EXIT] 한 번이면 저장, 두 번이면 재생도 멈춥니다|66|스텝시퀀서 드럼머신 808
패턴|재생 중 바로 TR-REC로|SWITCH TO TR-REC|[SHIFT]+[REC]|패턴이 재생되는 동안 누르면 TR-REC 녹음으로 바뀝니다.||64|스텝녹음
패턴|패턴 녹음 되돌리기|UNDO|[SHIFT]+[PATTERN SELECT]|실시간 패턴 녹음 중 방금 입력한 것을 취소합니다.||66|언두 취소 실수
패턴|리허설 모드|REHEARSAL|[REC]|실시간 패턴 녹음 중 누를 때마다 녹음과 리허설이 바뀝니다. 리허설에서는 기록되지 않아 연습할 수 있습니다.||66|연습
패턴|녹음 중 특정 소리만 지우기|ERASE MODE|[DEL]|실시간 패턴 녹음 중 [DEL]을 누르면 지우기 모드가 됩니다. 패드를 누르고 있는 동안 그 소리의 기록이 지워집니다. [DEL]을 다시 눌러 돌아옵니다.||66|삭제 노트지우기
패턴|퀀타이즈: 녹음할 때|QUANTIZE|[VALUE]|패턴 녹음 설정 화면에서 돌려 고릅니다. GRID 32~4는 음표에, 끝에 .3이 붙은 값은 셋잇단에 맞춥니다. SHUFFLE 16·8은 스윙, Off는 친 그대로입니다. GRID일 때 [CTRL 3] STRENGTH로 맞추는 정도를 정합니다.||65|박자맞추기 그리드 qtz
패턴|이미 녹음한 패턴 퀀타이즈|QUANTIZE PATTERN|[PATTERN EDIT] → [RECORD SETTING]|녹음해 둔 패턴의 박자를 정리합니다. 되돌릴 수 없으니 먼저 복사해 두세요.|[PATTERN SELECT] → [PATTERN EDIT] → 패턴 패드;[RECORD SETTING]을 누릅니다;정리할 샘플 패드를 고릅니다;[CTRL 2]로 간격, [CTRL 3]으로 세기를 정합니다;[VALUE] → OK|82|박자보정 교정
패턴|셔플·스윙 넣기|SHUFFLE|[CTRL 3]|TR-REC 설정 화면에서 -50~+50으로 정합니다. 0이면 없고, 매뉴얼은 +10~16을 듣기 좋은 범위로 권합니다. TR-REC 입력 중에는 [SHIFT] + [CTRL 2]입니다. 실시간 녹음은 퀀타이즈를 SHUFFLE로 두면 [CTRL 3]이 셔플 세기가 됩니다.||67|스윙 그루브 로파이 딜라
패턴|패턴 템포·길이·박자표|BPM / LENGTH / TIME SIGN|[RECORD SETTING]|[CTRL 1] 템포 40~200, [CTRL 2] 길이 1~64마디, [SHIFT] + [CTRL 2] 박자표 1/4~7/4입니다. 길이는 녹음을 시작하기 전에만 바꿀 수 있습니다.||65|마디수 3/4 왈츠
패턴|칸마다 세기 정하기|STEP VELOCITY|[CTRL 3]|TR-REC 입력 중 [CTRL 3]으로 0~127을 정하고 칸을 찍습니다.||68|벨로시티 고스트 강약
패턴|칸마다 음정 정하기|STEP PITCH|[CTRL 2]|TR-REC 입력 중 [CTRL 2]로 -12~+12를 정합니다. [PITCH/SPEED]를 누르면 칸마다 다른 음을 찍는 CHROMATIC과 고정 음정 PAD가 바뀝니다.||68|베이스라인 멜로디
패턴|칸을 쪼개 연타 찍기|SUBSTEP|[CTRL 1]|TR-REC 입력 중 한 칸을 2~4개로 나눕니다. 값에 따라 어느 조각을 울릴지도 달라집니다. START가 0%일 때만 됩니다.||68|하이햇롤 트랩 라쳇
패턴|특정 소리만 밀거나 당기기|START|[SHIFT]+[CTRL 3]|TR-REC 입력 중 샘플이 울리는 시점을 -50~99%로 옮깁니다.||69|딜라 타이밍 레이백 마이크로타이밍
패턴|음을 길게 이어 찍기|HOLD STEP|[REMAIN]|TR-REC 입력 중 누르면 TRIG와 HOLD STEP이 바뀝니다. HOLD STEP에서는 [CTRL 1]로 이어질 칸 수를 정하고, 샘플의 GATE가 자동으로 켜집니다.||69|타이 길이
패턴|찍는 소리만 듣기|SOLO|[HOLD]|TR-REC 입력 중 누르면 선택한 패드만 들립니다.||69|솔로
패턴|TR-REC에서 한 마디 지우기|CLEAR MEASURE|[DEL]+[A/F]|선택한 패드의 한 마디를 지웁니다. [DEL] + [B/G]는 모든 패드의 한 마디를 지웁니다.||69|삭제
패턴|칸에 노브 움직임 기록|STEP AUTOMATION|[ROLL]+[CTRL 1~3]|TR-REC의 TRIG 방식에서 [ROLL]을 누른 채 노브를 돌리면 그 움직임이 칸에 기록됩니다.||70|오토메이션 모션
패턴|음 하나씩 미세 편집|MICROSCOPE|[PATTERN EDIT]+[패드 1~16]|TR-REC 중 찍힌 음 하나를 열어 [CTRL 2] 음정, [CTRL 3] 세기, [VALUE] 타이밍을 고칩니다. [DEL]로 지웁니다.|TR-REC를 시작합니다;[SUB PAD]를 누른 채 소리를 고릅니다;[PATTERN EDIT]를 누른 채 고칠 칸을 누릅니다;[EXIT]|71|현미경 노트편집 타이밍
패턴|두드려서 음 넣기|TAP RECORDING|[REC]|TR-REC 중 [SUB PAD]를 누른 채 소리를 고른 뒤, 원하는 순간에 [REC]를 누르면 그 자리에 음이 들어갑니다.||71|탭레코딩
패턴|이펙트 조작을 패턴에 기록|EFX MOTION REC|[REC] → [MARK]|이펙트 켜고 끄기와 노브 움직임이 패턴과 함께 재생됩니다. [START/END]로 재생을 켜고 끕니다.|[PATTERN SELECT] → 패턴 재생;[REC] → [MARK];이펙트를 조작합니다;[EXIT]|77|모션레코딩 오토메이션 자동화
패턴|기록한 이펙트 조작 지우기|EFX MOTION ERASE|[DEL]+[MARK]|패턴 편집 화면에서 전부 지웁니다. 일부만 지우려면 실시간 녹음 중 [SHIFT] + [MARK]로 지우기를 시작하고, 다시 눌러 끝냅니다.|[PATTERN SELECT] → [PATTERN EDIT] → 패턴 패드;[DEL]을 누른 채 [MARK]|78|모션삭제
패턴|패드 뮤트를 패턴에 기록|PAD MUTE MOTION REC|[REC] → [SHIFT]+[REVERSE]+[REMAIN]|재생하며 끄고 켠 뮤트가 패턴에 남습니다.|패턴을 재생하고 [REC];[SHIFT]를 누른 채 [REVERSE]와 [REMAIN];뮤트할 패드를 누릅니다;[EXIT]|79|편곡 구성
패턴|기록한 패드 뮤트 지우기|PAD MUTE MOTION ERASE|[DEL]+[REVERSE]|패턴 편집 화면에서 뮤트 기록을 모두 지웁니다.||79|삭제
패턴|롤을 패턴에 녹음|RECORD ROLL|[ROLL]+[패드 1~16]|실시간 패턴 녹음 중 [ROLL]을 누른 채 패드를 칩니다.||80|하이햇롤 연타
패턴|패턴 일부만 재생하기|PATTERN EDIT|[PATTERN SELECT] → [PATTERN EDIT]|[CTRL 1] 템포, [CTRL 2] 시작 마디(LOOP START), [CTRL 3] 재생 길이(LENGTH)를 바꿉니다.||80|루프구간 편집
패턴|패턴 두 배로 늘리기|DUPLICATE|[PATTERN EDIT] → [VALUE]|패턴을 복사해 뒤에 이어 붙입니다.|[PATTERN SELECT] → [PATTERN EDIT] → 패턴 패드;[VALUE] → DUPLICATE → [VALUE]|81|2배 복제 연장
패턴|패턴 필요한 구간만 남기기|CROP|[PATTERN EDIT] → [VALUE]|LOOP START와 LENGTH로 정한 구간 밖을 지웁니다.||82|크롭 자르기
패턴|패턴에서 특정 소리만 뽑기|EXTRACT PADS|[COPY] → [REMAIN]|원하는 샘플의 연주만 남긴 새 패턴을 만듭니다.|[COPY] → 원본 패턴 → 받을 패드;[REMAIN]을 누르고 뽑을 패드를 누릅니다;[REMAIN] → [VALUE]|86|추출 드럼만
패턴|패턴을 샘플로: 이펙트 포함|RESAMPLE PATTERN|[PATTERN SELECT] → [RESAMPLE]|들리는 그대로 이펙트째 샘플이 됩니다.|[PATTERN SELECT] → [RESAMPLE];[RECORD SETTING]에서 ROUTING을 Mix로 하고 [EXIT];빨간 빈 패드를 누릅니다;패턴 패드를 누르면 시작합니다;[REC]로 끝냅니다|72|바운스 렌더링 합치기
패턴|패턴을 샘플로: 이펙트 없이|BOUNCE|[COPY] → [패드 1~16] → [PATTERN SELECT]|소리를 듣지 않고 패턴 전체를 변환합니다. 이펙트는 빠집니다.|[PATTERN SELECT]가 켜진 상태에서 [COPY] → 패턴 패드;[PATTERN SELECT];저장할 패드 → [VALUE]|73|바운싱 렌더링
패턴|패턴 체인 만들기|PATTERN CHAIN|[PATTERN SELECT] → [HOLD]+[패드 1~16]|패턴을 최대 16개까지 이어 재생합니다. 체인은 프로젝트마다 16개입니다.|패턴을 미리 만들어 둡니다;[PATTERN SELECT];[HOLD]를 누른 채 체인 번호를 고릅니다;이을 패턴을 차례로 누릅니다;[EXIT]를 누르면 자동 저장됩니다|74|송모드 곡만들기 이어붙이기 편곡
패턴|패턴 체인 재생|PLAY CHAIN|[HOLD]+[패드 1~16] → [SUB PAD]|[SUB PAD]로 재생하고 멈춥니다. [REMAIN]으로 전체 반복, 현재 패턴 반복, 반복 없음을 바꿉니다.||75|송모드 반복
패턴|패턴 체인 고치기|EDIT CHAIN|[SHIFT]+[DEL]|체인 화면에서 [VALUE]로 커서를 옮겨 패턴을 끼워 넣고 [DEL]로 뺍니다. [SHIFT] + [DEL]은 고친 내용을 되돌립니다.||75|수정 취소
패턴|패턴 체인을 샘플로 녹음|RESAMPLE CHAIN|[PATTERN SELECT] → [RESAMPLE]|이어 붙인 곡 전체를 샘플 하나로 만듭니다.|[PATTERN SELECT] → [RESAMPLE];ROUTING을 Mix로 합니다;빈 패드를 누릅니다;[HOLD]를 누른 채 체인을 고르고 [SUB PAD];반복이 Off면 체인이 끝날 때 녹음도 끝납니다|76|곡 녹음 완성
이펙트|이펙트 걸기|BUS FX|[BUS FX] → [이펙트]|버스를 고르고 이펙트 버튼을 누릅니다. 주황 켜짐이 BUS 1, 깜빡임이 BUS 2입니다. 불이 켜진 버튼을 다시 누르면 꺼집니다.|[BUS FX]로 BUS 1이나 BUS 2를 고릅니다;이펙트 버튼을 누릅니다;[CTRL 1]~[CTRL 3]으로 조절합니다|31|효과 켜기
이펙트|누르는 동안만 이펙트 걸기|EFFECT GRAB|[VALUE]+[이펙트]|[VALUE]를 누른 채 이펙트 버튼을 누르면 누르고 있는 동안만 걸립니다.||32|순간이펙트 라이브 잠깐
이펙트|숨은 파라미터 조절|SUB-PARAMETERS|[VALUE]+[CTRL 1~3]|[VALUE]를 누른 채 노브를 돌리면 이펙트의 두 번째 파라미터를 조절합니다.||32|서브파라미터
이펙트|MFX에서 이펙트 고르기|MFX|[MFX]+[VALUE]|[MFX]를 누른 채 [VALUE]나 [CTRL 3]을 돌리거나 패드를 눌러 고릅니다. 17번 이후는 [MFX] + [DJFX LOOPER], 33번 이후는 [MFX] + [ISOLATOR]를 누른 뒤 패드로 고릅니다.||32|이펙트목록 바이닐심 리버브
이펙트|이펙트 화면 고정|LOCK EFFECT SCREEN|[REMAIN]+[이펙트]|시간이 지나도 이펙트 화면이 사라지지 않습니다. [EXIT]나 [REMAIN]으로 풉니다.||33|화면유지
이펙트|샘플을 보낼 버스 정하기|BUS ASSIGN|[REMAIN]+[패드 1~16]|누를 때마다 지금 선택된 버스(BUS 1 또는 BUS 2)와 DRY가 바뀝니다. 기본 색은 BUS 1 주황, BUS 2 초록, DRY 흰색입니다.|[BUS FX]로 보낼 버스를 먼저 고릅니다;[REMAIN]을 누른 채 패드를 누릅니다|33|이펙트안걸림 걸려요 걸리지 라우팅 드라이 특정패드만
이펙트|뱅크 전체의 버스 정하기|BANK BUS ASSIGN|[REMAIN]+[뱅크]|뱅크 안 모든 샘플의 버스를 한꺼번에 정합니다.||34|일괄 라우팅
이펙트|외부 입력에 버스 이펙트 걸기|INPUT BUS|[REMAIN]+[EXT SOURCE]|외부 입력을 BUS 1(켜짐), BUS 2(깜빡임), DRY(꺼짐) 중 하나로 보냅니다.||34|마이크이펙트 외부악기
이펙트|BUS 1과 2의 이펙트 맞바꾸기|SWAP BUS FX|[REMAIN]+[BUS FX]|파라미터 값은 그대로 두고 두 버스의 이펙트를 바꿉니다.||162|교환 스왑
이펙트|버스 뮤트로 브레이크 만들기|MUTE BUS|[SHIFT]+[BUS FX]|버스로 들어가는 소리를 막아 리버브나 딜레이의 잔향만 남깁니다. 다시 누르면 소리가 돌아오며 그 버스의 이펙트는 꺼집니다.||34|드랍 잔향 브레이크
이펙트|이펙트 설정 저장|SAVE EFX PARAMETER|[SHIFT]+[MARK]|3초 이상 누르면 BUS 1·2 이펙트의 메인 파라미터가 저장됩니다. 저장하지 않으면 전원을 끌 때 사라집니다.||33|노브값저장 이펙트값
이펙트|BUS 1·2 직렬과 병렬|ROUTING TYPE A / B|[SHIFT]+[패드 16]|TYPE A는 BUS 1 다음에 BUS 2를 차례로 지나고, TYPE B는 둘을 나란히 씁니다. 드럼과 멜로디에 각각 다른 이펙트를 걸려면 TYPE B입니다.|[SHIFT] + 패드 16;FAVORITE 탭에서 [VALUE]를 누를 때마다 바뀝니다|113|시리얼 패러렐 신호흐름
이펙트|전체에 이펙트 걸기: BUS 3·4|FAVORITE|[SHIFT]+[패드 16]|믹스 전체를 다듬는 마스터 이펙트입니다. FAVORITE 1~16에 저장되며 모든 프로젝트에서 부를 수 있습니다. Bypass면 꺼집니다.|[SHIFT] + 패드 16 → FAVORITE 탭;[VALUE]로 FAVORITE 1~16 중 하나를 고릅니다;[CTRL 3]으로 BUS 3이나 BUS 4 탭으로 갑니다;[VALUE]를 눌러 이펙트를 고르고 [CTRL 1]~[CTRL 3]으로 조절합니다|114|마스터이펙트 마스터링 즐겨찾기
이펙트|BUS 3·4 잠깐 끄기|BYPASS BUS 3/4|[VALUE]+[BUS FX]|마스터 이펙트를 임시로 끕니다. FAVORITE 값은 바뀌지 않습니다.||115|바이패스 비교
이펙트|DRY 소리의 경로|DRY ROUTING|[SHIFT]+[패드 16]|OTHER 탭에서 정합니다. DRY면 모든 버스를 건너뛰고, BUS3이면 BUS 3·4의 마스터 이펙트는 지나갑니다.||143|드라이 라우팅
이펙트|사이드체인|SIDE CHAIN|[SHIFT]+[패드 16]|한 버스의 소리가 커질 때 다른 버스를 눌러 줍니다. 킥이 묻힐 때나 펌핑 효과를 낼 때 씁니다.|킥은 DRY, 나머지는 BUS 1이나 BUS 2로 보냅니다;[SHIFT] + 패드 16 → SIDE CHAIN 탭;SOURCE를 DRY로, TARGET을 나머지 소리의 버스로 정합니다. DRY Routing이 BUS3이면 DRY를 고를 수 없습니다;RATIO 최대, RELEASE 최소로 두고 THRESHOLD를 맞춥니다;RATIO를 100쯤으로 내리고 RELEASE를 조절합니다|117|덕킹 펌핑 컴프 킥묻힘
이펙트|이펙트 버튼 바꾸기|DIRECT FX|[SHIFT]+[패드 16]|MFX를 뺀 다섯 버튼에 원하는 이펙트를 넣습니다.|[SHIFT] + 패드 16 → DIRECT 탭;바꿀 버튼(Direct FX1~5)을 고르고 [VALUE];이펙트를 고르고 [VALUE]|119|커스텀 버튼할당
이펙트|버스 뮤트 범위|MUTE BUS SCOPE|[SHIFT]+[패드 16]|OTHER 탭의 Mute Bus가 ALL이면 BUS 1·2 모두, BUS면 선택한 버스만 뮤트됩니다.||142|설정
이펙트|켤 때 불러올 MFX|MFX TOP|[SHIFT]+[패드 16]|OTHER 탭의 MFX TOP에서 전원을 켰을 때 MFX 버튼에 놓일 이펙트를 정합니다.||143|기본이펙트
이펙트 종류|Filter+Drive|Filter+Drive|[FILTER+DRIVE]|저음이나 고음을 깎고 일그러뜨립니다. CUTOFF, RESONANCE, DRIVE. 숨은 값으로 필터 종류(HPF/LPF)와 저역 음량이 있습니다.||143|필터 로우패스 하이패스 먹먹하게
이펙트 종류|Resonator|Resonator|[RESONATOR]|음정이 있는 공명을 최대 여섯 개 울려 소리에 화음을 입힙니다. ROOT, BRIGHT, FEEDBACK, CHORD.||143|레조네이터 공명
이펙트 종류|Sync Delay|Sync Delay|[DELAY]|템포에 맞춘 딜레이입니다. TIME, FEEDBACK, LEVEL.||144|에코 메아리 싱크딜레이
이펙트 종류|Isolator|Isolator|[ISOLATOR]|저·중·고역을 완전히 끄거나 +12dB까지 키웁니다. LOW, MID, HIGH.||144|아이솔레이터 이큐 저음빼기
이펙트 종류|DJFX Looper|DJFX Looper|[DJFX LOOPER]|짧은 구간을 붙잡아 반복합니다. SPEED가 음수면 거꾸로, 0이면 멈춥니다. LENGTH, SPEED, LOOP SW.||144|스터터 턴테이블 반복
이펙트 종류|Scatter|Scatter|[MFX]|루프의 순서, 방향, 길이를 단계별로 뒤섞습니다. TYPE, DEPTH, SCATTER, SPEED.||144|스캐터 글리치
이펙트 종류|Downer|Downer|[MFX]|재생 속도를 주기적으로 늦춥니다. DEPTH, RATE, FILTER, PITCH.||144|다우너 느려짐 테이프스톱
이펙트 종류|Ha-Dou|Ha-Dou|[MFX]|입력 소리로 파도 같은 울림을 만듭니다. MOD DEPTH, TIME, LEVEL.||145|하도 앰비언트
이펙트 종류|Ko-Da-Ma|Ko-Da-Ma|[MFX]|메아리 같은 울림입니다. TIME, FEEDBACK, SEND. 숨은 값 MODE로 좌우 이동을 정합니다.||145|코다마 딜레이 에코 메아리
이펙트 종류|Zan-Zou|Zan-Zou|[MFX]|소리의 잔상을 남깁니다. 스테레오 소리에만 효과가 있습니다. TIME, FEEDBACK, HF DAMP.||145|잔상 잔조우 딜레이
이펙트 종류|To-Gu-Ro|To-Gu-Ro|[MFX]|똬리를 튼 뱀처럼 소리를 구불거리게 합니다. DEPTH, RATE, RESONANCE.||146|토구로 출렁임
이펙트 종류|SBF|Side Band Filter|[MFX]|특정 주파수 띠만 통과시키는 필터입니다. INTERVAL, WIDTH, BALANCE.||146|사이드밴드 필터
이펙트 종류|Stopper|Stopper|[MFX]|턴테이블이 멈추는 듯한 소리입니다. DEPTH, RATE, RESONANCE.||147|테이프스톱 멈추는소리
이펙트 종류|Tape Echo|Tape Echo|[MFX]|Roland RE-201 Space Echo의 테이프 에코를 재현합니다. TIME, FEEDBACK, LEVEL, 헤드 조합 MODE, 흔들림 W/F.||147|스페이스에코 딜레이 덥 dub
이펙트 종류|TimeCtrlDly|Time Control Delay|[MFX]|딜레이 시간을 부드럽게 바꿀 수 있습니다. TIME, FEEDBACK, LEVEL.||147|딜레이 타임컨트롤
이펙트 종류|Super Filter|Super Filter|[MFX]|아주 가파른 필터입니다. CUTOFF, RESONANCE, FLT TYPE. 자동으로 움직이게 할 수도 있습니다.||148|필터 스윕
이펙트 종류|WrmSaturator|Warm Saturator|[MFX]|따뜻하게 일그러뜨립니다. 소리가 매우 커질 수 있으니 DRIVE를 조금씩 올리세요.||148|새추레이션 따뜻한 두껍게
이펙트 종류|303 VinylSim|303 VinylSim|[MFX]|SP-303의 바이닐 시뮬레이터입니다. COMP로 특유의 눌린 소리, NOISE로 잡음, WOW FLUT로 회전 흔들림을 냅니다.||148|바이닐심 lp 레코드 로파이 매드립 압축
이펙트 종류|404 VinylSim|404 VinylSim|[MFX]|SP-404SX의 바이닐 시뮬레이터입니다. FREQUENCY, NOISE, WOW FLUT.||148|바이닐심 lp 레코드 로파이
이펙트 종류|Cassette Sim|Cassette Sim|[MFX]|카세트테이프 소리입니다. TONE, HISS, AGE(0~60년), DRIVE, WOW FLUT.||149|테이프 카세트 로파이 낡은
이펙트 종류|Lo-fi|Lo-fi|[MFX]|음질을 일부러 떨어뜨립니다. LOFI TYPE이 클수록 거칠어집니다. 소리가 매우 커질 수 있습니다.||149|로파이 비트크러시
이펙트 종류|Reverb|Reverb|[MFX]|잔향입니다. TYPE은 AMBI, ROOM, HALL1, HALL2. TIME, LEVEL.||149|리버브 울림 공간감
이펙트 종류|Chorus|Chorus|[MFX]|넓고 풍성하게 만듭니다. DEPTH, RATE, BALANCE.||150|코러스
이펙트 종류|JUNO Chorus|JUNO Chorus|[MFX]|Roland JUNO-106과 JX 시리즈의 코러스입니다. MODE, NOISE, BALANCE.||150|주노 코러스
이펙트 종류|Flanger|Flanger|[MFX]|제트기가 지나가는 듯한 흔들림입니다. DEPTH, RATE, MANUAL.||150|플랜저
이펙트 종류|Phaser|Phaser|[MFX]|위상을 어긋나게 섞어 일렁이게 합니다. DEPTH, RATE, MANUAL.||150|페이저
이펙트 종류|Wah|Wah|[MFX]|음색을 주기적으로 바꿔 와와 소리를 냅니다. PEAK, RATE, MANUAL.||151|와우
이펙트 종류|Slicer|Slicer|[MFX]|소리를 16칸으로 썰어 리듬을 만듭니다. 길게 이어지는 소리에 좋습니다. PATTERN 1~32, SPEED, DEPTH.||151|슬라이서 게이트
이펙트 종류|Tremolo/Pan|Tremolo/Pan|[MFX]|음량이나 좌우 위치를 주기적으로 흔듭니다. DEPTH, RATE, TYPE.||152|트레몰로 오토팬
이펙트 종류|Chromatic PS|Chromatic Pitch Shifter|[MFX]|반음 단위로 음정을 옮긴 소리를 두 개 더합니다. PITCH1, PITCH2(-24~+12), BALANCE.||152|피치시프터 화음 옥타브
이펙트 종류|Hyper-Reso|Hyper-Reso|[MFX]|멜로디와 베이스라인을 만들기 쉬운 레조네이터입니다. NOTE, SPREAD, CHARACTER, SCALE.||152|하이퍼레조 공명
이펙트 종류|Ring Mod|Ring Modulator|[MFX]|금속성 소리로 바꿉니다. FREQUENCY, SENS, BALANCE.||152|링모듈레이터 금속
이펙트 종류|Crusher|Crusher|[MFX]|샘플레이트를 낮춰 거칠게 만듭니다. FILTER, RATE, BALANCE.||153|크러셔 비트크러셔 로파이
이펙트 종류|Overdrive|Overdrive|[MFX]|약하게 일그러뜨립니다. DRIVE, TONE, BALANCE.||153|오버드라이브 왜곡
이펙트 종류|Distortion|Distortion|[MFX]|강하게 일그러뜨립니다. DRIVE, TONE, BALANCE.||153|디스토션 왜곡
이펙트 종류|Equalizer|Equalizer|[MFX]|3밴드 이퀄라이저입니다. LOW, MID, HIGH 각각 ±15dB.||153|이큐 eq
이펙트 종류|Compressor|Compressor|[MFX]|큰 소리는 누르고 작은 소리는 올립니다. SUSTAIN, ATTACK, RATIO, LEVEL. 소리가 매우 커질 수 있습니다.||154|컴프레서 압축
이펙트 종류|SX Reverb|SX Reverb|[MFX]|SP-404SX처럼 원음과의 비율을 조절하는 리버브입니다. TIME, TONE, BALANCE.||154|리버브
이펙트 종류|SX Delay|SX Delay|[MFX]|SP-404SX처럼 원음과의 비율을 조절하는 딜레이입니다. TIME, FEEDBACK, BALANCE.||154|딜레이
이펙트 종류|Cloud Delay|Cloud Delay|[MFX]|여러 겹의 딜레이와 잔향으로 구름처럼 두꺼운 울림을 만듭니다. WINDOW, PITCH, BALANCE.||154|클라우드 그래뉼러 앰비언트
이펙트 종류|Back Spin|Back Spin|[MFX]|레코드를 거꾸로 돌리는 효과입니다. 바꾼 직후 최대 3초쯤 소리를 재생해 채워야 쓸 수 있습니다.||155|백스핀 디제이
이펙트 종류|DJFX Delay|DJFX Delay|[MFX]|DJFX Looper와 TimeCtrlDly를 합친 이펙트입니다. LOOP SW가 켜졌을 때만 딜레이가 걸립니다.||155|딜레이 루퍼
이펙트 종류|Auto Pitch (입력 전용)|Auto Pitch|[RECORD SETTING] → [VALUE]|목소리의 음정과 포먼트를 바꾸고 음정을 교정합니다. ROBOT을 켜면 억양이 사라집니다. INPUT FX에서만 됩니다.||155|오토튠 보컬 목소리변조
이펙트 종류|Vocoder (입력 전용)|Vocoder|[RECORD SETTING] → [VALUE]|목소리를 보코더로 바꿉니다. MIDI 채널 11의 건반으로 음을 정할 수 있습니다. INPUT FX에서만 됩니다.||156|보코더 로봇
이펙트 종류|Harmony (입력 전용)|Harmony|[RECORD SETTING] → [VALUE]|목소리에 화음을 더합니다. INPUT FX에서만 됩니다.||156|하모니 보컬 화음
이펙트 종류|Gt Amp Sim (입력 전용)|Guitar Amp Simulator|[RECORD SETTING] → [VALUE]|기타 앰프 여섯 종류를 재현합니다. INPUT FX에서만 됩니다.||157|기타앰프 일렉기타
템포|템포에 맞춰 재생|BPM SYNC|[BPM SYNC]|샘플의 속도를 뱅크나 프로젝트 템포에 맞춥니다. 샘플의 BPM 값이 정확해야 제대로 맞습니다.||20|싱크 속도맞추기 박자안맞음
템포|뱅크 전체 BPM SYNC 켜기·끄기|SYNC ALL ON/OFF|[SHIFT]+[BPM SYNC]|선택한 뱅크 모든 샘플의 BPM SYNC를 한 번에 바꿉니다.||20|일괄 싱크
템포|프로젝트·뱅크 템포 정하기|TEMPO SEL|[SHIFT]+[패드 11]|패턴 재생과 BPM SYNC의 기준 템포입니다.|[SHIFT] + 패드 11;[CTRL 1]로 PROJECT나 BANK를 고릅니다;[VALUE]로 템포를 정합니다. [SHIFT]를 누른 채 돌리면 소수점 단위입니다;[EXIT]|91|bpm 빠르기 속도
템포|두드려서 템포 정하기|TAP TEMPO|[SHIFT]+[패드 11] → [SUB PAD]|[SUB PAD]가 주황색으로 깜빡이면 박자에 맞춰 여러 번 두드립니다. 녹음 설정 화면에서도 됩니다.||91|탭템포 bpm찾기
템포|샘플 BPM 자동으로 찾기|BPM AUTO|[PITCH/SPEED] → [VALUE]|샘플을 분석해 BPM을 넣습니다. 잘 안 맞으면 MANU로 직접 입력하세요.|[PITCH/SPEED] → 패드;[VALUE]로 BPM SET을 AUTO로 바꾸고 누릅니다;예상 범위를 고릅니다. SX(Length)는 길이로 계산하며 10초 이하 샘플에 맞습니다;OK|89|템포감지 bpm분석
템포|샘플 BPM 직접 입력|BPM MANUAL|[PITCH/SPEED] → [VALUE]|MANU는 0.1, MANU-F는 0.01 단위로 40~200을 넣습니다. 루프가 우글거리면 이 값부터 확인하세요.|[PITCH/SPEED] → 패드;[VALUE]로 BPM SET을 MANU로 바꾸고 누릅니다;BPM을 고르고 누릅니다|90|템포수정 bpm틀림
템포|외부 장비와 템포 맞추기|MIDI SYNC|[SHIFT]+[패드 13]|시스템 MIDI 탭의 MIDI Sync에서 기준을 정합니다. Auto는 클록이 들어오면 자동으로 따르고, Internal은 이 기기의 템포를 씁니다. 반대로 내보내려면 MIDI Sync Out을 켭니다.||137|클록 에이블톤 daw 동기화
DJ|DJ 모드 들어가기|DJ MODE|[D/I]+[E/J]|샘플 두 개를 CH1과 CH2에 놓고 섞습니다.|뱅크 [D/I]와 [E/J]를 동시에 누릅니다;[VALUE] → CH1 SELECT → 샘플 패드 → ENTER;CH2도 같은 방법으로 고릅니다;패드 13과 15로 재생합니다|93|디제이 믹싱 믹서
DJ|DJ 모드 음량과 크로스페이더|LEVEL / X-FADE|[CTRL 1~3]|[CTRL 1] CH1 음량, [CTRL 2] CH2 음량, [CTRL 3]은 CUE MIX입니다. [START/END]를 누르면 [CTRL 3]이 크로스페이더로 바뀝니다.||93|페이더
DJ|DJ 모드 재생·처음으로|PLAY / RETURN|[패드 13] / [패드 15]|CH1은 패드 13, CH2는 패드 15로 재생과 일시정지를 합니다. 패드 9와 11은 처음으로 돌아갑니다.||94|플레이
DJ|DJ 모드 템포 맞추기|SYNC / BPM|[패드 10] / [패드 12]|패드 10은 CH1을 CH2에, 패드 12는 CH2를 CH1에 맞춥니다. 템포를 직접 올리고 내리는 패드는 CH1이 2·6, CH2가 4·8입니다.||94|싱크 비트매칭
DJ|DJ 모드 벤드|BEND|[패드 1] / [패드 5]|누르는 동안 빨라지거나(CH1 패드 1, CH2 패드 3) 느려집니다(CH1 패드 5, CH2 패드 7). 박자를 살짝 밀고 당길 때 씁니다.||94|피치벤드 비트매칭
DJ|DJ 모드 헤드폰 듣기|DJ CUE|[패드 14] / [패드 16]|CH1은 패드 14, CH2는 패드 16으로 헤드폰에 보냅니다.||94|큐 모니터
DJ|DJ 모드 이펙트 버스|DJ BUS FX|[REMAIN]+[패드 14]|누를 때마다 BUS 1 → BUS 2 → DRY로 바뀝니다. CH2는 [REMAIN] + 패드 16입니다.||94|이펙트
DJ|DJ 모드 롤|DJ ROLL|[ROLL]+[패드 13]|CH1은 [ROLL] + 패드 13, CH2는 [ROLL] + 패드 15입니다. 간격은 [SHIFT] + [ROLL]로 정하고, 롤 도중에는 [ROLL] + 패드 1~4로 바꿉니다.||94|비트롤 루프롤
DJ|DJ 모드에서 패드 연주|PAD MODE|[HOLD]|DJ 모드와 패드 모드를 바꿉니다. 믹스하면서 다른 샘플을 칠 수 있습니다. DJ 채널에서 쓰는 샘플은 칠 수 없습니다.||95|샘플연주
DJ|DJ 모드에서 패턴 재생|DJ PATTERN|[PATTERN EDIT]|패턴도 섞을 수 있습니다.|[PATTERN SELECT] → 패턴 패드 → [PATTERN SELECT];[PATTERN EDIT];패드 13으로 재생합니다|96|패턴믹스
DJ|마커부터 재생하기 (DJ)|PLAY FROM MARKER|[SHIFT]+[패드 1~16]|DJ 모드에서 샘플의 마커 위치로 바로 뜁니다. 마커는 일곱 개까지 인식합니다. 재생 중 [SHIFT] + [MARK]로 마커를 달 수 있습니다.||96|핫큐 hotcue
저장|프로젝트 불러오기|SELECT PROJECT|[SHIFT]+[SUB PAD]|프로젝트 16개 중 하나를 엽니다.|[SHIFT] + [SUB PAD];패드 1~16으로 고릅니다|104|프로젝트전환 열기
저장|SD카드의 프로젝트 바로 열기|LOAD FROM SD|[SHIFT]+[SUB PAD] → [SUB PAD]|가져오지 않고 SD카드에서 바로 불러옵니다. 폴더는 /EXPORT/PROJECT 안에 PROJECT_01~PROJECT_16이어야 합니다. SD카드 성능에 따라 소리가 끊길 수 있습니다.||104|직접로드
저장|프로젝트 복사|COPY PROJECT|[SHIFT]+[SUB PAD] → [COPY]|원본, 받을 곳 순서로 패드를 누르고 [VALUE]. 받는 곳은 덮어써집니다.||105|프로젝트복제
저장|프로젝트 지우기|DELETE PROJECT|[SHIFT]+[SUB PAD] → [DEL]|지울 프로젝트의 패드를 누르고 [VALUE]. 되살릴 수 없습니다.||105|삭제
저장|샘플 가져오기|IMPORT SAMPLE|[SHIFT]+[패드 14]|SD카드의 IMPORT 폴더에 넣은 WAV, AIFF, MP3를 불러옵니다.|컴퓨터에서 SD카드의 IMPORT 폴더에 파일을 넣습니다;[SHIFT] + 패드 14 → IMPORT from SD-CARD → SAMPLE;받을 패드를 누릅니다. 노란 깜빡임이 빈 패드입니다;[VALUE]로 샘플을 고르고 누릅니다. [SUB PAD]로 미리 들을 수 있습니다|124|임포트 불러오기 파일넣기 wav mp3 sd카드
저장|샘플 여러 개 한 번에 가져오기|IMPORT MULTIPLE|[SHIFT]+[VALUE]|가져오기 목록에서 [SHIFT]를 누른 채 [VALUE]를 돌리면 여러 개를 고릅니다. [MARK]를 누른 채 돌리면 목록을 빠르게 넘깁니다.||126|다중선택 일괄
저장|샘플 내보내기|EXPORT SAMPLE|[SHIFT]+[패드 14]|샘플을 SD카드로 보냅니다.|[SHIFT] + 패드 14 → EXPORT to SD-CARD → SAMPLE;내보낼 패드를 모두 누릅니다;[VALUE]|126|익스포트 컴퓨터로 옮기기
저장|패턴을 패드별 파일로 내보내기|MULTIPAD EXPORT|[SHIFT]+[패드 14]|패턴의 소리를 패드마다 따로 WAV로 저장합니다. DAW에서 믹스할 때 씁니다.|[SHIFT] + 패드 14 → EXPORT to SD-CARD → MULTIPAD;패턴 패드를 누르고 [VALUE]|131|스템 stem 트랙아웃 daw 에이블톤
저장|프로젝트 가져오기|IMPORT PROJECT|[SHIFT]+[패드 14]|다른 MK2에서 내보낸 프로젝트를 불러옵니다.|[SHIFT] + 패드 14 → IMPORT from SD-CARD → PROJECT;[ROLL]을 눌러 EXPORT 폴더를 엽니다;받을 번호의 패드를 누릅니다;[VALUE]로 프로젝트를 고르고 누릅니다|127|옮기기
저장|SP-404SX·404A 프로젝트 가져오기|IMPORT PROJECT (SX)|[SHIFT]+[패드 14]|구형 기기의 프로젝트를 변환해 불러옵니다. SX에서 쓰던 카드를 그대로 넣어 FOLD ERROR가 나오면 [ROLL]을 누르고 이어 갑니다.|MK2에서 포맷한 카드의 IMPORT 폴더에 SP-404SX 폴더를 넣습니다;[SHIFT] + 패드 14 → IMPORT from SD-CARD → PROJECT(SX);받을 번호의 패드를 누르고 [VALUE]|129|구형 이전 sx
저장|프로젝트 내보내기|EXPORT PROJECT|[SHIFT]+[패드 14]|프로젝트를 통째로 SD카드에 저장합니다.|[SHIFT] + 패드 14 → EXPORT to SD-CARD → PROJECT;내보낼 패드를 누릅니다;[VALUE]|129|익스포트
저장|전체 백업|BACKUP|[SHIFT]+[패드 13]|기기의 데이터를 SD카드에 저장합니다. 카드 한 장에 최대 64벌까지입니다.|SD카드를 넣고 [SHIFT] + 패드 13;BACKUP → BACKUP;번호(01~64)를 고르고 [VALUE];Working...이 보이는 동안 전원을 끄거나 카드를 빼지 마세요|131|백업 저장 보관 프로젝트
저장|백업에서 복원|RESTORE|[SHIFT]+[패드 13]|백업을 되돌립니다. 지금 기기에 있는 데이터는 모두 지워집니다.|[SHIFT] + 패드 13 → BACKUP → RESTORE;번호를 고르고 [VALUE] → OK|132|복구 되살리기
저장|SD카드 포맷|FORMAT SD-CARD|[SHIFT]+[패드 14]|SD카드는 먼저 이 기기에서 포맷해야 합니다. 카드 안의 데이터는 지워집니다.|[SHIFT] + 패드 14 → FORMAT SD-CARD;OK → [VALUE]|133|초기화 sd카드
설정|유틸리티 메뉴|UTILITY|[SHIFT]+[패드 13]|시스템, 패드, 이펙트, 백업, 가져오기, 공장 초기화가 모인 메뉴입니다.||111|설정 환경설정
설정|패드 설정|PAD SETTING|[SHIFT]+[패드 15]|패드의 감도, 밝기, 색을 정합니다.||112|패드감도
설정|패드 감도 조절|TRIGGER|[SHIFT]+[패드 15]|TRIGGER 탭에서 정합니다. Curve Type은 세기 반응, Threshold는 반응하는 최소 힘, Gain은 감도, Trig Span은 연속 타격 간격입니다. 옆 패드가 같이 울리면 Threshold를, 한 번 쳤는데 두 번 울리면 Trig Span을 올리세요.||139|민감도 두번울림 오작동 벨로시티커브
설정|패드 밝기와 색|LED|[SHIFT]+[패드 15]|LED 탭에서 밝기(LED Brightness, LED Glow)와 색 기준(버스별, 패드별, 샘플별)을 정합니다.||140|조명 불빛
설정|이펙트 설정|EFX SETTING|[SHIFT]+[패드 16]|버스 연결, BUS 3·4, 사이드체인, 이펙트 버튼 배정을 정합니다.||112|버스설정
설정|입출력 게인|GAIN|[SHIFT]+[패드 12]|LINE IN 감쇠(Attenuator), 노이즈 게이트, LINE OUT·헤드폰·USB 출력 크기, 마이크 하울링 방지(Anti Feedback)를 정합니다.||138|출력작음 하울링 노이즈 볼륨
설정|노브를 돌리면 값이 튈 때|KNOB MODE|[SHIFT]+[패드 13]|시스템 GENERAL 탭의 Edit Knob Mode와 EFX Knob Mode를 Catch로 바꾸면 노브가 지금 값에 닿은 뒤부터 움직입니다. Direct는 바로 반영합니다.||135|노브점프 캐치
설정|패턴을 바꿀 때 소리 끊김|PTN CHANGE MODE|[SHIFT]+[패드 13]|시스템 GENERAL 탭에서 MKII는 패턴이 바뀔 때 샘플을 멈추고, SX는 이어서 재생합니다.||136|패턴전환 끊김
설정|거꾸로 재생 시작 위치|REVERSE TYPE|[SHIFT]+[패드 13]|시스템 GENERAL 탭에서 404는 끝점부터, 303은 지금 위치부터 뒤집습니다.||136|리버스
설정|다른 뱅크 소리 자동으로 끊기|BANK MUTE|[SHIFT]+[패드 13]|시스템 GENERAL 탭에서 켜면 다른 뱅크의 샘플이 재생될 때 앞 소리가 자동으로 뮤트됩니다.||136|뱅크뮤트
설정|화면 보호기|SCREEN SAVER|[SHIFT]+[패드 13]|시스템 GENERAL 탭에서 시간(1, 5, 10분)과 종류를 정합니다. 내 그림은 128×64 흑백 BMP로 프로젝트마다 16장까지 넣을 수 있습니다.||109|스크린세이버 그림 이미지
설정|시작 화면 그림 바꾸기|STARTUP IMAGE|[SHIFT]+[패드 14]|128×64 BMP를 startup_1.bmp, startup_2.bmp로 저장해 프로젝트에 넣습니다.|프로젝트를 SD카드로 내보냅니다;컴퓨터에서 그 프로젝트의 PICTURE 폴더에 그림을 넣습니다;프로젝트를 다시 가져옵니다|108|오프닝 로고 부팅화면
설정|시작할 때 열 프로젝트|LOAD PROJECT|[SHIFT]+[패드 13]|시스템 GENERAL 탭의 Load Project에서 Last(마지막에 쓴 것)나 1~16을 고릅니다.||135|부팅
설정|시스템 버전 확인|VERSION|[SHIFT]+[패드 13]|SYSTEM의 VERSION 탭에서 봅니다.||139|펌웨어 업데이트
설정|공장 초기화|FACTORY RESET|[SHIFT]+[패드 13]|ALL DATA는 샘플과 패턴까지 전부, SYSTEM DATA는 설정만 되돌립니다. 먼저 백업하세요.|[SHIFT] + 패드 13 → FACTORY;범위를 고르고 [VALUE] → OK;Please Power OFF가 나오면 전원을 껐다 켭니다|133|리셋 초기화
설정|앞판(페이스플레이트) 바꾸기|FACEPLATE||2mm 육각 렌치로 앞쪽과 뒤쪽 나사를 두 개씩 풉니다. 너무 세게 조이면 나사 구멍이 상할 수 있습니다.||107|커스텀 스킨 케이스
연결|악기·휴대폰 연결|LINE IN||전자 악기나 재생 기기는 뒤쪽 LINE IN에 꽂습니다. 모노는 L/MONO 단자입니다. 꽂은 뒤 [EXT SOURCE]를 켜야 들립니다.||102|신디 턴테이블 케이블 입력
연결|마이크·기타 연결|INPUT||앞쪽 INPUT에 꽂습니다. 기타와 베이스는 [MIC/GUITAR] 스위치를 오른쪽(INPUT 쪽)으로 밉니다. 크기는 앞쪽 [GAIN] 노브로 맞춥니다.||102|일렉기타 보컬 녹음
연결|컴퓨터 연결|USB AUDIO / MIDI||USB 케이블 하나로 오디오와 MIDI를 주고받습니다. 드라이버는 필요 없습니다. 허브를 거치거나 충전 전용 케이블을 쓰면 안 됩니다.|USB 케이블로 연결합니다;컴퓨터의 사운드 출력을 SP-404MKII로 바꿉니다;기기의 [EXT SOURCE]를 켭니다|14|pc 맥 오디오인터페이스 daw 유튜브샘플링
연결|아이폰·아이패드 연결|iOS||USB-C 기기는 C-C 케이블로 바로 연결하고 전원도 받을 수 있습니다. 라이트닝 기기는 Apple 정품 USB 어댑터와 별도 전원이 필요합니다. Android는 동작을 보장하지 않습니다.||15|휴대폰 모바일 안드로이드 갤럭시
연결|USB 소리가 지나가는 길|USB IN|[SHIFT]+[패드 13]|시스템 GENERAL 탭에서 LINE IN으로 두면 이펙트를 걸 수 있고, MIX OUT이면 이펙트 없이 최종 출력에 섞입니다.||136|usb라우팅
연결|전원과 배터리|POWER||어댑터, USB, 배터리 순으로 씁니다. AA 6개로 충전지는 약 3.5시간, 알칼리는 약 2.5시간입니다. USB 전원은 양쪽 모두 USB-C인 케이블과 5V 1.5A 이상이 필요합니다.||15|보조배터리 건전지 충전
연결|MIDI 건반으로 연주|MIDI||TRS MIDI 케이블이나 USB로 연결합니다. 크로매틱 모드는 채널 16, 보코더는 채널 11입니다. 패드별 노트 번호는 MIDI Mode A와 B에 따라 다릅니다.||170|미디 노트번호 키보드 컨트롤러
연결|MIDI로 이펙트 조절|CC||BUS 1~4는 채널 1~4, INPUT은 채널 5입니다. CC19 켜기·끄기, CC83 이펙트 번호, CC16~18이 CTRL 1~3, CC80~82가 숨은 값입니다.||169|컨트롤체인지 cc번호
연결|주요 사양|SPECIFICATIONS||동시 발음 32음, 내장 16GB(기본 데이터 포함), 샘플 하나 최대 16분, 48kHz 16비트, 멀티 이펙트 42종과 입력 이펙트 17종, 크기 178×276×71mm, 무게 1.1kg.||166|스펙 용량 발음수 폴리 녹음시간 무게
문제|패드 소리가 안 날 때|NO SOUND||여러 기능 중 하나가 소리를 막고 있을 수 있습니다. 하나씩 확인하세요.|[VOLUME]과 뱅크 음량([SHIFT] + 뱅크)을 봅니다;패드가 빨간색이면 패드 뮤트입니다. [SHIFT] + [REVERSE] + 패드로 풉니다;[SHIFT] + [BUS FX]의 버스 뮤트가 켜져 있는지 봅니다;외부 악기 소리라면 [EXT SOURCE]를 켭니다|26|소리안남 안나요 나요 무음 안들려요 들려요
문제|No SD CARD!|ERROR||SD카드가 없거나 덜 꽂혔습니다. 전원을 끄고 끝까지 꽂은 뒤 다시 켜세요.||165|에러 인식안됨
문제|Unsupported SD Card!|ERROR|[SHIFT]+[패드 14]|지원하지 않는 카드입니다. 이 기기에서 포맷하세요.||165|에러 카드인식
문제|SD CARD Protected!|ERROR||카드가 쓰기 금지 상태입니다. SD카드 왼쪽의 잠금 스위치를 푸세요.||165|에러 잠금
문제|SD CARD Full! / Internal Storage Full!|ERROR||저장 공간이 모자랍니다. 쓰지 않는 데이터를 지우세요.||165|에러 용량부족
문제|Protected!|ERROR|[SHIFT]+[COPY]|뱅크 보호가 걸려 있어 실행할 수 없습니다. 보호를 풀거나 다른 뱅크를 쓰세요.||165|에러 저장안됨 삭제안됨
문제|Unsupported FILE|ERROR||지원하지 않는 파일입니다. 확장자, 형식, 폴더 위치를 확인하세요. WAV, AIFF, MP3를 가져올 수 있습니다.||165|에러 파일안열림
문제|Max Length Pattern|ERROR||패턴에 기록할 수 있는 음 수를 넘었습니다. 음을 줄이거나 패턴을 나누세요.||165|에러
문제|Battery Low! / Switch to batteries|ERROR||Battery Low!는 배터리가 거의 떨어졌다는 뜻입니다. Switch to batteries는 USB 전원이 모자라다는 뜻으로, [VALUE]를 누르면 배터리로 바뀝니다. 배터리가 없으면 꺼집니다.||16|에러 전원꺼짐
문제|Storage Error!|ERROR|[SHIFT]+[패드 13]|내장 저장소에 문제가 생겼습니다. 매뉴얼은 공장 초기화를 권합니다. 모든 데이터가 지워집니다.||165|에러 고장
문제|Same EFX on other BUS|MESSAGE||BUS 1과 BUS 2에 같은 이펙트를 걸었다는 알림입니다.||31|메시지
문제|No SKIP BACK Trigger Data|MESSAGE|[MARK]|되살릴 소리가 없습니다. [MARK]가 깜빡일 때만 쓸 수 있습니다. 소리가 작아 기록되지 않는다면 시스템의 Auto Trig Level을 확인하세요.||42|스킵백 안됨
`.trim().split('\n').map((l, i) => {
  const [cat, name, en, keys, desc, steps, page, tags] = l.split('|');
  return { id: en + ':' + name, cat, name, en, keys, desc, steps: steps ? steps.split(';') : [], page: +page, tags: tags || '' };
});
