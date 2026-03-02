# XML Example (Converted from 상세서.md)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<uiuxSpec lang="ko-KR" title="입찰·견적 AI Agent PoC UI/UX 상세서">
  <source>
    <markdown file="상세서.md" />
  </source>
  <sections>
    <section id="0" level="2" title="문서 범위/원칙" raw="0. 문서 범위/원칙">
      <tables>
        <table index="1">
          <columns>
            <column key="item" label="항목" />
            <column key="value" label="값(HEX·px·ms)" />
            <column key="usage" label="사용처" />
            <column key="rule" label="규칙" />
          </columns>
          <rows>
            <row index="1">
              <item>지원 브라우저</item>
              <value>Chrome/Edge 최신</value>
              <usage>전체</usage>
              <rule>Evergreen 브라우저 기준, 폴리필 최소화</rule>
            </row>
            <row index="2">
              <item>지원 디바이스</item>
              <value>PC Web</value>
              <usage>전체</usage>
              <rule>최소 뷰포트 너비 `1024px` 이상을 지원(기본 설계 `1440px`)</rule>
            </row>
            <row index="3">
              <item>입력 방식</item>
              <value>Textarea 붙여넣기</value>
              <usage>`S1 입력`</usage>
              <rule>엑셀 업로드 제외, 줄바꿈(행) 1개를 1품목으로 처리</rule>
            </row>
            <row index="4">
              <item>최대 처리량</item>
              <value>`3,000` rows/batch</value>
              <usage>`S1~S3`</usage>
              <rule>결과 그리드는 가상 스크롤(virtualization) 또는 페이지네이션 필수</rule>
            </row>
            <row index="5">
              <item>UX 원칙</item>
              <value>“빠르게 검수하고 확정”</value>
              <usage>`S3 결과`</usage>
              <rule>AI 결과는 기본 “미확정”, 사용자가 수정/확정해야 DB 확정</rule>
            </row>
            <row index="6">
              <item>기본 테마</item>
              <value>Light only</value>
              <usage>전체</usage>
              <rule>PoC 범위에서 다크모드 제외(색 토큰은 확장 가능하게 설계)</rule>
            </row>
          </rows>
        </table>
      </tables>
    </section>
    <section id="1" level="2" title="화면 구성(IA) 및 사용자 흐름" raw="1. 화면 구성(IA) 및 사용자 흐름">
      <tables>
        <table index="1">
          <columns>
            <column key="item" label="항목" />
            <column key="value" label="값(HEX·px·ms)" />
            <column key="usage" label="사용처" />
            <column key="rule" label="규칙" />
          </columns>
          <rows>
            <row index="1">
              <item>화면 S1</item>
              <value>입력(붙여넣기)</value>
              <usage>메인</usage>
              <rule>품목명 리스트 붙여넣기 → 건수/유효성 요약 → “매칭 실행”</rule>
            </row>
            <row index="2">
              <item>화면 S2</item>
              <value>매칭 진행</value>
              <usage>메인</usage>
              <rule>진행률/로그/취소, 부분 결과가 준비되면 S3로 이동 가능</rule>
            </row>
            <row index="3">
              <item>화면 S3</item>
              <value>결과 검수/확정</value>
              <usage>메인</usage>
              <rule>그리드에서 수정/필터/정렬 → PDF 페이지 참조 확인 → “확정 저장”</rule>
            </row>
            <row index="4">
              <item>배치 개념</item>
              <value>`Batch` 단위 작업</value>
              <usage>S1~S3</usage>
              <rule>1회 입력=1배치, 저장 후 재열람 가능(최근 배치 목록은 선택 구현)</rule>
            </row>
            <row index="5">
              <item>기본 내비게이션</item>
              <value>상단 탭/스텝 표시</value>
              <usage>전체</usage>
              <rule>S1→S2→S3 순서 고정, 뒤로 가기 시 “미저장 변경” 경고</rule>
            </row>
          </rows>
        </table>
      </tables>
    </section>
    <section id="2" level="2" title="디자인 토큰(Design Tokens)" raw="2. 디자인 토큰(Design Tokens)">
      <sections>
        <section id="2-1" level="3" title="Color (Base + Semantic)" raw="2-1. Color (Base + Semantic)">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>`--color-bg`</item>
                  <value>`#F8FAFC`</value>
                  <usage>App 배경</usage>
                  <rule>페이지 전체 배경은 동일 색 유지(깜빡임 방지)</rule>
                </row>
                <row index="2">
                  <item>`--color-surface`</item>
                  <value>`#FFFFFF`</value>
                  <usage>Card/Modal/Drawer</usage>
                  <rule>모든 컨테이너 기본 배경</rule>
                </row>
                <row index="3">
                  <item>`--color-surface-2`</item>
                  <value>`#F1F5F9`</value>
                  <usage>입력 도움영역/툴바</usage>
                  <rule>표면 구분용(과한 대비 금지)</rule>
                </row>
                <row index="4">
                  <item>`--color-text`</item>
                  <value>`#0F172A`</value>
                  <usage>본문/헤더</usage>
                  <rule>본문 대비 4.5:1 이상</rule>
                </row>
                <row index="5">
                  <item>`--color-text-muted`</item>
                  <value>`#475569`</value>
                  <usage>보조 텍스트</usage>
                  <rule>`--color-text` 대비 70% 수준 유지</rule>
                </row>
                <row index="6">
                  <item>`--color-border`</item>
                  <value>`#E2E8F0`</value>
                  <usage>구분선/테두리</usage>
                  <rule>1px 기준(두께로 정보 전달 금지)</rule>
                </row>
                <row index="7">
                  <item>`--color-border-strong`</item>
                  <value>`#CBD5E1`</value>
                  <usage>hover 테두리</usage>
                  <rule>hover에서만 사용(상시 사용 금지)</rule>
                </row>
                <row index="8">
                  <item>`--color-primary-50`</item>
                  <value>`#EFF6FF`</value>
                  <usage>hover 배경/선택 배경</usage>
                  <rule>선택/강조 배경은 텍스트 가독성 유지</rule>
                </row>
                <row index="9">
                  <item>`--color-primary-600`</item>
                  <value>`#2563EB`</value>
                  <usage>Focus ring/링크 hover</usage>
                  <rule>Focus는 색+테두리로만(크기 변화 금지)</rule>
                </row>
                <row index="10">
                  <item>`--color-primary-700`</item>
                  <value>`#1D4ED8`</value>
                  <usage>Primary 버튼/링크</usage>
                  <rule>핵심 CTA 1개만 Primary 사용</rule>
                </row>
                <row index="11">
                  <item>`--color-primary-800`</item>
                  <value>`#1E40AF`</value>
                  <usage>Primary hover</usage>
                  <rule>hover는 대비만 변화(레이아웃 변화 금지)</rule>
                </row>
                <row index="12">
                  <item>`--color-primary-900`</item>
                  <value>`#1E3A8A`</value>
                  <usage>Primary active</usage>
                  <rule>active는 `800→900`로만 변화</rule>
                </row>
                <row index="13">
                  <item>`--color-success-50`</item>
                  <value>`#F0FDF4`</value>
                  <usage>성공 배경</usage>
                  <rule>상태 배지/알림 배경</rule>
                </row>
                <row index="14">
                  <item>`--color-success-600`</item>
                  <value>`#16A34A`</value>
                  <usage>성공 텍스트/아이콘</usage>
                  <rule>성공은 초록 1종 계열로 통일</rule>
                </row>
                <row index="15">
                  <item>`--color-warning-50`</item>
                  <value>`#FFFBEB`</value>
                  <usage>경고 배경</usage>
                  <rule>경고는 “주의” 의미에만 사용</rule>
                </row>
                <row index="16">
                  <item>`--color-warning-600`</item>
                  <value>`#D97706`</value>
                  <usage>경고 텍스트/아이콘</usage>
                  <rule>경고를 CTA 색으로 사용 금지</rule>
                </row>
                <row index="17">
                  <item>`--color-danger-50`</item>
                  <value>`#FEF2F2`</value>
                  <usage>오류 배경</usage>
                  <rule>오류는 “입력/검증 실패”에만 사용</rule>
                </row>
                <row index="18">
                  <item>`--color-danger-600`</item>
                  <value>`#DC2626`</value>
                  <usage>오류 텍스트/테두리</usage>
                  <rule>오류 텍스트는 단독 색 의존 금지(아이콘/문구 병행)</rule>
                </row>
                <row index="19">
                  <item>`--color-overlay`</item>
                  <value>`rgba(11,18,32,0.60)`</value>
                  <usage>Modal/Drawer 오버레이</usage>
                  <rule>배경 스크롤/클릭 차단, 대비 확보</rule>
                </row>
                <row index="20">
                  <item>`--color-focus-ring`</item>
                  <value>`rgba(37,99,235,0.25)`</value>
                  <usage>Focus outline</usage>
                  <rule>`focus-visible`에서만 표시</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="2-2" level="3" title="Typography" raw="2-2. Typography">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>`--font-sans`</item>
                  <value>`Pretendard Variable`</value>
                  <usage>전체</usage>
                  <rule>fallback: `Pretendard, Apple SD Gothic Neo, Noto Sans KR, Segoe UI, system-ui, sans-serif`</rule>
                </row>
                <row index="2">
                  <item>`--font-mono`</item>
                  <value>`Consolas`</value>
                  <usage>코드/ID/페이지번호</usage>
                  <rule>fallback: `ui-monospace, SFMono-Regular, Menlo, monospace`</rule>
                </row>
                <row index="3">
                  <item>`--fs-12` / `--lh-16`</item>
                  <value>`12px/16px`</value>
                  <usage>힌트/메타/라벨</usage>
                  <rule>긴 문장 금지(1줄 권장)</rule>
                </row>
                <row index="4">
                  <item>`--fs-13` / `--lh-18`</item>
                  <value>`13px/18px`</value>
                  <usage>Table cell</usage>
                  <rule>데이터 밀도용, 최소 `13px` 유지</rule>
                </row>
                <row index="5">
                  <item>`--fs-14` / `--lh-20`</item>
                  <value>`14px/20px`</value>
                  <usage>기본 본문/입력</usage>
                  <rule>기본 텍스트, 최소 대비 4.5:1</rule>
                </row>
                <row index="6">
                  <item>`--fs-16` / `--lh-24`</item>
                  <value>`16px/24px`</value>
                  <usage>섹션 설명/긴 안내</usage>
                  <rule>긴 안내문은 16px 사용</rule>
                </row>
                <row index="7">
                  <item>`--fs-20` / `--lh-28`</item>
                  <value>`20px/28px`</value>
                  <usage>페이지 제목</usage>
                  <rule>한 화면에 1개만</rule>
                </row>
                <row index="8">
                  <item>`--fw-400`</item>
                  <value>`400`</value>
                  <usage>본문</usage>
                  <rule>기본</rule>
                </row>
                <row index="9">
                  <item>`--fw-600`</item>
                  <value>`600`</value>
                  <usage>버튼/테이블 헤더</usage>
                  <rule>정보 계층 강조</rule>
                </row>
                <row index="10">
                  <item>`--fw-700`</item>
                  <value>`700`</value>
                  <usage>페이지 제목</usage>
                  <rule>과도한 Bold 금지</rule>
                </row>
                <row index="11">
                  <item>숫자 정렬</item>
                  <value>`tabular-nums`</value>
                  <usage>공량/페이지/건수</usage>
                  <rule>숫자 컬럼은 자리 정렬 유지</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="2-3" level="3" title="Spacing (4px scale)" raw="2-3. Spacing (4px scale)">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>`--space-1`</item>
                  <value>`4px`</value>
                  <usage>요소 간 미세 간격</usage>
                  <rule>4px 단위로만 증감</rule>
                </row>
                <row index="2">
                  <item>`--space-2`</item>
                  <value>`8px`</value>
                  <usage>라벨-필드/아이콘-텍스트</usage>
                  <rule>기본 간격</rule>
                </row>
                <row index="3">
                  <item>`--space-3`</item>
                  <value>`12px`</value>
                  <usage>필드 그룹</usage>
                  <rule>한 줄 폼 구성</rule>
                </row>
                <row index="4">
                  <item>`--space-4`</item>
                  <value>`16px`</value>
                  <usage>Card padding(기본)</usage>
                  <rule>기본 패딩</rule>
                </row>
                <row index="5">
                  <item>`--space-5`</item>
                  <value>`20px`</value>
                  <usage>Card padding(확장)</usage>
                  <rule>설명이 있는 카드</rule>
                </row>
                <row index="6">
                  <item>`--space-6`</item>
                  <value>`24px`</value>
                  <usage>섹션 간격</usage>
                  <rule>주요 섹션 사이</rule>
                </row>
                <row index="7">
                  <item>`--space-8`</item>
                  <value>`32px`</value>
                  <usage>페이지 상단 여백</usage>
                  <rule>제목 아래 여백</rule>
                </row>
                <row index="8">
                  <item>`--space-10`</item>
                  <value>`40px`</value>
                  <usage>넓은 여백</usage>
                  <rule>빈 공간 과사용 금지</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="2-4" level="3" title="Radius" raw="2-4. Radius">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>`--radius-sm`</item>
                  <value>`6px`</value>
                  <usage>Input/Button</usage>
                  <rule>입력류는 6px 고정</rule>
                </row>
                <row index="2">
                  <item>`--radius-md`</item>
                  <value>`10px`</value>
                  <usage>Card/Table container</usage>
                  <rule>기본 컨테이너</rule>
                </row>
                <row index="3">
                  <item>`--radius-lg`</item>
                  <value>`14px`</value>
                  <usage>Modal/Drawer</usage>
                  <rule>오버레이 컴포넌트</rule>
                </row>
                <row index="4">
                  <item>`--radius-pill`</item>
                  <value>`999px`</value>
                  <usage>Badge/Chip</usage>
                  <rule>상태 표시에 사용</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="2-5" level="3" title="Shadow" raw="2-5. Shadow">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>`--shadow-1`</item>
                  <value>`0 1px 2px rgba(15,23,42,0.06)`</value>
                  <usage>Card 기본</usage>
                  <rule>항상 미세하게만</rule>
                </row>
                <row index="2">
                  <item>`--shadow-2`</item>
                  <value>`0 8px 24px rgba(15,23,42,0.12)`</value>
                  <usage>Hover/Dropdown</usage>
                  <rule>hover 시 레이아웃 이동 금지</rule>
                </row>
                <row index="3">
                  <item>`--shadow-3`</item>
                  <value>`0 16px 40px rgba(15,23,42,0.18)`</value>
                  <usage>Modal/Drawer</usage>
                  <rule>오버레이에서만 사용</rule>
                </row>
                <row index="4">
                  <item>`--shadow-focus`</item>
                  <value>`0 0 0 3px rgba(37,99,235,0.25)`</value>
                  <usage>Focus ring</usage>
                  <rule>outline과 택1(중복 금지)</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="2-6" level="3" title="Motion" raw="2-6. Motion">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>`--dur-1`</item>
                  <value>`120ms`</value>
                  <usage>hover 색 전환</usage>
                  <rule>빠른 피드백</rule>
                </row>
                <row index="2">
                  <item>`--dur-2`</item>
                  <value>`160ms`</value>
                  <usage>버튼/입력 transition</usage>
                  <rule>기본</rule>
                </row>
                <row index="3">
                  <item>`--dur-3`</item>
                  <value>`240ms`</value>
                  <usage>Modal/Drawer 진입</usage>
                  <rule>자연스러운 진입</rule>
                </row>
                <row index="4">
                  <item>`--dur-4`</item>
                  <value>`320ms`</value>
                  <usage>Toast/페이지 전환(선택)</usage>
                  <rule>과도한 애니메이션 금지</rule>
                </row>
                <row index="5">
                  <item>`--ease-standard`</item>
                  <value>`cubic-bezier(0.2,0,0,1)`</value>
                  <usage>전체</usage>
                  <rule>기본 easing</rule>
                </row>
                <row index="6">
                  <item>`reduced-motion`</item>
                  <value>`0ms`</value>
                  <usage>`prefers-reduced-motion`</usage>
                  <rule>사용자 설정 우선, 이동/페이드 최소화</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="2-7" level="3" title="Z-Index Scale" raw="2-7. Z-Index Scale">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>`--z-base`</item>
                  <value>`0`</value>
                  <usage>기본</usage>
                  <rule>기본 레이어</rule>
                </row>
                <row index="2">
                  <item>`--z-sticky`</item>
                  <value>`10`</value>
                  <usage>Sticky header/toolbar</usage>
                  <rule>스크롤 영역 위에 고정</rule>
                </row>
                <row index="3">
                  <item>`--z-dropdown`</item>
                  <value>`100`</value>
                  <usage>셀렉트/메뉴</usage>
                  <rule>모달 아래에서만 사용</rule>
                </row>
                <row index="4">
                  <item>`--z-overlay`</item>
                  <value>`800`</value>
                  <usage>오버레이 배경</usage>
                  <rule>클릭 차단</rule>
                </row>
                <row index="5">
                  <item>`--z-drawer`</item>
                  <value>`900`</value>
                  <usage>Drawer</usage>
                  <rule>모달보다 낮게(동시 사용 시 우선순위 명확화)</rule>
                </row>
                <row index="6">
                  <item>`--z-modal`</item>
                  <value>`1000`</value>
                  <usage>Modal</usage>
                  <rule>최상위 대화상자</rule>
                </row>
                <row index="7">
                  <item>`--z-toast`</item>
                  <value>`1100`</value>
                  <usage>Toast</usage>
                  <rule>모달 위 표시는 금지(필요 시 모달 내부 토스트)</rule>
                </row>
                <row index="8">
                  <item>`--z-tooltip`</item>
                  <value>`1200`</value>
                  <usage>Tooltip</usage>
                  <rule>hover 도움말</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
      </sections>
    </section>
    <section id="3" level="2" title="레이아웃 규칙" raw="3. 레이아웃 규칙">
      <sections>
        <section id="3-1" level="3" title="Breakpoints / Container / Grid" raw="3-1. Breakpoints / Container / Grid">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>`bp-md`</item>
                  <value>`1024px`</value>
                  <usage>최소 지원</usage>
                  <rule>1024 미만에서는 가로 스크롤 허용 대신 “지원 해상도 안내” 표시</rule>
                </row>
                <row index="2">
                  <item>`bp-lg`</item>
                  <value>`1280px`</value>
                  <usage>기본 설계</usage>
                  <rule>기본 레이아웃 기준</rule>
                </row>
                <row index="3">
                  <item>`bp-xl`</item>
                  <value>`1440px`</value>
                  <usage>권장</usage>
                  <rule>결과 그리드 가독성 최적</rule>
                </row>
                <row index="4">
                  <item>`container-max`</item>
                  <value>`1440px`</value>
                  <usage>본문 컨테이너</usage>
                  <rule>`max-width: 1440px; margin: 0 auto;`</rule>
                </row>
                <row index="5">
                  <item>`page-padding`</item>
                  <value>`24px`</value>
                  <usage>페이지 패딩</usage>
                  <rule>1280+에서 24px, 1024~1279에서는 16px(밀도 유지)</rule>
                </row>
                <row index="6">
                  <item>Grid columns</item>
                  <value>`12`</value>
                  <usage>전체</usage>
                  <rule>콘텐츠는 12컬럼 기준으로만 배치</rule>
                </row>
                <row index="7">
                  <item>Grid gutter</item>
                  <value>`24px`</value>
                  <usage>전체</usage>
                  <rule>카드/그리드 사이 간격</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="3-2" level="3" title="App Shell(고정/스크롤)" raw="3-2. App Shell(고정/스크롤)">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>Header 높이</item>
                  <value>`56px`</value>
                  <usage>전체</usage>
                  <rule>상단 고정, 그림자 `--shadow-1`</rule>
                </row>
                <row index="2">
                  <item>Header 구성</item>
                  <value>좌: 타이틀/배치, 우: 도움말/사용자</value>
                  <usage>전체</usage>
                  <rule>헤더 안에 Primary CTA 배치 금지(툴바/하단 액션바에 배치)</rule>
                </row>
                <row index="3">
                  <item>Main 스크롤</item>
                  <value>`overflow: auto`</value>
                  <usage>S1~S3</usage>
                  <rule>헤더는 고정, 메인만 스크롤</rule>
                </row>
                <row index="4">
                  <item>Table 스크롤</item>
                  <value>내부 스크롤</value>
                  <usage>S3</usage>
                  <rule>테이블 헤더는 sticky, 가로 스크롤 허용</rule>
                </row>
                <row index="5">
                  <item>Bottom action bar</item>
                  <value>`64px`</value>
                  <usage>S3</usage>
                  <rule>“확정 저장” 등 주요 행동은 하단 고정(스크롤 중에도 접근)</rule>
                </row>
                <row index="6">
                  <item>Modal/Drawer 오픈</item>
                  <value>Body scroll lock</value>
                  <usage>전체</usage>
                  <rule>배경 스크롤/클릭 차단, ESC로 닫기(확인 모달은 예외 가능)</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
      </sections>
    </section>
    <section id="4" level="2" title="공통 상호작용/피드백 규칙" raw="4. 공통 상호작용/피드백 규칙">
      <sections>
        <section id="4-1" level="3" title="컴포넌트 상태 정의(공통)" raw="4-1. 컴포넌트 상태 정의(공통)">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>`default`</item>
                  <value>-</value>
                  <usage>전체</usage>
                  <rule>기본 상태</rule>
                </row>
                <row index="2">
                  <item>`hover`</item>
                  <value>`--dur-1`</value>
                  <usage>마우스 포인터</usage>
                  <rule>색/테두리/그림자로만 피드백(크기 변화 금지)</rule>
                </row>
                <row index="3">
                  <item>`active`</item>
                  <value>`--dur-1`</value>
                  <usage>클릭/누름</usage>
                  <rule>배경 톤 1단계 진하게, 이동/스케일 금지</rule>
                </row>
                <row index="4">
                  <item>`focus`</item>
                  <value>`--shadow-focus`</value>
                  <usage>키보드/접근성</usage>
                  <rule>`:focus-visible`에서만 표시(마우스 클릭 시 과도한 링 금지)</rule>
                </row>
                <row index="5">
                  <item>`disabled`</item>
                  <value>`opacity: 0.5`</value>
                  <usage>비활성</usage>
                  <rule>클릭 불가, 커서 `not-allowed`, 텍스트 대비 유지</rule>
                </row>
                <row index="6">
                  <item>`loading`</item>
                  <value>스피너 `16px`</value>
                  <usage>비동기 처리</usage>
                  <rule>컨트롤 폭 고정, 중복 클릭 방지(`disabled` + `aria-busy`)</rule>
                </row>
                <row index="7">
                  <item>`error`</item>
                  <value>`--color-danger-600`</value>
                  <usage>검증 실패</usage>
                  <rule>필드 근처에 원인/해결 문구 제공(색상만으로 표시 금지)</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="4-2" level="3" title="폼 검증/메시지" raw="4-2. 폼 검증/메시지">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>라벨</item>
                  <value>`12px/16px`</value>
                  <usage>Input/Textarea</usage>
                  <rule>라벨은 항상 표시(placeholder로 대체 금지)</rule>
                </row>
                <row index="2">
                  <item>Helper text</item>
                  <value>`12px/16px`</value>
                  <usage>폼 하단</usage>
                  <rule>기본은 muted, 오류 시 danger</rule>
                </row>
                <row index="3">
                  <item>오류 문구 위치</item>
                  <value>필드 하단 `8px`</value>
                  <usage>폼</usage>
                  <rule>오류는 해당 필드 바로 아래에 표시</rule>
                </row>
                <row index="4">
                  <item>오류 문구 길이</item>
                  <value>최대 `80자`</value>
                  <usage>폼</usage>
                  <rule>해결 행동을 포함(예: “숫자만 입력하세요(소수점 3자리까지)”)</rule>
                </row>
                <row index="5">
                  <item>미저장 변경 경고</item>
                  <value>Confirm Modal</value>
                  <usage>S1/S3</usage>
                  <rule>화면 이동/닫기 시 변경이 있으면 확인</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="4-3" level="3" title="로딩/빈 상태/실패 상태" raw="4-3. 로딩/빈 상태/실패 상태">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>Skeleton row 높이</item>
                  <value>`44px`</value>
                  <usage>Table loading</usage>
                  <rule>실제 row height와 동일(점프 방지)</rule>
                </row>
                <row index="2">
                  <item>Progress bar 높이</item>
                  <value>`6px`</value>
                  <usage>S2</usage>
                  <rule>`role="progressbar"` 제공, %와 텍스트 병기</rule>
                </row>
                <row index="3">
                  <item>Empty state 패널</item>
                  <value>최소 `160px`</value>
                  <usage>S3</usage>
                  <rule>“무엇을 해야 하는지” 1문장 + CTA 1개</rule>
                </row>
                <row index="4">
                  <item>재시도 UX</item>
                  <value>“재시도” 버튼</value>
                  <usage>오류</usage>
                  <rule>오류 메시지에 원인/다음 행동(재시도/문의)을 포함</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
      </sections>
    </section>
    <section id="5" level="2" title="컴포넌트 규격(필수)" raw="5. 컴포넌트 규격(필수)">
      <sections>
        <section id="5-1" level="3" title="Button" raw="5-1. Button">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>높이(M)</item>
                  <value>`44px`</value>
                  <usage>기본 버튼</usage>
                  <rule>최소 클릭 영역 44px</rule>
                </row>
                <row index="2">
                  <item>높이(L)</item>
                  <value>`48px`</value>
                  <usage>주요 CTA</usage>
                  <rule>“매칭 실행”, “확정 저장”</rule>
                </row>
                <row index="3">
                  <item>패딩(M)</item>
                  <value>`0 14px`</value>
                  <usage>버튼</usage>
                  <rule>아이콘 포함 시 좌우 `12px`</rule>
                </row>
                <row index="4">
                  <item>글꼴</item>
                  <value>`14px/20px, 600`</value>
                  <usage>버튼</usage>
                  <rule>1줄 고정(줄바꿈 금지)</rule>
                </row>
                <row index="5">
                  <item>Radius</item>
                  <value>`--radius-sm (6px)`</value>
                  <usage>버튼</usage>
                  <rule>전체 통일</rule>
                </row>
              </rows>
            </table>
            <table index="2">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>Primary `default`</item>
                  <value>bg `--color-primary-700`, text `#FFF`</value>
                  <usage>핵심 CTA</usage>
                  <rule>한 화면 1개 원칙</rule>
                </row>
                <row index="2">
                  <item>Primary `hover`</item>
                  <value>bg `--color-primary-800`</value>
                  <usage>CTA</usage>
                  <rule>`--dur-1`</rule>
                </row>
                <row index="3">
                  <item>Primary `active`</item>
                  <value>bg `--color-primary-900`</value>
                  <usage>CTA</usage>
                  <rule>눌림 피드백</rule>
                </row>
                <row index="4">
                  <item>Primary `focus`</item>
                  <value>`--shadow-focus`</value>
                  <usage>키보드</usage>
                  <rule>`focus-visible`만</rule>
                </row>
                <row index="5">
                  <item>Primary `disabled`</item>
                  <value>bg `#E2E8F0`, text `#94A3B8`</value>
                  <usage>비활성</usage>
                  <rule>대비 유지, 클릭 불가</rule>
                </row>
                <row index="6">
                  <item>Primary `loading`</item>
                  <value>스피너 `16px`</value>
                  <usage>비동기</usage>
                  <rule>라벨 유지, 중복 클릭 방지</rule>
                </row>
                <row index="7">
                  <item>Primary `error`</item>
                  <value>outline `--color-danger-600`</value>
                  <usage>실패 후 재시도</usage>
                  <rule>실패 직후 1회만 강조(영구 빨간 버튼 금지)</rule>
                </row>
              </rows>
            </table>
            <table index="3">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>Secondary `default`</item>
                  <value>bg `#FFF`, border `--color-border`, text `--color-text`</value>
                  <usage>보조 CTA</usage>
                  <rule>기본은 outline</rule>
                </row>
                <row index="2">
                  <item>Secondary `hover`</item>
                  <value>border `--color-border-strong`, bg `--color-surface-2`</value>
                  <usage>보조 CTA</usage>
                  <rule>배경은 미세 변화</rule>
                </row>
                <row index="3">
                  <item>Secondary `active`</item>
                  <value>bg `#E2E8F0`</value>
                  <usage>보조 CTA</usage>
                  <rule>과도한 진함 금지</rule>
                </row>
                <row index="4">
                  <item>Secondary `focus`</item>
                  <value>`--shadow-focus`</value>
                  <usage>키보드</usage>
                  <rule>동일</rule>
                </row>
                <row index="5">
                  <item>Secondary `disabled`</item>
                  <value>text `#94A3B8`</value>
                  <usage>비활성</usage>
                  <rule>border 유지</rule>
                </row>
                <row index="6">
                  <item>Secondary `loading`</item>
                  <value>스피너 `16px`</value>
                  <usage>비동기</usage>
                  <rule>클릭 불가</rule>
                </row>
                <row index="7">
                  <item>Secondary `error`</item>
                  <value>border `--color-danger-600`</value>
                  <usage>실패 상태 표시</usage>
                  <rule>보조 행동에만 사용</rule>
                </row>
              </rows>
            </table>
            <table index="4">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>Danger `default`</item>
                  <value>bg `--color-danger-600`, text `#FFF`</value>
                  <usage>삭제/초기화</usage>
                  <rule>destructive에만 사용</rule>
                </row>
                <row index="2">
                  <item>Danger `hover`</item>
                  <value>bg `#B91C1C`</value>
                  <usage>destructive</usage>
                  <rule>`--dur-1`</rule>
                </row>
                <row index="3">
                  <item>Danger `active`</item>
                  <value>bg `#7F1D1D`</value>
                  <usage>destructive</usage>
                  <rule>눌림</rule>
                </row>
                <row index="4">
                  <item>Danger `focus`</item>
                  <value>`0 0 0 3px rgba(220,38,38,0.25)`</value>
                  <usage>키보드</usage>
                  <rule>danger 링</rule>
                </row>
                <row index="5">
                  <item>Danger `disabled`</item>
                  <value>bg `#E2E8F0`</value>
                  <usage>비활성</usage>
                  <rule>금지</rule>
                </row>
                <row index="6">
                  <item>Danger `loading`</item>
                  <value>스피너 `16px`</value>
                  <usage>비동기</usage>
                  <rule>금지</rule>
                </row>
                <row index="7">
                  <item>Danger `error`</item>
                  <value>동일</value>
                  <usage>금지</usage>
                  <rule>`error`는 상태가 아니라 결과이므로 danger에서는 별도 강조 금지</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="5-2" level="3" title="Input (단일 라인)" raw="5-2. Input (단일 라인)">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>높이</item>
                  <value>`44px`</value>
                  <usage>검색/필터/수정</usage>
                  <rule>텍스트 입력 기본</rule>
                </row>
                <row index="2">
                  <item>패딩</item>
                  <value>`0 12px`</value>
                  <usage>입력</usage>
                  <rule>좌측 아이콘 사용 시 `0 12px 0 36px`</rule>
                </row>
                <row index="3">
                  <item>글꼴</item>
                  <value>`14px/20px`</value>
                  <usage>입력</usage>
                  <rule>숫자 입력은 `tabular-nums`</rule>
                </row>
                <row index="4">
                  <item>Border</item>
                  <value>`1px`</value>
                  <usage>입력</usage>
                  <rule>기본 `--color-border`</rule>
                </row>
                <row index="5">
                  <item>Radius</item>
                  <value>`--radius-sm (6px)`</value>
                  <usage>입력</usage>
                  <rule>통일</rule>
                </row>
              </rows>
            </table>
            <table index="2">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>Input `default`</item>
                  <value>border `--color-border`, bg `#FFF`</value>
                  <usage>기본</usage>
                  <rule>placeholder는 예시만(라벨 대체 금지)</rule>
                </row>
                <row index="2">
                  <item>Input `hover`</item>
                  <value>border `--color-border-strong`</value>
                  <usage>기본</usage>
                  <rule>`--dur-1`</rule>
                </row>
                <row index="3">
                  <item>Input `active`</item>
                  <value>border `--color-primary-600`</value>
                  <usage>클릭/드래그</usage>
                  <rule>focus 전 누름 상태</rule>
                </row>
                <row index="4">
                  <item>Input `focus`</item>
                  <value>border `--color-primary-600` + `--shadow-focus`</value>
                  <usage>키보드</usage>
                  <rule>`focus-visible`</rule>
                </row>
                <row index="5">
                  <item>Input `disabled`</item>
                  <value>bg `--color-surface-2`, text `#94A3B8`</value>
                  <usage>비활성</usage>
                  <rule>커서 `not-allowed`</rule>
                </row>
                <row index="6">
                  <item>Input `loading`</item>
                  <value>우측 스피너 `16px`</value>
                  <usage>비동기</usage>
                  <rule>입력 잠금 + 진행 표시</rule>
                </row>
                <row index="7">
                  <item>Input `error`</item>
                  <value>border `--color-danger-600` + helper danger</value>
                  <usage>검증 실패</usage>
                  <rule>오류 문구 연결(`aria-describedby`)</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="5-3" level="3" title="Textarea (붙여넣기)" raw="5-3. Textarea (붙여넣기)">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>최소 높이</item>
                  <value>`240px`</value>
                  <usage>S1 붙여넣기</usage>
                  <rule>3,000행 기준 스크롤 허용</rule>
                </row>
                <row index="2">
                  <item>최대 높이</item>
                  <value>`480px`</value>
                  <usage>S1</usage>
                  <rule>화면 높이에 따라 확장</rule>
                </row>
                <row index="3">
                  <item>패딩</item>
                  <value>`12px`</value>
                  <usage>Textarea</usage>
                  <rule>줄 간격 `20px` 유지</rule>
                </row>
                <row index="4">
                  <item>글꼴</item>
                  <value>`14px/20px`</value>
                  <usage>Textarea</usage>
                  <rule>붙여넣기 내용은 원문 유지(자동 정규화는 미리보기에서만)</rule>
                </row>
              </rows>
            </table>
            <table index="2">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>Textarea `default`</item>
                  <value>border `--color-border`</value>
                  <usage>S1</usage>
                  <rule>placeholder에 입력 규칙 1줄 제공</rule>
                </row>
                <row index="2">
                  <item>Textarea `hover`</item>
                  <value>border `--color-border-strong`</value>
                  <usage>S1</usage>
                  <rule>동일</rule>
                </row>
                <row index="3">
                  <item>Textarea `active`</item>
                  <value>border `--color-primary-600`</value>
                  <usage>S1</usage>
                  <rule>동일</rule>
                </row>
                <row index="4">
                  <item>Textarea `focus`</item>
                  <value>`--shadow-focus`</value>
                  <usage>S1</usage>
                  <rule>동일</rule>
                </row>
                <row index="5">
                  <item>Textarea `disabled`</item>
                  <value>bg `--color-surface-2`</value>
                  <usage>S1</usage>
                  <rule>동일</rule>
                </row>
                <row index="6">
                  <item>Textarea `loading`</item>
                  <value>상단 “파싱 중…” 라벨</value>
                  <usage>S1</usage>
                  <rule>붙여넣기 직후 파싱(로컬) 표시</rule>
                </row>
                <row index="7">
                  <item>Textarea `error`</item>
                  <value>border `--color-danger-600`</value>
                  <usage>S1</usage>
                  <rule>예: “빈 줄/중복 N건” 요약 + 해결 CTA</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="5-4" level="3" title="Card" raw="5-4. Card">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>패딩</item>
                  <value>`16px`</value>
                  <usage>섹션 컨테이너</usage>
                  <rule>설명 포함 시 `20px`</rule>
                </row>
                <row index="2">
                  <item>Border</item>
                  <value>`1px --color-border`</value>
                  <usage>카드</usage>
                  <rule>테두리로 구획</rule>
                </row>
                <row index="3">
                  <item>Shadow</item>
                  <value>`--shadow-1`</value>
                  <usage>카드</usage>
                  <rule>기본</rule>
                </row>
                <row index="4">
                  <item>Radius</item>
                  <value>`--radius-md (10px)`</value>
                  <usage>카드</usage>
                  <rule>통일</rule>
                </row>
                <row index="5">
                  <item>헤더 간격</item>
                  <value>`12px`</value>
                  <usage>카드</usage>
                  <rule>제목-본문 간격</rule>
                </row>
              </rows>
            </table>
            <table index="2">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>Card `default`</item>
                  <value>bg `--color-surface`</value>
                  <usage>섹션</usage>
                  <rule>기본</rule>
                </row>
                <row index="2">
                  <item>Card `hover`</item>
                  <value>shadow `--shadow-2`</value>
                  <usage>클릭 가능한 카드</usage>
                  <rule>클릭 가능할 때만 hover 적용</rule>
                </row>
                <row index="3">
                  <item>Card `active`</item>
                  <value>shadow `--shadow-1`</value>
                  <usage>클릭 가능한 카드</usage>
                  <rule>눌림 표현은 미세</rule>
                </row>
                <row index="4">
                  <item>Card `focus`</item>
                  <value>`--shadow-focus`</value>
                  <usage>키보드</usage>
                  <rule>카드가 버튼 역할일 때만</rule>
                </row>
                <row index="5">
                  <item>Card `disabled`</item>
                  <value>`opacity: 0.6`</value>
                  <usage>비활성 섹션</usage>
                  <rule>입력 불가 섹션 표시</rule>
                </row>
                <row index="6">
                  <item>Card `loading`</item>
                  <value>skeleton</value>
                  <usage>로딩</usage>
                  <rule>내부에 스켈레톤 배치</rule>
                </row>
                <row index="7">
                  <item>Card `error`</item>
                  <value>border `--color-danger-600`, bg `--color-danger-50`</value>
                  <usage>섹션 오류</usage>
                  <rule>오류 요약 + 재시도 버튼</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="5-5" level="3" title="Modal" raw="5-5. Modal">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>기본 폭</item>
                  <value>`720px`</value>
                  <usage>확인/상세</usage>
                  <rule>`max-width: 92vw`</rule>
                </row>
                <row index="2">
                  <item>최대 높이</item>
                  <value>`80vh`</value>
                  <usage>확인/상세</usage>
                  <rule>본문 스크롤, 헤더/푸터 고정</rule>
                </row>
                <row index="3">
                  <item>오버레이</item>
                  <value>`--color-overlay`</value>
                  <usage>배경</usage>
                  <rule>클릭 시 닫기(파괴적 확인 모달은 예외)</rule>
                </row>
                <row index="4">
                  <item>Radius</item>
                  <value>`--radius-lg (14px)`</value>
                  <usage>모달</usage>
                  <rule>통일</rule>
                </row>
                <row index="5">
                  <item>Shadow</item>
                  <value>`--shadow-3`</value>
                  <usage>모달</usage>
                  <rule>통일</rule>
                </row>
              </rows>
            </table>
            <table index="2">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>Modal `default`</item>
                  <value>`z-index: --z-modal`</value>
                  <usage>오픈 상태</usage>
                  <rule>열릴 때 첫 포커스 요소 지정</rule>
                </row>
                <row index="2">
                  <item>Modal `hover`</item>
                  <value>닫기 버튼 hover</value>
                  <usage>모달</usage>
                  <rule>닫기 버튼은 Secondary 스타일</rule>
                </row>
                <row index="3">
                  <item>Modal `active`</item>
                  <value>닫기 버튼 active</value>
                  <usage>모달</usage>
                  <rule>동일</rule>
                </row>
                <row index="4">
                  <item>Modal `focus`</item>
                  <value>focus trap</value>
                  <usage>모달</usage>
                  <rule>탭 이동이 모달 밖으로 나가지 않게</rule>
                </row>
                <row index="5">
                  <item>Modal `disabled`</item>
                  <value>Primary 버튼 disabled</value>
                  <usage>저장 중</usage>
                  <rule>중복 제출 방지</rule>
                </row>
                <row index="6">
                  <item>Modal `loading`</item>
                  <value>스켈레톤/스피너</value>
                  <usage>저장/확정</usage>
                  <rule>“저장 중…” 텍스트 병기</rule>
                </row>
                <row index="7">
                  <item>Modal `error`</item>
                  <value>상단 오류 배너</value>
                  <usage>실패</usage>
                  <rule>오류 원인 + 재시도/닫기 제공</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="5-6" level="3" title="Drawer (우측 상세/원문 확인)" raw="5-6. Drawer (우측 상세/원문 확인)">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>위치</item>
                  <value>Right</value>
                  <usage>S3 상세</usage>
                  <rule>결과 행 상세/수정</rule>
                </row>
                <row index="2">
                  <item>폭</item>
                  <value>`480px`</value>
                  <usage>S3</usage>
                  <rule>`min(480px, 92vw)`</rule>
                </row>
                <row index="3">
                  <item>오버레이</item>
                  <value>`--color-overlay`</value>
                  <usage>배경</usage>
                  <rule>Drawer 오픈 시 배경 클릭 차단</rule>
                </row>
                <row index="4">
                  <item>헤더 높이</item>
                  <value>`56px`</value>
                  <usage>Drawer</usage>
                  <rule>제목 + 닫기</rule>
                </row>
              </rows>
            </table>
            <table index="2">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>Drawer `default`</item>
                  <value>`z-index: --z-drawer`</value>
                  <usage>오픈 상태</usage>
                  <rule>모달과 동시 오픈 금지(우선순위 충돌 방지)</rule>
                </row>
                <row index="2">
                  <item>Drawer `hover`</item>
                  <value>닫기 버튼 hover</value>
                  <usage>Drawer</usage>
                  <rule>동일</rule>
                </row>
                <row index="3">
                  <item>Drawer `active`</item>
                  <value>닫기 버튼 active</value>
                  <usage>Drawer</usage>
                  <rule>동일</rule>
                </row>
                <row index="4">
                  <item>Drawer `focus`</item>
                  <value>focus trap</value>
                  <usage>Drawer</usage>
                  <rule>키보드로 닫기 가능(ESC)</rule>
                </row>
                <row index="5">
                  <item>Drawer `disabled`</item>
                  <value>수정 필드 disabled</value>
                  <usage>확정 후</usage>
                  <rule>확정된 행은 읽기 전용</rule>
                </row>
                <row index="6">
                  <item>Drawer `loading`</item>
                  <value>PDF 미리보기 skeleton</value>
                  <usage>원문 로드</usage>
                  <rule>페이지 이동/확대 중 로딩 표시</rule>
                </row>
                <row index="7">
                  <item>Drawer `error`</item>
                  <value>PDF 로드 실패 패널</value>
                  <usage>실패</usage>
                  <rule>“페이지를 불러오지 못했습니다” + 재시도</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="5-7" level="3" title="Toast (알림)" raw="5-7. Toast (알림)">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>위치</item>
                  <value>우하단</value>
                  <usage>전체</usage>
                  <rule>테이블과 겹침 최소화</rule>
                </row>
                <row index="2">
                  <item>폭</item>
                  <value>`360px`</value>
                  <usage>전체</usage>
                  <rule>`max-width: 92vw`</rule>
                </row>
                <row index="3">
                  <item>자동 닫힘</item>
                  <value>`4000ms`</value>
                  <usage>성공/정보</usage>
                  <rule>오류는 자동 닫힘 `8000ms` 또는 수동 닫기</rule>
                </row>
                <row index="4">
                  <item>애니메이션</item>
                  <value>`--dur-3`</value>
                  <usage>진입/이탈</usage>
                  <rule>`prefers-reduced-motion`에서는 제거</rule>
                </row>
              </rows>
            </table>
            <table index="2">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>Toast `default`</item>
                  <value>bg `#111827`, text `#FFF`</value>
                  <usage>정보</usage>
                  <rule>기본은 다크 토스트(가독성)</rule>
                </row>
                <row index="2">
                  <item>Toast `hover`</item>
                  <value>자동 닫힘 일시정지</value>
                  <usage>토스트</usage>
                  <rule>hover 중 타이머 정지</rule>
                </row>
                <row index="3">
                  <item>Toast `active`</item>
                  <value>닫기 버튼 active</value>
                  <usage>토스트</usage>
                  <rule>동일</rule>
                </row>
                <row index="4">
                  <item>Toast `focus`</item>
                  <value>닫기 버튼 focus</value>
                  <usage>키보드</usage>
                  <rule>`aria-label="닫기"`</rule>
                </row>
                <row index="5">
                  <item>Toast `disabled`</item>
                  <value>-</value>
                  <usage>-</usage>
                  <rule>토스트 자체는 disabled 상태를 갖지 않음</rule>
                </row>
                <row index="6">
                  <item>Toast `loading`</item>
                  <value>“처리 중…” + 스피너</value>
                  <usage>장시간 처리</usage>
                  <rule>S2 진행 보조(과용 금지)</rule>
                </row>
                <row index="7">
                  <item>Toast `error`</item>
                  <value>bg `--color-danger-600`, text `#FFF`</value>
                  <usage>오류</usage>
                  <rule>짧은 원인 + 다음 행동(재시도/문의)</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="5-8" level="3" title="Table (결과 그리드)" raw="5-8. Table (결과 그리드)">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>헤더 높이</item>
                  <value>`48px`</value>
                  <usage>S3</usage>
                  <rule>sticky header</rule>
                </row>
                <row index="2">
                  <item>행 높이</item>
                  <value>`44px`</value>
                  <usage>S3</usage>
                  <rule>스켈레톤 동일 높이</rule>
                </row>
                <row index="3">
                  <item>폰트</item>
                  <value>`13px/18px`</value>
                  <usage>S3</usage>
                  <rule>데이터 밀도 유지</rule>
                </row>
                <row index="4">
                  <item>셀 패딩</item>
                  <value>`10px 12px`</value>
                  <usage>S3</usage>
                  <rule>숫자 컬럼은 우측 정렬</rule>
                </row>
                <row index="5">
                  <item>가로 스크롤</item>
                  <value>허용</value>
                  <usage>S3</usage>
                  <rule>컬럼 최소 폭 지정, 컨테이너 overflow-x</rule>
                </row>
                <row index="6">
                  <item>가상 스크롤</item>
                  <value>On</value>
                  <usage>S3</usage>
                  <rule>3,000행 성능 확보(기본)</rule>
                </row>
                <row index="7">
                  <item>헤더 고정</item>
                  <value>`position: sticky; top: 0; z: --z-sticky`</value>
                  <usage>S3</usage>
                  <rule>툴바 포함 시 top 계산</rule>
                </row>
              </rows>
            </table>
            <table index="2">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>컬럼(필수)</item>
                  <value>품목명/공량/단위/참조페이지/상태</value>
                  <usage>S3</usage>
                  <rule>최소 스펙(매칭명/신뢰도는 확장)</rule>
                </row>
                <row index="2">
                  <item>컬럼 최소 폭</item>
                  <value>품목명 `320px`, 공량 `140px`, 페이지 `120px`</value>
                  <usage>S3</usage>
                  <rule>품목명은 flex, 나머지는 고정폭 우선</rule>
                </row>
                <row index="3">
                  <item>정렬/필터</item>
                  <value>품목명 검색, 상태 필터</value>
                  <usage>S3</usage>
                  <rule>클라이언트 필터는 3,000행 기준 지연 없이(디바운스 200ms)</rule>
                </row>
                <row index="4">
                  <item>인라인 편집</item>
                  <value>공량(숫자)</value>
                  <usage>S3</usage>
                  <rule>더블클릭 또는 편집 아이콘, Enter 저장/Esc 취소</rule>
                </row>
                <row index="5">
                  <item>편집 검증</item>
                  <value>소수 `3`자리</value>
                  <usage>S3</usage>
                  <rule>잘못된 값은 저장 금지 + 셀 error 표시</rule>
                </row>
                <row index="6">
                  <item>선택 행</item>
                  <value>1행 선택</value>
                  <usage>S3</usage>
                  <rule>선택 시 Drawer 오픈(세부/원문 확인)</rule>
                </row>
              </rows>
            </table>
            <table index="3">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>Table `default`</item>
                  <value>border `--color-border`</value>
                  <usage>S3</usage>
                  <rule>기본</rule>
                </row>
                <row index="2">
                  <item>Table `hover`</item>
                  <value>row bg `--color-primary-50`</value>
                  <usage>S3</usage>
                  <rule>hover는 행 전체만</rule>
                </row>
                <row index="3">
                  <item>Table `active`</item>
                  <value>row bg `#DBEAFE`</value>
                  <usage>S3</usage>
                  <rule>선택(Active)은 hover보다 진하게</rule>
                </row>
                <row index="4">
                  <item>Table `focus`</item>
                  <value>cell outline `2px --color-primary-600`</value>
                  <usage>S3</usage>
                  <rule>키보드 이동(셀 포커스) 지원</rule>
                </row>
                <row index="5">
                  <item>Table `disabled`</item>
                  <value>편집 불가</value>
                  <usage>확정 후</usage>
                  <rule>확정된 행은 읽기 전용, 커서 변경</rule>
                </row>
                <row index="6">
                  <item>Table `loading`</item>
                  <value>skeleton rows</value>
                  <usage>로딩</usage>
                  <rule>행 수 12~16개 고정(점프 방지)</rule>
                </row>
                <row index="7">
                  <item>Table `error`</item>
                  <value>cell border `--color-danger-600`</value>
                  <usage>검증 실패</usage>
                  <rule>오류 셀에 툴팁/문구 제공</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
      </sections>
    </section>
    <section id="6" level="2" title="핵심 화면 상세(레이아웃/구성요소/규칙)" raw="6. 핵심 화면 상세(레이아웃/구성요소/규칙)">
      <sections>
        <section id="6-1" level="3" title="S1 입력(붙여넣기)" raw="6-1. S1 입력(붙여넣기)">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>페이지 제목</item>
                  <value>`20px/28px, 700`</value>
                  <usage>S1</usage>
                  <rule>“품목 입력”</rule>
                </row>
                <row index="2">
                  <item>메인 카드</item>
                  <value>2단 구성</value>
                  <usage>S1</usage>
                  <rule>좌: Textarea, 우: 파싱 요약(건수/중복/빈줄)</rule>
                </row>
                <row index="3">
                  <item>파싱 디바운스</item>
                  <value>`200ms`</value>
                  <usage>S1</usage>
                  <rule>붙여넣기 후 자동 파싱(로컬), UI 블로킹 금지</rule>
                </row>
                <row index="4">
                  <item>CTA 버튼</item>
                  <value>Button Primary(L)</value>
                  <usage>S1</usage>
                  <rule>“매칭 실행”은 요약에서 오류가 있으면 disabled</rule>
                </row>
                <row index="5">
                  <item>도움 문구</item>
                  <value>`16px/24px`</value>
                  <usage>S1</usage>
                  <rule>“엑셀에서 품목명을 복사해 줄 단위로 붙여넣으세요.” 1문장</rule>
                </row>
                <row index="6">
                  <item>예외 처리</item>
                  <value>중복/빈줄</value>
                  <usage>S1</usage>
                  <rule>자동 제거는 옵션, 기본은 “요약+사용자 확인”</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="6-2" level="3" title="S2 매칭 진행" raw="6-2. S2 매칭 진행">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>진행률 카드</item>
                  <value>Progress bar `6px`</value>
                  <usage>S2</usage>
                  <rule>단계: 인덱싱/매칭/추출/저장(텍스트로 병기)</rule>
                </row>
                <row index="2">
                  <item>로그 패널</item>
                  <value>`max-height: 240px`</value>
                  <usage>S2</usage>
                  <rule>최신 로그가 아래에 추가(자동 스크롤 토글 제공)</rule>
                </row>
                <row index="3">
                  <item>취소 버튼</item>
                  <value>Button Secondary</value>
                  <usage>S2</usage>
                  <rule>취소는 Confirm Modal로 1회 확인</rule>
                </row>
                <row index="4">
                  <item>부분 결과 이동</item>
                  <value>링크/버튼</value>
                  <usage>S2</usage>
                  <rule>“현재까지 결과 보기” 제공(백그라운드 처리 유지 가능)</rule>
                </row>
                <row index="5">
                  <item>실패 처리</item>
                  <value>Toast error + 로그</value>
                  <usage>S2</usage>
                  <rule>실패 항목 수/원인 요약, 재시도 옵션 제공</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
        <section id="6-3" level="3" title="S3 결과 검수/확정" raw="6-3. S3 결과 검수/확정">
          <tables>
            <table index="1">
              <columns>
                <column key="item" label="항목" />
                <column key="value" label="값(HEX·px·ms)" />
                <column key="usage" label="사용처" />
                <column key="rule" label="규칙" />
              </columns>
              <rows>
                <row index="1">
                  <item>상단 툴바</item>
                  <value>높이 `56px`</value>
                  <usage>S3</usage>
                  <rule>좌: 검색(Input), 우: 상태 필터, “일괄 확정”(선택)</rule>
                </row>
                <row index="2">
                  <item>그리드 영역</item>
                  <value>가상 스크롤</value>
                  <usage>S3</usage>
                  <rule>3,000행에서도 스크롤 60fps 목표(리렌더 최소화)</rule>
                </row>
                <row index="3">
                  <item>Drawer 상세</item>
                  <value>폭 `480px`</value>
                  <usage>S3</usage>
                  <rule>선택 행의 매칭 근거/공량/원문 페이지를 한 곳에서 확인</rule>
                </row>
                <row index="4">
                  <item>PDF 원문 확인</item>
                  <value>Drawer 내부</value>
                  <usage>S3</usage>
                  <rule>페이지 번호로 이동, 확대/축소, 로드 실패 시 재시도</rule>
                </row>
                <row index="5">
                  <item>하단 액션바</item>
                  <value>높이 `64px`</value>
                  <usage>S3</usage>
                  <rule>좌: 요약(총/수정/미확정), 우: “확정 저장”(Primary)</rule>
                </row>
                <row index="6">
                  <item>확정 저장</item>
                  <value>Confirm Modal</value>
                  <usage>S3</usage>
                  <rule>저장 후 Toast success, 배치 상태 “확정” 표시</rule>
                </row>
                <row index="7">
                  <item>확정 후 편집</item>
                  <value>금지</value>
                  <usage>S3</usage>
                  <rule>확정된 배치는 읽기 전용(재오픈 시 수정 불가)</rule>
                </row>
              </rows>
            </table>
          </tables>
        </section>
      </sections>
    </section>
    <section id="7" level="2" title="접근성(A11y) 체크리스트" raw="7. 접근성(A11y) 체크리스트">
      <tables>
        <table index="1">
          <columns>
            <column key="item" label="항목" />
            <column key="value" label="값(HEX·px·ms)" />
            <column key="usage" label="사용처" />
            <column key="rule" label="규칙" />
          </columns>
          <rows>
            <row index="1">
              <item>색 대비</item>
              <value>최소 `4.5:1`</value>
              <usage>전체</usage>
              <rule>본문/버튼/링크 모두 준수</rule>
            </row>
            <row index="2">
              <item>키보드 내비게이션</item>
              <value>Tab 순서</value>
              <usage>전체</usage>
              <rule>시각적 순서와 Tab 순서 일치</rule>
            </row>
            <row index="3">
              <item>Focus 표시</item>
              <value>`--shadow-focus`</value>
              <usage>전체</usage>
              <rule>`:focus-visible`에서 항상 보이게</rule>
            </row>
            <row index="4">
              <item>모달/드로어</item>
              <value>focus trap</value>
              <usage>Modal/Drawer</usage>
              <rule>열릴 때 첫 포커스 지정, 닫힐 때 트리거로 복귀</rule>
            </row>
            <row index="5">
              <item>아이콘 버튼</item>
              <value>`aria-label`</value>
              <usage>아이콘-only</usage>
              <rule>“닫기/편집/재시도”는 라벨 필수</rule>
            </row>
            <row index="6">
              <item>폼 라벨</item>
              <value>`&lt;label for&gt;`</value>
              <usage>Input/Textarea</usage>
              <rule>placeholder만 사용 금지</rule>
            </row>
            <row index="7">
              <item>오류 연결</item>
              <value>`aria-describedby`</value>
              <usage>폼</usage>
              <rule>오류 텍스트를 필드와 연결</rule>
            </row>
            <row index="8">
              <item>테이블 접근성</item>
              <value>헤더/셀 의미</value>
              <usage>Table</usage>
              <rule>헤더는 `th`, 정렬 버튼은 접근 가능한 텍스트 제공</rule>
            </row>
            <row index="9">
              <item>라이브 알림</item>
              <value>`aria-live="polite"`</value>
              <usage>Toast</usage>
              <rule>토스트는 스크린리더에 전달(과다 알림 금지)</rule>
            </row>
            <row index="10">
              <item>로딩 상태</item>
              <value>`aria-busy`</value>
              <usage>loading</usage>
              <rule>비동기 중 컨테이너에 busy 표시</rule>
            </row>
            <row index="11">
              <item>모션 감소</item>
              <value>`prefers-reduced-motion`</value>
              <usage>전체</usage>
              <rule>진입/이탈 애니메이션 제거/축소</rule>
            </row>
          </rows>
        </table>
      </tables>
    </section>
    <section id="8" level="2" title="UI QA 체크리스트" raw="8. UI QA 체크리스트">
      <tables>
        <table index="1">
          <columns>
            <column key="item" label="항목" />
            <column key="value" label="값(HEX·px·ms)" />
            <column key="usage" label="사용처" />
            <column key="rule" label="규칙" />
          </columns>
          <rows>
            <row index="1">
              <item>브라우저 호환</item>
              <value>Chrome/Edge</value>
              <usage>전체</usage>
              <rule>폰트/테이블/스티키 동작 확인</rule>
            </row>
            <row index="2">
              <item>성능(3,000행)</item>
              <value>스크롤/필터 지연</value>
              <usage>S3</usage>
              <rule>가상 스크롤 적용, 입력 디바운스 `200ms`</rule>
            </row>
            <row index="3">
              <item>붙여넣기</item>
              <value>대량 텍스트</value>
              <usage>S1</usage>
              <rule>3,000행 붙여넣기 시 프리징 없음</rule>
            </row>
            <row index="4">
              <item>파싱 정확도</item>
              <value>빈줄/중복/공백</value>
              <usage>S1</usage>
              <rule>요약 수치가 실제 처리 수치와 일치</rule>
            </row>
            <row index="5">
              <item>로딩 UX</item>
              <value>스켈레톤/진행률</value>
              <usage>S2/S3</usage>
              <rule>점프/깜빡임 없음, 중복 클릭 방지</rule>
            </row>
            <row index="6">
              <item>오류 UX</item>
              <value>메시지/재시도</value>
              <usage>전체</usage>
              <rule>오류 문구에 “원인+다음 행동” 포함</rule>
            </row>
            <row index="7">
              <item>인라인 편집</item>
              <value>Enter/Esc</value>
              <usage>S3</usage>
              <rule>저장/취소가 직관적, 검증 실패 시 저장 불가</rule>
            </row>
            <row index="8">
              <item>미저장 변경</item>
              <value>이탈 경고</value>
              <usage>S3</usage>
              <rule>필드 수정 후 이동 시 경고</rule>
            </row>
            <row index="9">
              <item>확정 저장</item>
              <value>이중 저장 방지</value>
              <usage>S3</usage>
              <rule>버튼 loading/disabled, 저장 완료 후 상태 변경 확인</rule>
            </row>
            <row index="10">
              <item>PDF 참조</item>
              <value>페이지 이동</value>
              <usage>Drawer</usage>
              <rule>페이지 번호와 표시 페이지 일치, 로드 실패 재시도 동작</rule>
            </row>
            <row index="11">
              <item>빈 상태</item>
              <value>안내/CTA</value>
              <usage>S1/S3</usage>
              <rule>사용자가 다음 행동을 즉시 알 수 있음</rule>
            </row>
          </rows>
        </table>
      </tables>
    </section>
    <section id="9" level="2" title="가정(Assumptions)" raw="9. 가정(Assumptions)">
      <tables>
        <table index="1">
          <columns>
            <column key="item" label="항목" />
            <column key="value" label="값(HEX·px·ms)" />
            <column key="usage" label="사용처" />
            <column key="rule" label="규칙" />
          </columns>
          <rows>
            <row index="1">
              <item>디자인 기준 폭</item>
              <value>`1440px`</value>
              <usage>전체</usage>
              <rule>1024~1439에서는 좌우 패딩으로 밀도 조정</rule>
            </row>
            <row index="2">
              <item>다크모드</item>
              <value>미지원</value>
              <usage>전체</usage>
              <rule>PoC에서 제외(토큰은 확장 가능하게 유지)</rule>
            </row>
            <row index="3">
              <item>숫자 포맷</item>
              <value>소수 `3`자리</value>
              <usage>공량</usage>
              <rule>표시 시 천단위 구분(편집 중에는 원값)</rule>
            </row>
            <row index="4">
              <item>테이블 구현</item>
              <value>virtualization 기본</value>
              <usage>S3</usage>
              <rule>3,000행 성능을 최우선으로 가정</rule>
            </row>
            <row index="5">
              <item>PDF 뷰어</item>
              <value>Drawer 내 임베드</value>
              <usage>S3</usage>
              <rule>페이지 번호 이동/확대/축소만 우선 제공</rule>
            </row>
          </rows>
        </table>
      </tables>
    </section>
  </sections>
</uiuxSpec>
```
