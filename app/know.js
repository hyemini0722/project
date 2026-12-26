// 뜨개 노하우: 무늬, 꽈배기, 끝단, 마무리의 설명과 그림
const KNOW = [
  /* 무늬, 대바늘 */
  { id: 'stock', c: '무늬', n: '메리야스뜨기', s: '겉면이 매끈한 가장 기본 무늬', f: ['많이 말려요', '가로로 늘어나요', '쉬움'], m: '아무 코수나 돼요', use: { tex: 'stock' }, q: '메리야스뜨기',
    how: ['홀수 단(겉면)은 모두 겉뜨기해요.', '짝수 단(뒷면)은 모두 안뜨기해요.', '원통으로 뜰 때는 매 단 겉뜨기만 해요.'],
    tip: ['위아래 끝은 겉쪽으로, 양옆은 뒤쪽으로 말려요. 끝단을 다른 무늬로 떠 주면 펴져요.', '안뜨기 단이 더 헐거우면 줄무늬처럼 보여요. 안뜨기 단만 반 호수 가는 바늘로 떠 보세요.'] },
  { id: 'rev', c: '무늬', n: '안메리야스뜨기', s: '안뜨기 쪽을 겉면으로 쓰는 무늬', f: ['반대로 말려요', '가로로 늘어나요', '쉬움'], m: '아무 코수나 돼요', q: '안메리야스뜨기',
    how: ['홀수 단(겉면)은 모두 안뜨기해요.', '짝수 단(뒷면)은 모두 겉뜨기해요.'], tip: ['오돌토돌해서 꽈배기 옆 바탕으로 쓰면 꽈배기가 도드라져 보여요.', '손이 고르지 않아도 티가 덜 나요.'] },
  { id: 'garter', c: '무늬', n: '가터뜨기', s: '양면이 똑같고 말리지 않는 무늬', f: ['안 말려요', '세로로 늘어나요', '아주 쉬움'], m: '아무 코수나 돼요', use: { tex: 'garter' }, q: '가터뜨기',
    how: ['앞면도 뒷면도 매 단 겉뜨기만 해요.', '원통으로 뜰 때는 겉뜨기 한 단, 안뜨기 한 단을 번갈아 떠요.'], tip: ['두 단을 떠야 골 하나가 생겨요. 단수는 골을 세서 2를 곱하면 쉬워요.', '매 단 안뜨기만 떠도 똑같은 가터뜨기가 돼요.'] },
  { id: 'moss', c: '무늬', n: '멍석뜨기', s: '좁쌀처럼 오돌토돌한 무늬', f: ['안 말려요', '조금 늘어나요', '쉬움'], m: '홀수 코가 편해요', use: { tex: 'moss' }, q: '멍석뜨기',
    how: ['겉뜨기 1, 안뜨기 1을 반복해요. 홀수 코면 모든 단을 겉뜨기로 시작해요.', '겉뜨기로 보이는 코에는 안뜨기를, 안뜨기로 보이는 코에는 겉뜨기를 해요.'], tip: ['고무뜨기처럼 세로줄이 생기면 한 코 어긋난 거예요. 바로 아랫단을 보고 반대로 떠요.', '실이 메리야스뜨기보다 조금 더 들어요.'] },
  { id: 'rib1', c: '무늬', n: '1×1 고무뜨기', s: '촘촘하게 오므라드는 무늬', f: ['안 말려요', '아주 잘 늘어나요', '쉬움'], m: '홀수 코면 양 끝이 같아요', use: { tex: 'rib1' }, q: '1코 고무뜨기',
    how: ['겉뜨기 1, 안뜨기 1을 반복해요.', '뒷면은 보이는 대로 떠요. 겉뜨기로 보이면 겉뜨기, 안뜨기로 보이면 안뜨기예요.'], tip: ['몸판보다 한 호수 가는 바늘로 떠야 짱짱해요.', '겉뜨기에서 안뜨기로 넘어갈 때 실을 살짝 당겨 주면 골이 또렷해요.'] },
  { id: 'rib2', c: '무늬', n: '2×2 고무뜨기', s: '골이 굵고 탄탄한 무늬', f: ['안 말려요', '잘 늘어나요', '쉬움'], m: '4의 배수에 2코를 더해요', use: { tex: 'rib2' }, q: '2코 고무뜨기',
    how: ['겉뜨기 2, 안뜨기 2를 반복하고 마지막은 겉뜨기 2로 끝내요.', '뒷면은 보이는 대로 떠요.'], tip: ['2코를 더하는 까닭은 양 끝을 겉뜨기로 맞추기 위해서예요. 옆선을 꿰매면 무늬가 이어져요.'] },
  { id: 'lace', c: '무늬', n: '구멍 무늬', s: '바늘비우기로 내는 작은 구멍', f: ['조금 말려요', '잘 늘어나요', '보통'], m: '4의 배수에 3코를 더해요', q: '대바늘 레이스 바늘비우기',
    how: ['1단: 겉뜨기 2, 다음을 반복해요. 바늘비우기, 두 코 모아 겉뜨기, 겉뜨기 2. 마지막은 겉뜨기 1이에요.', '2단, 4단: 모두 안뜨기해요. 바늘비우기한 실도 한 코로 떠요.', '3단: 모두 겉뜨기해요.', '이 네 단을 반복해요.'], tip: ['바늘비우기 하나마다 두 코 모으기도 하나 있어야 코수가 그대로예요.', '다 뜨고 물에 적셔 펴서 말려야 구멍이 예쁘게 열려요.'] },
  /* 무늬, 코바늘 */
  { id: 'sc', c: '무늬', t: 1, n: '짧은뜨기', s: '촘촘하고 단단한 코바늘 기본', f: ['안 말려요', '거의 안 늘어나요', '아주 쉬움'], m: '아무 코수나 돼요', q: '짧은뜨기',
    how: ['필요한 코보다 사슬을 1코 더 떠요.', '바늘에서 두 번째 사슬부터 한 코에 하나씩 짧은뜨기해요.', '단이 끝나면 사슬 1코를 뜨고 뒤집어요.'], tip: ['기둥코로 뜬 사슬 1코는 코수에 넣지 않아요. 첫 코를 빠뜨리지 않게 표시 고리를 걸어 두세요.', '인형과 가방처럼 모양이 단단해야 하는 것에 좋아요.'] },
  { id: 'dc', c: '무늬', t: 1, n: '한길긴뜨기', s: '키가 커서 빨리 떠지는 무늬', f: ['안 말려요', '조금 늘어나요', '쉬움'], m: '아무 코수나 돼요', q: '한길긴뜨기',
    how: ['단을 시작할 때 사슬 3코로 기둥을 세워요. 이 기둥이 첫 코예요.', '실을 한 번 감고 바늘을 넣어 실을 끌어내요. 바늘에 고리가 3개 걸려요.', '두 고리씩 두 번 빼내면 한 코가 돼요.'], tip: ['가장자리가 점점 좁아지면 단 끝에서 기둥 사슬 맨 위에 뜨는 것을 빠뜨린 거예요.'] },
  { id: 'shell', c: '무늬', t: 1, n: '조개뜨기', s: '부채꼴이 이어지는 무늬', f: ['안 말려요', '조금 늘어나요', '보통'], m: '사슬 6의 배수에 2코를 더해요', q: '조개뜨기',
    how: ['1단: 바늘에서 두 번째 사슬에 짧은뜨기해요. 두 코 건너 한 코에 한길긴뜨기 5코, 두 코 건너 짧은뜨기 1코를 반복해요.', '2단: 사슬 3코를 세우고 같은 코에 한길긴뜨기 2코를 떠요. 조개 가운데에는 짧은뜨기, 짧은뜨기 위에는 한길긴뜨기 5코를 떠요. 끝은 한길긴뜨기 3코예요.', '3단: 사슬 1코를 뜨고, 다시 조개 가운데에는 짧은뜨기, 짧은뜨기 위에는 조개를 떠요.', '2단과 3단을 반복해요.'], tip: ['조개가 오므라들면 바늘을 한 호수 굵게 바꿔요.'] },
  { id: 'mesh', c: '무늬', t: 1, n: '그물뜨기', s: '사슬로 엮는 시원한 무늬', f: ['안 말려요', '아주 잘 늘어나요', '쉬움'], m: '사슬 4의 배수에 2코를 더해요', q: '코바늘 그물뜨기',
    how: ['1단: 두 번째 사슬에 짧은뜨기해요. 사슬 5코를 뜨고 세 코 건너 짧은뜨기하기를 반복해요.', '2단: 사슬 5코를 뜨고 첫 고리에 짧은뜨기해요. 사슬 5코, 다음 고리에 짧은뜨기를 반복하고, 끝은 사슬 2코와 한길긴뜨기 1코예요.', '3단: 사슬 1코, 짧은뜨기 1코로 시작해 사슬 5코, 다음 고리에 짧은뜨기를 반복해요.', '2단과 3단을 반복해요.'], tip: ['무게가 실리면 많이 늘어나요. 장바구니는 생각보다 짧게 떠야 알맞아요.'] },
  { id: 'fpost', c: '무늬', t: 1, n: '걸어뜨기 고무단', s: '코바늘로 내는 고무뜨기 모양', f: ['안 말려요', '조금 늘어나요', '보통'], m: '짝수 코', q: '코바늘 앞걸어뜨기 뒤걸어뜨기 고무단',
    how: ['1단: 모두 한길긴뜨기해요.', '2단부터: 앞걸어 한길긴뜨기 1, 뒤걸어 한길긴뜨기 1을 반복해요. 코 머리가 아니라 아랫단 기둥에 바늘을 걸어요.', '뒤집은 단은 튀어나와 보이는 기둥은 앞걸어, 들어가 보이는 기둥은 뒤걸어 떠요.'], tip: ['대바늘 고무뜨기만큼 오므라들지는 않아요. 손목처럼 꼭 맞아야 하는 곳은 코수를 10%쯤 줄여 보세요.'] },
  /* 꽈배기 */
  { id: 'ropeR', c: '꽈배기', n: '오른쪽으로 꼬는 꽈배기', s: '가장 기본이 되는 밧줄 모양', f: ['옆이 오므라들어요', '덜 늘어나요', '보통'], m: '8의 배수에 2코를 더해요', use: { cables: '2' }, q: '왼코 위 3코 교차 꽈배기',
    how: ['바탕은 안뜨기 2, 꽈배기는 겉뜨기 6이에요. 안뜨기 2, 겉뜨기 6을 반복하고 안뜨기 2로 끝내요.', '뒷면은 늘 보이는 대로 떠요.', '8단마다 한 번 꼬아요. 앞의 3코를 꽈배기바늘에 옮겨 뒤에 두고, 다음 3코를 겉뜨기한 뒤 꽈배기바늘의 3코를 겉뜨기해요.'], tip: ['꽈배기바늘을 뒤에 두면 오른쪽으로 기울어요.', '꼬는 간격은 꼬는 코수와 비슷한 6단이나 8단이 예뻐요. 짧으면 뻣뻣하고 길면 느슨해 보여요.'] },
  { id: 'ropeL', c: '꽈배기', n: '왼쪽으로 꼬는 꽈배기', s: '오른쪽 꽈배기의 거울 모양', f: ['옆이 오므라들어요', '덜 늘어나요', '보통'], m: '8의 배수에 2코를 더해요', q: '오른코 위 3코 교차 꽈배기',
    how: ['코 배치와 뒷면은 오른쪽 꽈배기와 같아요.', '8단마다 앞의 3코를 꽈배기바늘에 옮겨 앞에 두고, 다음 3코를 겉뜨기한 뒤 꽈배기바늘의 3코를 겉뜨기해요.'], tip: ['꽈배기바늘을 앞에 두면 왼쪽으로 기울어요.', '카디건 왼쪽과 오른쪽 앞판에 서로 반대로 꼬면 좌우가 대칭이 돼요.'] },
  { id: 'wave', c: '꽈배기', n: '물결 꽈배기', s: '꼬지 않고 좌우로 구불거려요', f: ['옆이 오므라들어요', '덜 늘어나요', '보통'], m: '8의 배수에 2코를 더해요', q: '물결 꽈배기 무늬 대바늘',
    how: ['코 배치는 기본 꽈배기와 같아요.', '한 번은 3코를 뒤에 두고 꼬고, 8단 뒤에는 앞에 두고 꼬아요. 이렇게 번갈아 해요.'], tip: ['방향을 한 번이라도 잊으면 밧줄 모양이 돼요. 꼰 단에 표시 고리를 걸어 두면 안 헷갈려요.'] },
  { id: 'braid', c: '꽈배기', n: '땋은 머리 꽈배기', s: '세 가닥이 번갈아 넘어가요', f: ['옆이 오므라들어요', '덜 늘어나요', '보통'], m: '11의 배수에 2코를 더해요', q: '세 가닥 꽈배기 무늬 대바늘',
    how: ['안뜨기 2, 겉뜨기 9를 반복하고 안뜨기 2로 끝내요. 뒷면은 보이는 대로 떠요.', '4단째 겉면: 9코 중 앞의 3코는 겉뜨기하고, 다음 3코를 앞에 두고 왼쪽으로 꼬아요.', '8단째 겉면: 앞의 3코를 뒤에 두고 오른쪽으로 꼰 다음, 남은 3코를 겉뜨기해요.', '여덟 단을 반복해요. 이 무늬는 뒷면 단을 1단으로 세요.'], tip: ['세 가닥 중 가운데가 늘 위로 올라오는지 보면 바르게 뜨고 있는지 알 수 있어요.'] },
  { id: 'honey', c: '꽈배기', n: '벌집 꽈배기', s: '벌집처럼 칸이 이어져요', f: ['많이 오므라들어요', '덜 늘어나요', '어려움'], m: '8의 배수', q: '벌집 무늬 대바늘 꽈배기',
    how: ['1단: 모두 겉뜨기해요. 짝수 단은 모두 안뜨기해요.', '3단: 2코를 뒤에 두고 꼬기, 2코를 앞에 두고 꼬기를 반복해요.', '5단: 모두 겉뜨기해요.', '7단: 2코를 앞에 두고 꼬기, 2코를 뒤에 두고 꼬기를 반복해요.', '여덟 단을 반복해요.'], tip: ['메리야스뜨기보다 폭이 많이 줄고 실도 더 들어요. 꼭 이 무늬로 게이지를 따로 재 보세요.'] },
  { id: 'dia', c: '꽈배기', n: '다이아몬드 꽈배기', s: '두 가닥이 벌어졌다 만나요', f: ['조금 오므라들어요', '덜 늘어나요', '어려움'], m: '무늬 한 줄에 12코', q: '다이아몬드 꽈배기 대바늘',
    how: ['1단: 안뜨기 4, 가운데 4코는 2코를 뒤에 두고 꼬기, 안뜨기 4예요. 짝수 단은 보이는 대로 떠요.', '3, 5, 7단: 겉뜨기 두 줄을 한 단마다 바깥으로 한 코씩 옮겨요. 오른쪽 줄은 앞의 안뜨기 1코를 뒤에 두고 겉뜨기 2, 안뜨기 1이에요. 왼쪽 줄은 겉뜨기 2코를 앞에 두고 안뜨기 1, 겉뜨기 2예요.', '9, 11, 13단: 같은 방법을 반대로 해서 안쪽으로 한 코씩 모아요.', '열네 단을 반복해요.'], tip: ['다이아몬드 안쪽을 멍석뜨기로 채우면 아란 스웨터 느낌이 나요.'] },
  { id: 'ccable', c: '꽈배기', t: 1, n: '코바늘 꽈배기', s: '걸어뜨기로 엇갈리는 꽈배기', f: ['도톰해요', '거의 안 늘어나요', '어려움'], m: '꽈배기 한 줄에 4코와 양옆 2코씩', q: '코바늘 꽈배기 무늬',
    how: ['1단: 모두 한길긴뜨기해요.', '2단(겉면): 바탕은 한길긴뜨기해요. 꽈배기 4코는 두 코를 건너뛰고 다음 두 코에 앞걸어 두길긴뜨기한 다음, 앞쪽으로 되돌아와 건너뛴 두 코에 앞걸어 두길긴뜨기해요.', '3단(뒷면): 꽈배기 4코는 뒤걸어 한길긴뜨기, 바탕은 한길긴뜨기해요.', '2단과 3단을 반복해요.'], tip: ['대바늘 꽈배기보다 훨씬 두껍고 무거워요. 옷보다는 담요, 가방, 모자에 잘 어울려요.'] },
  /* 끝단 */
  { id: 'eknit', c: '끝단', n: '겉뜨기만 한 끝단', s: '가터뜨기 단이라 납작해요', f: ['안 말려요', '조금 늘어나요', '아주 쉬움'], m: '아무 코수나 돼요', q: '가터뜨기 밑단', fit: '담요, 숄, 카디건 앞단',
    how: ['코를 잡고 앞뒤 모두 겉뜨기로 6단에서 10단 떠요.', '그다음 몸판 무늬로 넘어가요.'], tip: ['몸판보다 옆으로 퍼지기 쉬워요. 한두 호수 가는 바늘로 뜨면 반듯해요.', '단이 너무 짧으면 몸판과 함께 뒤집혀요. 6단은 넘게 떠 주세요.'] },
  { id: 'epurl', c: '끝단', n: '안뜨기가 보이는 끝단', s: '뒤로 살짝 말려 둥글어요', f: ['뒤로 말려요', '조금 늘어나요', '쉬움'], m: '아무 코수나 돼요', q: '안메리야스 밑단', fit: '모자, 소매 끝 장식',
    how: ['겉면은 안뜨기, 뒷면은 겉뜨기로 4단에서 6단 떠요.', '그다음 메리야스뜨기로 바꿔요.'], tip: ['앞뒤 모두 안뜨기만 하면 이 모양이 아니라 가터뜨기가 돼요. 헷갈리기 쉬운 부분이에요.', '메리야스와 만나는 자리에 올록볼록한 줄이 생겨서 장식처럼 보여요.'] },
  { id: 'eroll', c: '끝단', n: '그대로 말리는 끝단', s: '메리야스가 저절로 돌돌 말려요', f: ['많이 말려요', '잘 늘어나요', '아주 쉬움'], m: '아무 코수나 돼요', q: '말리는 밑단 롤 넥 뜨기', fit: '자연스러운 목둘레, 아기 모자',
    how: ['코를 잡고 바로 메리야스뜨기를 시작해요.', '말리는 만큼 3cm쯤 더 떠요.'], tip: ['일부러 말리게 할 때는 말린 위쪽에 고무뜨기를 몇 단 넣으면 거기에서 멈춰요.', '말리는 게 싫다면 다 뜬 뒤 다림질로는 잘 펴지지 않아요. 처음부터 다른 끝단을 고르는 게 나아요.'] },
  { id: 'erib1', c: '끝단', n: '겉 1, 안 1 끝단', s: '가장 잘 오므라드는 고무단', f: ['안 말려요', '아주 잘 늘어나요', '쉬움'], m: '홀수 코', q: '1코 고무단 뜨기', fit: '손목, 목둘레, 양말목',
    how: ['몸판보다 한 호수 가는 바늘로 코를 잡아요.', '겉뜨기 1, 안뜨기 1을 5cm쯤 떠요.', '바늘을 바꿔 몸판을 떠요.'], tip: ['끝이 물결치면 바늘이 굵은 거예요. 한 호수 더 가늘게 바꿔요.'] },
  { id: 'erib2', c: '끝단', n: '겉 2, 안 2 끝단', s: '골이 또렷한 고무단', f: ['안 말려요', '잘 늘어나요', '쉬움'], m: '4의 배수에 2코를 더해요', q: '2코 고무단 뜨기', fit: '스웨터 밑단, 비니',
    how: ['몸판보다 한 호수 가는 바늘로 코를 잡아요.', '겉뜨기 2, 안뜨기 2를 5cm에서 7cm 떠요.', '바늘을 바꿔 몸판을 떠요.'], tip: ['끝단을 따로 고르지 않으면 실은의 스웨터 도안은 이 끝단을 써요.', '옆선을 꿰맬 때는 양 끝에서 한 코 안쪽을 꿰매야 골이 이어져요.'] },
  { id: 'emoss', c: '끝단', n: '엇갈린 겉안 끝단', s: '멍석뜨기라 납작하고 단정해요', f: ['안 말려요', '조금 늘어나요', '쉬움'], m: '홀수 코', q: '멍석뜨기 밑단', fit: '카디건 앞단, 주머니 입구',
    how: ['한 호수 가는 바늘로 겉뜨기 1, 안뜨기 1을 매 단 엇갈리게 6단에서 10단 떠요.'], tip: ['오므라들지 않아서 몸에 붙지 않고 똑 떨어져요. 넉넉한 옷에 잘 어울려요.'] },
  { id: 'efold', c: '끝단', n: '접어서 꿰매는 끝단', s: '겉은 매끈하고 안은 두 겹이에요', f: ['안 말려요', '조금 늘어나요', '보통'], m: '아무 코수나 돼요', q: '대바늘 접단 밑단 뜨기', fit: '치마, 재킷, 고무줄 넣는 허리',
    how: ['한 호수 가는 바늘로 메리야스뜨기를 3cm 떠요. 안쪽으로 접힐 부분이에요.', '겉면에서 한 단을 모두 안뜨기해요. 이 줄이 접히는 선이에요.', '몸판 바늘로 바꿔 메리야스뜨기를 이어 가요.', '다 뜬 뒤 선을 따라 접고 안쪽에서 느슨하게 꿰매요.'], tip: ['꿰맨 자국이 겉에 보이면 실을 너무 당긴 거예요. 코의 뒤쪽 실만 살짝 떠서 꿰매요.'] },
  { id: 'esc', c: '끝단', t: 1, n: '짧은뜨기 테두리', s: '삐뚤빼뚤한 옆선을 정리해요', f: ['안 말려요', '거의 안 늘어나요', '쉬움'], m: '아무 코수나 돼요', q: '코바늘 짧은뜨기 테두리', fit: '담요, 목도리, 대바늘 작품의 옆선',
    how: ['겉면을 보고 오른쪽 끝에서 시작해요.', '코가 있는 변은 한 코에 하나, 대바늘 옆선은 네 단에 세 코쯤 떠요.', '모서리는 한 코에 세 코를 떠서 돌아요.'], tip: ['끝이 물결치면 코가 많은 것이고, 오그라들면 코가 모자란 거예요. 10cm만 떠 보고 간격을 정해요.'] },
  { id: 'ecrab', c: '끝단', t: 1, n: '되돌아 짧은뜨기 테두리', s: '밧줄처럼 오톨도톨한 끝', f: ['안 말려요', '거의 안 늘어나요', '보통'], m: '아무 코수나 돼요', q: '되돌아 짧은뜨기', fit: '가방 입구, 담요, 소매 끝',
    how: ['먼저 짧은뜨기를 한 단 떠요. 뒤집지 않아요.', '사슬 1코를 뜨고, 왼쪽이 아니라 오른쪽 코에 바늘을 넣어 짧은뜨기해요.', '왼쪽에서 오른쪽으로 거꾸로 가며 끝까지 떠요.'], tip: ['이 위에는 더 뜨기 어려워요. 꼭 맨 마지막 단에 해요.', '손에 힘이 들어가 줄어들기 쉬우니 한 호수 굵은 바늘을 써 보세요.'] },
  { id: 'eshell', c: '끝단', t: 1, n: '조개 테두리', s: '부채꼴이 이어지는 레이스 끝', f: ['안 말려요', '조금 늘어나요', '보통'], m: '6의 배수에 1코를 더해요', q: '코바늘 조개 테두리', fit: '숄, 아기 담요, 손수건',
    how: ['짧은뜨기로 한 단을 정리해요. 이때 코수를 6의 배수에 1코 더한 수로 맞춰요.', '짧은뜨기 1, 두 코 건너 한 코에 한길긴뜨기 5, 두 코 건너 짧은뜨기 1을 반복해요.'], tip: ['모서리에는 한길긴뜨기 7코짜리 조개를 넣으면 당기지 않아요.'] },
  /* 마무리 */
  { id: 'bind', c: '마무리', n: '덮어씌워 코막음', s: '가장 기본이 되는 마무리', f: ['단단해요', '덜 늘어나요', '아주 쉬움'], m: '어깨, 목도리 끝, 담요', q: '대바늘 코막음',
    how: ['두 코를 떠요.', '오른쪽 코를 왼쪽 코 위로 덮어씌워 빼요.', '한 코를 더 뜨고 다시 덮어씌워요. 끝까지 반복해요.', '마지막 코는 실을 잘라 고리로 빼내 조여요.'], tip: ['끝이 오므라들면 한두 호수 굵은 바늘로 코막음만 해요.', '고무뜨기는 보이는 대로 뜨면서 덮어씌워야 골이 살아요.', '마지막 코가 늘어지면 그 코와 바로 아랫단 코를 함께 떠서 마무리해요.'] },
  { id: 'stretch', c: '마무리', n: '잘 늘어나는 코막음', s: '머리가 들어가는 목둘레를 만들어요', f: ['부드러워요', '아주 잘 늘어나요', '보통'], m: '목둘레, 양말목, 모자', q: '신축성 있는 코막음 대바늘',
    how: ['겉뜨기 코 앞에서는 실을 평소와 반대로, 뒤에서 앞으로 바늘에 한 번 감아요. 안뜨기 코 앞에서는 평소처럼 감아요.', '그 코를 뜨고, 감은 실을 뜬 코 위로 넘겨 빼요.', '이렇게 두 코가 되면 오른쪽 코를 왼쪽 코 위로 덮어씌워요.', '끝까지 반복해요.'], tip: ['감는 실만큼 여유가 생기는 원리예요. 당기지 말고 느슨하게 떠요.', '늘어날 필요가 없는 곳에 쓰면 끝이 나풀거려요.'] },
  { id: 'three', c: '마무리', n: '바늘 세 개로 어깨 잇기', s: '코막음과 잇기를 한 번에', f: ['단단해요', '안 늘어나요', '쉬움'], m: '어깨선, 모자 정수리, 담요 잇기', q: '덮어씌워 잇기 대바늘 어깨',
    how: ['두 판을 겉면끼리 마주 보게 겹쳐 들어요.', '세 번째 바늘로 앞바늘과 뒷바늘에서 한 코씩 함께 겉뜨기해요.', '두 코가 되면 덮어씌우고, 끝까지 반복해요.'], tip: ['솔기가 어깨를 받쳐 줘서 무거운 옷이 덜 처져요.', '안면끼리 맞대고 하면 겉에 줄이 생겨 장식처럼 보여요.'] },
  { id: 'kitch', c: '마무리', n: '메리야스 잇기', s: '이은 자리가 안 보여요', f: ['매끈해요', '똑같이 늘어나요', '어려움'], m: '양말 코끝, 모자, 목도리 잇기', q: '메리야스 잇기 돗바늘',
    how: ['두 바늘을 안면끼리 맞대고 나란히 들어요. 실은 이을 폭의 네 배쯤 남겨요.', '준비로 앞바늘 첫 코는 안뜨기 방향, 뒷바늘 첫 코는 겉뜨기 방향으로 돗바늘을 넣고 코는 빼지 않아요.', '앞바늘: 첫 코에 겉뜨기 방향으로 넣어 빼고, 다음 코에 안뜨기 방향으로 넣어 남겨 둬요.', '뒷바늘: 첫 코에 안뜨기 방향으로 넣어 빼고, 다음 코에 겉뜨기 방향으로 넣어 남겨 둬요.', '앞과 뒤를 번갈아 반복해요.'], tip: ['느슨하게 이은 뒤, 마지막에 돗바늘 끝으로 한 코씩 당겨 옆 코와 크기를 맞춰요.'] },
  { id: 'seam', c: '마무리', n: '옆선 떠서 꿰매기', s: '겉에서 꿰매도 솔기가 숨어요', f: ['매끈해요', '조금 늘어나요', '쉬움'], m: '스웨터 옆선, 소매', q: '메리야스 옆선 꿰매기 떠서 잇기',
    how: ['두 판의 겉면이 보이게 나란히 놓아요.', '가장자리에서 한 코 안쪽, 코와 코 사이에 걸린 가로 실을 돗바늘로 떠요.', '반대쪽도 같은 높이의 가로 실을 떠요.', '몇 단마다 실을 살짝 당겨 틈을 닫아요.'], tip: ['단마다 하나씩 떠야 무늬 높이가 맞아요. 굵은 실은 두 단씩 떠도 돼요.', '너무 당기면 옆선이 짧아져요. 당긴 뒤 위아래로 한 번 늘여 주세요.', '첫 코와 끝 코는 매 단 떠 두어야 꿰매기 쉬워요.'] },
  { id: 'pick', c: '마무리', n: '코 줍기', s: '목둘레와 앞단을 이어 뜨는 준비', f: ['깔끔해요', '잘 늘어나요', '보통'], m: '목둘레, 카디건 앞단, 진동', q: '대바늘 목둘레 코줍기',
    how: ['겉면을 보고 가장자리에서 한 코 안쪽에 바늘을 넣어 새 실을 끌어내요.', '덮어씌운 코에서는 한 코에 하나씩 주워요.', '단이 있는 옆선은 네 단에 세 코쯤 주워요.', '다음 단부터 고무뜨기를 해요.'], tip: ['구멍이 생기는 모서리는 한 코 더 줍고, 다음 단에서 두 코를 모아 떠요.', '전체를 네 등분해 표시해 두고 구간마다 같은 수를 주우면 고르게 돼요.'] },
  { id: 'weave', c: '마무리', n: '실 끝 숨기기', s: '빠지지 않고 겉에 안 보이게', f: ['깔끔해요', '함께 늘어나요', '쉬움'], m: '모든 작품', q: '뜨개 실 정리 돗바늘 실 숨기기',
    how: ['실 끝은 15cm쯤 남기고 잘라요.', '뒷면에서 돗바늘로 올록볼록한 실의 길을 그대로 따라 5cm쯤 끼워요.', '방향을 바꿔 2cm에서 3cm 되돌아와요.', '편물을 가볍게 늘여 본 뒤 남은 실을 바짝 자르지 말고 조금 남겨 잘라요.'], tip: ['매듭은 겉으로 튀어나오고 풀리기도 해서 권하지 않아요.', '색이 바뀐 곳은 같은 색 쪽으로 숨겨요.', '미끄러운 면이나 실크는 방향을 한 번 더 바꿔요.'] },
  { id: 'block', c: '마무리', n: '물에 적셔 모양 잡기', s: '삐뚤빼뚤한 코가 고르게 펴져요', f: ['고르게 펴져요', '모양이 잡혀요', '쉬움'], m: '울 스웨터, 숄, 목도리', q: '뜨개 블로킹 방법',
    how: ['실 라벨의 세탁 표시를 먼저 봐요.', '찬물이나 미지근한 물에 20분쯤 담가요. 비비지 않아요.', '비틀지 말고 수건에 말아 꾹꾹 눌러 물기를 빼요.', '도안 치수대로 펴고 핀으로 고정해 완전히 말려요.'], tip: ['고무단은 늘여서 고정하지 않아요. 오므라드는 힘이 없어져요.', '아크릴 실은 물로는 모양이 거의 잡히지 않아요. 뜨거운 다리미가 닿으면 납작해져 되돌릴 수 없어요.'] },
  { id: 'cfin', c: '마무리', t: 1, n: '티 안 나게 끊기', s: '둥글게 뜬 끝이 이어져 보여요', f: ['매끈해요', '함께 늘어나요', '쉬움'], m: '모자, 인형, 컵받침', q: '코바늘 돗바늘 마무리 둥글게',
    how: ['마지막 코를 뜨고 실을 15cm 남겨 잘라 고리로 완전히 빼내요.', '돗바늘에 꿰어, 첫 코를 건너뛰고 둘째 코의 머리 두 가닥 아래로 통과시켜요.', '마지막 코의 가운데로 되돌아 넣어요.', '머리 모양 크기로 당겨 맞추고 뒷면에서 실을 숨겨요.'], tip: ['빼뜨기로 끝내면 작은 턱이 생겨요. 이 방법은 턱이 없어서 테두리에 특히 좋아요.'] },
  { id: 'cjoin', c: '마무리', t: 1, n: '조각 잇기', s: '모티브와 인형 조각을 이어요', f: ['단단해요', '덜 늘어나요', '쉬움'], m: '모티브 담요, 가방, 인형', q: '코바늘 모티브 잇기 빼뜨기 잇기',
    how: ['두 조각을 겉면이 보이게 나란히 놓고 코를 하나씩 맞춰요.', '돗바늘로 양쪽 코 머리의 바깥쪽 한 가닥씩만 떠서 이어요.', '모서리는 두 번 떠서 단단하게 해요.'], tip: ['바깥쪽 한 가닥만 이으면 납작하고, 두 가닥을 모두 이으면 튼튼해요.', '빼뜨기로 이으면 줄이 도드라져서 장식이 돼요.'] },
];
const KCOL = { 무늬: '#e2beb8', 꽈배기: '#ecd9cc', 끝단: '#e2beb8', 마무리: '#e6cfbd' };
const know = id => KNOW.find(k => k.id === id);
const TROUBLE = [
  ['끝이 자꾸 말려요', '메리야스뜨기는 원래 말려요. 끝단을 고무뜨기나 가터뜨기로 바꾸면 돼요.', 'erib2'], ['밑단이 물결처럼 벌어져요', '바늘이 굵거나 코가 많은 거예요. 한 호수 가는 바늘로 떠 보세요.', 'eknit'],
  ['목이 좁아서 머리가 안 들어가요', '코막음이 빡빡한 거예요. 마지막 단만 풀어서 잘 늘어나는 코막음으로 바꿔요.', 'stretch'], ['옆선이 울퉁불퉁해요', '겉에서 떠서 꿰매면 거친 가장자리가 안으로 숨어요.', 'seam'],
  ['실 끝이 자꾸 빠져나와요', '한 방향으로만 숨기면 빠지기 쉬워요. 방향을 바꿔 되돌아와요.', 'weave'], ['꽈배기를 넣었더니 폭이 줄었어요', '꼬면 옆으로 오므라들어요. 꽈배기 한 줄에 두 코쯤 더 잡아요. 실은 도안은 이 코를 미리 더해 줘요.', 'ropeR'],
  ['코바늘 옆이 점점 좁아져요', '단 끝에서 마지막 코를 빠뜨린 거예요. 단마다 코수를 세어 보세요.', 'dc'], ['다 떴는데 코가 고르지 않아요', '물에 적셔 모양을 잡으면 많이 고르게 돼요.', 'block'], ['색을 바꾼 곳에 구멍이 났어요', '새 실로 뜨기 전에 두 실을 한 번 엇갈려 꼬아요. 이미 생긴 구멍은 실 끝을 숨기며 조여 메워요.', 'weave']];
