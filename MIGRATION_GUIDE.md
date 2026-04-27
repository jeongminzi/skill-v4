# 포토팟 Design System Migration Guide

> 생성: draft-to-storybook-v3 · 2026-04-27

기존 페이지(`app/consumer/page.tsx`, `app/business/page.tsx`, `app/admin/page.tsx`, `app/feedback-admin/page.tsx`)에는 hardcoded Tailwind palette + hex 값이 다수 남아있습니다. 자동 스크립트로 점진적으로 토큰 기반으로 전환합니다.

## 현재 상태 (스킬 적용 직후)

- ✅ `app/globals.css` — primitive + semantic 토큰 단일 소스
- ✅ `components/` — atoms/molecules/organisms 16개 컴포넌트 + Storybook
- ✅ `scripts/` — detect / migrate-colors / migrate-spacing 자동화
- ⚠️ `app/{consumer,business,admin,feedback-admin}/page.tsx` — 여전히 hardcoded 상태 (~1500+ Tailwind palette 사용, ~300+ `text-[Npx]`, 4개 raw hex)

기존 alias (`bg-primary`, `text-primary` 등)는 그대로 동작합니다 — 마이그레이션 안 해도 앱은 계속 빌드/렌더됩니다. 마이그레이션은 **점진적**으로 진행하세요.

---

## Step 1 — 무엇이 어디 있는지 본다

```bash
pnpm run detect:hardcoded
```

리포트 예시:
```
**app/consumer/page.tsx**
  - tailwindColors: text-gray-500 (lines 12, 24, …), bg-gray-50 (lines 18, 33, …)
  - hexColors: #FEE500 (line 1911), #03C75A (line 1912)
  - hardcodedTextSize: text-[10px] (lines 102, 156, …)

Total: ~1800 hardcoded values across 4 files
```

**참고**: `#FEE500` (카카오)와 `#03C75A` (네이버)는 벤더 brand 색상이라 디자인 시스템이 소유하지 않습니다. `SocialLoginButton` 컴포넌트로 캡슐화되어 있고 raw 값으로 유지됩니다.

## Step 2 — 색상 자동 변환

```bash
pnpm run migrate:colors            # dry-run (변경 없이 미리보기)
pnpm run migrate:colors -- --apply # 실제 적용
```

매핑 예시:
- `text-gray-900` → `text-[var(--fg-neutral-solid)]`
- `text-gray-700` → `text-[var(--fg-neutral-muted)]` (한 단계 진하게 조정)
- `bg-gray-50` → `bg-[var(--bg-neutral-weak)]`
- `border-gray-200` → `border-[var(--stroke-neutral-default)]`
- `bg-red-100` → `bg-[var(--bg-critical-muted)]`
- `text-amber-700` → `text-[var(--fg-warning-solid)]`
- `#E85D93` (raw hex) → `var(--bg-brand-solid)`

전체 매핑은 `scripts/migrate-colors.js`의 `colorMap` 참조.

## Step 3 — 간격/텍스트 사이즈 자동 변환

```bash
pnpm run migrate:spacing
pnpm run migrate:spacing -- --apply
```

매핑 예시:
- `p-[16px]` → `p-[var(--space-4)]`
- `gap-[12px]` → `gap-[var(--space-3)]`
- `mt-[24px]` → `mt-[var(--space-6)]`
- `text-[7px]` / `text-[8px]` / `text-[9px]` → `text-[10px]` (가독성 floor)
- `text-[15px]` → `text-base`
- `text-[10px]`, `text-[11px]`, `text-[13px]` 는 의도된 작은 라벨로 유지

## Step 4 — 컴포넌트 수동 swap (가장 큰 효과)

자동 스크립트는 **값**을 바꾸지만 **인라인 컴포넌트 → 디자인 시스템 컴포넌트** 교체는 사람이 컨텍스트를 보고 결정해야 합니다.

### 추천 swap 매핑

