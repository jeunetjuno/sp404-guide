/* 이펙트 사전. 파라미터 설명은 Reference Manual v5.50 p.143~157 요약, 쓰임과 시작 설정은 제안.
   #묶음 이름 / 이펙트|그림|버스(12=BUS 1·2, 34=BUS 3·4, i=입력)|소리|쓰임|시작 설정|주의|CTRL 1~3|VALUE+CTRL 1~3 */
window.FXD = `
#낡은 질감
303 VinylSim|noise|12,34,i|SP-303의 바이닐 시뮬레이터입니다. 레코드 잡음이 깔리고 소리가 눌리면서 한 덩어리로 뭉칩니다.|로파이 비트 전체, 건반 루프, 리샘플하기 직전의 마무리.|COMP 50, NOISE 15, WOW FLUT 15에서 시작해 COMP부터 올려 봅니다.|NOISE는 드럼이 멈췄을 때 특히 잘 들립니다. 쉬는 구간에서도 확인하세요.|COMP=레코드 특유의 눌린 느낌;NOISE=잡음의 크기;WOW FLUT=회전이 고르지 않아 음정이 흔들리는 정도|LEVEL=이펙트 소리의 크기
404 VinylSim|noise|12,34,i|SP-404SX의 바이닐 시뮬레이터입니다. 303과 달리 압축 노브 대신 재생 장치의 음색을 고릅니다.|멜로디 샘플을 오래된 레코드에서 따 온 것처럼 만들 때.|FREQUENCY 50, NOISE 15, WOW FLUT 20.||FREQUENCY=재생 장치의 주파수 특성, 곧 음색;NOISE=잡음의 크기;WOW FLUT=회전이 고르지 않아 음정이 흔들리는 정도|
Cassette Sim|noise|12,34,i|카세트테이프 소리입니다. 히스 잡음과 늘어난 테이프의 흔들림을 따로 조절합니다.|패드 코드, 보컬 조각, 인트로를 흐릿하게 만들 때.|TONE 50, HISS 15, AGE 20년.|AGE를 크게 올리면 많이 낡은 소리가 됩니다. 베이스는 DRY로 빼 두면 안전합니다.|TONE=음색;HISS=테이프 잡음의 크기;AGE=테이프가 낡은 햇수 (0~60년)|DRIVE=일그러짐의 양;WOW FLUT=재생 속도가 흔들리는 정도;Catch=테이프가 늘어난 정도
Lo-fi|crush|12,34,i|음질을 일부러 떨어뜨립니다. 옛날 샘플러나 전화기처럼 해상도가 낮은 소리가 됩니다.|드럼 루프를 거칠게, 샘플을 배경으로 물러나게.|LOFI TYPE 3, TONE 0에서 BALANCE로 원음을 절반쯤 섞습니다.|설정에 따라 소리가 매우 커집니다. 값을 조금씩 올리세요.|PRE FILT=이펙트 앞에서 소리를 거르는 필터의 종류 (1~6);LOFI TYPE=클수록 음질이 더 나빠짐 (1~9);TONE=올리면 고음, 내리면 저음 강조|CUTOFF=이펙트 뒤 필터가 작동하는 주파수;BALANCE=원음과 이펙트 소리의 비율;LEVEL=이펙트 소리의 크기
Crusher|crush|12,34|샘플레이트를 낮춰 디지털로 바스러지는 소리를 냅니다. Lo-fi보다 조작이 단순합니다.|하이햇과 스네어에 까끌한 결을 줄 때, 짧은 필인.|RATE 30, BALANCE 50-50.||FILTER=이펙트 앞 필터가 작동하는 주파수;RATE=클수록 샘플레이트가 낮아져 더 거침;BALANCE=원음과 이펙트 소리의 비율|
#필터와 음색
Filter+Drive|lpf|12,34|저음이나 고음을 깎으면서 거친 맛을 더합니다. 전용 버튼이 있어 가장 자주 쓰게 되는 필터입니다.|인트로에서 고음을 막아 두었다가 드랍에서 열기, 멜로디 루프의 저음을 깎아 킥 자리 만들기.|LPF로 두고 CUTOFF 800Hz, RESONANCE 20, DRIVE 10. CUTOFF를 천천히 돌려 봅니다.|RESONANCE가 높은 채로 CUTOFF를 돌리면 특정 음이 갑자기 튀어나옵니다.|CUTOFF=필터가 작동하는 주파수;RESONANCE=CUTOFF 부근을 강조하는 정도;DRIVE=일그러짐의 양|FLT TYPE=HPF는 저음을, LPF는 고음을 깎음;LOW FREQ=LOW GAIN이 움직일 저음 대역;LOW GAIN=그 대역을 키우거나 줄이는 양 (±24dB)
Super Filter|lpf|12,34|깎는 경사가 아주 가파른 필터입니다. 필터가 박자에 맞춰 저절로 움직이게 할 수도 있습니다.|빌드업의 필터 스윕, 신스 패드를 박자에 맞춰 출렁이게.|LPF, CUTOFF 50, RESONANCE 30. 자동 움직임은 DEPTH 40, SYNC ON, RATE 1/2.||CUTOFF=필터가 작동하는 주파수;RESONANCE=CUTOFF 부근을 강조하는 정도;FLT TYPE=LPF는 저음, BPF는 가운데, HPF는 고음을 통과시킴|DEPTH=필터가 움직이는 폭;RATE=필터가 움직이는 주기;SYNC=켜면 템포에 맞춰 움직임
Isolator|eq|12,34|저음, 중음, 고음을 각각 완전히 끄거나 키웁니다. 전용 버튼이 있습니다.|저음을 한 마디 뺐다가 되돌려 긴장 만들기, 두 루프를 섞을 때 한쪽의 저음 비우기.|세 노브 모두 0dB에서 시작해 LOW만 끝까지 내렸다가 돌아옵니다.|+12dB까지 커지므로 되돌릴 때 0dB를 넘기지 않게 주의하세요.|LOW=저음 (끄기~+12dB);MID=중음 (끄기~+12dB);HIGH=고음 (끄기~+12dB)|
Equalizer|eq|12,34,i|세 대역을 조금씩 다듬는 이퀄라이저입니다. Isolator가 연주용이라면 이쪽은 정리용입니다.|멜로디의 저음을 살짝 빼 베이스 자리 만들기, 답답한 드럼의 고음 올리기.|키우기보다 줄이기부터. LOW GAIN -4dB, 나머지 0dB.||LOW GAIN=저음을 키우거나 줄이는 양 (±15dB);MID GAIN=중음을 키우거나 줄이는 양 (±15dB);HIGH GAIN=고음을 키우거나 줄이는 양 (±15dB)|LOW FREQ=저음 대역의 위치 (20~400Hz);Mid Freq=중음 대역의 위치 (200~8000Hz);HIGH FREQ=고음 대역의 위치 (2000~16000Hz)
SBF|reso|12,34|빗살처럼 띄엄띄엄 놓인 좁은 주파수 띠만 통과시킵니다. 소리가 얇고 금속적인 울림으로 바뀝니다.|드럼이나 소음을 음정 있는 질감으로 바꾸기, 장면 전환.|INTERVAL 40, WIDTH 50, BALANCE 50-50.||INTERVAL=띠 사이의 간격. 클수록 넓고 높아짐;WIDTH=클수록 띠가 좁아져 특정 소리만 남음;BALANCE=원음과 이펙트 소리의 비율|TYPE=필터가 작동하는 영역 (SBF1~6);GAIN=이펙트 소리의 크기
Wah|lpf|12,34|음색이 주기적으로 열리고 닫혀 "와와" 하고 말하는 듯한 소리가 납니다.|펑크 느낌의 기타와 건반, 심심한 코드 루프.|PEAK 50, MANUAL 50, SYNC ON으로 템포에 맞춥니다.||PEAK=클수록 효과가 걸리는 대역이 좁아짐;RATE=움직이는 주기;MANUAL=효과가 걸리는 주파수|DEPTH=효과의 깊이;FLT TYPE=LPF는 넓은 대역, BPF는 좁은 대역에 걸림;SYNC=켜면 템포에 맞춤
#메아리
Sync Delay|echo|12,34|템포에 딱 맞는 메아리입니다. DELAY 버튼에 들어 있습니다.|보컬 한 마디 끝, 스네어 한 방에만 걸어 여백 채우기.|TIME 1/8D, FEEDBACK 35, LEVEL 40.|FEEDBACK이 높으면 메아리가 오래 쌓입니다. 끊으려면 이펙트를 끄거나 FEEDBACK을 내립니다.|TIME=메아리 간격 (1/32~1/1);FEEDBACK=메아리가 되풀이되는 양;LEVEL=메아리의 크기|L DAMP F=되풀이될 때마다 줄어들 저음 대역;H DAMP F=되풀이될 때마다 줄어들 고음 대역
SX Delay|echo|12,34|SP-404SX 방식의 딜레이입니다. 크기 대신 원음과의 비율(BALANCE)로 섞습니다.|원음을 아예 빼고 메아리만 남기고 싶을 때.|TIME 1/8, FEEDBACK 35, 이펙트 쪽 30.||TIME=메아리 간격 (1/32~1/1);FEEDBACK=메아리가 되풀이되는 양;BALANCE=원음과 메아리의 비율|
TimeCtrlDly|echo|12,34,i|소리가 나는 중에 TIME을 돌려도 매끄럽게 이어지는 딜레이입니다.|메아리를 울리며 TIME을 돌려 빌드업과 전환 만들기.|SYNC ON, TIME 1/8, FEEDBACK 50, LEVEL 40.||TIME=메아리 간격;FEEDBACK=메아리가 되풀이되는 양;LEVEL=메아리의 크기|L DAMP F=되풀이될 때마다 줄어들 저음 대역;H DAMP F=되풀이될 때마다 줄어들 고음 대역;SYNC=켜면 TIME이 음표 단위가 됨
Tape Echo|echo|12,34|Roland RE-201 Space Echo의 테이프 에코입니다. 메아리마다 음정이 조금씩 흔들려 따뜻합니다.|덥과 레게, 스네어와 보컬, 로파이 건반.|TIME 300ms, FEEDBACK 40, LEVEL 40, MODE M.|TIME은 음표가 아니라 밀리초입니다. 박자에 딱 맞추려면 Sync Delay가 편합니다.|TIME=테이프 속도. 클수록 메아리 간격이 길어짐 (10~800ms);FEEDBACK=되풀이되는 소리의 크기;LEVEL=메아리의 크기|MODE=재생 헤드 조합 (S, M, L과 그 조합);W/F RATE=테이프가 흔들리는 속도;W/F DEPTH=테이프가 흔들리는 깊이
Ko-Da-Ma|echo|12,34|이름은 일본어로 메아리라는 뜻입니다. 메아리를 좌우로 번갈아 보낼 수 있습니다.|헤드폰에서 넓게 퍼지는 퍼커션과 신스.|TIME 1/8, FEEDBACK 40, SEND 50, MODE PAN.||TIME=메아리 간격 (1/32~1/1);FEEDBACK=메아리가 되풀이되는 양;SEND=이펙트로 보내는 소리의 크기|L DAMP F=되풀이될 때마다 줄어들 저음 대역;H DAMP F=되풀이될 때마다 줄어들 고음 대역;MODE=SINGLE은 가운데, PAN은 좌우에서 들림
Zan-Zou|echo|12,34|좌우가 서로 다른 성분만 메아리로 남깁니다. 이름 그대로 소리의 잔상이 생깁니다.|스테레오로 녹음된 레코드 샘플, 넓은 패드 코드.|SYNC ON, TIME 1/8, FEEDBACK 40.|모노 샘플에는 효과가 없습니다. 아무 변화가 없다면 샘플이 스테레오인지 보세요.|TIME=메아리 간격;FEEDBACK=메아리가 되풀이되는 양;HF DAMP=줄어들 고음 대역. 잔상의 선명도|LEVEL=이펙트 소리의 크기;MODE=잔상이 남는 방식 (2TAP~4TAP);SYNC=켜면 템포에 맞춤
#공간과 울림
Reverb|verb|12,34,i|방이나 홀에서 울리는 잔향을 더합니다.|스네어와 보컬에 공간 주기, 버스 뮤트로 잔향만 남기는 브레이크.|TYPE ROOM, TIME 30, LEVEL 25.|킥과 베이스에 많이 걸면 저음이 뭉칩니다. DRY로 빼거나 LOW CUT을 올리세요.|TYPE=공간의 종류 (AMBI, ROOM, HALL1, HALL2);TIME=잔향이 이어지는 길이;LEVEL=잔향의 크기|LOW CUT=잔향에서 줄일 저음 대역;HIGH CUT=잔향에서 줄일 고음 대역;PRE DELAY=잔향이 시작되기까지의 시간
SX Reverb|verb|12,34|SP-404SX 방식의 리버브입니다. 원음과의 비율로 섞습니다.|원음을 완전히 빼고 멀리서 들리는 배경음을 만들 때.|TIME 40, TONE -10, 이펙트 쪽 25.||TIME=잔향이 이어지는 길이;TONE=잔향의 음색;BALANCE=원음과 잔향의 비율|
Ha-Dou|verb|12,34|입력된 소리를 따라 파도처럼 밀려오는 울림을 만듭니다. 이름은 일본어로 파동을 뜻합니다.|짧은 소리 하나를 긴 배경음으로, 앰비언트 인트로.|MOD DEPTH 40, TIME 60, LEVEL 40.||MOD DEPTH=이펙트 소리의 깊이;TIME=이펙트 소리의 길이;LEVEL=이펙트 소리의 크기|LOW CUT=울림에서 줄일 저음 대역;HIGH CUT=울림에서 줄일 고음 대역;PRE DELAY=울림이 시작되기까지의 시간
Cloud Delay|verb|12,34|여러 겹의 메아리와 잔향이 뭉쳐 구름처럼 두꺼운 배경이 됩니다.|한 음짜리 샘플로 앰비언트 패드 만들기, 곡의 끝 흐리기.|WINDOW 60, PITCH 0, BALANCE 60-40.||WINDOW=메아리 간격. 클수록 울림이 깊어짐;PITCH=이펙트 소리에 걸리는 피치 시프터 값 (-12~+12);BALANCE=원음과 이펙트 소리의 비율|FEEDBACK=되풀이되는 양;CLOUDY=이펙트 소리의 두께;LOFI=켜면 이펙트 소리의 음질이 거칠어짐
#넓히고 흔들기
Chorus|wide|12,34,i|살짝 어긋난 소리를 겹쳐 넓고 풍성하게 만듭니다.|얇은 건반, 기타, 신스 패드.|DEPTH 40, BALANCE 70-30.|베이스에 걸면 중심이 흐려질 수 있습니다.|DEPTH=효과의 깊이;RATE=흔들리는 주기 (0.33~2.30초);BALANCE=원음과 이펙트 소리의 비율|EQ LOW=저음을 키우거나 줄이는 양;EQ HIGH=고음을 키우거나 줄이는 양;LEVEL=이펙트 소리의 크기
JUNO Chorus|wide|12,34,i|Roland JUNO-106과 JX 시리즈 신시사이저의 코러스입니다. 모드만 고르면 됩니다.|신스 코드와 전자 피아노를 80년대 느낌으로.|MODE JUNO 1, NOISE 10, BALANCE 50-50.||MODE=코러스 종류 (JUNO 1, 2, 12, JX-1 1, JX-1 2);NOISE=이펙트가 내는 잡음의 크기;BALANCE=원음과 이펙트 소리의 비율|
Flanger|wide|12,34|제트기가 뜨고 내리는 듯한 "슈우웅" 소리가 납니다.|드럼 필인, 하이햇 루프, 섹션이 바뀌는 순간.|DEPTH 50, MANUAL 50, SYNC ON, RATE는 2마디로 느리게.||DEPTH=효과의 깊이;RATE=움직이는 주기;MANUAL=효과가 걸리는 주파수. 작을수록 저음 쪽 효과가 줄어듦|RESONANCE=올릴수록 효과가 강하고 독특해짐;BALANCE=원음과 이펙트 소리의 비율;SYNC=켜면 템포에 맞춤
Phaser|wide|12,34|위상이 어긋난 소리를 섞어 일렁이게 합니다. Flanger보다 부드럽게 들리는 편입니다.|전자 피아노, 기타 코드, 소울 샘플.|DEPTH 50, RATE 느리게, BALANCE 50-50.||DEPTH=효과의 깊이;RATE=움직이는 주기;MANUAL=효과가 걸리는 주파수. 클수록 저음 쪽 효과가 줄어듦|RESONANCE=올릴수록 효과가 강하고 독특해짐;BALANCE=원음과 이펙트 소리의 비율;SYNC=켜면 템포에 맞춤
Tremolo/Pan|lfo|12,34|음량이 떨리거나(TRE) 소리가 좌우로 오갑니다(PAN).|길게 끄는 코드에 박자감 주기, 셰이커를 좌우로 움직이기.|TYPE PAN, DEPTH 50, SYNC ON, WAVE SIN.||DEPTH=효과의 깊이;RATE=움직이는 주기;TYPE=TRE는 음량, PAN은 좌우 위치|WAVE=움직이는 모양. SIN은 부드럽고 SQR은 뚝뚝 끊김;SYNC=켜면 템포에 맞춤
To-Gu-Ro|wob|12,34|속도와 음정이 함께 구불거려 멀미가 나는 듯한 소리입니다. 이름은 똬리를 튼 뱀에서 왔습니다.|보컬과 멜로디를 몽롱하게, 곡의 분위기를 뒤트는 장면.|DEPTH 25, SYNC ON, RATE 1/2, RESONANCE 20.|DEPTH를 크게 올리면 음정이 무너집니다. 베이스는 빼 두세요.|DEPTH=속도가 느려지는 정도;RATE=느려지는 주기;RESONANCE=올릴수록 효과가 강하고 독특해짐|FLT MOD=느려질 때 고음이 줄어드는 정도;AMP MOD=느려질 때 음량이 줄어드는 정도;SYNC=켜면 템포에 맞춤
#일그러뜨리기
Overdrive|dist|12,34|소리를 약하게 일그러뜨려 두께와 존재감을 더합니다.|묻히는 베이스, 얌전한 드럼 루프.|DRIVE 30, TONE 0, BALANCE 50-50.||DRIVE=일그러짐의 양;TONE=올리면 고음, 내리면 저음 강조;BALANCE=원음과 이펙트 소리의 비율|LEVEL=이펙트 소리의 크기
Distortion|dist|12,34|소리를 강하게 일그러뜨립니다. Overdrive보다 훨씬 공격적입니다.|트랩과 하드코어의 킥, 거친 신스.|DRIVE 30, TONE -20, BALANCE 70-30.||DRIVE=일그러짐의 양;TONE=올리면 고음, 내리면 저음 강조;BALANCE=원음과 이펙트 소리의 비율|LEVEL=이펙트 소리의 크기
WrmSaturator|dist|12,34,i|따뜻하고 두껍게 일그러뜨립니다. 저음과 고음을 함께 만질 수 있습니다.|드럼 버스 전체, 808 베이스를 작은 스피커에서도 들리게.|DRIVE 6dB, Eq LOW 0, Eq HIGH 0. LEVEL을 먼저 낮춰 둡니다.|설정에 따라 소리가 매우 커집니다. DRIVE를 조금씩 올리세요.|DRIVE=일그러짐의 세기 (0~48dB);Eq LOW=저음을 키우거나 줄이는 양 (±24dB);Eq HIGH=고음을 키우거나 줄이는 양 (±24dB)|LEVEL=이펙트 소리의 크기
Ring Mod|ring|12,34|종이나 로봇처럼 금속성 소리로 바꿉니다. 원래 음정은 알아듣기 어려워집니다.|퍼커션 변형, 효과음, SF 느낌의 목소리.|FREQUENCY 30, SENS 50, BALANCE 70-30.||FREQUENCY=효과가 걸리는 주파수;SENS=이펙트 소리의 크기;BALANCE=원음과 이펙트 소리의 비율|POLARITY=주파수 변조가 움직이는 방향;EQ LOW=저음을 키우거나 줄이는 양;EQ HIGH=고음을 키우거나 줄이는 양
Compressor|comp|12,34,i|큰 소리는 누르고 작은 소리는 올려 전체 크기를 고르게 합니다.|드럼을 단단하게, BUS 3·4에서 비트 전체를 한 덩어리로.|SUSTAIN 30, ATTACK 50, RATIO 30.|설정에 따라 소리가 매우 커집니다. 너무 누르면 드럼의 타격감이 사라집니다.|SUSTAIN=줄어드는 소리에 효과를 유지하는 시간;ATTACK=큰 소리가 들어온 뒤 줄이기까지 걸리는 시간;RATIO=누르는 정도|LEVEL=이펙트 소리의 크기
#리듬과 디제잉
DJFX Looper|loop|12,34|짧은 구간을 붙잡아 반복합니다. 속도와 방향까지 바꿔 턴테이블처럼 쓸 수 있습니다. 전용 버튼이 있습니다.|드랍 직전 더듬거리기, 드럼 필인.|LENGTH 중간, SPEED +100. LOOP SW를 켰다가 다음 마디 첫 박에 끕니다.||LENGTH=반복할 길이 (0.230~0.012초);SPEED=양수는 정방향, 0은 멈춤, 음수는 거꾸로;LOOP SW=재생 중 켜면 반복 시작, 끄면 해제|
DJFX Delay|loop|12,34|DJFX Looper에 딜레이를 붙인 이펙트입니다. 반복되는 소리가 메아리로 퍼집니다.|브레이크로 넘어가는 순간의 긴 꼬리.|SYNC ON, TIME 1/8, FEEDBACK 40, LEVEL 40.|LOOP SW가 켜져 있을 때만 딜레이가 걸립니다.|LENGTH=반복할 길이 (0.230~0.012초);TIME=메아리 간격;LOOP SW=재생 중 켜면 반복과 딜레이 시작|FEEDBACK=메아리가 되풀이되는 양;LEVEL=메아리의 크기;SYNC=켜면 템포에 맞춤
Scatter|shuf|12,34|루프를 잘게 나눠 순서, 방향, 길이를 뒤섞습니다. 평범한 루프가 글리치 비트로 바뀝니다.|네 마디의 마지막 한 마디, 반복이 지루해질 때.|TYPE 1, DEPTH 30. SCATTER를 한 마디만 켰다 끕니다.||TYPE=뒤섞는 방식 (1~10);DEPTH=뒤섞는 정도 (10~100);SCATTER=효과 켜기와 끄기|SPEED=SINGLE은 보통, DOUBLE은 두 배 속도
Slicer|chop|12,34|이어지는 소리를 16칸으로 썰어 리듬을 만듭니다.|길게 끄는 코드, 보컬, 앰비언트 샘플.|SYNC ON, PATTERN 1, SPEED 1/1, DEPTH 80. PATTERN을 바꿔 가며 고릅니다.|짧게 끊기는 드럼에는 효과가 잘 드러나지 않습니다.|PATTERN=써는 모양 (1~32);SPEED=모양 하나가 되풀이되는 주기;DEPTH=써는 깊이|SHUFFLE=클수록 짝수 칸이 늦어짐;MODE=LEGATO는 이어지고, SLASH는 칸 사이가 끊김;SYNC=켜면 템포에 맞춤
Downer|stop|12,34,i|재생 속도가 주기적으로 느려졌다가 돌아옵니다. 고음도 함께 깎을 수 있습니다.|비트를 끈적하게 늘어뜨리기, 느리게 가라앉는 전환.|DEPTH 40, RATE 1/2, FILTER 20.||DEPTH=느려지는 정도;RATE=느려지는 주기 (2/1~1/32);FILTER=고음을 줄이는 양|PITCH=켜면 속도가 바뀌어도 원래 음정을 지킴;RESONANCE=올릴수록 효과가 강하고 독특해짐
Stopper|stop|12|턴테이블 전원을 끈 것처럼 속도와 음정이 떨어집니다.|곡의 끝, 드랍 직전 한 박.|DEPTH 100, RATE 1/2. [VALUE]를 누른 채 잠깐만 겁니다.|BUS 3·4에서는 쓸 수 없습니다.|DEPTH=느려지는 정도;RATE=속도가 바뀌는 주기 (4/1~1/64);RESONANCE=올릴수록 효과가 강하고 독특해짐|FLT MOD=느려질 때 고음이 줄어드는 정도;AMP MOD=느려질 때 음량이 줄어드는 정도
Back Spin|rev|12|디제이가 레코드를 뒤로 휙 돌리는 소리를 냅니다.|곡과 곡 사이, 장면 전환, 마지막 한 방.|LENGTH 1/2, SPEED 50.|이 이펙트로 바꾼 뒤 최대 3초쯤 소리를 재생해 채워야 합니다. BACK SW 표시가 깜빡이는 동안은 충전 중입니다. BUS 3·4에서는 쓸 수 없습니다.|LENGTH=되감는 길이 (1/1~1/16);SPEED=되감는 속도;BACK SW=재생 중 켜면 되감기 시작|
#음정과 화음
Resonator|reso|12,34|소리가 줄을 튕기듯 울리며 정해진 화음을 냅니다. 전용 버튼이 있습니다.|드럼 루프로 멜로디 만들기, 효과음에 곡의 키 입히기.|ROOT를 곡의 으뜸음으로, BRIGHT 50, FEEDBACK 70, CHORD Root.|FEEDBACK이 높으면 울림이 길게 남습니다.|ROOT=울림의 기준 음;BRIGHT=음색의 밝기;FEEDBACK=울림이 이어지는 정도|CHORD=함께 울릴 화음의 종류;PANNING=울림의 좌우 퍼짐;ENV MOD=클수록 큰 소리가 들어올 때 울림이 길어짐
Hyper-Reso|reso|12,34|멜로디와 베이스라인을 만들기 쉽게 다듬은 레조네이터입니다. 스케일 안에서 음을 고릅니다.|드럼에 걸고 NOTE를 돌려 베이스라인처럼 연주하기.|SCALE을 곡의 키로, NOTE 1, SPREAD SMALL, CHARACTER 40.||NOTE=스케일의 으뜸음에서 센 음의 위치;SPREAD=울림의 옥타브 폭 (UNISON~HUGE);CHARACTER=밝기와 음 어긋남|SCALE=쓸 스케일과 으뜸음;FEEDBACK=울림이 이어지는 정도;ENV MOD=클수록 큰 소리가 들어올 때 울림이 길어짐
Chromatic PS|pitch|12,34,i|음정을 옮긴 소리 두 개를 원음에 더합니다.|한 옥타브 아래를 더해 두껍게, 단음 멜로디에 화음 붙이기.|PITCH1 -12, PITCH2 0, BALANCE 60-40.|코드 샘플에 화음을 더하면 음이 부딪치기 쉽습니다. 단음부터 해 보세요.|PITCH1=첫 번째 소리의 음정 (-24~+12반음);PITCH2=두 번째 소리의 음정 (-24~+12반음);BALANCE=원음과 이펙트 소리의 비율|PAN1=첫 번째 소리의 좌우 위치;PAN2=두 번째 소리의 좌우 위치
#목소리와 기타 (입력 전용)
Auto Pitch|pitch|i|목소리의 음정을 맞추고 굵기를 바꿉니다. 오토튠 같은 소리부터 로봇 목소리까지 냅니다.|노래 녹음, 목소리 샘플 만들기.|KEY를 곡의 키로, AT PITCH 70, PITCH 0, FORMANT 0.||PITCH=목소리의 높이 (위아래 한 옥타브);FORMANT=내리면 굵고 올리면 가는 목소리;BALANCE=원음과 이펙트 소리의 비율|AT PITCH=음정을 고치는 세기;KEY=음정을 맞출 키;ROBOT=켜면 억양이 사라지고 한 음으로 말함
Vocoder|pitch|i|목소리로 신시사이저를 말하게 하는 로봇 같은 소리입니다.|후렴의 화음, 전자음악의 목소리 훅.|SCALE을 곡의 키로, NOTE 1, FORMANT 0, CHORD Root.|MIDI 건반으로 음을 고르려면 건반의 채널을 11로 맞춥니다.|NOTE=스케일의 으뜸음에서 센 음의 위치;FORMANT=내리면 굵고 올리면 가는 목소리;TONE=이펙트 소리의 밝기|SCALE=쓸 스케일과 으뜸음;CHORD=화음의 구성;BALANCE=원음과 이펙트 소리의 비율
Harmony|pitch|i|부르는 목소리에 화음을 붙여 줍니다.|혼자서 코러스 녹음하기.|KEY를 곡의 키로, HARMONY 3rd, BALANCE 60-40.||PITCH=목소리의 높이 (위아래 한 옥타브);FORMANT=내리면 굵고 올리면 가는 목소리;BALANCE=원음과 이펙트 소리의 비율|AT PITCH=음정을 고치는 세기;KEY=음정과 화음의 기준 키;HARMONY=붙일 화음의 종류
Gt Amp Sim|dist|i|기타를 앰프에 꽂은 소리로 바꿉니다. 앰프 여섯 종류가 들어 있습니다.|기타와 베이스를 INPUT에 바로 꽂아 녹음할 때.|깨끗한 소리는 JC에 DRIVE 20, 거친 소리는 MS에 DRIVE 60.||AMP TYPE=앰프 종류 (JC, TWIN, BG, MATCH, MS, SLDN);DRIVE=앰프의 음량과 일그러짐;LEVEL=이펙트 소리의 크기|BASS=저음;MIDDLE=중음;TREBLE=고음
`.trim().split('\n').reduce((a, l) => {
  if (l[0] === '#') a.push({ g: l.slice(1), l: [] });
  else {
    const [name, pic, bus, feel, use, start, warn, main, sub] = l.split('|'), p = s => s ? s.split(';').map(x => x.split('=')) : [];
    a.at(-1).l.push({ name, pic, bus: bus.split(','), feel, use, start, warn, main: p(main), sub: p(sub) });
  }
  return a;
}, []);
