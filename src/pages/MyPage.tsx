import AppShell from "@/components/AppShell";

const MyPage = () => (
  <AppShell>
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-foreground">마이페이지</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          현재는 예비 화면입니다. 향후 사용자 프로필, 프로젝트/배치 기록, 설정, 로그아웃 기능을 한 곳에서 관리할 수 있도록 확장 예정입니다.
        </p>
      </div>
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
        <h3 className="text-lg font-medium text-foreground">바로가기</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          곧 배치 목록, AI 이용 잔여량, 접근 권한 관리 등 실시간 데이터를 확인하실 수 있도록 연결합니다.
        </p>
      </div>
    </div>
  </AppShell>
);

export default MyPage;