| 인라인 패턴 | 추천 대체 |
|-----------|----------|
| `<button className="bg-primary text-white py-3 rounded-xl font-bold text-sm">` | `<Button variant="primary" fullWidth>` |
| `<button className="bg-gray-100 text-gray-700 py-3 rounded-xl ...">` | `<Button variant="secondary" fullWidth>` |
| `<button className="bg-[#FEE500] text-[#191919] ...">` | `<SocialLoginButton provider="kakao" />` |
| `<button className="bg-[#03C75A] text-white ...">` | `<SocialLoginButton provider="naver" />` |
| `<input className="border rounded-xl px-3 py-2 ...">` | `<Input>` |
| `<div className="bg-white rounded-2xl p-5 border ...">` | `<Card padding="md">` |
| `<span className="badge-best">BEST</span>` | `<Badge tone="brand">BEST</Badge>` |
| `<span className="badge-hot">HOT</span>` | `<Badge tone="critical">HOT</Badge>` |
| `<button className="keyword-pill ...">` | `<KeywordPill active={…}>` |
| `<button className="cat-circle [active] ...">` | `<CategoryCircle active={…} label icon />` |
| `<div className="flex justify-between"><span>{label}</span><span>{value}</span></div>` | `<InfoRow label value />` |
| 페이지 상단 `<div>` 헤더 + 뒤로가기 | `<Header leading="back" title onBack />` |
| 페이지 하단 `<nav>` 탭바 | `<BottomTabBar items active onChange />` |
| 스튜디오 정보 카드 (이미지 + 제목 + 별점 + 가격) | `<StudioCard ... layout="vertical" />` |

### 페이지별 우선순위 체크리스트

#### `app/page.tsx` (홈) — 최소 작업
- [ ] 3개 카드 링크 → `Card raised` + `Button variant="ghost"` 조합
- [ ] 안내 박스 2개 → `Card flat` + `Tag` 조합

#### `app/consumer/page.tsx` (2128줄) — 가장 큰 효과
- [ ] 화면별 헤더 → `<Header>` 통합 (back / logo 분기)
- [ ] 하단 탭 (`setTab` 5개) → `<BottomTabBar items={…} active={tab} onChange={setTab} visible={depth1Screens.includes(screen)} />`
- [ ] 카테고리 원형 버튼 12개 → `<CategoryCircle>` map
- [ ] 스튜디오 리스트 카드 → `<StudioCard layout="vertical">` (그리드) / `layout="horizontal"` (예약 내역)
- [ ] 키워드/필터 칩 → `<KeywordPill active={…}>`
- [ ] 카카오/네이버/구글 로그인 → `<SocialLoginButton provider>`
- [ ] 모든 primary CTA `<button bg-primary ...>` → `<Button variant="primary" fullWidth>`
- [ ] BEST/HOT 배지 → `<Badge tone>`

#### `app/business/page.tsx` (1874줄)
- [ ] 헤더 → `<Header>`
- [ ] 어드민/업체 탭 전환 → `<BottomTabBar>` (depth-1만 표시)
- [ ] 예약/매출 row 정보 → `<InfoRow emphasizeValue>`
- [ ] 섹션 제목 + 더보기 → `<SectionHeader action>`

#### `app/admin/page.tsx` (2147줄)
- [ ] 상단 어드민 nav → `<Header leading="logo">` (custom logo)
- [ ] 입점/정산/광고 카드 → `<Card raised>` + `<SectionHeader>`
- [ ] 데이터 row들 → `<InfoRow>` (다음 패스에서 `DataTable` 도입 검토)

#### `app/feedback-admin/page.tsx` (255줄)
- [ ] 작은 페이지라 swap 부담 적음. `<Card>` + `<Badge>` 위주로 정리.

## Step 5 — 검증

```bash
pnpm run detect:hardcoded   # 남아있는 값이 있는지 재확인
pnpm storybook              # 컴포넌트가 모두 깨지지 않고 보이는지
pnpm dev                    # 페이지가 실제 앱에서 정상 렌더링
pnpm build                  # 프로덕션 빌드 통과
```

`detect:hardcoded`가 여전히 일부 값을 보고하면, 그 값들은 **디자인 시스템에 토큰이 없는 경우**입니다 (예: 새로운 brand 톤). 두 갈래:

1. `app/globals.css`에 토큰 추가 → `scripts/migrate-colors.js`의 `colorMap`에 매핑 추가 → 재실행
2. 의도적으로 raw 유지 (벤더 브랜드 색상 등) → `colorMap`에 추가하지 않음

## 주의사항

- **dry-run이 기본**입니다. `--apply` 없이 실행하면 변경 안 됩니다.
- 스크립트는 **`components/`와 `foundations/`를 건드리지 않습니다** — 이미 토큰 기반이라 보호됨.
- 대량 변경 후에는 git diff로 review하고, 한 페이지씩 PR로 쪼개는 것을 권장합니다.
- `style={{ ... }}` 인라인 스타일은 자동 변환되지 않습니다 (수동 처리). `detect:hardcoded`가 위치만 알려줍니다.

---

## 한 번에 끝내기 (권장하지 않음)

```bash
pnpm run migrate:colors -- --apply && pnpm run migrate:spacing -- --apply
```

대규모 일괄 변환은 PR review가 어렵고 회귀 위험이 큽니다. 페이지별로 나눠서 진행하세요. 각 단계별로 커밋해두면 롤백도 쉽습니다.