const VERSUS = [['코', '여러 코가 바늘에 걸려 있어요', '한 코만 바늘에 걸려 있어요'], ['천의 느낌', '얇고 부드럽고 잘 늘어나요', '도톰하고 모양이 단단해요'], ['틀렸을 때', '코가 줄줄 풀려서 조심해요', '한 코씩 풀어서 고치기 쉬워요'], ['꽈배기', '얇고 매끈하게 꼬여요', '두껍고 입체감이 커요'], ['끝단', '고무뜨기로 오므릴 수 있어요', '테두리를 둘러 장식하기 좋아요'], ['어울리는 것', '스웨터, 양말, 목도리', '인형, 가방, 모티브, 테두리']];

/* ---------- 뜬 모습 그리기 ---------- */
const TEXS = { stock: () => 'k', rev: () => 'p', garter: (x, r) => r % 2 ? 'p' : 'k', moss: (x, r) => (x + r) % 2 ? 'k' : 'p', rib1: x => x % 2 ? 'p' : 'k', rib2: x => x % 4 < 2 ? 'k' : 'p' };
// 꽈배기: n코짜리 가닥들이 자리를 바꾼다. R은 오른쪽으로 가는 가닥이, L은 왼쪽으로 가는 가닥이 위
const TWIST = { ropeR: { n: 3, k: 2, p: 8, s: [[[0, 'R']]] }, ropeL: { n: 3, k: 2, p: 8, s: [[[0, 'L']]] }, wave: { n: 3, k: 2, p: 8, s: [[[0, 'R']], [[0, 'L']]] }, braid: { n: 3, k: 3, p: 4, s: [[[0, 'L']], [[1, 'R']]] }, honey: { n: 2, k: 4, p: 4, s: [[[0, 'L'], [2, 'R']], [[0, 'R'], [2, 'L']]] } };
function strands(id, rows) { // 가닥마다 단별 왼쪽 위치와 위아래 순서
  if (id === 'dia') { // 14단마다 가운데에서 엇갈리고 세 코씩 벌어졌다 돌아온다
    const d = r => { const q = r % 14, v = q < 1 ? q : q <= 7 ? 1 + (q - 1) / 2 : q <= 13 ? 1 + (13 - q) / 2 : 14 - q; return v * (Math.floor(r / 14) % 2 ? -1 : 1); }, at = Array.from({ length: rows + 1 }, (_, r) => r + 7);
    return [-1, 1].map(k => ({ n: 2, x: at.map(r => 5 + k * d(r)), z: at.map(r => (Math.floor((r + 7) / 14) % 2 ? 1 : -1) * k) }));
  }
  const T = TWIST[id], order = Array.from({ length: T.k }, (_, i) => i), out = order.map(() => ({ n: T.n, x: [], z: [] })), ease = t => t <= .2 ? 0 : t >= .8 ? 1 : (1 - Math.cos((t - .2) / .6 * Math.PI)) / 2;
  let sw = [], step = -1;
  for (let r = 0; r <= rows; r++) {
    const b = Math.floor(r / T.p), t = (r % T.p) / T.p;
    if (b !== step) { sw.forEach(([i]) => [order[i], order[i + 1]] = [order[i + 1], order[i]]); step = b; sw = T.s[b % T.s.length]; }
    order.forEach((s, i) => { const m = sw.find(([a]) => a === i || a + 1 === i), dir = m ? (m[0] === i ? 1 : -1) : 0; out[s].x[r] = (i + dir * ease(t)) * T.n; out[s].z[r] = m ? ((m[1] === 'R') === (dir > 0) ? 1 : 0) : 0; });
  }
  return out;
}
function leaf(d, x0, x1, y, w, h) { // 겉뜨기 한 코. x0은 아래, x1은 위의 왼쪽 끝
  for (const s of [-1, 1]) { const X = (v, u) => x0 + (x1 - x0) * u + w / 2 + s * w * v, Y = u => y - h * u; d.moveTo(X(.03, -.38), Y(-.38)); d.bezierCurveTo(X(.05, .2), Y(.2), X(.24, .9), Y(.9), X(.45, 1.06), Y(1.06)); d.bezierCurveTo(X(.52, .62), Y(.62), X(.4, .04), Y(.04), X(.03, -.38), Y(-.38)); }
}
function bump(d, x, y, w, h) { d.ellipse(x + w / 2, y - h * .5, w * .5, h * .3, 0, 0, 7); }
function swatch(cv, id, color, upto = 1) {
  const [g, W, H] = fitCanvas(cv); if (!W) return; const it = know(id), dk = shade(color, know(id).t ? -.24 : -.17), md = shade(color, -.055), css = getComputedStyle(document.documentElement), F = css.getPropertyValue('--f').trim();
  g.lineCap = g.lineJoin = 'round';
  if (it.c === '마무리') return scene(g, W, H, id, color, dk, F);
  if (it.t) return hookSwatch(g, W, H, id, color, dk, upto);
  const edge = it.c === '끝단', tw = TWIST[id] || id === 'dia', pan = id === 'dia' ? 12 : tw ? tw.n * tw.k + (id === 'honey' ? 0 : 2) : 0, reps = id === 'honey' ? 4 : tw && tw.k === 2 ? 3 : 2, N = tw ? pan * reps + (id === 'honey' ? 0 : 2) : edge ? 26 : 18, cw = W * .86 / N, ch = cw * .74, R = Math.floor(H * .86 / ch), x0 = (W - N * cw) / 2, yb = (H + R * ch) / 2, E = edge ? 9 : 0, n = Math.max(1, Math.round(R * upto));
  const kind = { eknit: 'garter', epurl: 'rev', eroll: 'stock', erib1: 'rib1', erib2: 'rib2', emoss: 'moss', efold: 'stock' }[id], tex = (x, r) => edge ? (r < E ? TEXS[kind](x, r) : id === 'efold' ? 'p' : 'k') : tw ? 'p' : id === 'lace' ? 'k' : TEXS[id](x, r);
  const pull = { erib1: .84, erib2: .87, eknit: 1.03 }[id] || 1, fw = r => edge && r < E ? pull : edge ? pull + (1 - pull) * Math.min(1, (r - E) / 7) : 1, X = (x, r) => W / 2 + (x - N / 2) * cw * fw(r), roll = id === 'eroll' ? 6 : 0;
  g.save(); g.shadowColor = 'rgba(60,30,20,.22)'; g.shadowBlur = 12; g.shadowOffsetY = 5; g.fillStyle = dk; g.beginPath(); g.moveTo(X(0, 0), yb); for (let r = 0; r <= n; r++) g.lineTo(X(0, r), yb - r * ch); for (let r = n; r >= 0; r--) g.lineTo(X(N, r), yb - r * ch); g.fill(); g.restore();
  const k = new Path2D(), p = new Path2D(), pb = new Path2D(), hole = new Path2D();
  for (let r = 0; r < n; r++) for (let x = 0; x < N; x++) {
    const a = X(x, r), b = X(x, r + 1), w = X(x + 1, r) - a, y = yb - r * ch;
    if (id === 'lace' && r % 4 === 2 && x % 4 === 2 && x < N - 1) { hole.moveTo(a + w * .98, y - ch * .5); hole.ellipse(a + w * .5, y - ch * .5, w * .48, ch * .62, 0, 0, 7); continue; }
    if (tex(x, r) === 'k') leaf(k, a, b, y, w, ch); else { p.moveTo(a + w, y - ch * .5); bump(p, a, y, w, ch); pb.moveTo(a + w * .1, y - ch * .1); pb.quadraticCurveTo(a + w / 2, y - ch * .32, a + w * .9, y - ch * .1); }
  }
  g.fillStyle = md; g.fill(p); g.strokeStyle = shade(color, -.24); g.lineWidth = Math.max(.6, ch * .12); g.stroke(pb); g.fillStyle = color; g.fill(k);
  if (id === 'lace') { g.fillStyle = css.getPropertyValue('--t'); g.fill(hole); g.strokeStyle = md; g.lineWidth = ch * .24; g.stroke(hole); }
  if (tw) for (let q = 0; q < reps; q++) {
    const L = strands(id, n), base = q * pan + (id === 'honey' ? 0 : id === 'dia' ? 1 : 2);
    for (let r = 0; r < n; r++) [...L].sort((a, b) => a.z[r] - b.z[r]).forEach(s => { const a = x0 + (base + s.x[r]) * cw, b = x0 + (base + s.x[r + 1]) * cw, y = yb - r * ch, w = s.n * cw, d = new Path2D(); g.fillStyle = shade(color, -.3); g.beginPath(); g.moveTo(a - cw * .14, y + .5); g.lineTo(b - cw * .14, y - ch - .5); g.lineTo(b + w + cw * .14, y - ch - .5); g.lineTo(a + w + cw * .14, y + .5); g.fill(); g.fillStyle = dk; g.beginPath(); g.moveTo(a, y + .5); g.lineTo(b, y - ch - .5); g.lineTo(b + w, y - ch - .5); g.lineTo(a + w, y + .5); g.fill();
      g.save(); g.beginPath(); g.moveTo(a, y + ch * .45); g.lineTo(a, y); g.lineTo(b, y - ch - 1); g.lineTo(b + w, y - ch - 1); g.lineTo(a + w, y); g.lineTo(a + w, y + ch * .45); g.clip(); for (let i = 0; i < s.n; i++) leaf(d, a + i * cw, b + i * cw, y, cw, ch); g.fillStyle = shade(color, .1); g.fill(d); g.restore(); });
  }
  if (roll) { const h = roll * ch, y = yb - h * .78, a = X(0, 0) - 3, w = X(N, 0) - a + 3, d = new Path2D(), e = new Path2D(); g.save(); g.shadowColor = 'rgba(60,30,20,.45)'; g.shadowBlur = 7; g.shadowOffsetY = -2; g.fillStyle = md; g.beginPath(); g.roundRect(a, y, w, h, h / 2); g.fill(); g.restore(); g.save(); g.beginPath(); g.roundRect(a, y, w, h, h / 2); g.clip(); for (let r = 0; r < roll + 1; r++) for (let x = 0; x < N; x++) { const X1 = a + x * w / N; d.moveTo(X1 + cw, y + r * ch); bump(d, X1, y + r * ch + ch * .5, w / N, ch); e.moveTo(X1 + 1, y + r * ch + ch * .4); e.quadraticCurveTo(X1 + cw / 2, y + r * ch + ch * .12, X1 + cw - 1, y + r * ch + ch * .4); } g.fillStyle = color; g.fill(d); g.strokeStyle = dk; g.lineWidth = .9; g.stroke(e); g.globalAlpha = .28; g.fillStyle = '#3a1a12'; g.fillRect(a, y + h * .74, w, h * .26); g.fillStyle = '#fff'; g.fillRect(a, y + h * .12, w, h * .2); g.restore(); }
  if (id === 'efold') { // 안쪽에서 본 모습: 접어 올린 단을 느슨하게 꿰맨다
    const y = yb - E * ch, L = X(0, 0), w = X(N, 0) - L, m = Math.round(N * .72 * upto); g.fillStyle = 'rgba(60,30,20,.2)'; g.fillRect(L, y - ch * .8, w, ch * .8); let d = `M${L} ${y}`; for (let i = 0; i < m; i += 2) d += `L${L + (i + 1) * cw} ${y - ch * 1.1}L${L + (i + 2) * cw} ${y + ch * .7}`; const q = new Path2D(d); g.strokeStyle = '#fff'; g.lineWidth = cw * .5; g.stroke(q); g.strokeStyle = F; g.lineWidth = cw * .3; g.stroke(q);
  }
}
/* 실 한 가닥을 어두운 테두리와 함께 */
const yarn = (g, d, c, dk, w) => { const p = d instanceof Path2D ? d : new Path2D(d); g.strokeStyle = dk; g.lineWidth = w; g.stroke(p); g.strokeStyle = c; g.lineWidth = w * .72; g.stroke(p); };
function hookSwatch(g, W, H, id, c, dk, upto) {
  const edge = know(id).c === '끝단', N = { sc: 16, esc: 18, ecrab: 18, dc: 16, fpost: 16, shell: 18, eshell: 18, mesh: 16, ccable: 16 }[id], cw = W * .84 / N, x0 = (W - N * cw) / 2, yw = cw * .42;
  const V = (x, y) => yarn(g, `M${x + cw * .06} ${y - cw * .16}L${x + cw * .5} ${y + cw * .1}L${x + cw * .94} ${y - cw * .16}`, c, dk, yw * .8);
  const sc = (x, y, h = cw * .95) => { yarn(g, `M${x + cw * .5} ${y}L${x + cw * .26} ${y - h * .72}M${x + cw * .5} ${y}L${x + cw * .74} ${y - h * .72}`, c, dk, yw * .85); V(x, y - h * .86); };
  const post = (xa, ya, xb, yb, front = 0) => { const mx = (xa + xb) / 2, my = (ya + yb) / 2, a = Math.atan2(yb - ya, xb - xa), k = cw * .3, w = front ? yw * 1.5 : yw * 1.05, cc = front < 0 ? shade(c, -.16) : c; yarn(g, `M${xa} ${ya}L${xb} ${yb}`, cc, dk, w); yarn(g, `M${mx - Math.cos(a + .95) * k} ${my - Math.sin(a + .95) * k}L${mx + Math.cos(a + .95) * k} ${my + Math.sin(a + .95) * k}`, cc, dk, yw * .7); };
  const rows = h => Math.floor(H * .84 / h);
  g.save();
  if (id === 'sc') { const h = cw * .92, R = rows(h), n = Math.max(1, Math.round(R * upto)), yb = (H + R * h) / 2; for (let r = 0; r < n; r++) for (let i = 0; i < N; i++) sc(x0 + i * cw, yb - r * h); }
  else if (id === 'dc' || id === 'fpost' || id === 'ccable') { const h = cw * 1.85, R = rows(h), n = Math.max(1, Math.round(R * upto)), yb = (H + R * h) / 2;
    for (let r = 0; r < n; r++) { const y = yb - r * h, cab = i => id === 'ccable' && i % 8 > 1 && i % 8 < 6; for (let i = 0; i < N; i++) if (!cab(i)) post(x0 + (i + .5) * cw, y, x0 + (i + .5) * cw, y - h * .84, id === 'fpost' ? (i % 2 ? -1 : 1) : 0); for (let i = 0; i < N; i++) if (!(id === 'fpost' && i % 2 === 0) && !cab(i)) V(x0 + i * cw, y - h * .93); }
    if (id === 'ccable') for (let q = 0; q < 2; q++) for (let r = 0; r < n; r++) { const y = yb - r * h, a = x0 + (q * 8 + 2) * cw, P = (i, j) => { const A = a + (i + .5) * cw, B = a + (j + .5) * cw; yarn(g, `M${A} ${y + h * .06}C${A} ${y - h * .4} ${B} ${y - h * .5} ${B} ${y - h * .96}`, c, dk, yw * 1.8); }; if (r % 2) { P(0, 2); P(1, 3); P(2, 0); P(3, 1); } else [0, 1, 2, 3].forEach(i => P(i, i)); } }
  else if (id === 'shell' || edge) { const h = cw * 2.1, fan = (cx, y, k = 5, half = 0) => { for (let i = 0; i < k; i++) { const t = (i - (k - 1) / 2) / 2; if (half < 0 && t > .1 || half > 0 && t < -.1) continue; const X = cx + t * cw * 2.35, Y = y - h * (1 - Math.abs(t) * Math.abs(t) * .3); post(cx + t * cw * .4, y, X, Y); } };
    if (id === 'shell') { const st = h * .78, R = Math.floor((H * .84 - h * .3) / st), n = Math.max(1, Math.round(R * upto)), yb = (H + R * st) / 2; for (let r = 0; r < n; r++) { const y = yb - r * st; for (let i = 0; i <= 3; i++) { const cx = x0 + (r % 2 ? i * 6 : i * 6 + 3) * cw; if (cx > x0 + N * cw + 1 || (!(r % 2) && i === 3)) continue; fan(cx, y, 5, r % 2 ? (i === 0 ? 1 : i === 3 ? -1 : 0) : 0); } } }
    else { const h2 = cw * .92, R = 5, top = H * .32, yb = top + (R + 1) * h2 + cw; g.save(); g.translate(0, H); g.scale(1, -1); g.restore(); // 아래쪽이 본판, 위쪽이 테두리
      const k = new Path2D(), nN = 22, w = N * cw / nN, kh = w * .74, yk = H * .9, rr = Math.floor((yk - top) / kh); g.fillStyle = shade(dk, .25); const cl = shade(c, .55), cd = shade(c, .28); g.fillStyle = cd; g.fillRect(x0, yk - rr * kh, N * cw, rr * kh); for (let r = 0; r < rr; r++) for (let i = 0; i < nN; i++) leaf(k, x0 + i * w, x0 + i * w, yk - r * kh, w, kh); g.fillStyle = cl; g.fill(k); const y = yk - rr * kh + cw * .3; const m = Math.max(1, Math.round(N * upto));
      for (let i = 0; i < N; i++) sc(x0 + i * cw, y); if (id === 'esc') for (let i = 0; i < m; i++) sc(x0 + i * cw, y - h2);
      if (id === 'ecrab') for (let i = 0; i < m; i++) { const X = x0 + i * cw, Y = y - h2; yarn(g, `M${X} ${Y - cw * .02}C${X + cw * .2} ${Y - cw * 1.05} ${X + cw * 1.05} ${Y - cw * .95} ${X + cw * 1.02} ${Y + cw * .1}`, c, dk, yw * 1.25); }
      if (id === 'eshell') for (let i = 0; i < 3; i++) if (i / 3 < upto) fan(x0 + (i * 6 + 3) * cw, y - h2 * .9); } }
  else if (id === 'mesh') { const s = cw * 4, h = cw * 2.3, R = rows(h), n = Math.max(1, Math.round(R * upto)), yb = (H + R * h) / 2; for (let r = 0; r < n; r++) for (let i = 0; i < (r % 2 ? 3 : 4); i++) { const a = x0 + (i + (r % 2 ? .5 : 0)) * s, y = yb - r * h, d = []; const pt = t => [a + s * t, y - Math.sin(Math.PI * t) * h * .98]; for (let j = 0; j < 6; j++) { const [xa, ya] = pt(j / 6), [xb, yy] = pt((j + 1) / 6), an = Math.atan2(yy - ya, xb - xa); g.save(); g.translate((xa + xb) / 2, (ya + yy) / 2); g.rotate(an); g.beginPath(); g.ellipse(0, 0, Math.hypot(xb - xa, yy - ya) * .6, yw * .62, 0, 0, 7); g.fillStyle = dk; g.fill(); g.beginPath(); g.ellipse(0, 0, Math.hypot(xb - xa, yy - ya) * .52, yw * .42, 0, 0, 7); g.fillStyle = c; g.fill(); g.strokeStyle = dk; g.lineWidth = 1; g.beginPath(); g.moveTo(-yw * .5, 0); g.lineTo(yw * .5, 0); g.stroke(); g.restore(); } g.beginPath(); g.arc(a, y, yw * .72, 0, 7); g.fillStyle = dk; g.fill(); g.beginPath(); g.arc(a, y, yw * .5, 0, 7); g.fillStyle = c; g.fill(); } }
  g.restore();
}
/* 마무리 장면: 천은 연하게, 지금 움직이는 실은 진하게 */
function scene(g, W, H, id, c, dk, F) {
  const cloth = (x, y, w, h, n, t = 'k') => { const cw = w / n, ch = cw * .74, R = Math.round(h / ch), k = new Path2D(), p = new Path2D(); g.save(); g.shadowColor = 'rgba(60,30,20,.2)'; g.shadowBlur = 9; g.shadowOffsetY = 4; g.fillStyle = dk; g.fillRect(x, y, w, R * ch); g.restore(); g.save(); g.beginPath(); g.rect(x, y - 2, w, R * ch + 2); g.clip(); for (let r = 0; r < R; r++) for (let i = 0; i < n; i++) t === 'k' ? leaf(k, x + i * cw, x + i * cw, y + R * ch - r * ch, cw, ch) : (p.moveTo(x + i * cw + cw, y + (r + .5) * ch), bump(p, x + i * cw, y + (r + 1) * ch, cw, ch)); g.fillStyle = c; g.fill(k); g.fillStyle = shade(c, -.06); g.fill(p); g.restore(); return [cw, ch, R]; };
  const T = (d, w = 4) => { g.strokeStyle = '#fff'; g.lineWidth = w + 3; g.stroke(new Path2D(d)); g.strokeStyle = F; g.lineWidth = w; g.stroke(new Path2D(d)); };
  const pin = (x0, y0, x1, y1, w = 5) => { g.strokeStyle = '#b98a6c'; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = '#fff8'; g.lineWidth = w * .3; g.stroke(); };
  const needle = (x, y, a) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#b98a6c'; g.beginPath(); g.moveTo(0, 0); g.lineTo(18, -3.5); g.lineTo(62, -3.5); g.quadraticCurveTo(67, 0, 62, 3.5); g.lineTo(18, 3.5); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(56, 0, 5, 1.5, 0, 0, 7); g.fill(); g.restore(); };
  const chain = (x, y, w, n, up) => { const s = w / n; for (let i = 0; i < n; i++) { const Y = y - up * Math.abs(Math.sin(i * .9)); g.beginPath(); g.ellipse(x + (i + .5) * s, Y, s * .62, s * .32, -.25, 0, 7); g.fillStyle = shade(F, 0); g.fill(); g.beginPath(); g.ellipse(x + (i + .5) * s, Y, s * .4, s * .13, -.25, 0, 7); g.fillStyle = shade(F, .55); g.fill(); } };
  const m = W * .1, w = W * .8;
  if (id === 'bind' || id === 'stretch') { const st = id === 'stretch', [cw] = cloth(m, H * .42, w, H * .46, 14), n = 9; chain(m, H * .42 - 2, cw * n, st ? 11 : n, st ? 5 : 0); pin(m + cw * (n - 1), H * .34, W + 10, H * .3, 7); for (let i = n; i < 14; i++) T(`M${m + cw * (i + .2)} ${H * .43}C${m + cw * i} ${H * .25} ${m + cw * (i + 1)} ${H * .25} ${m + cw * (i + .8)} ${H * .43}`, 3.5); if (st) T(`M${m + cw * (n - .2)} ${H * .42}C${m + cw * (n - 1)} ${H * .12} ${m + cw * (n + .8)} ${H * .1} ${m + cw * (n + .3)} ${H * .3}`, 3.5); }
  else if (id === 'three') { cloth(m, H * .5, w, H * .36, 14); g.globalAlpha = .55; cloth(m + 8, H * .4, w, H * .1, 14, 'p'); g.globalAlpha = 1; pin(-10, H * .4, W * .72, H * .4, 6); pin(-10, H * .5, W * .72, H * .5, 6); chain(m + w * .56, H * .45, w * .44, 7, 0); pin(W * .5, H * .62, W * .95, H * .16, 6); }
  else if (id === 'kitch') { const [cw] = cloth(m, H * .1, w, H * .3, 12); cloth(m, H * .6, w, H * .3, 12); let d = ''; for (let i = 0; i < 9; i++) { const x = m + cw * (i + .5); d += `${i ? 'L' : 'M'}${x - cw * .3} ${H * .62}C${x - cw * .3} ${H * .5} ${x - cw * .1} ${H * .5} ${x} ${H * .38}C${x + cw * .1} ${H * .5} ${x + cw * .3} ${H * .5} ${x + cw * .3} ${H * .62}`; } T(d, 4); T(`M${m + cw * 8.8} ${H * .62}Q${m + cw * 10} ${H * .7} ${m + cw * 10.300} ${H * .5}`, 4); needle(m + cw * 10.200, H * .53, -.75); }
  else if (id === 'seam') { const [, ch] = cloth(m, H * .08, w * .43, H * .84, 7); cloth(m + w * .57, H * .08, w * .43, H * .84, 7); const a = m + w * .37, b = m + w * .63, y0 = H * .9; let d = `M${a} ${y0}`; for (let i = 0; i < 6; i++) { const y = y0 - i * ch * 1.9, g2 = i < 3 ? .42 : 0; d += `L${b - (b - a) * g2} ${y - ch * .5}L${b - (b - a) * g2} ${y - ch * 1.300}L${a + (b - a) * g2} ${y - ch * 1.5}L${a + (b - a) * g2} ${y - ch * 1.9}`; } T(d, 3.600); const y = y0 - 6 * ch * 1.9; T(`M${a} ${y}Q${a + 16} ${y - 16} ${a + 34} ${y - 14}`, 3.600); needle(b + 6, y - 14, .05); }
  else if (id === 'pick') { const [cw, ch, R] = cloth(m, H * .42, w, H * .46, 14); pin(m - 14, H * .33, W * .8, H * .33, 7); for (let i = 0; i < 9; i++) T(`M${m + cw * (i + .5)} ${H * .42 + ch * 1.5}C${m + cw * (i + .1)} ${H * .3} ${m + cw * (i + .2)} ${H * .25} ${m + cw * (i + .5)} ${H * .25}S${m + cw * (i + .95)} ${H * .32} ${m + cw * (i + .55)} ${H * .42 + ch * 1.5}`, 3.200); T(`M${m + cw * 9} ${H * .44}Q${W * .9} ${H * .36} ${W + 6} ${H * .5}`, 3.5); }
  else if (id === 'weave') { const [cw, ch] = cloth(m, H * .12, w, H * .76, 14, 'p'), y = H * .55; let d = `M${m + cw * 1} ${H * .95}L${m + cw} ${y}`; for (let i = 0; i < 9; i++) d += `Q${m + cw * (i + 1.5)} ${y - ch * (i % 2 ? -.9 : 1.300)} ${m + cw * (i + 2)} ${y}`; T(d, 4); T(`M${m + cw * 10} ${y}Q${m + cw * 11.300} ${y - ch} ${m + cw * 10} ${y - ch * 2.5}`, 4); needle(m + cw * 10, y - ch * 2.5, Math.PI + .25); }
  else if (id === 'block') { const x = W * .17, y = H * .17, w2 = W * .66, h = H * .64; g.strokeStyle = F; g.setLineDash([5, 6]); g.lineWidth = 1.5; g.strokeRect(x - 13, y - 13, w2 + 26, h + 26); g.setLineDash([]); cloth(x, y, w2, h, 14); for (const [a, b] of [[0, 0], [.33, 0], [.66, 0], [1, 0], [0, .5], [1, .5], [0, 1], [.33, 1], [.66, 1], [1, 1]]) { const X = x + a * w2, Y = y + b * h; g.strokeStyle = '#8a6a5c'; g.lineWidth = 2; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + 7, Y - 11); g.stroke(); g.fillStyle = F; g.beginPath(); g.arc(X + 7, Y - 12, 4.5, 0, 7); g.fill(); } }
  else if (id === 'cfin') { const cx = W * .46, cy = H * .52, r = H * .33, n = 26; for (let k = 3; k >= 0; k--) { const q = r * (.34 + k * .22), N2 = 8 + k * 6; for (let i = 0; i < N2; i++) { const t = i / N2 * 2 * Math.PI; g.save(); g.translate(cx + Math.cos(t) * q, cy + Math.sin(t) * q); g.rotate(t + Math.PI / 2); g.beginPath(); g.ellipse(0, 0, Math.PI * q / N2 * 1.1, r * .1, 0, 0, 7); g.fillStyle = dk; g.fill(); g.beginPath(); g.ellipse(0, 0, Math.PI * q / N2 * .86, r * .055, 0, 0, 7); g.fillStyle = c; g.fill(); g.restore(); } } T(`M${cx + r * .97} ${cy - r * .12}C${cx + r * 1.050} ${cy - r * .5} ${cx + r * .7} ${cy - r * .8} ${cx + r * .6} ${cy - r * .72}S${cx + r * .7} ${cy - r * 1.200} ${cx + r * 1.300} ${cy - r * .95}`, 4.5); needle(cx + r * 1.260, cy - r * .97, -.15); }
  else if (id === 'cjoin') { const s = H * .3, cwz = s / 4, sq = X => { for (let r = 4; r >= 1; r--) { const q = cwz * r * 1.020; g.fillStyle = r % 2 ? c : shade(c, -.14); g.strokeStyle = dk; g.lineWidth = 1.5; g.beginPath(); g.roundRect(X - q, H * .5 - q, q * 2, q * 2, 7); g.fill(); g.stroke(); g.setLineDash([2, 6]); g.lineWidth = 4; g.stroke(); g.setLineDash([]); } }; const a = W * .5 - s * 1.1, b = W * .5 + s * 1.1; sq(a); sq(b); let d = `M${a + s} ${H * .5 + s}`; for (let i = 0; i < 6; i++) d += `L${b - s} ${H * .5 + s - (i + .4) * s * .26}L${a + s} ${H * .5 + s - (i + 1) * s * .26}`; T(d, 3.600); needle(b - s + 4, H * .5 + s - 6.5 * s * .26, -.4); T(`M${a + s} ${H * .5 + s - 6 * s * .26}L${b - s + 6} ${H * .5 + s - 6.5 * s * .26}`, 3.600); }
}
