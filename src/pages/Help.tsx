import AppShell from "@/components/AppShell";

const Help = () => (
  <AppShell>
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-foreground">도움말</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          입찰·견적 AI Agent는 세 단계의 워크플로우로 구성되어 있습니다. 품목 입력, AI 매칭, 결과 검수 흐름을 따라 진행하세요.
          각 단계 하단의 안내 텍스트와 버튼을 참고하면 더 빠르게 작업할 수 있습니다.
        </p>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          <li>1단계: 품목을 한 줄당 하나씩 입력한 뒤, 플레이라고 시작 버튼을 누르세요.</li>
          <li>2단계: 매칭 로그를 확인하고 필요하면 조금만 기다리거나 중단할 수 있습니다.</li>
          <li>3단계: 표에서 수정/확인한 뒤, 저장 버튼으로 상태를 완료 처리합니다.</li>
        </ul>
      </div>
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
        <h3 className="text-lg font-medium text-foreground">추가 참고</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          오른쪽 상단의 물음표 아이콘을 통해 언제든 이 페이지로 돌아올 수 있고, 마이페이지에서는 사용자 설정/로그아웃 기능을 연결할 예정입니다.
        </p>
      </div>
    </div>
  </AppShell>
);

export default Help;
